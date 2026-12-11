import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { KidShell, SpeakBtn, Stars, AllDone, BigBtn, shuffle, sample } from '../../components/kid'
import { RecordButton } from './SayIt'
import { SCENES, WHO_INFO, VERB_ICON, PLACES, CS_COLOURS, CS_LABEL, partsFor, sentenceFor, questionFor, answerWord, type Scene, type Part, type Who } from '../../data/games'
import { SAY } from '../../data/phrases'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { playUrl, micSupported } from '../../lib/mic'
import { sfx } from '../../lib/fx'
import { Picto, pictoUrl } from '../../components/Picto'

const COLOR = '#ff9f1c'
const LEVELS = [
  { n: 1, label: 'Who + doing' },
  { n: 2, label: '+ what' },
  { n: 3, label: '+ where' },
]

interface Opt {
  key: string
  k: string // picture key
  emoji: string
  word: string
}
function optionsFor(s: Scene, part: Part): Opt[] {
  if (part === 'who') {
    const others = sample((Object.keys(WHO_INFO) as Who[]).filter((w) => w !== s.who), 2)
    return shuffle([s.who, ...others]).map((w) => ({ key: w, k: w, emoji: WHO_INFO[w].emoji, word: w }))
  }
  if (part === 'doing') {
    const others = sample(Object.keys(VERB_ICON).filter((v) => v !== s.doing), 2)
    return shuffle([s.doing, ...others]).map((v) => ({ key: v, k: 'act:' + v, emoji: VERB_ICON[v], word: v }))
  }
  if (part === 'what') {
    const pool = [...new Map(SCENES.filter((x) => x.what && x.what.word !== s.what!.word).map((x) => [x.what!.word, x.what!])).values()]
    return shuffle([s.what!, ...sample(pool, 2)]).map((o) => ({ key: o.word, k: o.word, emoji: o.emoji, word: o.word }))
  }
  const others = sample(Object.keys(PLACES).filter((p) => p !== s.where), 2)
  return shuffle([s.where, ...others]).map((p) => ({ key: p, k: 'place:' + p, emoji: PLACES[p].emoji, word: PLACES[p].name }))
}
const correctKey = (s: Scene, part: Part) => (part === 'who' ? s.who : part === 'doing' ? s.doing : part === 'what' ? s.what!.word : s.where)

