// Picture dictionary: every word the app shows is drawn with an emoji (Unicode ≤ 13 so it renders on
// Windows 10/11 and iPadOS). The word itself is what Chirpy says.
export const PIC: Record<string, string> = {
  // animals
  dog: '🐶', cat: '🐱', cow: '🐄', pig: '🐷', duck: '🦆', horse: '🐴', sheep: '🐑', chicken: '🐔', lion: '🦁', elephant: '🐘',
  monkey: '🐒', fish: '🐟', bird: '🐦', frog: '🐸', rabbit: '🐰', bear: '🐻', mouse: '🐭', tiger: '🐯', panda: '🐼', penguin: '🐧',
  bee: '🐝', bug: '🐛', snake: '🐍', snail: '🐌', turtle: '🐢', goat: '🐐', zebra: '🦓', giraffe: '🦒', fox: '🦊', wolf: '🐺',
  whale: '🐋', shark: '🦈', owl: '🦉', seal: '🦭', crab: '🦀', deer: '🦌', hippo: '🦛', gorilla: '🦍', kangaroo: '🦘', dinosaur: '🦕',
  worm: '🪱', bat: '🦇', spider: '🕷️', butterfly: '🦋', caterpillar: '🐛', octopus: '🐙', unicorn: '🦄', koala: '🐨',
  // food & drink
  apple: '🍎', banana: '🍌', cookie: '🍪', milk: '🥛', juice: '🧃', bread: '🍞', egg: '🥚', cheese: '🧀', pizza: '🍕', carrot: '🥕',
  grapes: '🍇', strawberry: '🍓', 'ice cream': '🍦', water: '💧', cake: '🎂', pie: '🥧', pear: '🍐', popcorn: '🍿', corn: '🌽', tomato: '🍅',
  sandwich: '🥪', salad: '🥗', cherry: '🍒', chocolate: '🍫', chips: '🍟', lemon: '🍋', lollipop: '🍭', peach: '🍑', orange: '🍊', honey: '🍯',
  dish: '🍲', mug: '☕', doughnut: '🍩', nut: '🥜', watermelon: '🍉', avocado: '🥑', mushroom: '🍄', tea: '🍵', soup: '🍲', rice: '🍚', pasta: '🍝',
  // toys & play
  ball: '⚽', teddy: '🧸', balloon: '🎈', kite: '🪁', train: '🚂', puzzle: '🧩', drum: '🥁', blocks: '🧱', yoyo: '🪀', robot: '🤖',
  book: '📖', crayon: '🖍️', guitar: '🎸', gift: '🎁', dice: '🎲', game: '🎮', paint: '🎨',
  // body
  eyes: '👀', nose: '👃', ear: '👂', mouth: '👄', hand: '✋', foot: '🦶', leg: '🦵', arm: '💪', tooth: '🦷', hair: '💇',
  thumb: '👍', lips: '👄', tongue: '👅', brain: '🧠', heart: '❤️',
  // clothes
  shirt: '👕', pants: '👖', shoe: '👟', hat: '👒', cap: '🧢', sock: '🧦', coat: '🧥', dress: '👗', gloves: '🧤', scarf: '🧣',
  glasses: '👓', watch: '⌚', ring: '💍', crown: '👑', jeans: '👖', vest: '🦺',
  // home
  bed: '🛏️', chair: '🪑', door: '🚪', cup: '🥤', plate: '🍽️', spoon: '🥄', fork: '🍴', knife: '🔪', bath: '🛁', toilet: '🚽',
  tv: '📺', lamp: '💡', key: '🔑', phone: '📱', clock: '⏰', soap: '🧼', toothbrush: '🪥', window: '🪟', house: '🏠', bag: '👜',
  broom: '🧹', ladder: '🪜', box: '📦', bin: '🗑️', pen: '🖊️', pencil: '✏️', scissors: '✂️', bell: '🔔', map: '🗺️', saw: '🪚',
  // vehicles
  car: '🚗', bus: '🚌', truck: '🚚', plane: '✈️', boat: '⛵', ship: '🚢', bike: '🚲', tractor: '🚜', helicopter: '🚁', rocket: '🚀',
  'fire truck': '🚒', ambulance: '🚑', 'police car': '🚓', taxi: '🚕', van: '🚐', scooter: '🛴',
  // nature & places
  sun: '☀️', moon: '🌙', star: '⭐', cloud: '☁️', rain: '🌧️', snow: '❄️', rainbow: '🌈', tree: '🌳', flower: '🌸', leaf: '🍃',
  fire: '🔥', rock: '🪨', log: '🪵', shell: '🐚', beach: '🏖️', volcano: '🌋', tent: '⛺', sea: '🌊', web: '🕸️', feather: '🪶',
  rose: '🌹', bone: '🦴', seat: '💺', card: '🃏', rope: '🪢', nail: '💅', stop: '🛑', top: '🔝', pin: '📌', gold: '🥇', cold: '🥶',
  coat2: '🧥', tub: '🛁', cub: '🐻', moo: '🐄', bow: '🎀', row: '🚣', no: '🙅', snow2: '☃️', spoon2: '🥄', mop: '🧽',
  // words with sounds in the middle (Say it!)
  puppy: '🐶', paper: '📄', hammer: '🔨', camel: '🐪', bunny: '🐰', potato: '🥔', butter: '🧈', kitten: '🐈', radio: '📻',
  pumpkin: '🎃', dragon: '🐉', dolphin: '🐬', sofa: '🛋️', sunflower: '🌻', waffle: '🧇', bicycle: '🚲', castle: '🏰',
  lizard: '🦎', present: '🎁', fishing: '🎣', seashell: '🐚', picture: '🖼️', magic: '🪄', angel: '👼', television: '📺',
  yellow: '💛', melon: '🍈', parrot: '🦜', birthday: '🎂',
  // listening pairs
  sip: '🥤', chip: '🍟', she: '👩', shock: '⚡', pork: '🥓',
  // people
  boy: '👦', girl: '👧', baby: '👶', mum: '👩', dad: '👨', nana: '👵', pop: '👴', teacher: '🧑‍🏫', doctor: '🧑‍⚕️', friend: '🧒',
  witch: '🧙', fairy: '🧚', pirate: '🏴‍☠️', king: '🤴', queen: '👸', ghost: '👻', alien: '👽', clown: '🤡',
  // numbers
  one: '1️⃣', two: '2️⃣', three: '3️⃣', four: '4️⃣', five: '5️⃣', six: '6️⃣', seven: '7️⃣', eight: '8️⃣', nine: '9️⃣', ten: '🔟', zero: '0️⃣',
  // misc
  violin: '🎻', zip: '🤐', yacht: '🛥️', jar: '🏺', vase: '🏺', jet: '🛩️', smile: '😊', sleep: '😴', skate: '⛸️',
  spoon3: '🥄', sky: '🌤️', lunch: '🍱', glove: '🧤', bridge: '🌉', cage: '🦜', jigsaw: '🧩', jelly: '🍮', jam: '🍓', yoghurt: '🥣',
}

/** Display/speak name for a dictionary key (keys like "coat2" are aliases with a different picture). */
export const wordOf = (key: string) => key.replace(/\d+$/, '')
export const pic = (key: string) => PIC[key] ?? '❓'
