// Content for grown-ups. Written in our own words, drawing on publicly described, research-supported
// parent-implemented approaches (e.g. The Hanen Centre's parent programs, dialogic reading, AAC research,
// Speech Pathology Australia guidance). Chirp is not affiliated with or endorsed by any of these organisations.

export interface Strategy {
  id: string
  title: string
  emoji: string
  group: 'Connect' | 'Respond & model' | 'Create chances' | 'Language skills' | 'Books & songs' | 'Speech sounds' | 'Special situations'
  what: string
  why: string
  tryIt: string[]
  example: [string, string][] // [speaker, line]
  learnMore?: { label: string; url: string }
}

export const STRATEGIES: Strategy[] = [
  {
    id: 'face', title: 'Get face to face', emoji: '👀', group: 'Connect',
    what: 'Get down to your child’s eye level — sit on the floor, kneel, or lie on your tummy next to them.',
    why: 'Your child can see your face, your expressions and how your mouth moves. Connection comes first: children talk most when they feel close to you.',
    tryIt: ['During play, sit opposite your child instead of beside them.', 'At meals, sit across the table.', 'Hold a toy near your face so they look up at you.'],
    example: [['You', '(kneels down, holds the bubbles near your face) Ready…?'], ['Child', '(looks at you, smiles)'], ['You', 'Pop!']],
  },
  {
    id: 'owl', title: 'Observe, wait and listen', emoji: '🦉', group: 'Connect',
    what: 'Watch what your child is interested in, then wait — quietly, without talking — and listen for their message. The Hanen Centre calls this OWL.',
    why: 'Adults fill silences fast. Children with speech difficulties often need longer to start a turn. Waiting gives them the chance to communicate first, so you have something to respond to.',
    tryIt: ['Count slowly to 10 in your head before you speak.', 'Lean in and look expectant (eyebrows up, a smile).', 'Treat any sound, look, point or gesture as a turn.'],
    example: [['Child', '(looking at the jar of biscuits)'], ['You', '(waits… 5, 6, 7…)'], ['Child', '“Bi!”'], ['You', '“Biscuit! You want a biscuit.”']],
    learnMore: { label: 'Hanen: waiting and your child’s communication', url: 'https://hanen.org/information-tips/waiting-the-key-to-supporting-your-childs-communication' },
  },
  {
    id: 'lead', title: 'Follow your child’s lead', emoji: '🧭', group: 'Connect',
    what: 'Let your child choose the activity, then join in and talk about what they’re focused on.',
    why: 'Children learn words best when the words match what they are already paying attention to — they don’t have to switch focus to learn.',
    tryIt: ['If they’re lining up cars, add a car to the line and say “my car… beep beep!”', 'Resist redirecting to “learning” toys.', 'Be a playmate, not a teacher.'],
    example: [['Child', '(pushing a train)'], ['You', '(pushes another train) “Choo choo! Fast train!”']],
    learnMore: { label: 'Hanen: children who lead get the language they need', url: 'https://www.hanen.org/information-tips/children-who-lead-get-the-language-they-need' },
  },
  {
    id: 'imitate', title: 'Copy their sounds and actions', emoji: '🪞', group: 'Connect',
    what: 'Imitate what your child does and says — their sounds, words, faces and actions.',
    why: 'Copying shows you are listening and that what they did matters. It often starts a back-and-forth game, which is the heart of conversation.',
    tryIt: ['If they bang a spoon, bang yours. Then wait — they may do it again.', 'If they say “ba!”, say “ba!” back with a big smile.', 'Then add something new: “ba-ba-ball!”'],
    example: [['Child', '“Brrrm!”'], ['You', '“Brrrm!” (waits)'], ['Child', '“Brrrm brrrm!”'], ['You', '“Brrrm brrrm — the car goes!”']],
  },
  {
    id: 'comment', title: 'Comment more, question less', emoji: '💬', group: 'Respond & model',
    what: 'Swap test questions (“What’s this? What colour?”) for comments about what’s happening (“You found a big red truck!”).',
    why: 'Questions can feel like a test and often end the conversation. Comments give your child words to learn and leave space for them to join in.',
    tryIt: ['Aim for several comments for every question.', 'Describe what your child is doing (“You’re pouring the water”).', 'When you do ask, ask real questions you don’t know the answer to.'],
    example: [['Instead of', '“What’s that? What does the cow say?”'], ['Try', '“A cow! Moooo. The cow is eating grass.” (then wait)']],
  },
  {
    id: 'expand', title: 'Add a word', emoji: '➕', group: 'Respond & model',
    what: 'Repeat what your child says, and add one or two words. If they use one word, use two or three. If they use three, use four or five.',
    why: 'Expanding shows them the very next step in language, using their own idea. It’s one of the best-supported things parents can do at home.',
    tryIt: ['Child: “dog”. You: “big dog!” or “dog running!”', 'Child: “car go”. You: “the car goes fast!”', 'Keep it natural — no need for them to repeat it.'],
    example: [['Child', '“Juice.”'], ['You', '“More juice. You want more juice!”']],
  },
  {
    id: 'recast', title: 'Say it back the right way', emoji: '🔁', group: 'Respond & model',
    what: 'When your child says a word or sentence incorrectly, say it back correctly — without telling them it was wrong and without asking them to repeat it.',
    why: 'They hear the correct model straight after their own try, which is how children learn, while their confidence stays high. Saying “No, say it properly” can make talking feel risky.',
    tryIt: ['Child: “Look, a tat!” You: “Yes, a Cat! A fluffy cat.” (stress the sound gently)', 'Child: “Him goed.” You: “He went! He went outside.”', 'Respond to WHAT they said first, then model HOW.'],
    example: [['Child', '“I want a tootie.”'], ['You', '“A Cookie! Here’s your cookie.”']],
  },
  {
    id: 'stand-out', title: 'Make important words stand out', emoji: '🔦', group: 'Respond & model',
    what: 'Use short, simple sentences, stress the key word, slow down a little, and show what the word means with a gesture or object. Repeat key words several times. (Hanen’s “Four S’s”: Say less, Stress, Go slow, Show.)',
    why: 'Clear, repeated, highlighted words are much easier for a child to notice, understand and eventually say.',
    tryIt: ['“The BALL. Roll the ball. Bye-bye, ball!”', 'Point to or hold up the thing you are naming.', 'Pause after the key word.', 'Match your sentences to theirs: about as long as your child’s, or just a little longer.'],
    example: [['Instead of', '“Can you go and get your shoes from the hallway because we need to leave?”'], ['Try', '“SHOES. Get your shoes.” (point) “Shoes on!”']],
    learnMore: { label: 'Hanen: make words stand out', url: 'https://hanen.org/information-tips/make-words-stand-out-with-the-four-ss' },
  },
  {
    id: 'talk-along', title: 'Talk about what you’re both doing', emoji: '🎙️', group: 'Respond & model',
    what: 'Describe what you are doing (“I’m cutting the apple”) and what your child is doing (“You’re jumping!”) in simple words.',
    why: 'Your child hears words at the exact moment they see what the words mean — without any pressure to answer.',
    tryIt: ['Narrate everyday jobs: cooking, folding washing, shopping.', 'Use the same words often across the day.', 'Leave pauses in case they want to join in.'],
    example: [['You', '“Wash, wash, wash. Wash your hands. Bubbles! Rinse… all clean!”']],
  },
  {
    id: 'choices', title: 'Offer choices', emoji: '🍎', group: 'Create chances',
    what: 'Hold up two options and name them: “Apple or banana?”',
    why: 'Choices give your child a reason to communicate and give them the words they need right then. They can point at first; you then say the word.',
    tryIt: ['Offer the one you think they want last — children often repeat the last word.', 'Accept a point or reach, then model: “Banana!”', 'Use choices at snack time, dressing and play.', 'For a child using short sentences, make the choices a little longer: “The cup with spots, or the cup with stripes?”'],
    example: [['You', '“Blue cup or red cup?” (holds both up)'], ['Child', '(reaches for red) “Ed!”'], ['You', '“Red cup! Here’s your red cup.”']],
  },
  {
    id: 'temptations', title: 'Set up reasons to talk', emoji: '🎁', group: 'Create chances',
    what: 'Create small, fun “problems” that invite your child to communicate — then wait.',
    why: 'If everything is always within reach, children don’t need to ask. A little gap gives them a reason to send a message.',
    tryIt: ['Put a favourite toy in sight but out of reach.', 'Give a little bit at a time (a few blocks, a little snack) so they ask for more.', 'Use a container they can’t open.', 'Do something silly — put a sock on your hand — and wait.', 'Ask for things yourself so they hear how: “Can I have the big block?”, “Can you help me?”', 'Turn their “that one!” into a request: “The red cup, please?”'],
    example: [['You', '(gives two blocks, keeps the rest, waits)'], ['Child', '“More!”'], ['You', '“More blocks! Here you go.”']],
  },
  {
    id: 'routines', title: 'Play the same games again and again', emoji: '🔄', group: 'Create chances',
    what: 'Repeat simple people games and routines (peekaboo, “ready, set… go!”, tickle games, bath songs) with the same words each time. Once your child knows the routine, pause and let them take a turn.',
    why: 'Predictable routines let children anticipate the words and step in. Hanen’s ROCK idea sums it up: Repeat, Offer a turn, Cue your child, Keep it fun.',
    tryIt: ['“Ready, set…” (pause) — wait for “go!”', 'Peekaboo: wait before “boo!”', 'Once they’re confident, change one small thing to keep it interesting.'],
    example: [['You', '“One, two…” (holds the ball up, waits)'], ['Child', '“Ree!”'], ['You', '“Three! Throw!”']],
  },
  {
    id: 'no-not', title: 'Words for “no”', emoji: '🙅', group: 'Language skills',
    what: 'Use “no” and “not” words in your own short sentences, many times, in play and everyday jobs: not, don’t, won’t, can’t, isn’t.',
    why: 'Children need these words to tell you what they don’t want, what’s wrong and what doesn’t belong. “No” and “not” come first; “don’t”, “won’t” and “can’t” are harder, and “shouldn’t” and “couldn’t” come later.',
    tryIt: ['Puzzles: “That piece doesn’t fit. It won’t go there!” — then pause.', 'Washing: “Not mine! That sock’s not mine. That’s Dad’s.”', 'Shopping list: “We don’t need milk. We don’t need bread…” and let them add one.', 'Play Chirp’s “Is it?” game together.'],
    example: [['You', '(trying a puzzle piece) “It won’t fit! It doesn’t go there.” (waits)'], ['Child', '“Won’t fit!”'], ['You', '“It won’t fit. Let’s try here!”']],
  },
  {
    id: 'questions', title: 'Questions: easy to hard', emoji: '❓', group: 'Language skills',
    what: 'Ask questions that match your child, then show them how to answer. Move up a step when the easier ones are going well. Also turn their words into questions, so they hear how to ask.',
    why: 'Questions get harder in a fairly predictable order. Starting at the right level means your child succeeds, and offering two answers shows them exactly what an answer sounds like.',
    tryIt: ['Easier: “What’s that?” “Who is it?” “What is she doing?”', 'Harder: “Where did we go?” “What happened?” “How are they different?”', 'Harder still: “What will happen next?” “Which one is not a fruit?”', 'Hardest: “Why?” “What if…?” “How do you know?”', 'If they get stuck, give two answers: “Sandals or boots?”', 'Turn their words into a question: “Dog gone!” → “Where has the dog gone?”'],
    example: [['You', '“What shall we put on the cake?” (pause) “Strawberries or sprinkles?”'], ['Child', '“Sprinkles!”'], ['You', '“Sprinkles on the cake! Yum.”']],
  },
  {
    id: 'describe', title: 'Add describing words', emoji: '🎨', group: 'Language skills',
    what: 'Talk about how things look, sound, feel and taste, and add a describing word to what your child says.',
    why: 'Describing words let children tell you more, and help others picture what they mean. They also make sentences naturally longer.',
    tryIt: ['Look: big, tiny, spotty, stripy, sparkly, red', 'Sound: loud, quiet, squeaky, booming', 'Feel: soft, bumpy, sticky, scratchy, cold', 'Taste: yummy, sour, sweet, crunchy, spicy', 'Play dough, cooking and the shops are great for this.'],
    example: [['Child', '“I made a giraffe.”'], ['You', '“A tall giraffe! A tall, spotty giraffe.”']],
  },
  {
    id: 'little-words', title: 'Fill in the little words', emoji: '🔤', group: 'Language skills',
    what: 'When your child leaves out small words like “the”, “a”, “is”, “are” and “and”, say their sentence back with the little words put in.',
    why: 'Little words carry a lot of meaning and make sentences easier to understand. Children learn them by hearing them in their own sentences, not by being corrected.',
    tryIt: ['“Train on track.” → “The train is on the track.”', '“Where milk?” → “Where is the milk?”', 'Bath time: “The duck is in the water. The boat is in the water too.”', 'No need for them to repeat it.'],
    example: [['Child', '“Doggy sleeping.”'], ['You', '“The doggy is sleeping. Shh!”']],
  },
  {
    id: 'retell', title: 'Talk about what happened', emoji: '🗓️', group: 'Language skills',
    what: 'Help your child tell you about things that happened: what, who, where and when. Retell their story with a few more details, and tell short stories about your day too.',
    why: 'Telling what happened takes children beyond the here and now. It uses all their language skills, and it’s how they share their day with you, friends and teachers.',
    tryIt: ['After an outing: “We went to the park. First we went on the swing…”', 'Bumps and scrapes: “Ouch! You hurt your knee at the park this morning.”', 'Tell another grown-up about your day in front of your child, and leave space for them to join in.', 'Use photos on your phone to talk about yesterday or the weekend.', 'Chirp’s Story time “what happened first?” game practises the order of events.'],
    example: [['Child', '“I fall down.”'], ['You', '“You fell down! You fell off the slide at the park.”']],
  },
  {
    id: 'songs', title: 'Sing, rhyme and leave gaps', emoji: '🎶', group: 'Books & songs',
    what: 'Sing familiar songs and nursery rhymes, and stop just before a key word for your child to fill in.',
    why: 'Rhythm and repetition make words easier to remember and say. Fill-in-the-gap is a low-pressure way to take a turn, and rhyme builds skills for reading later.',
    tryIt: ['“Twinkle, twinkle, little…” (pause, wait).', 'Use actions with songs (“Wheels on the Bus”).', 'Sing during routines: a bath song, a tidy-up song.'],
    example: [['You', '“Old MacDonald had a…” (waits)'], ['Child', '“Farm!”'], ['You', '“Farm! E-I-E-I-O!”']],
  },
  {
    id: 'books', title: 'Read together the chatty way', emoji: '📚', group: 'Books & songs',
    what: 'Make story time a conversation (this is called dialogic reading). Prompt your child to say something, praise and expand what they say, then let them repeat if they like (PEER). Mix up your prompts: Completion (“The cat sat on the…”), Recall (“What happened to Spot?”), Open-ended (“What’s happening here?”), Wh- questions, and Distancing (“Have you been to the beach?”) — known as CROWD.',
    why: 'Talking about books in this way builds vocabulary and longer sentences, and trials show children talk more when parents use these prompts.',
    tryIt: ['Read the same favourite book many times — repetition helps.', 'Let your child turn the pages and choose what to talk about.', 'Use Chirp’s Story Time — each page has a prompt idea for you.'],
    example: [['You', '“What’s Spot doing?”'], ['Child', '“Sleep.”'], ['You', '“Yes! Spot is sleeping in his bed. Shh!”']],
    learnMore: { label: 'Reading Rockets: dialogic reading', url: 'https://www.readingrockets.org/topics/early-literacy/articles/dialogic-reading-effective-way-read-aloud-young-children' },
  },
  {
    id: 'sounds', title: 'Practise sounds the fun way', emoji: '🗣️', group: 'Speech sounds',
    what: 'If your child is working on particular sounds, do short, playful practice most days: let them hear the word many times, have a go, and get lots of praise for trying.',
    why: 'Speech sounds improve with many good practice attempts spread over time. Short, frequent sessions work better than long ones, and fun keeps children wanting to try.',
    tryIt: ['5–10 minutes a day is plenty — stop while it’s still fun.', 'Listen first: play Chirp’s listening games before practising saying.', 'Praise effort, not perfection: “Great trying!”', 'If your child has a speech pathologist, practise the sounds and words they’ve chosen.'],
    example: [['You', '“Sun… sun… sun. Your turn!”'], ['Child', '“Tun.”'], ['You', '“Good try! Sssun — long snake sound. Sssun!”']],
  },
  {
    id: 'praise', title: 'Celebrate every message', emoji: '🌟', group: 'Speech sounds',
    what: 'Respond warmly to every attempt to communicate — a look, a point, a sound, a word — and praise specifically.',
    why: 'Children who feel successful keep trying. Confidence is as important as correct sounds.',
    tryIt: ['“I love how you told me that!”', 'Never make your child repeat a word to “earn” something.', 'Avoid laughing at mistakes (even cute ones) in front of them.'],
    example: [['Child', '(points to the dog) “Da!”'], ['You', '“Yes! A dog! Thanks for showing me!”']],
  },
  {
    id: 'aac', title: 'Talk with pictures and signs too', emoji: '🖼️', group: 'Special situations',
    what: 'Use gestures, key word signs, or a picture board (like Chirp’s Talk Board) alongside your speech. Point to the pictures as you talk — this is called modelling.',
    why: 'Pictures and signs give children another way to communicate while speech develops. Research shows they don’t stop children learning to talk, and can increase spoken words.',
    tryIt: ['Point to “more” on the board when you say “more”.', 'Don’t require your child to use the board — just keep modelling.', 'Learn a few key word signs (e.g. more, finished, help).'],
    example: [['You', '(taps “want” + “juice”) “I want juice.”'], ['Child', '(taps “more”)'], ['You', '“More juice! Okay!”']],
    learnMore: { label: 'ASHA: AAC in early intervention', url: 'https://www.asha.org/practice/early-intervention-provider-support/augmentative-and-alternative-communication-in-early-intervention' },
  },
  {
    id: 'stutter', title: 'If your child stutters', emoji: '🐢', group: 'Special situations',
    what: 'Many young children go through bumpy speech (repeating sounds or words, stretching sounds, or getting stuck). Respond to what they say, not how they say it.',
    why: 'A calm, unhurried conversation takes pressure off talking. Effective treatments for young children exist and are delivered by speech pathologists — so it’s worth getting advice early.',
    tryIt: ['Give your child time; don’t finish their words or say “slow down” or “take a breath”.', 'Model relaxed, slightly slower speech yourself.', 'Keep eye contact and show you’re listening.', 'See a speech pathologist if it lasts more than a few months, is getting worse, or your child seems upset by it.'],
    example: [['Child', '“I-I-I-I want the b-b-ball.”'], ['You', '(waits calmly) “You want the ball. Here it is!”']],
    learnMore: { label: 'Australian Stuttering Research Centre', url: 'https://www.uts.edu.au/asrc' },
  },
  {
    id: 'home-language', title: 'Keep your home language', emoji: '🌏', group: 'Special situations',
    what: 'If your family speaks more than one language, keep using the language you’re most comfortable in.',
    why: 'Learning two languages does not cause speech or language delays. Rich, natural talk in your strongest language builds skills that carry across to other languages.',
    tryIt: ['Read, sing and play in your home language.', 'Use Chirp’s pictures and name them in your language too.', 'Tell your speech pathologist which languages your child hears.'],
    example: [['You', '“Kutta! Dog! The dog is running.” — both languages are welcome.']],
  },
  {
    id: 'quiet', title: 'Turn down the background noise', emoji: '🔇', group: 'Special situations',
    what: 'Switch off the TV and background music when you play and talk together.',
    why: 'Background noise makes it harder for children to hear speech clearly and cuts down the back-and-forth talk that builds language.',
    tryIt: ['Have a daily “screens off” play time, even 10 minutes.', 'If watching a show together, pause it and talk about it.', 'Choose a quiet corner for practice.'],
    example: [['You', '(turns off the TV) “Let’s play blocks! Build… up, up, up!”']],
  },
]

