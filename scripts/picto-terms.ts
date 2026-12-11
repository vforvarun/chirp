// What to look up in the ARASAAC pictogram library for every picture key the app uses.
// key → { q: search words, hint: tags/categories that should be preferred }
import fs from 'node:fs'
import { PIC, wordOf } from '../src/data/words'
import { ACTIONS, FEELINGS, BOARD } from '../src/data/kids'
import { VERB_ICON, PLACES, PACK_ITEMS, SHOP_ITEMS, FACE_PARTS } from '../src/data/games'
import { EXTRA } from '../src/data/pictoKeys'

export interface Term { q: string; hint: string[] }

// section comments in words.ts → hints
const SECTION_HINT: Record<string, string[]> = {
  animals: ['animal'], 'food & drink': ['food', 'gastronomy', 'fruit', 'vegetable', 'drink', 'feeding'], 'toys & play': ['toy', 'game', 'leisure'],
  body: ['body', 'human body'], clothes: ['clothes', 'clothing', 'garment', 'footwear', 'accessory'], home: ['house', 'household', 'kitchen', 'furniture', 'object', 'utensil'],
  vehicles: ['transport', 'vehicle'], 'nature & places': ['nature', 'weather', 'landscape', 'plant'], people: ['person', 'people', 'family', 'profession'], numbers: ['number', 'mathematics'],
}
const QUERY: Record<string, string> = {
  tv: 'television', coat2: 'coat', snow2: 'snowman', spoon2: 'spoon', spoon3: 'spoon', moo: 'cow', top: 'spinning top', tub: 'bathtub',
  she: 'woman', pop: 'grandfather', nana: 'grandmother', mum: 'mother', dad: 'father', magic: 'magic wand', game: 'video game', web: 'cobweb',
  rock: 'stone', chip: 'chips', sip: 'sip', present: 'gift', teddy: 'teddy bear', blocks: 'building blocks', yoyo: 'yo-yo', cub: 'bear cub',
  bin: 'rubbish bin', nail: 'nail', hair: 'hair', pants: 'trousers', gloves: 'gloves', eyes: 'eyes', lips: 'lips', 'fire truck': 'fire engine',
}
const HINT: Record<string, string[]> = { bat: ['animal'], seal: ['animal'], watch: ['clock', 'accessory', 'object'], ring: ['jewellery', 'jewelry', 'accessory'], fire: ['fire'], key: ['object'], bow: ['accessory', 'hairdressing'], nail: ['tool', 'hardware'], card: ['game', 'cards'], row: ['verb', 'sport'], sip: ['verb'], cold: ['weather', 'sensation'], smile: ['verb', 'gesture'], sleep: ['verb'] }

function wordSections(): Record<string, string[]> {
  const out: Record<string, string[]> = {}
  let hint: string[] = []
  for (const line of fs.readFileSync(new URL('../src/data/words.ts', import.meta.url), 'utf8').split('\n')) {
    const c = line.match(/^\s*\/\/\s*(.+)$/)
    if (c) hint = SECTION_HINT[c[1].trim()] ?? []
    for (const m of line.matchAll(/(?:'([^']+)'|([a-z]+\d?)):\s*'/g)) out[m[1] ?? m[2]] = hint
  }
  return out
}
const BASE: Record<string, string> = { running: 'run', swimming: 'swim', sitting: 'sit', hugging: 'hug', clapping: 'clap', riding: 'ride', dancing: 'dance', waving: 'wave', chasing: 'chase', laughing: 'laugh', painting: 'paint', feeding: 'feed', throwing: 'throw', flying: 'fly', washing: 'wash' }
const verb = (ing: string) => BASE[ing] ?? ing.replace(/ing$/, '')
const SING: Record<string, string> = { apples: 'apple', bananas: 'banana', eggs: 'egg', carrots: 'carrot', tomatoes: 'tomato', strawberries: 'strawberry', biscuits: 'biscuit', potatoes: 'potato', pears: 'pear', oranges: 'orange', socks: 'socks', shoes: 'shoes', boots: 'boots', ears: 'ears', chicken: 'chicken meat' }
const PLACE_Q: Record<string, string> = { home: 'house', pool: 'swimming pool' }
const BOARD_Q: Record<string, string> = { 'all done': 'finish', little: 'small', bye: 'goodbye', I: 'I', 'thank you': 'thank you' }

export function terms(): Record<string, Term> {
  const t: Record<string, Term> = {}
  const sec = wordSections()
  for (const k of Object.keys(PIC)) t[k] = { q: QUERY[k] ?? wordOf(k), hint: HINT[k] ?? sec[k] ?? [] }
  for (const it of [...PACK_ITEMS, ...SHOP_ITEMS, ...FACE_PARTS]) if (!t[it.word]) t[it.word] = { q: SING[it.word] ?? it.word, hint: SHOP_ITEMS.includes(it as never) ? SECTION_HINT['food & drink'] : SECTION_HINT.clothes }
  for (const a of new Set([...Object.keys(ACTIONS), ...Object.keys(VERB_ICON)])) t['act:' + a] = { q: verb(a), hint: ['verb'] }
  for (const f of Object.keys(FEELINGS)) t['feel:' + f] = { q: f, hint: ['feeling', 'emotion'] }
  for (const p of Object.keys(PLACES)) t['place:' + p] = { q: PLACE_Q[p] ?? p, hint: ['place', 'building', 'landscape'] }
  for (const b of BOARD) t['board:' + b.word] = { q: BOARD_Q[b.word] ?? b.word, hint: ['core vocabulary'] }
  for (const [k, v] of Object.entries(EXTRA)) t[k] = { q: v.q, hint: v.hint ?? [] }
  return t
}
