import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { KidShell, Pic, SpeakBtn, Stars, AllDone, useRounds, sample, BigBtn } from '../../components/kid'
import { CATEGORIES } from '../../data/kids'
import { SAY, T } from '../../data/phrases'
import { CATEGORY_PIC } from '../../data/pictoKeys'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { Picto } from '../../components/Picto'

const COLOR = '#ffbe0b'

export function WordsHome() {
  const nav = useNavigate()
  useEffect(() => {
    say(SAY.pickCategory)
  }, [])
  return (
    <KidShell title="Word world" color={COLOR}>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {CATEGORIES.map((c) => (
          <motion.button key={c.id} whileTap={{ scale: 0.93 }} onClick={() => (say(c.name), nav('/words/' + c.id))} className="flex aspect-square flex-col items-center justify-center gap-1 rounded-[2rem] text-white shadow-[0_8px_0_0_rgba(0,0,0,0.15)]" style={{ background: c.color }}>
            <span className="h-24 w-24 rounded-[1.4rem] bg-white p-2">
              <Picto k={CATEGORY_PIC[c.id]} fallback={c.emoji} />
            </span>
            <span className="font-display text-2xl font-bold drop-shadow-sm">{c.name}</span>
          </motion.button>
        ))}
      </div>
    </KidShell>
  )
}

function FindGame({ words, color, onExit }: { words: string[]; color: string; onExit: () => void }) {
  const store = useStore()
  const total = 6
  const { round, stars, finished, next, restart } = useRounds(total, 'words')
  const q = useMemo(() => {
    const opts = sample(words, 4)
    return { opts, target: pickOne(opts) }
  }, [round]) // eslint-disable-line react-hooks/exhaustive-deps
  const [picked, setPicked] = useState<string | null>(null)
  useEffect(() => {
    if (finished) return
    setPicked(null)
    const t = setTimeout(() => say(T.find(q.target)), 300)
    return () => clearTimeout(t)
  }, [q, finished])
  const choose = async (w: string) => {
    if (picked === q.target) return
    setPicked(w)
    const ok = w === q.target
    store.scoreGame('words', ok)
    if (ok) {
      sfx.right()
      await say(pickOne(SAY.great))
      next(true)
    } else {
      sfx.wrong()
      await say([w, T.find(q.target)])
      setPicked(null)
    }
  }
  if (finished) return <AllDone color={color} onAgain={restart} />
  return (
    <div className="flex flex-col items-center gap-5">
      <Stars total={total} done={stars} />
      <div className="flex items-center gap-3">
        <SpeakBtn text={T.find(q.target)} />
        <button onClick={onExit} className="rounded-full bg-white/80 px-4 py-2 font-display font-bold">
          Explore
        </button>
      </div>
      <div className="grid grid-cols-2 gap-5">
        {q.opts.map((w) => (
          <Pic key={w + round} w={w} size="lg" label={false} speak={false} onClick={() => choose(w)} state={picked === w ? (w === q.target ? 'right' : 'wrong') : null} />
        ))}
      </div>
    </div>
  )
}

export function WordsCategory() {
  const { id } = useParams()
  const c = CATEGORIES.find((x) => x.id === id)!
  const [game, setGame] = useState(false)
  useEffect(() => {
    if (!game) say(SAY.tapToHear)
  }, [game])
  return (
    <KidShell title={c.name} color={c.color} back="/words">
      {game ? (
        <FindGame words={c.words} color={c.color} onExit={() => setGame(false)} />
      ) : (
        <>
          <div className="mb-5 flex justify-center">
            <BigBtn color={c.color} onClick={() => setGame(true)}>
              Play “Find it”
            </BigBtn>
          </div>
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {c.words.map((w) => (
              <Pic key={w} w={w} size="md" />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-ink/60">Grown-up tip: tap together, then talk about it — “A cow! The cow says moo. Big cow!”</p>
        </>
      )}
    </KidShell>
  )
}