export interface Routine {
  id: string
  title: string
  emoji: string
  words: string[]
  say: string[]
  turns: string[]
  strategies: string[]
}
export const ROUTINES: Routine[] = [
  { id: 'meal', title: 'Mealtimes', emoji: '🍽️', words: ['more', 'eat', 'drink', 'yum', 'hot', 'all done', 'spoon', 'cup', 'please'], say: ['“More? More apple?”', '“Yum! Crunchy apple.”', '“Hot! Blow, blow.”', '“All done? All done!”'], turns: ['Offer choices: “Toast or banana?”', 'Give small portions so they ask for “more”.', 'Pass the cup and wait for “please” (or a sign).'], strategies: ['choices', 'temptations', 'expand'] },
  { id: 'bath', title: 'Bath time', emoji: '🛁', words: ['water', 'wet', 'splash', 'wash', 'bubbles', 'duck', 'pour', 'in', 'out'], say: ['“Splash, splash!”', '“Wash your tummy. Wash your toes.”', '“Duck in. Duck out!”', '“Pour… pour… all gone!”'], turns: ['Pause before “splash!” and wait.', 'Name body parts as you wash.', 'Sing a bath song with a gap to fill.'], strategies: ['routines', 'songs', 'talk-along'] },
  { id: 'dress', title: 'Getting dressed', emoji: '👕', words: ['shirt', 'pants', 'socks', 'shoes', 'on', 'off', 'arm', 'foot', 'up'], say: ['“Arm in… arm out!”', '“Socks ON. Shoes ON.”', '“Peekaboo! Where’s your head?”'], turns: ['Hold up two tops: “Red one or blue one?”', 'Put a sock on your own hand — silly! — and wait.', 'Let them tell you which comes next.'], strategies: ['choices', 'temptations', 'stand-out'] },
  { id: 'car', title: 'In the car or on walks', emoji: '🚗', words: ['car', 'bus', 'truck', 'dog', 'tree', 'stop', 'go', 'fast', 'slow'], say: ['“A big bus!”', '“Red light — stop! Green light — go!”', '“Look! A dog. Woof woof!”'], turns: ['Play “I see…”: take turns naming things.', 'Sing songs and pause for them to fill in.', 'Count trucks together.'], strategies: ['comment', 'songs', 'lead'] },
  { id: 'bed', title: 'Bedtime', emoji: '🌙', words: ['sleep', 'bed', 'book', 'teddy', 'night night', 'light', 'off', 'hug', 'kiss'], say: ['“Night night, teddy.”', '“Light off. Dark!”', '“One more book?”'], turns: ['Let them choose the book.', 'Read the chatty way (see Read together).', 'Say goodnight to things in the room together.'], strategies: ['books', 'routines', 'choices'] },
  { id: 'shop', title: 'Shopping', emoji: '🛒', words: ['apple', 'banana', 'milk', 'bread', 'in', 'trolley', 'big', 'heavy', 'pay'], say: ['“Apples in the trolley. In!”', '“Heavy milk! Ooh!”', '“Beep! Pay.”'], turns: ['Give them a picture list to find items.', 'Let them hand items to you and name them.', 'Offer a choice of fruit.'], strategies: ['talk-along', 'choices', 'expand'] },
  { id: 'park', title: 'At the park', emoji: '🌳', words: ['swing', 'slide', 'up', 'down', 'push', 'more', 'fast', 'high', 'again'], say: ['“Push! Higher!”', '“Up, up, up… down the slide!”', '“Again? Again!”'], turns: ['“Ready, set…” — wait for “go!” before pushing the swing.', 'Pause the swing and wait for “more”.', 'Copy their sounds and laugh together.'], strategies: ['routines', 'temptations', 'imitate'] },
  { id: 'play', title: 'Play time', emoji: '🧸', words: ['ball', 'roll', 'build', 'crash', 'my turn', 'your turn', 'open', 'help', 'uh oh'], say: ['“Build… up! Crash!”', '“My turn. Your turn!”', '“Uh oh! Help?”'], turns: ['Get face to face and follow their lead.', 'Copy what they do, then add something new.', 'Use a container they need help to open.'], strategies: ['face', 'lead', 'owl'] },
]

