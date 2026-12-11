// Pre-records everything Chirpy says with Kokoro (open-source neural TTS, Apache-2.0).
//
//   npm install kokoro-js@1.2.1        (anywhere outside this repo — it's ~400 MB)
//   KOKORO=/path/to/node_modules/kokoro-js/dist/kokoro.js npx tsx scripts/narrate.ts
//
// Writes public/voice/<hash>.m4a and src/data/voice.json (phrase → file). Unchanged phrases are skipped,
// and phrases already recorded with ElevenLabs (el-*.m4a) are kept.
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { allPhrases } from '../src/data/phrases'

const VOICE = process.env.VOICE ?? 'bf_emma'
const OUT = path.resolve('public/voice')
const MANIFEST = path.resolve('src/data/voice.json')
const KOKORO = process.env.KOKORO
if (!KOKORO) throw new Error('Set KOKORO to the path of kokoro-js/dist/kokoro.js')

// how a phrase should be pronounced (the app still looks clips up by the displayed text)
const SPEAK: [RegExp, string][] = [
  [/\btv\b/g, 'T V'],
  [/\bbow\b/g, 'beau'],
  [/\brow\b/g, 'roe'],
  [/\byoyo\b/g, 'yo-yo'],
  [/’/g, "'"],
]
const spoken = (t: string) => {
  let s = SPEAK.reduce((acc, [re, to]) => acc.replace(re, to), t)
  if (!/[.!?]$/.test(s)) s += '.'
  return s
}

const { KokoroTTS } = await import(KOKORO)
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'cpu' })

fs.mkdirSync(OUT, { recursive: true })
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'chirp-'))
const phrases = allPhrases()
const files: Record<string, string> = {}
// clips recorded with ElevenLabs (scripts/eleven-*.{ts,py}) are named el-*.m4a: keep them
const prev = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : { files: {} }
const eleven = Object.fromEntries(
  Object.entries(prev.files as Record<string, string>).filter(([, f]) => f.startsWith('el-') && fs.existsSync(path.join(OUT, f))),
)
let made = 0
const t0 = Date.now()
for (let i = 0; i < phrases.length; i++) {
  const text = phrases[i]
  if (eleven[text]) {
    files[text] = eleven[text]
    continue
  }
  const say = spoken(text)
  const file = createHash('sha1').update(VOICE + '|' + say).digest('hex').slice(0, 12) + '.m4a'
  files[text] = file
  if (fs.existsSync(path.join(OUT, file))) continue
  const audio = await tts.generate(say, { voice: VOICE, speed: 0.95 })
  const wav = path.join(tmp, 'p.wav')
  await audio.save(wav)
  execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', '-c', '1', '-b', '40000', wav, path.join(OUT, file)])
  made++
  if (made % 25 === 0) {
    const eta = ((Date.now() - t0) / made) * (phrases.length - i - 1)
    console.log(`[${i + 1}/${phrases.length}] ~${Math.ceil(eta / 60000)} min left`)
    // save progress so a partial run is still usable
    fs.writeFileSync(MANIFEST, JSON.stringify({ ...prev, voice: VOICE, files }, null, 1) + '\n')
  }
}
const keep = new Set(Object.values(files))
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.m4a') && !keep.has(f)) fs.unlinkSync(path.join(OUT, f))
fs.writeFileSync(MANIFEST, JSON.stringify({ ...prev, voice: VOICE, files }, null, 1) + '\n')
console.log(`Done: ${made} recorded, ${phrases.length - made} unchanged. Voice ${VOICE}.`)
