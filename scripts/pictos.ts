// Picks an ARASAAC pictogram for every picture key, downloads it into public/pics/<id>.webp and writes
// src/data/pictos.json (key → id). Hand-checked choices live in scripts/picto-overrides.ts.
//
//   npx tsx scripts/pictos.ts                       pick + download
//   REVIEW=<dir> npx tsx scripts/pictos.ts          also write review sheets (HTML) of the picks
//   CANDS=dog,act:eating REVIEW=<dir> npx tsx …     write a sheet of candidates for some keys
//
// Pictograms: Sergio Palao. Origin: ARASAAC (https://arasaac.org). Licence: CC BY-NC-SA 4.0.
// Owner: Government of Aragón (Spain).
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { terms, type Term } from './picto-terms'
import { OVERRIDE } from './picto-overrides'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT = path.join(ROOT, 'public/pics')
const CACHE = process.env.CACHE ?? path.join(ROOT, 'node_modules/.cache/arasaac')
fs.mkdirSync(OUT, { recursive: true })
fs.mkdirSync(CACHE, { recursive: true })

interface Hit { _id: number; keywords: { keyword: string }[]; categories?: string[]; tags?: string[]; schematic?: boolean; aac?: boolean; sex?: boolean; violence?: boolean }

async function search(q: string): Promise<Hit[]> {
  const f = path.join(CACHE, encodeURIComponent(q) + '.json')
  if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8'))
  const r = await fetch(`https://api.arasaac.org/v1/pictograms/en/search/${encodeURIComponent(q)}`)
  const hits: Hit[] = r.ok ? await r.json() : []
  fs.writeFileSync(f, JSON.stringify(hits))
  return hits
}

function score(h: Hit, t: Term, i: number) {
  const kw = h.keywords.map((k) => k.keyword?.toLowerCase() ?? '')
  const q = t.q.toLowerCase()
  const cats = [...(h.categories ?? []), ...(h.tags ?? [])].map((c) => c.toLowerCase())
  let s = -i * 1.5
  if (kw[0] === q) s += 50
  else if (kw.includes(q)) s += 30
  if (h.aac) s += 10
  if (h.schematic) s -= 15
  if (t.hint.some((x) => cats.some((c) => c.includes(x)))) s += 25
  if (h.sex || h.violence) s -= 200
  return s
}
const ranked = (hits: Hit[], t: Term) => hits.map((h, i) => ({ h, s: score(h, t, i) })).sort((a, b) => b.s - a.s).map((x) => x.h)

async function download(id: number) {
  const f = path.join(OUT, `${id}.webp`)
  if (fs.existsSync(f)) return
  const r = await fetch(`https://static.arasaac.org/pictograms/${id}/${id}_500.png`)
  if (!r.ok) throw new Error(`download ${id}: ${r.status}`)
  const tmp = path.join(CACHE, `${id}.png`)
  fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer()))
  execFileSync('cwebp', ['-quiet', '-q', '82', '-alpha_q', '90', '-resize', '320', '0', tmp, '-o', f])
}

const sheet = (title: string, cells: [string, number][]) => `<!doctype html><meta charset=utf-8><title>${title}</title>
<body style="margin:0;padding:8px;font:600 13px system-ui;background:#fff;display:grid;grid-template-columns:repeat(8,1fr);gap:6px">
${cells.map(([k, id]) => `<div style="border:1px solid #ddd;border-radius:8px;text-align:center;padding:4px"><img src="https://static.arasaac.org/pictograms/${id}/${id}_300.png" style="width:100%;aspect-ratio:1;object-fit:contain"><div>${k}</div><div style="color:#888;font-weight:400">${id}</div></div>`).join('\n')}</body>`

const T = terms()
const keys = Object.keys(T)
const REVIEW = process.env.REVIEW
if (process.env.CANDS) {
  const cells: [string, number][] = []
  for (const item of process.env.CANDS.split(',')) {
    const [k, q] = item.split('=')
    const t = q ? { q, hint: T[k]?.hint ?? [] } : (T[k] ?? { q: k.replace(/^\w+:/, ''), hint: [] })
    const r = ranked(await search(t.q), t).slice(0, 8)
    r.forEach((h) => cells.push([item, h._id]))
    for (let i = r.length; i < 8; i++) cells.push(['—', 0])
  }
  fs.mkdirSync(REVIEW!, { recursive: true })
  fs.writeFileSync(path.join(REVIEW!, 'cands.html'), sheet('candidates', cells))
  console.log('wrote cands.html')
  process.exit(0)
}

const map: Record<string, number> = {}
const missing: string[] = []
for (const k of keys) {
  if (OVERRIDE[k]) {
    map[k] = OVERRIDE[k]
    continue
  }
  const r = ranked(await search(T[k].q), T[k])
  if (r[0]) map[k] = r[0]._id
  else missing.push(k)
}
const ids = [...new Set(Object.values(map))]
let n = 0
for (const id of ids) {
  await download(id)
  if (++n % 50 === 0) console.log(`downloaded ${n}/${ids.length}`)
}
// remove pictures no longer used
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.webp') && !ids.includes(+f.replace('.webp', ''))) fs.unlinkSync(path.join(OUT, f))
const sorted = Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.localeCompare(b)))
fs.writeFileSync(path.join(ROOT, 'src/data/pictos.json'), JSON.stringify(sorted, null, 1) + '\n')
if (REVIEW) {
  fs.mkdirSync(REVIEW, { recursive: true })
  const cells = keys.filter((k) => map[k]).map((k) => [k, map[k]] as [string, number])
  for (let p = 0; p * 64 < cells.length; p++) fs.writeFileSync(path.join(REVIEW, `sheet${p + 1}.html`), sheet(`sheet ${p + 1}`, cells.slice(p * 64, p * 64 + 64)))
}
console.log(`${keys.length} keys, ${ids.length} pictures${missing.length ? `, NO MATCH: ${missing.join(', ')}` : ''}`)