export interface Milestone {
  age: string
  understands: string[]
  says: string[]
}
// Paraphrased from Speech Pathology Australia and other public developmental guidance.
// Every child is different — these are rough guides, not tests.
export const MILESTONES: Milestone[] = [
  {
    age: 'By 3 years',
    understands: ['Follows two-part instructions (“Get your shoes and put them by the door”)', 'Understands “in”, “on” and “under”', 'Enjoys pretend play with toys'],
    says: ['Uses sentences of 3–4 words', 'Asks “what” and “where” questions', 'Familiar adults understand most of what they say', 'Uses early sounds like p, b, m, n, t, d, w, h'],
  },
  {
    age: 'By 4 years',
    understands: ['Understands most “wh” questions, including about a story', 'Understands words for colours, shapes and numbers', 'Follows longer instructions'],
    says: ['Uses longer sentences joined with “and” or “because”', 'Tells you about things that happened', 'Says most sounds correctly — some, like s, sh, ch, l, r and th, may still be developing', 'People who don’t know them understand most of what they say'],
  },
  {
    age: 'By 5 years',
    understands: ['Follows three-part instructions', 'Understands time words like “before”, “after”, “now” and “later”', 'Starts to recognise rhymes and hear sounds in words'],
    says: ['Tells stories with a beginning, middle and end', 'Uses well-formed sentences', 'Unfamiliar listeners understand almost everything they say', 'May still be working on r, th and some s-blends'],
  },
  {
    age: '6–7 years',
    understands: ['Understands longer, more complex instructions', 'Uses knowledge of sounds to begin reading', 'Understands simple jokes and riddles'],
    says: ['Uses complex sentences and lots of describing words', 'Retells stories in order with detail', 'Usually says all sounds correctly, including r and th, by about 7'],
  },
]

