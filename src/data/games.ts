// Content for Picture talk (Colourful Semantics), He or she?, and Shopping trip.

// ---------------- Picture talk ----------------
export type Who = 'boy' | 'girl' | 'baby' | 'mum' | 'dad' | 'dog' | 'cat'
export const WHO_INFO: Record<Who, { emoji: string; phrase: string; pron: 'he' | 'she' | 'it' }> = {
  boy: { emoji: '👦', phrase: 'The boy', pron: 'he' },
  girl: { emoji: '👧', phrase: 'The girl', pron: 'she' },
  baby: { emoji: '👶', phrase: 'The baby', pron: 'he' },
  mum: { emoji: '👩', phrase: 'Mum', pron: 'she' },
  dad: { emoji: '👨', phrase: 'Dad', pron: 'he' },
  dog: { emoji: '🐶', phrase: 'The dog', pron: 'it' },
  cat: { emoji: '🐱', phrase: 'The cat', pron: 'it' },
}

export const VERB_ICON: Record<string, string> = {
  eating: '😋', drinking: '🥤', kicking: '🦵', riding: '🚲', reading: '📖', hugging: '🤗', cooking: '🍳', washing: '🧽',
  flying: '🪁', painting: '🖌️', swimming: '🏊', throwing: '🤾', feeding: '🥄', chasing: '💨', dancing: '💃', sleeping: '😴',
}

export const PLACES: Record<string, { emoji: string; phrase: string; bg: string; name: string }> = {
  beach: { emoji: '🏖️', phrase: 'at the beach', bg: '#ffe9b8', name: 'beach' },
  park: { emoji: '🌳', phrase: 'in the park', bg: '#d8f5d0', name: 'park' },
  home: { emoji: '🏠', phrase: 'at home', bg: '#ffe5e5', name: 'home' },
  pool: { emoji: '🏊', phrase: 'in the pool', bg: '#d6efff', name: 'pool' },
  garden: { emoji: '🌻', phrase: 'in the garden', bg: '#eaf7d6', name: 'garden' },
  school: { emoji: '🏫', phrase: 'at school', bg: '#ece8ff', name: 'school' },
  farm: { emoji: '🚜', phrase: 'on the farm', bg: '#f3ead8', name: 'farm' },
  bedroom: { emoji: '🛏️', phrase: 'in the bedroom', bg: '#e6e0ff', name: 'bedroom' },
}

export interface Scene {
  id: string
  who: Who
  doing: string
  what?: { word: string; emoji: string; phrase: string } // phrase includes the article
  where: string
  actor?: string // an emoji that already shows the action (e.g. 🚴‍♂️); defaults to the who emoji
}

