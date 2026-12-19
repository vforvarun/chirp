// “Is it?” — Silly Chirpy names a picture, sometimes wrongly. The child taps Yes or No, and hears the
// model sentence: “Yes! Here is a cat.” or “No! It’s not a banana. Here is an apple.”
// Practises yes/no questions and the word “not” (negation) — see the “Words for no” strategy.
import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Check, X } from 'lucide-react'
import { KidShell, SpeakBtn, Stars, AllDone, useRounds, sample } from '../../components/kid'
import { IS_IT_WORDS } from '../../data/kids'
import { hereIs } from '../../data/soundSteps'
import { SAY, T } from '../../data/phrases'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { Picto } from '../../components/Picto'

const COLOR = '#e76f51'
const TOTAL = 8

export function IsIt() {
  const store = useStore()
  const { round, stars, finished, next, restart } = useRounds(TOTAL, 'isit')
  const [prev, setPrev] = useState<string | null>(null)
  const q = useMemo(() => {
    const shown = pickOne(IS_IT_WORDS.filter((w) => w !== prev))
    const right = Math.random() < 0.5
    const asked = right ? shown : sample(IS_IT_WORDS.filter((w) => w !== shown), 1)[0]
    return { shown, asked, right }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round])
  const [state, setState] = useState<'ask' | 'yes' | 'no' | 'oops'>('ask')
  const [misses, setMisses] = useState(0)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (finished) return
    setState('ask')
    setMisses(0)
    setPrev(q.shown)
    const lines = round === 0 ? [SAY.isItIntro, T.isIt(q.asked)] : [T.isIt(q.asked)]
    const t = setTimeout(() => say(lines, 400), 350)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, finished])

  const reveal = async (ok: boolean) => {
    // show the answer and model the sentence
    if (q.right) {
      setState('yes')
      await say([SAY.yes, hereIs(q.shown), ok ? pickOne(SAY.great) : ''].filter(Boolean), 300)
    } else {
      setState('no')
      await say([T.notA(q.asked), hereIs(q.shown), ok ? pickOne(SAY.great) : ''].filter(Boolean), 300)
    }
    next(ok)
  }

  const answer = async (yes: boolean) => {
    if (busy || state !== 'ask') return
    setBusy(true)
    const ok = yes === q.right
    store.scoreGame('isit', ok)
    if (ok) {
      sfx.right()
      await reveal(true)
    } else if (misses === 0) {
      sfx.wrong()
      setState('oops')
      setMisses(1)
      await say([SAY.tryAgain[1], T.isIt(q.asked)], 300)
      setState('ask')
    } else {
      sfx.wrong()
      await reveal(false)
    }
    setBusy(false)
  }

  if (finished) return (
    <KidShell title="Is it?" color={COLOR}>
      <AllDone color={COLOR} onAgain={restart} />
    </KidShell>
  )

  return (
    <KidShell title="Is it?" color={COLOR}>
      <div className="flex flex-col items-center gap-5">
        <Stars total={TOTAL} done={stars} />
        <div className="flex items-center gap-3">
          <SpeakBtn text={T.isIt(q.asked)} />
          <span className="font-display text-3xl font-bold text-ink/80">Is it {/^[aeiou]/.test(q.asked) ? 'an' : 'a'} {q.asked}?</span>
        </div>
        <div className="relative flex items-center gap-5">
          <motion.div
            key={q.shown + round}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={state === 'oops' ? { x: [0, -10, 10, 0], scale: 1, opacity: 1 } : { scale: 1, opacity: 1 }}
            className={`rounded-[2.5rem] bg-white p-6 shadow-[0_8px_0_0_rgba(0,0,0,0.1)] ${state === 'yes' || state === 'no' ? 'ring-8 ring-mint' : ''}`}
          >
            <Picto k={q.shown} className="h-52 w-52 sm:h-64 sm:w-64" />
          </motion.div>
          <AnimatePresence>
            {state === 'no' && (
              <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} className="relative rounded-[2rem] bg-white/90 p-3 shadow-md">
                <Picto k={q.asked} className="h-24 w-24 opacity-60 sm:h-28 sm:w-28" />
                <X className="absolute inset-0 m-auto h-full w-full text-coral" strokeWidth={3} />
                <div className="mt-1 text-center font-display text-xl font-bold text-coral">not</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="flex gap-6">
          <motion.button whileTap={{ scale: 0.9, y: 4 }} onClick={() => (sfx.tap(), answer(true))} disabled={busy || state !== 'ask'} aria-label="Yes" className="flex min-w-40 flex-col items-center gap-1 rounded-[2rem] bg-[#06d6a0] px-8 py-4 font-display text-3xl font-bold text-white shadow-[0_6px_0_0_rgba(0,0,0,0.18)] disabled:opacity-50">
            <Check size={56} strokeWidth={3.5} />
            Yes
          </motion.button>
          <motion.button whileTap={{ scale: 0.9, y: 4 }} onClick={() => (sfx.tap(), answer(false))} disabled={busy || state !== 'ask'} aria-label="No" className="flex min-w-40 flex-col items-center gap-1 rounded-[2rem] bg-[#ef476f] px-8 py-4 font-display text-3xl font-bold text-white shadow-[0_6px_0_0_rgba(0,0,0,0.18)] disabled:opacity-50">
            <X size={56} strokeWidth={3.5} />
            No
          </motion.button>
        </div>
        <p className="max-w-xl text-center text-sm text-ink/60">
          Grown-up tip: when Chirpy is wrong, say it together — “No! It’s <b>not</b> a banana!” Tapping is fine too. Try the same silly game at home: “Is this your shoe? No, it’s not your shoe, it’s Daddy’s shoe!”
        </p>
      </div>
    </KidShell>
  )
}
