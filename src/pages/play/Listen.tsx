import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { KidShell, Pic, SpeakBtn, Stars, AllDone, useRounds, shuffle } from '../../components/kid'
import { CONTRASTS } from '../../data/kids'
import { SAY, T } from '../../data/phrases'
import { wordOf, pic } from '../../data/words'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { Picto } from '../../components/Picto'

const COLOR = '#3a86ff'

export function ListenHome() {
  const nav = useNavigate()
  return (
    <KidShell title="Listen and find" color={COLOR}>
      <p className="mb-4 text-center font-display text-xl text-ink/70">Listen carefully — the words sound nearly the same!</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <motion.button whileTap={{ scale: 0.95 }} onClick={() => nav('/listen/all')} className="flex items-center gap-4 rounded-[2rem] bg-white p-5 text-left shadow-[0_6px_0_0_rgba(0,0,0,0.1)] sm:col-span-2">
          <span className="flex">
            <Picto k="dice" className="h-14 w-14" />
          </span>
          <span className="font-display text-2xl font-bold">Mix them all!</span>
        </motion.button>
        {CONTRASTS.map((c) => (
          <motion.button key={c.id} whileTap={{ scale: 0.95 }} onClick={() => (say(c.name), nav('/listen/' + c.id))} className="rounded-[2rem] bg-white p-5 text-left shadow-[0_6px_0_0_rgba(0,0,0,0.1)]">
            <span className="font-display text-2xl font-bold">{c.name}</span>
            <div className="mt-2 flex flex-wrap gap-3">
              {c.pairs.slice(0, 3).map(([a, b]) => (
                <span key={a + b} className="flex gap-1 rounded-2xl bg-cream p-1.5">
                  <Picto k={a} fallback={pic(a)} className="h-12 w-12" />
                  <Picto k={b} fallback={pic(b)} className="h-12 w-12" />
                </span>
              ))}
            </div>
            <div className="mt-2 text-xs text-ink-soft">For grown-ups: {c.tip}</div>
          </motion.button>
        ))}
      </div>
    </KidShell>
  )
}

export function ListenGame() {
  const { id } = useParams()
  const store = useStore()
  const groups = id === 'all' ? CONTRASTS : CONTRASTS.filter((c) => c.id === id)
  const total = 8
  const { round, stars, finished, next, restart } = useRounds(total, 'listen')
  const q = useMemo(() => {
    const g = pickOne(groups)
    const pair = pickOne(g.pairs)
    return { g, pair: shuffle(pair), target: pickOne(pair) }
  }, [round]) // eslint-disable-line react-hooks/exhaustive-deps
  const [picked, setPicked] = useState<string | null>(null)
  const [mood, setMood] = useState<'idle' | 'happy'>('idle')
  // “get to know the words” first (skipped for the mixed game), so the task is clear before any testing
  const [ready, setReady] = useState(id === 'all')
  useEffect(() => {
    if (!ready) say(SAY.getToKnow)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (finished || !ready) return
    setPicked(null)
    const t = setTimeout(() => say(T.which(q.target)), 400)
    return () => clearTimeout(t)
  }, [q, finished, ready])

  const choose = async (w: string) => {
    if (picked) return
    setPicked(w)
    const ok = w === q.target
    store.scoreListen(q.g.id, ok)
    if (ok) {
      sfx.right()
      setMood('happy')
      await say(pickOne(SAY.great))
      setMood('idle')
      next(true)
    } else {
      sfx.wrong()
      // contrast the two words so the difference is easy to hear
      const other = q.pair.find((x) => x !== q.target)!
      await say([SAY.tryAgain[0], wordOf(q.target), wordOf(other), wordOf(q.target)], 500)
      next(false)
    }
  }

  return (
    <KidShell title="Listen and find" color={COLOR} mood={mood} back="/listen">
      {!ready ? (
        <div className="flex flex-col items-center gap-5">
          <div className="font-display text-2xl font-bold text-ink/70">Meet the words</div>
          <div className="flex flex-col gap-4">
            {groups[0].pairs.map(([a, b]) => (
              <div key={a + b} className="flex items-center justify-center gap-4 rounded-[2rem] bg-white/60 p-3">
                <Pic w={a} size="md" />
                <span className="font-display text-2xl font-bold text-ink/40">or</span>
                <Pic w={b} size="md" />
              </div>
            ))}
          </div>
          <motion.button whileTap={{ scale: 0.92 }} onClick={() => (say(SAY.letsPlay), setReady(true))} className="rounded-full bg-mint px-8 py-4 font-display text-3xl font-bold text-white shadow-[0_6px_0_0_var(--color-mint-deep)]">
            ▶ Let’s play!
          </motion.button>
        </div>
      ) : finished ? (
        <AllDone color={COLOR} onAgain={restart} />
      ) : (
        <div className="flex flex-col items-center gap-6">
          <Stars total={total} done={stars} />
          <div className="flex items-center gap-3">
            <SpeakBtn text={T.which(q.target)} />
            <span className="font-display text-2xl font-bold text-ink/70">Which one?</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            {q.pair.map((w) => (
              <Pic key={w + round} w={w} size="xl" label={!!picked} speak={false} onClick={() => choose(w)} state={picked ? (w === q.target ? 'right' : w === picked ? 'wrong' : null) : null} />
            ))}
          </div>
        </div>
      )}
    </KidShell>
  )
}