export const SCENES: Scene[] = [
  { id: 's1', who: 'boy', doing: 'eating', what: { word: 'ice cream', emoji: '🍦', phrase: 'an ice cream' }, where: 'beach' },
  { id: 's2', who: 'girl', doing: 'kicking', what: { word: 'ball', emoji: '⚽', phrase: 'a ball' }, where: 'park' },
  { id: 's3', who: 'boy', doing: 'riding', what: { word: 'bike', emoji: '🚲', phrase: 'a bike' }, where: 'park', actor: '🚴‍♂️' },
  { id: 's4', who: 'girl', doing: 'reading', what: { word: 'book', emoji: '📖', phrase: 'a book' }, where: 'bedroom' },
  { id: 's5', who: 'dog', doing: 'eating', what: { word: 'bone', emoji: '🦴', phrase: 'a bone' }, where: 'garden' },
  { id: 's6', who: 'cat', doing: 'drinking', what: { word: 'milk', emoji: '🥛', phrase: 'some milk' }, where: 'home' },
  { id: 's7', who: 'baby', doing: 'hugging', what: { word: 'teddy', emoji: '🧸', phrase: 'a teddy' }, where: 'bedroom' },
  { id: 's8', who: 'mum', doing: 'cooking', what: { word: 'soup', emoji: '🍲', phrase: 'some soup' }, where: 'home', actor: '👩‍🍳' },
  { id: 's9', who: 'dad', doing: 'washing', what: { word: 'car', emoji: '🚗', phrase: 'the car' }, where: 'home' },
  { id: 's10', who: 'girl', doing: 'flying', what: { word: 'kite', emoji: '🪁', phrase: 'a kite' }, where: 'beach' },
  { id: 's11', who: 'girl', doing: 'painting', what: { word: 'picture', emoji: '🖼️', phrase: 'a picture' }, where: 'school' },
  { id: 's12', who: 'boy', doing: 'swimming', where: 'pool', actor: '🏊‍♂️' },
  { id: 's13', who: 'girl', doing: 'eating', what: { word: 'apple', emoji: '🍎', phrase: 'an apple' }, where: 'school' },
  { id: 's14', who: 'boy', doing: 'throwing', what: { word: 'ball', emoji: '🏀', phrase: 'a ball' }, where: 'park' },
  { id: 's15', who: 'girl', doing: 'riding', what: { word: 'horse', emoji: '🐴', phrase: 'a horse' }, where: 'farm' },
  { id: 's16', who: 'boy', doing: 'feeding', what: { word: 'chicken', emoji: '🐔', phrase: 'the chicken' }, where: 'farm' },
  { id: 's17', who: 'dog', doing: 'chasing', what: { word: 'ball', emoji: '🎾', phrase: 'a ball' }, where: 'park' },
  { id: 's18', who: 'baby', doing: 'drinking', what: { word: 'milk', emoji: '🍼', phrase: 'some milk' }, where: 'home' },
  { id: 's19', who: 'girl', doing: 'dancing', where: 'school', actor: '💃' },
  { id: 's20', who: 'dad', doing: 'reading', what: { word: 'newspaper', emoji: '📰', phrase: 'the newspaper' }, where: 'garden' },
  { id: 's21', who: 'cat', doing: 'sleeping', where: 'bedroom' },
  { id: 's22', who: 'mum', doing: 'eating', what: { word: 'sandwich', emoji: '🥪', phrase: 'a sandwich' }, where: 'park' },
  { id: 's23', who: 'boy', doing: 'kicking', what: { word: 'ball', emoji: '⚽', phrase: 'a ball' }, where: 'beach' },
  { id: 's24', who: 'girl', doing: 'drinking', what: { word: 'juice', emoji: '🧃', phrase: 'some juice' }, where: 'beach' },
]

/** Colourful Semantics colours: WHO orange, DOING yellow, WHAT green, WHERE blue */
export const CS_COLOURS = { who: '#ff9f1c', doing: '#ffd23f', what: '#2ec4b6', where: '#3a86ff' } as const
export type Part = keyof typeof CS_COLOURS
export const CS_LABEL: Record<Part, string> = { who: 'Who?', doing: 'Doing?', what: 'What?', where: 'Where?' }

export function partsFor(s: Scene, level: number): Part[] {
  const p: Part[] = ['who', 'doing']
  if (level >= 2 && s.what) p.push('what')
  if (level >= 3) p.push('where')
  return p
}
const cap = (t: string) => t[0].toUpperCase() + t.slice(1)
export function sentenceFor(s: Scene, parts: Part[]): string {
  const w = WHO_INFO[s.who]
  let t = `${w.phrase} is ${s.doing}`
  if (parts.includes('what') && s.what) t += ` ${s.what.phrase}`
  if (parts.includes('where')) t += ` ${PLACES[s.where].phrase}`
  return t + '.'
}
export function questionFor(s: Scene, part: Part): string {
  const pron = WHO_INFO[s.who].pron
  if (part === 'who') return 'Who is it?'
  if (part === 'doing') return `What is ${pron} doing?`
  if (part === 'what') return `What is ${pron} ${s.doing}?`
  return `Where is ${pron}?`
}
export const answerWord = (s: Scene, part: Part) => (part === 'who' ? (s.who === 'mum' || s.who === 'dad' ? cap(s.who) : `the ${s.who}`) : part === 'doing' ? s.doing : part === 'what' ? s.what!.word : PLACES[s.where].name)

