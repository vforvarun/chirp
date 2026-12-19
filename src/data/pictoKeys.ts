// Picture keys beyond the word list: menu tiles, sound cues, story pieces.
// Every key here (and every word in PIC, action, feeling, place and talk-board word) has an ARASAAC
// pictogram chosen by scripts/pictos.ts and listed in src/data/pictos.json.

/** Extra things to look up: key → search words (+ preferred tags). */
export const EXTRA: Record<string, { q: string; hint?: string[] }> = {
  // home tiles
  'tile:say': { q: 'speak', hint: ['verb'] },
  'tile:listen': { q: 'listen', hint: ['verb'] },
  'tile:words': { q: 'vocabulary' },
  'tile:stories': { q: 'tale' },
  'tile:picture': { q: 'describe', hint: ['verb'] },
  'tile:heshe': { q: 'boy and girl' },
  'tile:shop': { q: 'shopping trolley' },
  'tile:voice': { q: 'shout', hint: ['verb'] },
  'tile:follow': { q: 'point', hint: ['verb'] },
  'tile:talk': { q: 'communication board' },
  'tile:isit': { q: 'yes or no' },
  'tile:feelings': { q: 'emotions' },
  'tile:rhymes': { q: 'clap', hint: ['verb'] },
  'tile:stickers': { q: 'sticker' },
  // menus inside games
  colours: { q: 'colours' },
  suitcase: { q: 'suitcase' },
  face: { q: 'face', hint: ['body'] },
  'shopping list': { q: 'shopping list' },
  remember: { q: 'remember', hint: ['verb'] },
  rhyme: { q: 'rhyme' },
  letters: { q: 'alphabet' },
  question: { q: 'question' },
  // sound cues
  bubbles: { q: 'soap bubbles' },
  delicious: { q: 'delicious' },
  kiss: { q: 'kiss', hint: ['verb'] },
  cough: { q: 'cough', hint: ['verb'] },
  quiet: { q: 'silence' },
  'racing car': { q: 'racing car' },
  pant: { q: 'tired' },
  // stories
  yawn: { q: 'yawn', hint: ['verb'] },
  bowl: { q: 'bowl' },
  puddle: { q: 'puddle' },
  dirty: { q: 'dirty' },
  'look for': { q: 'search', hint: ['verb'] },
  under: { q: 'under', hint: ['core vocabulary'] },
  behind: { q: 'behind', hint: ['core vocabulary'] },
  seed: { q: 'seed' },
  soil: { q: 'soil' },
  sprout: { q: 'sprout' },
  plant: { q: 'plant', hint: ['plant'] },
  grow: { q: 'grow', hint: ['verb'] },
  party: { q: 'birthday party' },
  candle: { q: 'candle' },
  thunderstorm: { q: 'storm', hint: ['weather'] },
  fall: { q: 'fall', hint: ['verb'] },
  'fun park': { q: 'amusement park' },
  'swimming pool': { q: 'swimming pool' },
  tower: { q: 'tower' },
  newspaper: { q: 'newspaper' },
  finish: { q: 'finish line' },
  mirror: { q: 'mirror' },
}

/** The cue picture for each speech sound (Say it!). */
export const CUE_PIC: Record<string, string> = {
  p: 'popcorn', b: 'bubbles', m: 'delicious', n: 'nose', h: 'pant', w: 'kiss', t: 'clock', d: 'drum', k: 'cough', g: 'act:drinking',
  f: 'bunny', y: 'board:yes', s: 'snake', z: 'bee', sh: 'quiet', ch: 'train', j: 'kangaroo', v: 'racing car', l: 'act:singing',
  sblend: 'star', r: 'lion', th: 'tongue',
}
export const TILE_PIC = (id: string) => 'tile:' + id
export const CATEGORY_PIC: Record<string, string> = { animals: 'lion', food: 'apple', toys: 'teddy', body: 'face', clothes: 'shirt', home: 'house', vehicles: 'car', outside: 'rainbow' }
export const STORY_PIC: Record<string, string> = { spot: 'dog', teddy: 'teddy', seed: 'sprout', party: 'cake' }
