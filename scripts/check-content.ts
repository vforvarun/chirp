// Checks content integrity: every word has a picture, games have enough material, phrases are sane.
import { PIC } from '../src/data/words'
import { SOUNDS, CONTRASTS, CATEGORIES, WHO, WANT, RHYME_SETS, CLAP_WORDS, STORIES, ANIMAL_SOUNDS, SIZE_WORDS, PLACE_THINGS } from '../src/data/kids'
import { STRATEGIES, ROUTINES } from '../src/data/grownups'
import { allPhrases } from '../src/data/phrases'

let problems = 0
const bad = (m: string) => {
  problems++
  console.log('✗', m)
}
const need = (w: string, where: string) => !PIC[w] && bad(`${where}: no picture for "${w}"`)

SOUNDS.forEach((s) => {
  ;[...s.start, ...s.end].forEach((w) => need(w, `sound ${s.id}`))
  if (s.start.length < 2) bad(`sound ${s.id}: needs at least 2 start words`)
})
CONTRASTS.forEach((c) => c.pairs.flat().forEach((w) => need(w, `contrast ${c.id}`)))
CATEGORIES.forEach((c) => {
  c.words.forEach((w) => need(w, `category ${c.id}`))
  if (c.words.length < 6) bad(`category ${c.id}: too few words`)
})
;[...WHO, ...WANT, ...SIZE_WORDS, ...PLACE_THINGS, ...ANIMAL_SOUNDS.map((a) => a.animal)].forEach((w) => need(w, 'activity'))
RHYME_SETS.forEach((set) => set.forEach((w) => need(w, 'rhyme')))
CLAP_WORDS.forEach(([w, parts]) => {
  need(w, 'clap')
  if (parts.join('').replace(/e$/, '').length < w.length - 3) bad(`clap ${w}: syllables look wrong`)
})
STORIES.forEach((s) => {
  if (s.order.length !== 3 || s.order.some((i) => !s.pages[i])) bad(`story ${s.id}: bad order indexes`)
  if (s.order[0] > s.order[1] || s.order[1] > s.order[2]) bad(`story ${s.id}: order must be ascending`)
})
ROUTINES.forEach((r) => r.strategies.forEach((id) => !STRATEGIES.find((s) => s.id === id) && bad(`routine ${r.id}: unknown strategy ${id}`)))
// emoji newer than Unicode 13 may not render on Windows 10 / older iPads
const tooNew = /[\u{1FAE0}-\u{1FAFF}\u{1FA70}-\u{1FA73}\u{1FA77}-\u{1FA7C}\u{1FA87}-\u{1FA88}\u{1FAA9}-\u{1FAAF}\u{1FAB7}-\u{1FABF}\u{1FAC3}-\u{1FAC5}\u{1FACE}-\u{1FADB}\u{1F6DD}-\u{1F6DF}\u{1F7F0}\u{1F979}\u{1F9CC}]/u
const scan = (label: string, s: string) => tooNew.test(s) && bad(`${label}: emoji too new to render everywhere: ${s}`)
Object.entries(PIC).forEach(([k, v]) => scan(`PIC ${k}`, v))
SOUNDS.forEach((s) => scan(`sound ${s.id}`, s.emoji))
STORIES.forEach((s) => s.pages.forEach((p) => scan(`story ${s.id}`, p.scene.join(''))))
ROUTINES.forEach((r) => scan(`routine ${r.id}`, r.emoji))

const phrases = allPhrases()
phrases.forEach((p) => {
  if (/undefined|NaN|\[object/.test(p)) bad(`phrase: "${p}"`)
})
console.log(`${Object.keys(PIC).length} pictures, ${SOUNDS.length} sounds, ${CATEGORIES.length} word groups, ${STORIES.length} stories, ${STRATEGIES.length} strategies, ${phrases.length} spoken phrases`)
console.log(problems ? `${problems} problem(s)` : 'All content checks passed ✓')
process.exit(problems ? 1 : 0)
