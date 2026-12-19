// Content for the children's activities. Every word is a key in PIC (src/data/words.ts).

// ---------------- Speech sounds ----------------
export interface Sound {
  id: string
  label: string // what we show (letter/s)
  name: string // child-friendly sound name, spoken by Chirpy
  emoji: string
  cue: string // how to make it — a tip for grown-ups
  age: string // roughly when most children master it
  color: string
  start: string[]
  end: string[]
}

export const SOUNDS: Sound[] = [
  { id: 'p', label: 'p', name: 'the popping sound', emoji: '🍿', cue: 'Press your lips together, then let a puff of air pop out — no voice. Hold a tissue in front: it should flutter.', age: 'by about 3', color: '#ff6b6b', start: ['pig', 'pie', 'pear', 'popcorn', 'panda', 'pizza', 'penguin', 'pen', 'peach'], end: ['cup', 'map', 'sheep', 'soap', 'rope'] },
  { id: 'b', label: 'b', name: 'the bubble sound', emoji: '🎈', cue: 'Lips together and pop, with your voice switched on — put your hand on your throat to feel the buzz.', age: 'by about 3', color: '#3a86ff', start: ['ball', 'bee', 'bus', 'banana', 'bear', 'bed', 'boat', 'book', 'bone', 'box'], end: ['web', 'crab', 'tub', 'cub'] },
  { id: 'm', label: 'm', name: 'the yummy sound', emoji: '😋', cue: 'Close your lips and hum through your nose: mmm. Rub your tummy — "mmm, yummy!"', age: 'by about 3', color: '#f15bb5', start: ['moon', 'mouse', 'milk', 'monkey', 'map', 'mushroom', 'mum'], end: ['drum', 'broom', 'arm', 'thumb', 'ice cream'] },
  { id: 'n', label: 'n', name: 'the humming nose sound', emoji: '👃', cue: 'Tongue tip up behind your top teeth, then hum through your nose: nnn.', age: 'by about 3', color: '#8338ec', start: ['nose', 'nut', 'nine', 'nail', 'nana'], end: ['sun', 'moon', 'bone', 'lion', 'pen', 'train', 'spoon', 'crown', 'ten'] },
  { id: 'h', label: 'h', name: 'the puppy panting sound', emoji: '🐶', cue: 'Open your mouth and breathe out like a tired puppy: h-h-h. Hold a hand in front to feel the air.', age: 'by about 3', color: '#fb8500', start: ['hat', 'horse', 'house', 'heart', 'hand', 'honey', 'hippo', 'helicopter'], end: [] },
  { id: 'w', label: 'w', name: 'the kissy sound', emoji: '😗', cue: 'Round your lips like you’re about to give a kiss, then open them as you say the word.', age: 'by about 3', color: '#06d6a0', start: ['watch', 'web', 'window', 'worm', 'whale', 'wolf', 'witch', 'water'], end: [] },
  { id: 't', label: 't', name: 'the ticking clock sound', emoji: '⏰', cue: 'Tap your tongue tip on the bumpy spot just behind your top teeth: t-t-t, like a clock.', age: 'by about 3½', color: '#ef476f', start: ['tea', 'tiger', 'tooth', 'tent', 'turtle', 'taxi', 'tomato', 'two', 'teddy'], end: ['cat', 'hat', 'boat', 'kite', 'bat', 'goat', 'coat', 'robot', 'carrot'] },
  { id: 'd', label: 'd', name: 'the drum sound', emoji: '🥁', cue: 'Same tongue tap as t, but with your voice on: d-d-d, like a drum.', age: 'by about 3½', color: '#118ab2', start: ['dog', 'duck', 'door', 'dinosaur', 'doughnut', 'dice', 'deer', 'dad'], end: ['bed', 'bread', 'bird', 'card', 'salad'] },
  { id: 'k', label: 'k', name: 'the coughing sound', emoji: '🤧', cue: 'Lift the BACK of your tongue — keep the tip down behind your bottom teeth (a finger or spoon can gently hold the tip down).', age: 'by about 4', color: '#ffbe0b', start: ['car', 'cat', 'cake', 'cow', 'key', 'kite', 'cookie', 'corn', 'kangaroo', 'cup', 'coat'], end: ['duck', 'book', 'sock', 'cake', 'rock', 'bike', 'clock'] },
  { id: 'g', label: 'g', name: 'the gulping sound', emoji: '🥤', cue: 'Like k but with your voice on — the back of the tongue lifts, the tip stays down.', age: 'by about 4', color: '#2ec4b6', start: ['goat', 'girl', 'gift', 'gorilla', 'guitar', 'game', 'ghost', 'gold'], end: ['dog', 'pig', 'bug', 'egg', 'frog', 'bag', 'log'] },
  { id: 'f', label: 'f', name: 'the angry cat sound', emoji: '😾', cue: 'Rest your top teeth gently on your bottom lip and blow: fff — like a cross cat.', age: 'by about 4', color: '#e76f51', start: ['fish', 'fox', 'foot', 'fire', 'fork', 'feather', 'five', 'four', 'phone'], end: ['leaf', 'knife', 'giraffe'] },
  { id: 'y', label: 'y', name: 'the yes sound', emoji: '👍', cue: 'Smile, keep your tongue tip down and glide into the word: "y-es".', age: 'by about 4', color: '#ffd166', start: ['yoyo', 'yacht', 'yoghurt'], end: [] },
  { id: 's', label: 's', name: 'the snake sound', emoji: '🐍', cue: 'Teeth together, smile, tongue tip tucked behind the teeth — blow a thin stream of air: sss, like a snake.', age: 'by about 5', color: '#7cb518', start: ['sun', 'sock', 'soap', 'sandwich', 'seal', 'saw', 'six', 'salad', 'sea', 'seven'], end: ['bus', 'house', 'horse', 'mouse', 'dice', 'juice', 'rice'] },
  { id: 'z', label: 'z', name: 'the buzzing bee sound', emoji: '🐝', cue: 'Like the snake sound, but with your voice on: zzz, like a bee.', age: 'by about 5', color: '#f4a261', start: ['zebra', 'zip', 'zero'], end: ['nose', 'rose', 'cheese', 'eyes', 'glasses'] },
  { id: 'sh', label: 'sh', name: 'the quiet sound', emoji: '🤫', cue: 'Push your lips forward like a kiss, teeth close together, and blow: shhh — like telling a baby to be quiet.', age: 'by about 5', color: '#9b5de5', start: ['shoe', 'sheep', 'ship', 'shark', 'shell', 'shirt'], end: ['fish', 'toothbrush'] },
  { id: 'ch', label: 'ch', name: 'the choo-choo train sound', emoji: '🚂', cue: 'Start with t, then go straight into shh: ch-ch-ch, like a train.', age: 'by about 5', color: '#00bbf9', start: ['chair', 'cheese', 'chicken', 'cherry', 'chocolate', 'chips'], end: ['watch', 'beach', 'peach', 'sandwich', 'lunch'] },
  { id: 'j', label: 'j', name: 'the jumping sound', emoji: '🦘', cue: 'Like ch, but with your voice on.', age: 'by about 5', color: '#f15bb5', start: ['juice', 'jeans', 'jelly', 'jam', 'jet', 'giraffe', 'jigsaw'], end: ['orange', 'bridge', 'cage'] },
  { id: 'v', label: 'v', name: 'the vroom sound', emoji: '🏎️', cue: 'Top teeth gently on your bottom lip, blow with your voice on: vvv — like a racing car.', age: 'by about 5', color: '#3a86ff', start: ['van', 'vase', 'violin', 'volcano', 'vest'], end: ['five', 'glove'] },
  { id: 'l', label: 'l', name: 'the singing sound', emoji: '🎵', cue: 'Lift your tongue tip to the bumpy spot behind your top teeth and sing: la-la-la. Keep the tip up!', age: 'by about 5', color: '#06d6a0', start: ['lion', 'leaf', 'lemon', 'lamp', 'lollipop', 'ladder', 'log', 'lips'], end: ['ball', 'bell', 'owl', 'snail', 'pencil', 'seal', 'girl'] },
  { id: 'sblend', label: 'sp st sn', name: 'the sliding snake sound', emoji: '⭐', cue: 'Hold the snake sound, then slide into the next sound: “sss-nake”, “sss-tar”. Make the snake sound a bit longer at first.', age: 'by about 5', color: '#ffbe0b', start: ['spoon', 'star', 'snake', 'snail', 'sleep', 'smile', 'skate', 'scarf', 'spider', 'snow'], end: [] },
  { id: 'r', label: 'r', name: 'the growly lion sound', emoji: '🦁', cue: 'Round your lips a little and pull your tongue back so its sides touch your back teeth — then growl: rrr. Usually one of the last sounds learned.', age: 'by about 6–7', color: '#ef476f', start: ['rabbit', 'rainbow', 'rocket', 'ring', 'robot', 'rose', 'rain', 'rock', 'rope'], end: [] },
  { id: 'th', label: 'th', name: 'the windy tongue sound', emoji: '👅', cue: 'Let your tongue tip peek out between your teeth and blow gently. Often one of the last sounds learned.', age: 'by about 6–7', color: '#8338ec', start: ['thumb', 'three'], end: ['tooth', 'mouth', 'bath'] },
]

