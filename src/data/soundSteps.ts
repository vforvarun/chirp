// The practice ladder for each speech sound, following a typical speech-pathology hierarchy:
// sound → syllables → words (start / middle / end) → phrases → sentences.

export interface SoundSteps {
  cueName: string // a cue picture name grown-ups and therapists often use
  cueEmoji: string
  kidCue: string // what Chirpy says to help the child make the sound
  syllables: string[] // spellings chosen so the voice reads them clearly (sound + vowel)
  mid: string[] // words with the sound in the middle (keys in PIC)
}

const syl = (c: string, vowels = ['ah', 'ee', 'oh', 'oo', 'ay']) => vowels.map((v) => c + v)

export const STEPS: Record<string, SoundSteps> = {
  p: { cueName: 'popping sound', cueEmoji: '🍿', kidCue: 'Press your lips together, then pop!', syllables: syl('p'), mid: ['apple', 'hippo', 'puppy', 'paper'] },
  b: { cueName: 'bubble sound', cueEmoji: '🎈', kidCue: 'Lips together, pop, and turn your voice on.', syllables: syl('b'), mid: ['robot', 'baby', 'rabbit', 'zebra'] },
  m: { cueName: 'yummy sound', cueEmoji: '😋', kidCue: 'Lips together, and hum. Yummy!', syllables: syl('m'), mid: ['hammer', 'lemon', 'camel', 'tomato'] },
  n: { cueName: 'humming nose sound', cueEmoji: '👃', kidCue: 'Tongue up behind your top teeth, and hum through your nose.', syllables: syl('n'), mid: ['banana', 'bunny', 'dinosaur', 'penguin'] },
  h: { cueName: 'puppy panting sound', cueEmoji: '🐶', kidCue: 'Open your mouth and pant like a puppy.', syllables: syl('h'), mid: [] },
  w: { cueName: 'kissy sound', cueEmoji: '😗', kidCue: 'Make a kissy face, then open your mouth.', syllables: syl('w'), mid: [] },
  t: { cueName: 'tick-tock sound', cueEmoji: '⏰', kidCue: 'Tap your tongue behind your top teeth, like a clock. Tick, tock!', syllables: syl('t'), mid: ['potato', 'butter', 'kitten', 'guitar'] },
  d: { cueName: 'drum sound', cueEmoji: '🥁', kidCue: 'Tap your tongue, and turn your voice on, like a drum.', syllables: syl('d'), mid: ['spider', 'ladder', 'radio', 'panda'] },
  k: { cueName: 'coughing sound', cueEmoji: '🤧', kidCue: 'Keep the tip of your tongue down, and make a little cough at the back.', syllables: syl('k'), mid: ['monkey', 'rocket', 'chicken', 'cookie', 'pumpkin'] },
  g: { cueName: 'gulping sound', cueEmoji: '🥤', kidCue: 'Tongue tip down, and gulp at the back, with your voice on.', syllables: ['gah', 'goh', 'goo'], mid: ['tiger', 'dragon', 'kangaroo', 'yoghurt'] },
  f: { cueName: 'bunny teeth sound', cueEmoji: '🐰', kidCue: 'Show me your bunny teeth! Put them on your bottom lip, and gently blow.', syllables: syl('f'), mid: ['elephant', 'dolphin', 'sofa', 'butterfly', 'sunflower', 'waffle'] },
  y: { cueName: 'yes sound', cueEmoji: '👍', kidCue: 'Smile big, and say yes!', syllables: syl('y'), mid: [] },
  s: { cueName: 'flat tyre sound', cueEmoji: '🐍', kidCue: 'Teeth together, smile, and let the air out slowly, like a flat tyre.', syllables: syl('s'), mid: ['dinosaur', 'bicycle', 'castle', 'glasses', 'pencil'] },
  z: { cueName: 'buzzy bee sound', cueEmoji: '🐝', kidCue: 'Teeth together, smile, and buzz like a bee.', syllables: syl('z'), mid: ['lizard', 'puzzle', 'scissors', 'present'] },
  sh: { cueName: 'quiet sound', cueEmoji: '🤫', kidCue: 'Push your lips out, and say shh, like a sleeping baby.', syllables: syl('sh'), mid: ['fishing', 'seashell'] },
  ch: { cueName: 'train sound', cueEmoji: '🚂', kidCue: 'Push your lips out, and go like a train. Choo choo!', syllables: syl('ch'), mid: ['teacher', 'picture'] },
  j: { cueName: 'jumping sound', cueEmoji: '🦘', kidCue: 'Push your lips out, and make the train sound with your voice on.', syllables: syl('j'), mid: ['magic', 'angel'] },
  v: { cueName: 'racing car sound', cueEmoji: '🏎️', kidCue: 'Bunny teeth on your lip, blow, and buzz your voice, like a racing car.', syllables: syl('v'), mid: ['seven', 'television'] },
  l: { cueName: 'singing sound', cueEmoji: '🎵', kidCue: 'Lift your tongue up behind your top teeth, and sing. La, la, la!', syllables: syl('l'), mid: ['balloon', 'jelly', 'yellow', 'melon', 'lollipop'] },
  sblend: { cueName: 'sliding snake sound', cueEmoji: '⭐', kidCue: 'Make a long snake sound, then slide into the word.', syllables: [], mid: [] },
  r: { cueName: 'growly lion sound', cueEmoji: '🦁', kidCue: 'Pull your tongue back, round your lips a little, and growl like a lion.', syllables: syl('r'), mid: ['carrot', 'parrot', 'zebra', 'giraffe', 'strawberry'] },
  th: { cueName: 'windy tongue sound', cueEmoji: '👅', kidCue: 'Let your tongue peek out between your teeth, and gently blow.', syllables: [], mid: ['birthday', 'toothbrush'] },
}

const PLURAL = new Set(['glasses', 'jeans', 'scissors', 'chips', 'grapes', 'gloves', 'eyes', 'pants', 'shoes', 'lips', 'blocks'])
const SOME = new Set(['milk', 'water', 'tea', 'juice', 'rice', 'honey', 'butter', 'gold', 'cheese', 'corn', 'bread', 'chocolate', 'jelly', 'jam', 'yoghurt', 'popcorn', 'soap', 'rain', 'snow', 'paper', 'salad', 'fire', 'lunch', 'magic', 'toast', 'sand', 'soup'])
const THE = new Set(['sun', 'moon', 'sea', 'sleep', 'fishing'])
const NAMES = new Set(['mum', 'dad', 'nana', 'yellow'])
const NUMBERS = new Set(['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'])
/** The therapist-style carrier phrase: “Here is a …”, with the small words adjusted so it stays natural English. */
export function hereIs(word: string) {
  if (PLURAL.has(word)) return `Here are the ${word}.`
  if (SOME.has(word)) return `Here is some ${word}.`
  if (THE.has(word)) return `Here is the ${word}.`
  if (NAMES.has(word)) return `Here is ${word[0].toUpperCase() + word.slice(1)}.`
  if (NUMBERS.has(word)) return `Here is number ${word}.`
  return `Here is ${/^[aeiou]/.test(word) ? 'an' : 'a'} ${word}.`
}
