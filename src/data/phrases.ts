// Everything Chirpy says. The recording script (scripts/phrases.ts) enumerates these so each one
// has a natural pre-recorded clip; anything missing falls back to the device voice.
import { wordOf } from './words'
import { STEPS, hereIs } from './soundSteps'
import { SCENES as PIC_SCENES, partsFor, sentenceFor, questionFor, answerWord, FACE_PARTS, PACK_ITEMS, HS, SHOP_ITEMS, SHOP } from './games'
import { SOUNDS, CONTRASTS, CATEGORIES, ACTIONS, FEELINGS, FEELING_STORIES, WHO, DOING, sentence, WANT, request, RHYME_SETS, CLAP_WORDS, STORIES, BOARD, ANIMAL_SOUNDS, FOLLOW_SETS, COLOURS, SHAPES, SIZE_WORDS, PLACES, PLACE_THINGS, IS_IT_WORDS } from './kids'

export const SAY = {
  hello: 'Hi! I’m Chirpy. Let’s play!',
  pick: 'What shall we play today?',
  great: ['Yay!', 'Great job!', 'You did it!', 'Good listening!', 'Super!', 'Well done!', 'Brilliant!', 'High five!'],
  tryAgain: ['Nice try! Let’s listen again.', 'Ooh, so close! Listen again.'],
  yourTurn: 'Your turn!',
  listen: 'Listen.',
  sayWithMe: 'Say it with me.',
  greatTrying: 'Great trying!',
  greatTalking: 'Super talking!',
  sticker: 'You earned a sticker!',
  allDone: 'All done! Great playing!',
  tapToHear: 'Tap a picture to hear it.',
  pickSound: 'Which sound shall we practise?',
  pickCategory: 'Pick a group of words.',
  pickStory: 'Which story shall we read?',
  whoIsIt: 'Who is it?',
  whatDoing: 'What are they doing?',
  howFeel: 'How do they feel?',
  howManyClaps: 'How many claps?',
  firstNextLast: 'What happened first? Put the pictures in order.',
  theEnd: 'The end!',
  rocket: 'Make a long sound to fly the rocket. Aaaah!',
  balloon: 'Make lots of sounds to blow up the balloon!',
  mouse: 'Can you whisper like a little mouse?',
  lion: 'Can you roar like a big lion?',
  loud: 'Wow, what a big, loud roar!',
  quiet: 'Shh! What a lovely quiet whisper.',
  heardYou: 'I heard you!',
  micHelp: 'Ask a grown-up to let me use the microphone.',
  record: 'Tap the microphone and say it.',
  playBack: 'Listen to you!',
  canYouSay: 'Can you say it?',
  makeSentence: 'Pick who, then pick what they’re doing.',
  iWant: 'What do you want?',
  feelingsIntro: 'Tap a face to hear the feeling.',
  stickersIntro: 'Look at all your stickers!',
  readyGo: 'Ready, set, go!',
  watchMe: 'Watch my mouth.',
  playTime: 'Five tries! Play time. Pop the balloons!',
  backToWork: 'Brilliant! Back to practising.',
  mirror: 'Look in the mirror. Watch your mouth!',
  getToKnow: 'Let’s meet the words first. Tap each picture.',
  letsPlay: 'Let’s play!',
  isItIntro: 'Silly Chirpy gets mixed up! Is Chirpy right? Tap yes or no.',
  yes: 'Yes!',
  no: 'No!',
}

export const TILES: Record<string, string> = {
  say: 'Say it!', listen: 'Listen and find', words: 'Word world', follow: 'Follow me', sentences: 'Make a sentence',
  picture: 'Picture talk', heshe: 'He or she?', shop: 'Shopping trip', talk: 'Talk board', isit: 'Is it?', stories: 'Story time', voice: 'Voice games', rhymes: 'Rhymes and claps', feelings: 'Feelings', stickers: 'My stickers',
}

// ---- templates ----
const an = (w: string) => (/^[aeiou]/.test(w) ? 'an' : 'a')
export const T = {
  isIt: (w: string) => `Is it ${an(w)} ${w}?`,
  notA: (w: string) => `No! It’s not ${an(w)} ${w}.`,
  soundIntro: (name: string) => `This is ${name}.`,
  sentence: (w: string) => `I can see the ${wordOf(w)}.`,
  which: (w: string) => `Which one is ${wordOf(w)}?`,
  find: (w: string) => `Find the ${wordOf(w)}.`,
  touch: (w: string) => `Touch the ${wordOf(w)}.`,
  then: (w: string) => `Then the ${wordOf(w)}.`,
  colourShape: (c: string, s: string) => `Touch the ${c} ${s}.`,
  size: (big: boolean, w: string) => `Touch the ${big ? 'big' : 'little'} ${wordOf(w)}.`,
  place: (w: string, p: string) => `Which ${w} is ${p} the box?`,
  rhymesWith: (w: string) => `Which one rhymes with ${wordOf(w)}?`,
  clap: (w: string) => `Clap it with me. ${w}!`,
  startsLike: (w: string) => `Which one starts like ${wordOf(w)}?`,
  whoFeels: (f: string) => `Who is ${f}?`,
  feels: (f: string) => `They feel ${f}.`,
  animal: (a: string, s: string) => `The ${a} says ${s}! Your turn!`,
}