// ---------------- Listening: pairs that differ by one sound ----------------
export interface Contrast {
  id: string
  name: string
  emoji: string
  tip: string // for grown-ups
  pairs: [string, string][]
}
export const CONTRASTS: Contrast[] = [
  { id: 'end', name: 'Sounds at the end', emoji: '🔚', tip: 'For children who leave sounds off the ends of words (“boa” for “boat”). Hearing that the end sound changes the meaning is the first step.', pairs: [['moo', 'moon'], ['bow', 'boat'], ['car', 'card'], ['sea', 'seat'], ['row', 'rope']] },
  { id: 'snake', name: 'Snake at the start', emoji: '🐍', tip: 'For children who drop the s in s-clusters (“nail” for “snail”). Stretch the s when you model it: “sss-nail”.', pairs: [['nail', 'snail'], ['no', 'snow2'], ['top', 'stop']] },
  { id: 'voice', name: 'Quiet or buzzy', emoji: '🐝', tip: 'Pairs that differ only by voicing (p/b, t/d, k/g). Let your child feel your throat buzz on the buzzy one.', pairs: [['pear', 'bear'], ['coat', 'goat'], ['pin', 'bin'], ['cold', 'gold']] },
  { id: 'frontback', name: 'Front or back', emoji: '👅', tip: 'For children who say t/d instead of k/g (“tea” for “key”). The tongue tip works for t; the back of the tongue works for k.', pairs: [['tea', 'key'], ['tub', 'cub']] },
  { id: 'fp', name: 'Bunny teeth or pop', emoji: '🐰', tip: 'For children who say p or b instead of f (“pish” for “fish”). The f sound is long and windy (bunny teeth on the lip); p and b are short pops.', pairs: [['fox', 'box'], ['phone', 'bone'], ['fork', 'pork']] },
  { id: 'ssh', name: 'Snake, train or quiet', emoji: '🐍', tip: 'For children whose s sounds like sh or ch (“chun” for “sun”). The snake sound s is made with a smile and teeth together; sh and ch push the lips out.', pairs: [['sip', 'ship'], ['sip', 'chip'], ['sea', 'she']] },
  { id: 'stopping', name: 'Long or short sounds', emoji: '💨', tip: 'For children who swap long, windy sounds (s, f) for short, popping ones (t, b). Long sounds can be stretched; short ones can’t.', pairs: [['sea', 'tea'], ['fox', 'box']] },
]

