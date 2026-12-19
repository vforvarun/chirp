#!/usr/bin/env python3
"""Re-transcribe ElevenLabs clips with local Whisper and flag any that don't say their phrase.

  <venv with mlx-whisper>/bin/python scripts/eleven-verify.py b01 b02 ...

Appends results to .eleven/verify.json ({text: {heard, score}}) and prints the doubtful ones.
Nonsense syllables (pah, shee…) are only checked loosely: Whisper can't spell them reliably.
"""
import difflib, json, os, re, sys
import mlx_whisper

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL = os.environ.get('WHISPER', 'mlx-community/whisper-small.en-mlx')
files = json.load(open(os.path.join(ROOT, 'src', 'data', 'voice.json')))['files']
batches = {b['id']: b for b in json.load(open(os.path.join(ROOT, '.eleven', 'batches.json')))}
out_path = os.path.join(ROOT, '.eleven', 'verify.json')
results = json.load(open(out_path)) if os.path.exists(out_path) else {}
NUM = {'1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten'}


def norm(s):
    s = s.lower().replace('’', "'")
    s = re.sub(r'\b(\d+)\b', lambda m: NUM.get(m.group(1), m.group(1)), s)
    return re.sub(r'[^a-z]', '', s)


doubt = []
for bid in sys.argv[1:]:
    for p in batches[bid]['phrases']:
        f = files.get(p['text'], '')
        if not f.startswith('el-'):
            continue
        r = mlx_whisper.transcribe(os.path.join(ROOT, 'public', 'voice', f), path_or_hf_repo=MODEL, language='en',
                                   condition_on_previous_text=False)
        heard = r['text'].strip()
        score = difflib.SequenceMatcher(None, norm(p['say']), norm(heard)).ratio()
        results[p['text']] = {'heard': heard, 'score': round(score, 2), 'file': f}
        syll = len(p['text']) <= 4 and ' ' not in p['text']
        if score < (0.5 if syll else 0.8):
            doubt.append((bid, p['text'], heard, score))
json.dump(results, open(out_path, 'w'), ensure_ascii=False, indent=1)
# doubtful clips go back to their previous (Kokoro) recording and onto the redo list
before = json.load(open(os.path.join(ROOT, '.eleven', 'voice.before.json')))['files']
man_path = os.path.join(ROOT, 'src', 'data', 'voice.json')
man = json.load(open(man_path))
redo_path = os.path.join(ROOT, '.eleven', 'redo.json')
redo = json.load(open(redo_path)) if os.path.exists(redo_path) else []
for bid, text, heard, score in doubt:
    bad = man['files'].get(text, '')
    if text in before:
        man['files'][text] = before[text]
    else:  # new phrase with no earlier recording: fall back to the device voice
        man['files'].pop(text, None)
    if bad and os.path.exists(os.path.join(ROOT, 'public', 'voice', bad)):
        os.remove(os.path.join(ROOT, 'public', 'voice', bad))
    if text not in redo:
        redo.append(text)
json.dump(man, open(man_path, 'w'), ensure_ascii=False, indent=1)
open(man_path, 'a').write('\n')
json.dump(redo, open(redo_path, 'w'), ensure_ascii=False, indent=1)
print(f'{len(doubt)} doubtful:')
for d in doubt:
    print(f'  {d[0]} {d[3]:.2f}  said {d[1]!r:45} heard {d[2]!r}')
