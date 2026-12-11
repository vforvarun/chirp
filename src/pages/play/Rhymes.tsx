import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { KidShell, Pic, SpeakBtn, Stars, AllDone, useRounds, sample, shuffle } from '../../components/kid'
import { RHYME_SETS, CLAP_WORDS, SOUNDS } from '../../data/kids'
import { SAY, T } from '../../data/phrases'
import { pic } from '../../data/words'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { Picto } from '../../components/Picto'

const COLOR = '#7cb518'
const GAMES = [
  { id: 'rhyme', k: 'rhyme', name: 'Rhyme time', emoji: '🎵', hint: 'Find words that sound the same at the end' },
  { id: 'clap', k: 'act:clapping', name: 'Clap it', emoji: '👏', hint: 'Clap the beats in a word' },
  { id: 'start', k: 'letters', name: 'Same start', emoji: '🔤', hint: 'Find words that start the same' },
]

export function RhymesHome() {
  const nav = useNavigate()
  return (
    <KidShell title="Rhymes and claps" color={COLOR}>
      <div className="grid gap-4 sm:grid-cols-3">
        {GAMES.map((g) => (
          <motion.button key={g.id} whileTap={{ scale: 0.95 }} onClick={() => nav('/rhymes/' + g.id)} className="flex flex-col items-center gap-2 rounded-[2rem] bg-white p-6 text-center shadow-[0_6px_0_0_rgba(0,0,0,0.1)]">
            <Picto k={g.k} fallback={g.emoji} className="h-24 w-24" />
            <span className="font-display text-2xl font-bold">{g.name}</span>
            <span className="text-sm text-ink-soft">{g.hint}</span>
          </motion.button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-ink/60">Grown-up tip: hearing rhymes, beats and first sounds (“phonological awareness”) is a stepping stone to reading — great for ages 4–7.</p>
    </KidShell>
  )
}

const START_SOUNDS = SOUNDS.filter((s) => s.start.length >= 3 && !['sblend', 'th', 'y'].includes(s.id))

function makeRound(id: string) {
  if (id === 'rhyme') {
    const set = pickOne(RHYME_SETS)
    const [target, match] = sample(set, 2)
    const others = sample(RHYME_SETS.filter((x) => x !== set).flat(), 2)
    return { target, options: shuffle([match, ...others]), answer: match, prompt: T.rhymesWith(target) }
  }
  const s = pickOne(START_SOUNDS)
  const [target, match] = sample(s.start, 2)
  const others = sample(START_SOUNDS.filter((x) => x.label[0] !== s.label[0] && x.id !== s.id).flatMap((x) => x.start).filter((w) => w[0] !== target[0]), 2)
  return { target, options: shuffle([match, ...others]), answer: match, prompt: T.startsLike(target) }
}

function ClapGame() {
  const store = useStore()
  const total = 6
  const { round, stars, finished, next, restart } = useRounds(total, 'rhymes')
  const [w, parts] = useMemo(() => pickOne(CLAP_WORDS), [round])
  const [lit, setLit] = useState(-1)
  const [answer, setAnswer] = useState<number | null>(null)
  const demo = async () => {
    await say(T.clap(w))
    for (let i = 0; i < parts.length; i++) {
      setLit(i)
      sfx.tap()
      await new Promise((r) => setTimeout(r, 550))
    }
    setLit(-1)
    say(SAY.howManyClaps)
  }
  useEffect(() => {
    if (finished) return
    setAnswer(null)
    const t = setTimeout(demo, 400)
    return () => clearTimeout(t)
  }, [round, finished]) // eslint-disable-line react-hooks/exhaustive-deps
  const choose = async (n: number) => {
    if (answer !== null) return
    setAnswer(n)
    const ok = n === parts.length
    store.scoreGame('clap', ok)
    if (ok) {
      sfx.right()
      await say(pickOne(SAY.great))
    } else {
      sfx.wrong()
      setLit(-1)
      for (let i = 0; i < parts.length; i++) {
        setLit(i)
        await new Promise((r) => setTimeout(r, 550))
      }
    }
    next(ok)
  }
  if (finished) return <AllDone color={COLOR} onAgain={restart} />
  return (
    <div className="flex flex-col items-center gap-5">
      <Stars total={total} done={stars} />
      <Pic w={w} size="lg" label={false} speak={false} onClick={demo} />
      <div className="flex gap-2">
        {parts.map((p, i) => (
          <motion.span key={i} animate={lit === i ? { scale: 1.3, y: -8 } : { scale: 1, y: 0 }} className={`rounded-2xl px-4 py-2 font-display text-3xl font-bold ${lit === i || answer !== null ? 'bg-sun text-ink' : 'bg-white/70 text-ink/30'}`}>
            {answer !== null || lit >= i ? p : '?'}
          </motion.span>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {[1, 2, 3, 4].map((n) => (
          <motion.button key={n} whileTap={{ scale: 0.9 }} onClick={() => choose(n)} className={`rounded-[1.6rem] bg-white px-4 py-3 text-3xl shadow-[0_6px_0_0_rgba(0,0,0,0.1)] ${answer === n ? (n === parts.length ? 'ring-8 ring-mint' : 'ring-8 ring-coral/60') : ''}`}>
            <span className="flex justify-center">
              {Array.from({ length: n }, (_, j) => (
                <Picto key={j} k="act:clapping" fallback="👏" className="h-10 w-10" />
              ))}
            </span>
            <div className="font-display text-xl font-bold">{n}</div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

function ChooseGame({ id }: { id: string }) {
  const store = useStore()
  const total = 6
  const { round, stars, finished, next, restart } = useRounds(total, 'rhymes')
  const q = useMemo(() => makeRound(id), [round, id])
  const [picked, setPicked] = useState<string | null>(null)
  useEffect(() => {
    if (finished) return
    setPicked(null)
    const t = setTimeout(() => say(q.prompt), 350)
    return () => clearTimeout(t)
  }, [q, finished])
  const choose = async (w: string) => {
    if (picked) return
    setPicked(w)
    const ok = w === q.answer
    store.scoreGame(id, ok)
    if (ok) {
      sfx.right()
      await say([q.target, w, pickOne(SAY.great)], 250)
    } else {
      sfx.wrong()
      await say([q.target, q.answer], 400)
    }
    next(ok)
  }
  if (finished) return <AllDone color={COLOR} onAgain={restart} />
  return (
    <div className="flex flex-col items-center gap-5">
      <Stars total={total} done={stars} />
      <div className="flex items-center gap-4 rounded-[2rem] bg-white/70 px-5 py-3">
        <Picto k={q.target} fallback={pic(q.target)} className="h-24 w-24" />
        <SpeakBtn text={q.prompt} />
      </div>
      <div className="flex flex-wrap justify-center gap-5">
        {q.options.map((w) => (
          <Pic key={w + round} w={w} size="lg" label={!!picked} onClick={() => choose(w)} state={picked ? (w === q.answer ? 'right' : w === picked ? 'wrong' : null) : null} />
        ))}
      </div>
    </div>
  )
}

export function RhymeGame() {
  const { id = 'rhyme' } = useParams()
  const g = GAMES.find((x) => x.id === id)!
  return (
    <KidShell title={g.name} color={COLOR} back="/rhymes">
      {id === 'clap' ? <ClapGame /> : <ChooseGame id={id} />}
    </KidShell>
  )
}