// ---------------- Vocabulary ----------------
export interface Category {
  id: string
  name: string
  emoji: string
  color: string
  words: string[]
}
export const CATEGORIES: Category[] = [
  { id: 'animals', name: 'Animals', emoji: '🦁', color: '#ffbe0b', words: ['dog', 'cat', 'cow', 'pig', 'duck', 'horse', 'sheep', 'chicken', 'lion', 'elephant', 'monkey', 'fish', 'bird', 'frog', 'rabbit', 'bear', 'koala', 'kangaroo'] },
  { id: 'food', name: 'Food', emoji: '🍎', color: '#ff6b6b', words: ['apple', 'banana', 'cookie', 'milk', 'juice', 'bread', 'egg', 'cheese', 'pizza', 'carrot', 'grapes', 'strawberry', 'ice cream', 'water', 'cake', 'watermelon'] },
  { id: 'toys', name: 'Toys', emoji: '🧸', color: '#9b5de5', words: ['ball', 'teddy', 'balloon', 'kite', 'train', 'puzzle', 'drum', 'blocks', 'yoyo', 'robot', 'book', 'crayon', 'guitar', 'gift'] },
  { id: 'body', name: 'My body', emoji: '👃', color: '#f15bb5', words: ['eyes', 'nose', 'ear', 'mouth', 'hand', 'foot', 'leg', 'arm', 'tooth', 'hair', 'tongue', 'thumb'] },
  { id: 'clothes', name: 'Clothes', emoji: '👕', color: '#00bbf9', words: ['shirt', 'pants', 'shoe', 'hat', 'cap', 'sock', 'coat', 'dress', 'gloves', 'scarf', 'glasses', 'watch'] },
  { id: 'home', name: 'At home', emoji: '🏠', color: '#06d6a0', words: ['bed', 'chair', 'door', 'cup', 'plate', 'spoon', 'fork', 'bath', 'toilet', 'tv', 'lamp', 'key', 'phone', 'clock', 'soap', 'toothbrush'] },
  { id: 'vehicles', name: 'Things that go', emoji: '🚗', color: '#3a86ff', words: ['car', 'bus', 'truck', 'plane', 'boat', 'train', 'bike', 'tractor', 'helicopter', 'rocket', 'fire truck', 'ambulance', 'police car', 'scooter'] },
  { id: 'outside', name: 'Outside', emoji: '🌈', color: '#7cb518', words: ['sun', 'moon', 'star', 'cloud', 'rain', 'snow', 'rainbow', 'tree', 'flower', 'leaf', 'rock', 'beach', 'shell', 'sea'] },
]

