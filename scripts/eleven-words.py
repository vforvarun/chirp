#!/usr/bin/env python3
"""Make word timestamps for a batch recording with local Whisper (MLX), aligned to the batch's known text.

  <venv with mlx-whisper>/bin/python scripts/eleven-words.py .eleven/b01.mp3 b01

Writes .eleven/status/<id>.json in the same shape eleven-split.py reads (media[0].words), with one entry
per word of the prompt. Words Whisper missed get times interpolated from their neighbours.
"""
import difflib, json, os, re, sys
import mlx_whisper

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL = os.environ.get('WHISPER', 'mlx-community/whisper-small.en-mlx')
mp3, bid = sys.argv[1], sys.argv[2]
batch = next(b for b in json.load(open(os.path.join(ROOT, '.eleven', 'batches.json'))) if b['id'] == bid)
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())

res = mlx_whisper.transcribe(mp3, path_or_hf_repo=MODEL, word_timestamps=True, language='en',
                             condition_on_previous_text=False, initial_prompt=' '.join(batch['prompt'].split('\n')[:20]))
heard = [w for seg in res['segments'] for w in seg.get('words', [])]
ref = batch['prompt'].split()

a, b = [norm(w) for w in ref], [norm(w['word']) for w in heard]
times = [None] * len(ref)
for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
    for k in range(blk.size):
        times[blk.a + k] = (heard[blk.b + k]['start'], heard[blk.b + k]['end'])
# interpolate gaps
known = [i for i, t in enumerate(times) if t]
matched = len(known)
for i in range(len(times)):
    if times[i]:
        continue
    lo = max((k for k in known if k < i), default=None)
    hi = min((k for k in known if k > i), default=None)
    t0 = times[lo][1] if lo is not None else 0.0
    t1 = times[hi][0] if hi is not None else t0 + 1.0
    span_lo = lo if lo is not None else -1
    span_hi = hi if hi is not None else len(times)
    f0 = (i - span_lo) / (span_hi - span_lo)
    f1 = (i + 1 - span_lo) / (span_hi - span_lo)
    times[i] = (t0 + (t1 - t0) * f0 * 0.999, t0 + (t1 - t0) * f1 * 0.999)
words = [{'text': w, 'start': s, 'end': e, 'matched': i in set(known)} for i, (w, (s, e)) in enumerate(zip(ref, times))]
dur = float(os.popen(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{mp3}"').read())
os.makedirs(os.path.join(ROOT, '.eleven', 'status'), exist_ok=True)
json.dump({'media': [{'generation_id': bid, 'url': '', 'prompt': batch['prompt'], 'duration_secs': dur, 'words': words}]},
          open(os.path.join(ROOT, '.eleven', 'status', f'{bid}.json'), 'w'))
print(f'{bid}: {matched}/{len(ref)} words matched by Whisper')
