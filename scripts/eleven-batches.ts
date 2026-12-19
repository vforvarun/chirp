// Plans ElevenLabs recording batches for the phrases that should use the ElevenLabs voice.
//
//   npx tsx scripts/eleven-batches.ts [--upto=<first phrase NOT to include>] [--grep=<regex>] [--chars=2000]
//
// Writes .eleven/batches.json: [{ id, phrases: [{ text, say }], prompt }]. Each prompt is one phrase per
// line; scripts/eleven-split.py later cuts the generated audio back into one clip per phrase using the
// word timestamps ElevenLabs returns. Phrases already recorded in that voice are skipped.
import fs from 'node:fs'
import { allPhrases, T } from '../src/data/phrases'
import { CATEGORIES, FOLLOW_SETS } from '../src/data/kids'

const arg = (k: string, d: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d
const MAX = Number(arg('chars', '2000'))

// how a phrase should be pronounced (the app still looks clips up by the displayed text)
const SPEAK: [RegExp, string][] = [
  [/\btv\b/g, 'T V'],
  [/\bbow\b/g, 'beau'],
  [/\brow\b/g, 'roe'],
  [/\byoyo\b/g, 'yo-yo'],
  [/’/g, "'"],
]
export const spoken = (t: string) => {
  let s = SPEAK.reduce((acc, [re, to]) => acc.replace(re, to), t)
  if (!/[.!?]$/.test(s)) s += '.'
  return s.charAt(0).toUpperCase() + s.slice(1)
}

const all = allPhrases()
// default cut: everything before Follow me (Chirpy's lines, Say it, Listening, Word world)
const firstFollow = T.touch(CATEGORIES.find((c) => c.id === FOLLOW_SETS[0])!.words[0])
const upto = arg('upto', firstFollow)
const end = all.indexOf(upto)
if (end < 0) throw new Error(`--upto phrase not found: ${upto}`)
// --grep=<regex>: record only matching phrases from anywhere in the list (ignores --upto)
const grep = arg('grep', '')
const wanted = grep ? all.filter((t) => new RegExp(grep).test(t)) : all.slice(0, end)

const manifest = JSON.parse(fs.readFileSync('src/data/voice.json', 'utf8'))
const done = new Set(Object.entries(manifest.files as Record<string, string>).filter(([, f]) => f.startsWith('el-')).map(([t]) => t))
const todo = wanted.filter((t) => !done.has(t))

const batches: { id: string; phrases: { text: string; say: string }[]; prompt: string }[] = []
let cur: { text: string; say: string }[] = []
let len = 0
// spread one-word lines (syllables, single words) between longer ones so each gets a clear pause around it
const spread = (ps: { text: string; say: string }[]) => {
  const one = ps.filter((p) => !p.say.includes(' '))
  const many = ps.filter((p) => p.say.includes(' '))
  const out: typeof ps = []
  while (one.length || many.length) {
    if (many.length) out.push(many.shift()!)
    if (one.length) out.push(one.shift()!)
    if (one.length > many.length * 1.5 && one.length) out.push(many.length ? many.shift()! : one.shift()!)
  }
  return out
}
const flush = () => {
  if (!cur.length) return
  cur = spread(cur)
  batches.push({ id: `b${String(batches.length + 1).padStart(2, '0')}`, phrases: cur, prompt: cur.map((p) => p.say).join('\n') })
  cur = []
  len = 0
}
for (const text of todo) {
  const say = spoken(text)
  if (len + say.length + 1 > MAX) flush()
  cur.push({ text, say })
  len += say.length + 1
}
flush()
fs.mkdirSync('.eleven', { recursive: true })
fs.writeFileSync('.eleven/batches.json', JSON.stringify(batches, null, 1))
const chars = batches.reduce((n, b) => n + b.prompt.length, 0)
console.log(`${todo.length} phrases (${wanted.length - todo.length} already done) in ${batches.length} batches, ${chars} chars ≈ ${Math.round(chars / 2)} credits`)