/** Action words, shown with a picture and practised as “-ing” words. */
export const ACTIONS: Record<string, string> = {
  running: '🏃', jumping: '🤸', sleeping: '😴', eating: '😋', drinking: '🥤', swimming: '🏊', dancing: '💃', singing: '🎤',
  reading: '📖', crying: '😭', laughing: '😂', waving: '👋', climbing: '🧗', riding: '🚴', drawing: '🖍️', washing: '🧼',
  hugging: '🤗', clapping: '👏', walking: '🚶', flying: '🕊️', cooking: '🧑‍🍳', brushing: '🪥', kicking: '⚽', sitting: '🪑',
}

export const FEELINGS: Record<string, string> = {
  happy: '😀', sad: '😢', angry: '😠', scared: '😨', tired: '😴', surprised: '😮', worried: '😟', excited: '🤩', calm: '😌',
}
/** Little situations for “How does she feel?” */
export const FEELING_STORIES: { scene: string[]; text: string; feeling: string }[] = [
  { scene: ['birthday', 'gift'], text: 'It’s her birthday party!', feeling: 'happy' },
  { scene: ['ice cream', 'fall'], text: 'Oh no, his ice cream fell on the ground.', feeling: 'sad' },
  { scene: ['dog', 'tower', 'fall'], text: 'The dog knocked over her block tower.', feeling: 'angry' },
  { scene: ['thunderstorm'], text: 'There’s a loud thunderstorm.', feeling: 'scared' },
  { scene: ['moon', 'bed'], text: 'It’s late at night and he played all day.', feeling: 'tired' },
  { scene: ['gift', 'question'], text: 'She opens a present she didn’t expect.', feeling: 'surprised' },
  { scene: ['fun park'], text: 'They are going to the fun park today!', feeling: 'excited' },
  { scene: ['swimming pool'], text: 'He is about to jump in the deep pool for the first time.', feeling: 'worried' },
]

// ---------------- Sentences ----------------
export const WHO = ['boy', 'girl', 'baby', 'dog', 'cat', 'mum', 'dad', 'bird']
export const DOING = ['running', 'jumping', 'sleeping', 'eating', 'drinking', 'dancing', 'swimming', 'crying', 'laughing', 'reading', 'singing', 'flying']
export const sentence = (who: string, doing: string) => `The ${who} is ${doing}.`
export const WANT = ['ball', 'teddy', 'balloon', 'kite', 'book', 'drum', 'train', 'blocks', 'apple', 'banana', 'cookie', 'milk', 'juice', 'cheese', 'ice cream', 'water']
export const request = (w: string) => `I want the ${w}, please.`