/** Every phrase the app can say — used to pre-record natural narration. */
export function allPhrases(): string[] {
  const out = new Set<string>()
  const add = (s: string) => s && out.add(s)
  Object.values(SAY).forEach((v) => (Array.isArray(v) ? v.forEach(add) : add(v)))
  Object.values(TILES).forEach(add)
  for (const s of SOUNDS) {
    add(T.soundIntro(s.name))
    const st = STEPS[s.id]
    add(st.kidCue)
    st.syllables.forEach(add)
    for (const w of [...s.start, ...s.end]) add(T.startsLike(w))
    for (const w of [...s.start, ...s.end, ...st.mid]) {
      add(wordOf(w))
      add(hereIs(wordOf(w)))
      add(T.sentence(w))
    }
  }
  for (const c of CONTRASTS) {
    add(c.name)
    c.pairs.flat().forEach((w) => {
      add(wordOf(w))
      add(T.which(w))
    })
  }
  for (const c of CATEGORIES) {
    add(c.name)
    c.words.forEach((w) => {
      add(wordOf(w))
      add(T.find(w))
    })
  }
  for (const set of FOLLOW_SETS) for (const w of CATEGORIES.find((c) => c.id === set)!.words) {
    add(T.touch(w))
    add(T.then(w))
  }
  COLOURS.forEach((c) => SHAPES.forEach((s) => add(T.colourShape(c, s))))
  SIZE_WORDS.forEach((w) => [true, false].forEach((b) => add(T.size(b, w))))
  PLACE_THINGS.forEach((w) => PLACES.forEach((p) => add(T.place(w, p))))
  Object.keys(ACTIONS).forEach(add)
  Object.keys(FEELINGS).forEach((f) => {
    add(f)
    add(T.whoFeels(f))
    add(T.feels(f))
  })
  FEELING_STORIES.forEach((s) => add(s.text))
  WHO.forEach((w) => {
    add(w)
    DOING.forEach((d) => add(sentence(w, d)))
  })
  WANT.forEach((w) => {
    add(wordOf(w))
    add(request(w))
  })
  RHYME_SETS.flat().forEach((w) => {
    add(wordOf(w))
    add(T.rhymesWith(w))
  })
  CLAP_WORDS.forEach(([w]) => {
    add(w)
    add(T.clap(w))
  })
  for (const s of STORIES) {
    add(s.title)
    s.pages.forEach((p) => {
      add(p.text)
      if (p.ask) add(p.ask)
    })
  }
  BOARD.forEach((b) => add(b.word))
  ANIMAL_SOUNDS.forEach((a) => add(T.animal(a.animal, a.sound)))
  IS_IT_WORDS.forEach((w) => {
    add(T.isIt(w))
    add(T.notA(w))
    add(hereIs(w))
  })
  // Picture talk: questions, the growing sentence, and the first answer
  for (const s of PIC_SCENES)
    for (const level of [1, 2, 3]) {
      const parts = partsFor(s, level)
      add(answerWord(s, 'who'))
      parts.forEach((p) => add(questionFor(s, p)))
      for (let k = 2; k <= parts.length; k++) add(sentenceFor(s, parts.slice(0, k)))
    }
  // He or she?
  ;[HS.he, HS.she, HS.heIsBoy, HS.sheIsGirl, HS.his(''), HS.her('')].forEach(add)
  FACE_PARTS.forEach((p) => [HS.wants, HS.has, HS.heWants, HS.sheWants, HS.heHas, HS.sheHas].forEach((f) => add(f(p.word))))
  PACK_ITEMS.forEach((p) => [HS.needs, HS.whose, HS.itsHis, HS.itsHer].forEach((f) => add(f(p.word))))
  // Shopping trip
  Object.values(SHOP).forEach((v) => typeof v === 'string' && add(v))
  SHOP_ITEMS.forEach((it) => {
    add(it.word)
    add(SHOP.big(it.word))
    add(SHOP.little(it.word))
  })
  return [...out]
}
