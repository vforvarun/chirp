#!/usr/bin/env python3
"""Cut ElevenLabs batch generations into one clip per phrase and add them to src/data/voice.json.

  python3 scripts/eleven-split.py <status.json> [<status.json> ...]

Each status file is a creative_get_flow_run_status result for generations whose prompt is one of the
batches in .eleven/batches.json (written by scripts/eleven-batches.ts). Uses the word timestamps to find
each phrase, cuts halfway into the silence either side, and writes public/voice/el-<hash>.m4a.
Phrases whose words don't line up with the timestamps are skipped and listed in .eleven/report.txt.
"""
import hashlib, json, os, re, subprocess, sys, tempfile, urllib.request
import numpy as np

VOICE = 'milly-v3'
SR = 44100
LEAD, TAIL = 0.06, 0.18              # silence kept before / after a phrase (s)
FRAME = 0.01
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'voice')
MANIFEST = os.path.join(ROOT, 'src', 'data', 'voice.json')
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
BATCHES = json.load(open(os.path.join(ROOT, '.eleven', 'batches.json')))


def find_batch(prompt):
    import difflib
    best = max(BATCHES, key=lambda b: difflib.SequenceMatcher(None, norm(b['prompt']), norm(prompt)).quick_ratio())
    return best if difflib.SequenceMatcher(None, norm(best['prompt']), norm(prompt)).ratio() > 0.97 else None

def decode(mp3):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768


def quiet_cut(rms, a, z):
    """Middle of the longest quiet run between times a and z (falls back to the quietest frame)."""
    i, j = int(a / FRAME), max(int(z / FRAME), int(a / FRAME) + 1)
    seg = rms[i:j]
    if not len(seg):
        return (a + z) / 2
    thr = max(seg.min() * 3, 10 ** (-45 / 20))
    best, run, start = (0, int(np.argmin(seg))), 0, 0
    for k, v in enumerate(seg):
        if v < thr:
            if run == 0:
                start = k
            run += 1
            if run > best[0]:
                best = (run, start + run // 2)
        else:
            run = 0
    return (i + best[1]) * FRAME


def trim(x, thr=10 ** (-42 / 20)):
    """Drop silence at both ends, keeping LEAD / TAIL seconds."""
    n = int(FRAME * SR)
    r = np.sqrt(np.convolve(x ** 2, np.ones(n) / n, 'same'))
    loud = np.where(r > thr)[0]
    if not len(loud):
        return x
    return x[max(loud[0] - int(LEAD * SR), 0):min(loud[-1] + int(TAIL * SR), len(x))]


manifest = json.load(open(MANIFEST))
report, added = [], 0
tmp = tempfile.mkdtemp(prefix='eleven-')

for path in sys.argv[1:]:
    status = json.load(open(path))
    for m in status['media']:
        b = find_batch(m['prompt'])
        if not b:
            report.append(f'?? generation {m["generation_id"]}: prompt matches no batch'); continue
        words = m['words'] if isinstance(m['words'], list) else json.loads(m['words'])
        words = [w for w in words if w.get('type', 'word') == 'word']
        mp3 = os.path.join(ROOT, '.eleven', f'{b["id"]}.mp3')
        if not os.path.exists(mp3):
            urllib.request.urlretrieve(m['url'], mp3)
        total = float(m['duration_secs'])
        # walk phrases and timestamp words together
        spans, words_of, wi = [], [], 0
        for p in b['phrases']:
            toks = p['say'].split()
            got = words[wi:wi + len(toks)]
            if norm(''.join(t for t in toks)) != norm(''.join(w['text'] for w in got)):
                # try to resync: find the phrase's first token further on
                report.append(f'{b["id"]}: mismatch at {p["text"]!r}: heard {" ".join(w["text"] for w in got)!r}')
                spans.append(None); words_of.append(None)
                # skip ahead to the next word that starts the next phrase (best effort)
                wi += len(toks)
                continue
            spans.append((got[0]['start'], got[-1]['end'])); words_of.append(got)
            wi += len(toks)
        if wi != len(words):
            report.append(f'{b["id"]}: {len(words) - wi} extra timestamp words at the end; batch skipped')
            continue
        pcm = decode(mp3)
        n = int(FRAME * SR)
        rms = np.sqrt(np.add.reduceat(pcm ** 2, np.arange(0, len(pcm), n)) / n)
        # cut points between neighbouring phrases: quiet run between mid-last-word and mid-first-word
        bounds, bad = {}, set()
        idx = [k for k, sp in enumerate(spans) if sp]
        for k1, k2 in zip(idx, idx[1:]):
            w_last = words_of[k1][-1]
            w_first = words_of[k2][0]
            cut = quiet_cut(rms, (w_last['start'] + w_last['end']) / 2, (w_first['start'] + w_first['end']) / 2)
            bounds[k1, k2] = cut
            f = int(cut / FRAME)
            if rms[max(f - 3, 0):f + 4].max() > 10 ** (-38 / 20):
                report.append(f'{b["id"]}: cut lands on sound between {b["phrases"][k1]["text"]!r} and {b["phrases"][k2]["text"]!r}')
                bad.update({k1, k2})
        for pos, i in enumerate(idx):
            p = b['phrases'][i]
            if i in bad:
                continue
            a = bounds[idx[pos - 1], i] if pos > 0 else 0.0
            z = bounds[i, idx[pos + 1]] if pos + 1 < len(idx) else total
            clip = trim(pcm[int(a * SR):int(z * SR)])
            fade = np.ones(len(clip), np.float32)
            f1, f2 = min(int(0.008 * SR), len(clip) // 2), min(int(0.03 * SR), len(clip) // 2)
            fade[:f1] = np.linspace(0, 1, f1); fade[len(clip) - f2:] = np.linspace(1, 0, f2)
            clip = (clip * fade * 32767).astype(np.int16)
            name = 'el-' + hashlib.sha1(f'{VOICE}|{p["say"]}'.encode()).hexdigest()[:12] + '.m4a'
            wav = os.path.join(tmp, 'c.wav')
            import wave
            with wave.open(wav, 'wb') as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(clip.tobytes())
            subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-c', '1', '-b', '48000', wav, os.path.join(OUT, name)], check=True)
            if len(clip) / SR > 1.2 + 0.45 * len(p['say'].split()):
                report.append(f'{b["id"]}: long clip {len(clip) / SR:.1f}s for {p["text"]!r}')
            manifest['files'][p['text']] = name
            added += 1

manifest['el_voice'] = 'ElevenLabs "Milly - Cheerful Aussie Presenter" (rSeWUeOepJe3YA3pacAe), eleven_v3'
json.dump(manifest, open(MANIFEST, 'w'), ensure_ascii=False, indent=1)
open(MANIFEST, 'a').write('\n')
open(os.path.join(ROOT, '.eleven', 'report.txt'), 'a').write('\n'.join(report) + ('\n' if report else ''))
print(f'{added} clips added; {len(report)} issues' + (':\n  ' + '\n  '.join(report[:40]) if report else ''))