// ---------------- Rhymes, claps, first sounds ----------------
export const RHYME_SETS: string[][] = [
  ['cat', 'hat', 'bat'], ['dog', 'frog', 'log'], ['bee', 'tree', 'key', 'three', 'sea'], ['cake', 'snake'], ['moon', 'spoon'],
  ['bear', 'pear', 'chair'], ['mouse', 'house'], ['goat', 'boat', 'coat'], ['sock', 'clock', 'rock'], ['fox', 'box'],
  ['nose', 'rose'], ['bell', 'shell'], ['king', 'ring'], ['bed', 'bread'], ['star', 'car'], ['fish', 'dish'], ['bug', 'mug'],
]
export const CLAP_WORDS: [string, string[]][] = [
  ['cat', ['cat']], ['dog', ['dog']], ['sun', ['sun']], ['fish', ['fish']], ['ball', ['ball']],
  ['monkey', ['mon', 'key']], ['rabbit', ['rab', 'bit']], ['pizza', ['piz', 'za']], ['apple', ['ap', 'ple']], ['rocket', ['rock', 'et']], ['penguin', ['pen', 'guin']], ['teddy', ['ted', 'dy']],
  ['banana', ['ba', 'na', 'na']], ['elephant', ['el', 'e', 'phant']], ['dinosaur', ['di', 'no', 'saur']], ['butterfly', ['but', 'ter', 'fly']], ['tomato', ['to', 'ma', 'to']], ['kangaroo', ['kan', 'ga', 'roo']], ['octopus', ['oc', 'to', 'pus']],
  ['caterpillar', ['cat', 'er', 'pil', 'lar']], ['watermelon', ['wa', 'ter', 'mel', 'on']], ['helicopter', ['hel', 'i', 'cop', 'ter']], ['avocado', ['av', 'o', 'ca', 'do']],
]