function SceneCard({ s, showWhere }: { s: Scene; showWhere: boolean }) {
  const place = PLACES[s.where]
  return (
    <div className="relative mx-auto flex h-56 w-full max-w-xl items-center justify-center gap-3 overflow-hidden rounded-[2.5rem] px-4 shadow-[0_8px_0_0_rgba(0,0,0,0.08)] sm:h-64 sm:gap-4" style={{ background: showWhere ? place.bg : '#f4f1ea' }}>
      {showWhere && pictoUrl('place:' + s.where) && <img src={pictoUrl('place:' + s.where)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />}
      <motion.span animate={{ y: [0, -8, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="relative h-36 w-36 rounded-[1.6rem] bg-white p-2 shadow-md sm:h-44 sm:w-44">
        <Picto k={s.who} fallback={WHO_INFO[s.who].emoji} />
      </motion.span>
      <span className="relative h-28 w-28 rounded-[1.4rem] bg-white p-2 shadow-md sm:h-32 sm:w-32">
        <Picto k={'act:' + s.doing} fallback={s.actor ?? ''} />
      </span>
      {s.what && (
        <span className="relative h-24 w-24 rounded-[1.2rem] bg-white p-2 shadow-md sm:h-28 sm:w-28">
          <Picto k={s.what.word} fallback={s.what.emoji} />
        </span>
      )}
    </div>
  )
}

export function PictureTalk() {
  const nav = useNavigate()
  const store = useStore()
  const [level, setLevel] = useState(1)
  const [round, setRound] = useState(0)
  const [seed, setSeed] = useState(0)
  const deck = useMemo(() => shuffle(SCENES).slice(0, 5), [seed])
  const total = deck.length
  const s = deck[Math.min(round, total - 1)]
  const parts = partsFor(s, level)
  const [step, setStep] = useState(0) // index into parts; === parts.length when complete
  const [opts, setOpts] = useState<Opt[]>([])
  const [wrong, setWrong] = useState<string | null>(null)
  const [clip, setClip] = useState<string | null>(null)
  const done = round >= total
  const part = parts[step]

  // new scene or level → start at "who"
  useEffect(() => {
    setStep(0)
    setClip(null)
  }, [round, level, seed])
  // each step → ask the question with fresh options
  useEffect(() => {
    if (done) return
    if (step < parts.length) {
      setOpts(optionsFor(s, part))
      const t = setTimeout(() => say(questionFor(s, part)), 350)
      return () => clearTimeout(t)
    }
    // complete: model the whole sentence (a recast of everything he chose)
    const t = setTimeout(() => say([sentenceFor(s, parts), ...(micSupported() ? [SAY.yourTurn] : [])], 500), 500)
    return () => clearTimeout(t)
  }, [step, s, level, done]) // eslint-disable-line react-hooks/exhaustive-deps

  const pick = async (o: Opt) => {
    if (o.key === correctKey(s, part)) {
      sfx.right()
      store.scoreGame('picture', true)
      // say the sentence so far, growing one coloured part at a time
      await say(step === 0 ? answerWord(s, 'who') : sentenceFor(s, parts.slice(0, step + 1)))
      setStep(step + 1)
    } else {
      sfx.wrong()
      store.scoreGame('picture', false)
      setWrong(o.key)
      // forced choice: drop the wrong option so only two remain
      setTimeout(() => {
        setWrong(null)
        setOpts((xs) => xs.filter((x) => x.key !== o.key))
      }, 600)
      say([SAY.tryAgain[1], questionFor(s, part)])
    }
  }
  const next = () => {
    const r = round + 1
    setRound(r)
    if (r >= total) {
      store.logPlay('picture')
      store.earnSticker()
    }
  }

  return (
    <KidShell title="Picture talk" color={COLOR} mood={step >= parts.length ? 'happy' : 'idle'} right={<button onClick={() => nav('/sentences')} className="hidden rounded-full bg-white px-4 py-3 font-display font-bold shadow-[0_5px_0_0_rgba(0,0,0,0.1)] sm:block">Make my own</button>}>
      <div className="mb-4 flex flex-wrap justify-center gap-2">
        {LEVELS.map((l) => (
          <button key={l.n} onClick={() => (setLevel(l.n), setRound(0), setSeed(seed + 1))} className={`rounded-full px-4 py-2 font-display text-lg font-bold ${level === l.n ? 'bg-ink text-white' : 'bg-white/80'}`}>
            {l.label}
          </button>
        ))}
      </div>
      {done ? (
        <AllDone color={COLOR} onAgain={() => (setRound(0), setSeed(seed + 1))} />
      ) : (
        <div className="flex flex-col items-center gap-5">
          <Stars total={total} done={round} />
          <AnimatePresence mode="wait">
            <motion.div key={s.id + level} initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full">
              <SceneCard s={s} showWhere={level >= 3} />
            </motion.div>
          </AnimatePresence>

          {/* colour-coded sentence strip */}
          <div className="flex flex-wrap justify-center gap-2">
            {parts.map((p, i) => {
              const filled = i < step
              const word = filled ? (p === 'who' ? WHO_INFO[s.who].phrase : p === 'doing' ? `is ${s.doing}` : p === 'what' ? s.what!.phrase : PLACES[s.where].phrase) : CS_LABEL[p]
              return (
                <motion.div key={p} animate={filled ? { scale: [0.8, 1.1, 1] } : {}} className={`flex min-w-24 items-center justify-center gap-1.5 rounded-2xl border-4 px-3 py-2 font-display text-xl font-bold ${filled ? 'text-ink' : 'border-dashed text-ink/45'}`} style={{ borderColor: CS_COLOURS[p], background: filled ? CS_COLOURS[p] + '55' : '#ffffffaa' }}>
                  {word}
                </motion.div>
              )
            })}
          </div>

          {step < parts.length ? (
            <>
              <div className="flex items-center gap-3">
                <SpeakBtn text={questionFor(s, part)} />
                <span className="rounded-full px-4 py-2 font-display text-2xl font-bold text-white" style={{ background: CS_COLOURS[part] }}>
                  {questionFor(s, part)}
                </span>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                {opts.map((o) => (
                  <motion.button key={o.key + step} whileTap={{ scale: 0.9 }} animate={wrong === o.key ? { x: [0, -8, 8, -5, 0] } : {}} onClick={() => pick(o)} className="flex w-32 flex-col items-center rounded-[1.8rem] bg-white p-3 shadow-[0_6px_0_0_rgba(0,0,0,0.1)] sm:w-36" style={{ borderBottom: `6px solid ${CS_COLOURS[part]}` }}>
                    <span className="h-24 w-24">
                      <Picto k={o.k} fallback={o.emoji} />
                    </span>
                    <span className="mt-1 font-display text-lg font-semibold">{o.word}</span>
                  </motion.button>
                ))}
              </div>
            </>
          ) : (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-4">
                <SpeakBtn text={sentenceFor(s, parts)} />
                {micSupported() && <RecordButton onDone={async (u) => { if (u) { setClip(u); await say(SAY.playBack); await playUrl(u) } }} />}
                {clip && (
                  <motion.button whileTap={{ scale: 0.9 }} onClick={() => playUrl(clip)} className="grid h-16 w-16 place-items-center rounded-full bg-white text-3xl shadow-[0_5px_0_0_rgba(0,0,0,0.12)]" aria-label="Hear me again">
                    <Picto k="tile:listen" fallback="🙉" className="h-11 w-11" />
                  </motion.button>
                )}
              </div>
              <BigBtn color={COLOR} onClick={() => (say(pickOne(SAY.great)), next())}>
                Next picture
              </BigBtn>
            </motion.div>
          )}
          <p className="max-w-xl text-center text-sm text-ink/60">Grown-up tip: these colours follow Colourful Semantics — WHO is orange, DOING is yellow, WHAT is green, WHERE is blue. Point to each colour as you say the sentence together.</p>
        </div>
      )}
    </KidShell>
  )
}