// ---------------- He or she? ----------------
export interface FacePart {
  word: string
  emoji: string
  slot: 'eyes' | 'nose' | 'mouth' | 'ears' | 'top' | 'glasses' | 'neck' | 'feet' | 'hand'
}
export const FACE_PARTS: FacePart[] = [
  { word: 'eyes', emoji: '👀', slot: 'eyes' },
  { word: 'nose', emoji: '👃', slot: 'nose' },
  { word: 'mouth', emoji: '👄', slot: 'mouth' },
  { word: 'ears', emoji: '👂', slot: 'ears' },
  { word: 'hat', emoji: '🎩', slot: 'top' },
  { word: 'glasses', emoji: '👓', slot: 'glasses' },
  { word: 'bow', emoji: '🎀', slot: 'top' },
  { word: 'crown', emoji: '👑', slot: 'top' },
  { word: 'scarf', emoji: '🧣', slot: 'neck' },
  { word: 'shoes', emoji: '👟', slot: 'feet' },
  { word: 'balloon', emoji: '🎈', slot: 'hand' },
  { word: 'flower', emoji: '🌸', slot: 'hand' },
]
export const PACK_ITEMS: { word: string; emoji: string }[] = [
  { word: 'swimsuit', emoji: '🩱' }, { word: 'shorts', emoji: '🩳' }, { word: 'dress', emoji: '👗' }, { word: 'shirt', emoji: '👕' },
  { word: 'jeans', emoji: '👖' }, { word: 'socks', emoji: '🧦' }, { word: 'shoes', emoji: '👟' }, { word: 'boots', emoji: '👢' },
  { word: 'cap', emoji: '🧢' }, { word: 'sunglasses', emoji: '🕶️' }, { word: 'jacket', emoji: '🧥' }, { word: 'scarf', emoji: '🧣' },
  { word: 'gloves', emoji: '🧤' }, { word: 'teddy', emoji: '🧸' }, { word: 'toothbrush', emoji: '🪥' }, { word: 'backpack', emoji: '🎒' },
]
export const HS = {
  wants: (w: string) => `Who wants the ${w}?`,
  has: (w: string) => `Who has the ${w}?`,
  needs: (w: string) => `Who needs the ${w}?`,
  heWants: (w: string) => `He wants the ${w}.`,
  sheWants: (w: string) => `She wants the ${w}.`,
  heHas: (w: string) => `He has the ${w}.`,
  sheHas: (w: string) => `She has the ${w}.`,
  his: (w: string) => `It goes in his suitcase.`,
  her: (w: string) => `It goes in her suitcase.`,
  whose: (w: string) => `Whose ${w} is this?`,
  itsHis: (w: string) => `It's his ${w}.`,
  itsHer: (w: string) => `It's her ${w}.`,
  he: 'He does!',
  she: 'She does!',
  heIsBoy: 'He is a boy, so we say he.',
  sheIsGirl: 'She is a girl, so we say she.',
}

// ---------------- Shopping trip ----------------
export const SHOP_ITEMS: { word: string; emoji: string }[] = [
  { word: 'milk', emoji: '🥛' }, { word: 'bread', emoji: '🍞' }, { word: 'apples', emoji: '🍎' }, { word: 'bananas', emoji: '🍌' },
  { word: 'eggs', emoji: '🥚' }, { word: 'cheese', emoji: '🧀' }, { word: 'carrots', emoji: '🥕' }, { word: 'grapes', emoji: '🍇' },
  { word: 'juice', emoji: '🧃' }, { word: 'tomatoes', emoji: '🍅' }, { word: 'strawberries', emoji: '🍓' }, { word: 'watermelon', emoji: '🍉' },
  { word: 'chicken', emoji: '🍗' }, { word: 'pasta', emoji: '🍝' }, { word: 'butter', emoji: '🧈' }, { word: 'biscuits', emoji: '🍪' },
  { word: 'ice cream', emoji: '🍦' }, { word: 'honey', emoji: '🍯' }, { word: 'potatoes', emoji: '🥔' }, { word: 'corn', emoji: '🌽' },
  { word: 'broccoli', emoji: '🥦' }, { word: 'fish', emoji: '🐟' }, { word: 'pears', emoji: '🍐' }, { word: 'oranges', emoji: '🍊' },
]
export const SHOP = {
  weNeed: 'We need',
  and: 'and',
  big: (w: string) => `the big ${w}`,
  little: (w: string) => `the little ${w}`,
  oops: 'Oops! That’s not on our list.',
  wrongSize: 'Look carefully — is it big or little?',
  full: 'We got everything! Beep, beep — time to pay!',
  peek: 'Here’s the list again.',
  remember: 'Can you remember the list?',
  look: 'Look at the list. Find everything we need.',
  listen: 'Listen carefully!',
}