// ---------------- Stories ----------------
export interface StoryPage {
  scene: string[] // picture keys, main thing first
  bg: string
  text: string
  ask?: string // a question for the child
  tip?: string // a dialogic-reading prompt idea for the grown-up
}
export interface Story {
  id: string
  title: string
  cover: string
  color: string
  pages: StoryPage[]
  order: number[] // three page indexes for the "first, next, last" game
}
export const STORIES: Story[] = [
  {
    id: 'spot', title: 'Spot’s Busy Day', cover: '🐶', color: '#ffbe0b', order: [0, 3, 5],
    pages: [
      { scene: ['dog', 'bed'], bg: '#fff3cc', text: 'This is Spot. Spot is sleeping in his bed.', ask: 'What is Spot doing?', tip: 'Point and wait. If your child says “dog”, add a word: “Sleepy dog!”' },
      { scene: ['sun', 'dog', 'yawn'], bg: '#ffe8b3', text: 'The sun comes up. Spot wakes up and stretches. Yawn!', ask: 'Can you yawn like Spot?', tip: 'Act it out together — actions help words stick.' },
      { scene: ['dog', 'bone', 'bowl'], bg: '#ffe0e0', text: 'Spot is hungry. Crunch, crunch! He eats his breakfast.', ask: 'What does Spot eat?', tip: 'Recall question: “What did Spot eat?”' },
      { scene: ['dog', 'ball', 'tree'], bg: '#d9f6f3', text: 'Spot runs outside to play with his ball. Kick!', ask: 'What does Spot play with?', tip: 'Open question: “What else could Spot play with?”' },
      { scene: ['dog', 'puddle', 'dirty'], bg: '#e1ecff', text: 'Splash! Spot jumps in a muddy puddle. Spot is so dirty!', ask: 'Uh oh! What happened?', tip: 'Distancing: “Have you ever jumped in a puddle?”' },
      { scene: ['dog', 'bath', 'soap'], bg: '#ece8ff', text: 'Time for a bath. Scrub, scrub! Now Spot is clean. Good night, Spot!', ask: 'How does Spot feel now?', tip: 'Feelings talk: “Spot is happy and clean!”' },
    ],
  },
  {
    id: 'teddy', title: 'Where Is Teddy?', cover: '🧸', color: '#9b5de5', order: [0, 2, 5],
    pages: [
      { scene: ['girl', 'look for', 'teddy'], bg: '#fde4f3', text: 'Mia can’t find her teddy. Where is Teddy?', ask: 'Where could Teddy be?', tip: 'Wait for a guess. Any guess is a great turn!' },
      { scene: ['bed', 'under', 'sock'], bg: '#ece8ff', text: 'Is Teddy under the bed? No! Just a sock.', ask: 'Is Teddy under the bed?', tip: 'Stress the little words: “UNDER the bed.”' },
      { scene: ['box', 'blocks'], bg: '#fff3cc', text: 'Is Teddy in the box? No! Just some blocks.', ask: 'Is Teddy in the box?', tip: 'Let your child “answer” with a head shake or “no”.' },
      { scene: ['door', 'behind', 'cat'], bg: '#d9f6f3', text: 'Is Teddy behind the door? No! It’s the cat. Meow!', ask: 'Who is behind the door?', tip: 'Make the cat sound together — sounds count as talking.' },
      { scene: ['bath', 'teddy'], bg: '#e1ecff', text: 'Is Teddy in the bath? Yes! There he is!', ask: 'Where was Teddy?', tip: 'Celebrate and repeat: “IN the bath!”' },
      { scene: ['girl', 'act:hugging', 'teddy'], bg: '#fde4f3', text: 'Mia gives Teddy a big hug. Found you, Teddy!', ask: 'Can you give a big hug?', tip: 'Retell together: “First under the bed, then…”' },
    ],
  },
  {
    id: 'seed', title: 'The Little Seed', cover: '🌱', color: '#7cb518', order: [0, 2, 4],
    pages: [
      { scene: ['seed', 'soil'], bg: '#f3ead8', text: 'A little seed goes into the soil.', ask: 'What is this?', tip: 'Name it, then wait: “A seed!”' },
      { scene: ['rain', 'seed'], bg: '#e1ecff', text: 'Drip, drop. The rain gives the seed a drink.', ask: 'What is falling down?', tip: 'Sound words are great first words: “drip, drop!”' },
      { scene: ['sun', 'sprout'], bg: '#fff3cc', text: 'The sun shines. A tiny green shoot pops up!', ask: 'What do plants need?', tip: 'Wh-question: “What helps the seed grow?”' },
      { scene: ['plant', 'grow'], bg: '#d9f6f3', text: 'It grows taller, and taller, and taller.', ask: 'Can you grow tall like the plant?', tip: 'Stretch up together and say “taller!”' },
      { scene: ['sunflower', 'bee'], bg: '#fff3cc', text: 'Now it’s a big sunflower. A bee comes to say hello. Buzz!', ask: 'Who came to visit?', tip: 'Recall: “What was it at the start?”' },
    ],
  },
  {
    id: 'party', title: 'Happy Birthday, Leo!', cover: '🎂', color: '#ff6b6b', order: [1, 3, 4],
    pages: [
      { scene: ['boy', 'balloon', 'party'], bg: '#ffe5e5', text: 'Today is Leo’s birthday. He is so excited!', ask: 'How does Leo feel?', tip: 'Feeling words: show an excited face together.' },
      { scene: ['friend', 'gift'], bg: '#fde4f3', text: 'Knock, knock! His friends come to the party with presents.', ask: 'What did his friends bring?', tip: 'Wait at the door: let your child say “knock, knock!”' },
      { scene: ['gift', 'train', 'feel:surprised'], bg: '#e1ecff', text: 'Leo opens a present. Wow, a train! Choo choo!', ask: 'What is inside the present?', tip: 'Expand: if they say “train”, say “a red train!”' },
      { scene: ['cake', 'candle', 'act:singing'], bg: '#fff3cc', text: 'Everyone sings Happy Birthday. Leo blows out the candles. Whoosh!', ask: 'Can you blow out the candles?', tip: 'Sing together — songs are wonderful for talking.' },
      { scene: ['boy', 'cake', 'act:eating'], bg: '#d9f6f3', text: 'Yum! Everyone eats a piece of cake. Thank you for coming!', ask: 'What do we say to friends?', tip: 'Practise “thank you” and “bye-bye”.' },
    ],
  },
]

