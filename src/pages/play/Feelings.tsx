import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { KidShell, SpeakBtn, Stars, AllDone, useRounds, sample, shuffle, BigBtn } from '../../components/kid'
import { FEELINGS, FEELING_STORIES } from '../../data/kids'
import { SAY, T } from '../../data/phrases'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'

const COLOR = '#ef476f'
const NAMES = Object.keys(FEELINGS)

function Face({ f, onClick, state, size = 'text-7xl' }: { f: string; onClick: () => void; state?: 'right' | 'wrong' | null; size?: string }) {
  return (
    <motion.button whileTap={{ scale: 0.9 }} animate={state === 'right' ? { scale: [1, 1.15, 1] } : state === 'wrong' ? { x: [0, -8, 8, 0] } : {}} onClick={onClick} className={`flex flex-col items-center rounded-[2rem] bg-white p-4 shadow-[0_6px_0_0_rgba(0,0,0,0.1)] ${state === 'right' ? 'ring-8 ring-mint' : state === 'wrong' ? 'ring-8 ring-coral/60' : ''}`}>
      <span className={`${size} leading-none`}>{FEELINGS[f]}</span>
    </motion.button>
  )
}

function Game() {
  const store = useStore()
  const total = 6
  const { round, stars, finished, next, restart } = useRounds(total, 'feelings')
  const q = useMemo(() => {
    if (round % 2 === 1) {
      const s = pickOne(FEELING_STORIES)
      return { scene: s.scene, text: s.text, answer: s.feeling, options: shuffle([s.feeling, ...sample(NAMES.filter((n) => n !== s.feeling), 2)]), prompt: [s.text, SAY.howFeel] }
    }
    const f = pickOne(NAMES)
    return { scene: '', text: '', answer: f, options: shuffle([f, ...sample(NAMES.filter((n) => n !== f), 2)]), prompt: [T.whoFeels(f)] }
  }, [round])
  const [picked, setPicked] = useState<string | null>(null)
  useEffect(() => {
    if (finished) return
    setPicked(null)
    const t = setTimeout(() => say(q.prompt, 400), 350)
    return () => clearTimeout(t)
  }, [q, finished])
  const choose = async (f: string) => {
    if (picked) return
    setPicked(f)
    const ok = f === q.answer
    store.scoreGame('feelings', ok)
    if (ok) sfx.right()
    else sfx.wrong()
    await say([T.feels(q.answer), ok ? pickOne(SAY.great) : ''].filter(Boolean), 300)
    next(ok)
  }
  if (finished) return <AllDone color={COLOR} onAgain={restart} />
  return (
    <div className="flex flex-col items-center gap-5">
      <Stars total={total} done={stars} />
      {q.scene && <div className="rounded-[2rem] bg-white/80 px-8 py-4 text-7xl">{q.scene}</div>}
      <div className="flex items-center gap-3">
        <SpeakBtn text={q.prompt} />
        <span className="font-display text-2xl font-bold text-ink/70">{q.text || `Who is ${q.answer}?`}</span>
      </div>
      <div className="flex flex-wrap justify-center gap-5">
        {q.options.map((f) => (
          <Face key={f + round} f={f} onClick={() => choose(f)} state={picked ? (f === q.answer ? 'right' : f === picked ? 'wrong' : null) : null} />
        ))}
      </div>
    </div>
  )
}

export function Feelings() {
  const [game, setGame] = useState(false)
  const [big, setBig] = useState<string | null>(null)
  useEffect(() => {
    if (!game) say(SAY.feelingsIntro)
  }, [game])
  return (
    <KidShell title="Feelings" color={COLOR}>
      {game ? (
        <Game />
      ) : (
        <div className="flex flex-col items-center gap-5">
          {big && (
            <motion.div key={big} initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="flex flex-col items-center">
              <span className="text-[8rem] leading-none">{FEELINGS[big]}</span>
              <span className="font-display text-3xl font-bold">{big}</span>
            </motion.div>
          )}
          <div className="grid grid-cols-5 gap-3">
            {NAMES.map((f) => (
              <Face key={f} f={f} size="text-5xl" onClick={() => (sfx.tap(), setBig(f), say(f))} />
            ))}
          </div>
          <BigBtn color={COLOR} onClick={() => setGame(true)}>
            🎮 How do they feel?
          </BigBtn>
          <p className="text-center text-sm text-ink/60">Grown-up tip: name feelings during the day — “You’re frustrated. The tower fell down.” Words for feelings help children cope and communicate.</p>
        </div>
      )}
    </KidShell>
  )
}
