// Checks content integrity: every word has a picture, games have enough material, phrases are sane.
import { PIC } from '../src/data/words'
import { SOUNDS, CONTRASTS, CATEGORIES, WHO, WANT, RHYME_SETS, CLAP_WORDS, STORIES, ANIMAL_SOUNDS, SIZE_WORDS, PLACE_THINGS } from '../src/data/kids'
import { STRATEGIES, ROUTINES } from '../src/data/grownups'
import { allPhrases } from '../src/data/phrases'
import { STEPS } from '../src/data/soundSteps'
import PICTOS from '../src/data/pictos.json'
import { CUE_PIC, CATEGORY_PIC, STORY_PIC } from '../src/data/pictoKeys'
import { ACTIONS, FEELINGS, FEELING_STORIES, BOARD } from '../src/data/kids'
import { ACTIVITIES } from '../src/pages/Home'
import { SCENES as PIC_SCENES, FACE_PARTS, PACK_ITEMS, SHOP_ITEMS, VERB_ICON, PLACES, WHO_INFO } from '../src/data/games'

let problems = 0
const bad = (m: string) => {
  problems++
  console.log('✗', m)
}
const need = (w: string, where: string) => !PIC[w] && bad(`${where}: no picture for "${w}"`)

SOUNDS.forEach((s) => {
  ;[...s.start, ...s.end].forEach((w) => need(w, `sound ${s.id}`))
  if (s.start.length < 2) bad(`sound ${s.id}: needs at least 2 start words`)
  const st = STEPS[s.id]
  if (!st) return bad(`sound ${s.id}: no practice ladder in soundSteps.ts`)
  st.mid.forEach((w) => need(w, `sound ${s.id} (middle)`))
  if (!st.kidCue || !st.cueName) bad(`sound ${s.id}: missing cue`)
})
Object.keys(STEPS).forEach((k) => !SOUNDS.find((s) => s.id === k) && bad(`soundSteps: unknown sound ${k}`))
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
// every picture the app shows must have an ARASAAC pictogram (scripts/pictos.ts)
const P = PICTOS as Record<string, number>
const needP = (k: string, where: string) => !P[k] && bad(`${where}: no ARASAAC picture for "${k}" — run scripts/pictos.ts`)
Object.keys(PIC).forEach((k) => needP(k, 'word'))
Object.keys(ACTIONS).forEach((a) => needP('act:' + a, 'action'))
Object.keys(VERB_ICON).forEach((a) => needP('act:' + a, 'picture talk'))
Object.keys(FEELINGS).forEach((f) => needP('feel:' + f, 'feeling'))
Object.keys(PLACES).forEach((p) => needP('place:' + p, 'place'))
BOARD.forEach((b) => needP('board:' + b.word, 'talk board'))
ACTIVITIES.forEach((a) => needP('tile:' + a.id, 'home tile'))
;[...Object.values(CUE_PIC), ...Object.values(CATEGORY_PIC), ...Object.values(STORY_PIC), 'finish', 'racing car', 'mirror', 'shopping list'].forEach((k) => needP(k, 'menu'))
STORIES.forEach((s) => s.pages.forEach((pg) => pg.scene.forEach((k) => needP(k, `story ${s.id}`))))
FEELING_STORIES.forEach((s) => s.scene.forEach((k) => needP(k, 'feeling story')))
;[...PACK_ITEMS, ...SHOP_ITEMS, ...FACE_PARTS.filter((f) => !['eyes', 'nose', 'mouth', 'ears'].includes(f.slot))].forEach((it) => needP(it.word, 'game item'))
PIC_SCENES.forEach((s) => s.what && needP(s.what.word, `scene ${s.id}`))
// emoji newer than Unicode 13 may not render on Windows 10 / older iPads
const tooNew = /[\u{1FAE0}-\u{1FAFF}\u{1FA77}-\u{1FA7C}\u{1FA87}-\u{1FA88}\u{1FAA9}-\u{1FAAF}\u{1FAB7}-\u{1FABF}\u{1FAC3}-\u{1FAC5}\u{1FACE}-\u{1FADB}\u{1F6DD}-\u{1F6DF}\u{1F7F0}\u{1F979}\u{1F9CC}]/u
const scan = (label: string, s: string) => tooNew.test(s) && bad(`${label}: emoji too new to render everywhere: ${s}`)
Object.entries(PIC).forEach(([k, v]) => scan(`PIC ${k}`, v))
SOUNDS.forEach((s) => scan(`sound ${s.id}`, s.emoji + (STEPS[s.id]?.cueEmoji ?? '')))
STORIES.forEach((s) => s.pages.forEach((p) => scan(`story ${s.id}`, p.scene.join(''))))
ROUTINES.forEach((r) => scan(`routine ${r.id}`, r.emoji))
PIC_SCENES.forEach((s) => {
  scan(`scene ${s.id}`, (s.actor ?? '') + (s.what?.emoji ?? ''))
  if (!VERB_ICON[s.doing]) bad(`scene ${s.id}: no icon for "${s.doing}"`)
  if (!PLACES[s.where]) bad(`scene ${s.id}: unknown place ${s.where}`)
  if (!WHO_INFO[s.who]) bad(`scene ${s.id}: unknown who ${s.who}`)
})
;[...FACE_PARTS, ...PACK_ITEMS, ...SHOP_ITEMS].forEach((x) => scan(`game item ${x.word}`, x.emoji))
Object.entries(VERB_ICON).forEach(([k, v]) => scan(`verb ${k}`, v))
Object.values(PLACES).forEach((p) => scan(`place ${p.name}`, p.emoji))

const phrases = allPhrases()
phrases.forEach((p) => {
  if (/undefined|NaN|\[object/.test(p)) bad(`phrase: "${p}"`)
})
console.log(`${Object.keys(PIC).length} pictures, ${SOUNDS.length} sounds, ${CATEGORIES.length} word groups, ${STORIES.length} stories, ${STRATEGIES.length} strategies, ${phrases.length} spoken phrases`)
console.log(problems ? `${problems} problem(s)` : 'All content checks passed ✓')
process.exit(problems ? 1 : 0)