// ---------------- Talk board (AAC core words) ----------------
export type BoardKind = 'people' | 'actions' | 'describe' | 'social' | 'little'
export const BOARD_COLOURS: Record<BoardKind, string> = { people: '#ffe8a3', actions: '#c9f0c4', describe: '#cfe2ff', social: '#ffd6e8', little: '#e6dcff' }
export const BOARD: { word: string; emoji: string; kind: BoardKind }[] = [
  { word: 'I', emoji: '🙋', kind: 'people' }, { word: 'you', emoji: '👉', kind: 'people' }, { word: 'mum', emoji: '👩', kind: 'people' }, { word: 'dad', emoji: '👨', kind: 'people' },
  { word: 'want', emoji: '🤲', kind: 'actions' }, { word: 'go', emoji: '🏃', kind: 'actions' }, { word: 'stop', emoji: '✋', kind: 'actions' }, { word: 'play', emoji: '🧸', kind: 'actions' },
  { word: 'eat', emoji: '😋', kind: 'actions' }, { word: 'drink', emoji: '🥤', kind: 'actions' }, { word: 'look', emoji: '👀', kind: 'actions' }, { word: 'help', emoji: '🙏', kind: 'actions' },
  { word: 'like', emoji: '❤️', kind: 'actions' }, { word: 'open', emoji: '📂', kind: 'actions' }, { word: 'come', emoji: '👐', kind: 'actions' }, { word: 'sleep', emoji: '😴', kind: 'actions' },
  { word: 'more', emoji: '➕', kind: 'describe' }, { word: 'all done', emoji: '✅', kind: 'describe' }, { word: 'big', emoji: '🐘', kind: 'describe' }, { word: 'little', emoji: '🐭', kind: 'describe' },
  { word: 'hot', emoji: '🔥', kind: 'describe' }, { word: 'cold', emoji: '🧊', kind: 'describe' }, { word: 'again', emoji: '🔁', kind: 'describe' }, { word: 'fast', emoji: '⚡', kind: 'describe' },
  { word: 'in', emoji: '📥', kind: 'little' }, { word: 'on', emoji: '🔛', kind: 'little' }, { word: 'up', emoji: '⬆️', kind: 'little' }, { word: 'down', emoji: '⬇️', kind: 'little' },
  { word: 'yes', emoji: '👍', kind: 'social' }, { word: 'no', emoji: '👎', kind: 'social' }, { word: 'please', emoji: '🙏', kind: 'social' }, { word: 'thank you', emoji: '💐', kind: 'social' },
  { word: 'hello', emoji: '👋', kind: 'social' }, { word: 'bye', emoji: '🙌', kind: 'social' }, { word: 'my turn', emoji: '☝️', kind: 'social' }, { word: 'your turn', emoji: '👈', kind: 'social' },
]
/** Folders of nouns on the board */
export const BOARD_FOLDERS = ['food', 'toys', 'animals', 'home', 'body'] as const

// ---------------- Voice games ----------------
export const ANIMAL_SOUNDS: { animal: string; sound: string }[] = [
  { animal: 'cow', sound: 'moo' }, { animal: 'sheep', sound: 'baa' }, { animal: 'dog', sound: 'woof woof' }, { animal: 'cat', sound: 'meow' },
  { animal: 'duck', sound: 'quack quack' }, { animal: 'snake', sound: 'hiss' }, { animal: 'bee', sound: 'buzz' }, { animal: 'lion', sound: 'roar' },
  { animal: 'owl', sound: 'hoo hoo' }, { animal: 'pig', sound: 'oink oink' }, { animal: 'mouse', sound: 'squeak' }, { animal: 'chicken', sound: 'cluck cluck' },
]

// ---------------- Following directions ----------------
export const FOLLOW_SETS = ['animals', 'food', 'toys', 'home'] as const
export const COLOURS = ['red', 'blue', 'yellow', 'green'] as const
export const SHAPES = ['circle', 'square', 'star', 'heart'] as const
export const SIZE_WORDS = ['dog', 'cat', 'bear', 'duck', 'fish', 'ball', 'car', 'apple'] as const
export const PLACES = ['in', 'on', 'under', 'next to'] as const
export const PLACE_THINGS = ['cat', 'dog', 'bear', 'duck', 'mouse', 'rabbit'] as const

/** “Is it?” — yes/no questions and “not” (negation). Words chosen because they already have a picture and a
 *  “Here is a …” clip, which the game reuses for the answer. */
export const IS_IT_WORDS = ['cat', 'dog', 'pig', 'cow', 'duck', 'horse', 'fish', 'bird', 'frog', 'bear', 'lion', 'monkey', 'apple', 'banana', 'cake', 'egg', 'pizza', 'ball', 'car', 'bus', 'boat', 'train', 'hat', 'shoe']