export const RED_FLAGS: string[] = [
  'People outside the family find it hard to understand your child (from about age 4)',
  'Your child gets frustrated or upset when trying to talk',
  'Their speech looks very effortful',
  'They use very few words, or aren’t joining words together by about age 3',
  'They leave off the beginnings of words',
  'They stutter, especially if it lasts more than a few months or they seem upset by it',
  'They lose words or skills they used to have',
  'They have trouble following simple instructions, or you have any concerns about their hearing',
]

export const RESOURCES: { name: string; what: string; url: string }[] = [
  { name: 'Speech Pathology Australia — find a speech pathologist', what: 'Search for a certified practising speech pathologist near you. Phone 1300 368 835.', url: 'https://www.speechpathologyaustralia.org.au' },
  { name: 'Speech Pathology Australia — communication milestones', what: 'Free milestone fact sheets by age.', url: 'https://www.speechpathologyaustralia.org.au/Public/Public/Comm-swallow/Speech-development/Communication-milestones.aspx' },
  { name: 'The Hanen Centre — tips for parents', what: 'Free articles on helping children communicate during everyday life, from the creators of It Takes Two to Talk.', url: 'https://www.hanen.org/information-tips' },
  { name: 'Raising Children Network', what: 'Australian parenting website with articles on speech and language development.', url: 'https://raisingchildren.net.au' },
  { name: 'ASHA — information for the public', what: 'American Speech-Language-Hearing Association guides to speech, language and hearing.', url: 'https://www.asha.org/public/' },
  { name: 'Western NSW Health — Language handouts', what: 'Free illustrated handouts from Australian speech pathologists on helping children with words, sentences, questions, describing, feelings and telling stories, with book ideas for each skill.', url: 'https://www.nsw.gov.au/sites/default/files/2023-01/Language-Handouts-complete-collection.pdf' },
  { name: 'Key Word Sign Australia', what: 'Learn simple signs to use alongside speech.', url: 'https://www.kwsa.org.au' },
]
