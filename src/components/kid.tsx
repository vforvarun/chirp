import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Home, Volume2 } from 'lucide-react'
import { Chirpy, type Mood } from './Chirpy'
import { say } from '../lib/voice'
import { pic, wordOf } from '../data/words'
import { useStore } from '../lib/store'
import { Picto } from './Picto'
import { celebrate, sfx } from '../lib/fx'
import { SAY } from '../data/phrases'

/** Full-screen frame for a children's activity. */
export function KidShell({ title, color = '#ffbe0b', children, mood = 'idle', chirpy = true, right, back = '/' }: { title: string; color?: string; children: ReactNode; mood?: Mood; chirpy?: boolean; right?: ReactNode; back?: string }) {
  const nav = useNavigate()
  return (
    <div className="kid-bg relative min-h-dvh overflow-x-hidden" style={{ ['--kid' as string]: color }}>
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 pt-4">
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => nav(back)} aria-label="Home" className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white text-ink shadow-[0_5px_0_0_rgba(0,0,0,0.12)]">
          <Home size={30} strokeWidth={2.6} />
        </motion.button>
        <motion.button whileTap={{ scale: 0.95 }} onClick={() => say(title)} className="min-w-0 flex-1 truncate rounded-full px-6 py-3 text-left font-display text-2xl font-bold text-white shadow-[0_5px_0_0_rgba(0,0,0,0.15)] sm:text-3xl" style={{ background: color }}>
          {title}
        </motion.button>
        {right}
      </div>
      <div className="mx-auto max-w-5xl px-4 pb-32 pt-5">{children}</div>
      {chirpy && (
        <div className="pointer-events-none fixed bottom-2 right-2 z-10 sm:bottom-4 sm:right-4">
          <Chirpy size={96} mood={mood} />
        </div>
      )}
    </div>
  )
}

/** A big tappable picture. */
export function Pic({ w, size = 'lg', onClick, state, label = true, speak = true, className = '', disabled }: { w: string; size?: 'sm' | 'md' | 'lg' | 'xl'; onClick?: () => void; state?: 'right' | 'wrong' | 'picked' | null; label?: boolean; speak?: boolean; className?: string; disabled?: boolean }) {
  const dims = { sm: 'h-20 w-20 p-2 text-4xl', md: 'h-28 w-28 p-2.5 text-6xl', lg: 'h-36 w-36 p-3 text-7xl sm:h-40 sm:w-40 sm:text-8xl', xl: 'h-56 w-56 p-5 text-[8rem] sm:h-64 sm:w-64 sm:text-[9rem]' }[size]
  const ring = state === 'right' ? 'ring-8 ring-mint' : state === 'wrong' ? 'ring-8 ring-coral/70' : state === 'picked' ? 'ring-8 ring-sun' : ''
  return (
    <motion.button
      disabled={disabled}
      whileTap={{ scale: 0.9 }}
      animate={state === 'right' ? { scale: [1, 1.12, 1], rotate: [0, -4, 4, 0] } : state === 'wrong' ? { x: [0, -8, 8, -5, 0] } : {}}
      onClick={() => {
        sfx.tap()
        if (speak) say(wordOf(w))
        onClick?.()
      }}
      className={`flex flex-col items-center gap-1 ${className}`}
    >
      <span className={`grid place-items-center rounded-[2rem] bg-white leading-none shadow-[0_6px_0_0_rgba(0,0,0,0.1)] ${dims} ${ring}`}>
        <Picto k={w} fallback={pic(w)} />
      </span>
      {label && <span className="font-display text-lg font-semibold text-ink/80">{wordOf(w)}</span>}
    </motion.button>
  )
}

export function SpeakBtn({ text, className = '' }: { text: string | string[]; className?: string }) {
  return (
    <motion.button whileTap={{ scale: 0.9 }} onClick={() => say(text)} aria-label="Hear it again" className={`grid h-16 w-16 place-items-center rounded-full bg-white text-violet shadow-[0_5px_0_0_rgba(0,0,0,0.12)] ${className}`}>
      <Volume2 size={32} strokeWidth={2.6} />
    </motion.button>
  )
}

/** Row of stars showing progress through a game. */
export function Stars({ total, done }: { total: number; done: number }) {
  return (
    <div className="flex justify-center gap-2">
      {Array.from({ length: total }, (_, i) => (
        <motion.span key={i} animate={i < done ? { scale: [1, 1.4, 1] } : {}} className={`text-3xl ${i < done ? '' : 'opacity-25 grayscale'}`}>
          ⭐
        </motion.span>
      ))}
    </div>
  )
}

/** Shown whenever a sticker is earned. */
export function StickerReward() {
  const st = useStore((s) => s.newSticker)
  const clear = useStore((s) => s.clearNewSticker)
  useEffect(() => {
    if (!st) return
    celebrate()
    sfx.cheer()
    say([SAY.sticker])
  }, [st])
  return (
    <AnimatePresence>
      {st && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={clear} className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-6 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.4, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', bounce: 0.5 }} className="flex flex-col items-center rounded-[2.5rem] bg-white px-10 py-8 text-center shadow-2xl">
            <Chirpy size={110} mood="happy" />
            <motion.div animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }} transition={{ duration: 1.2, repeat: Infinity }} className="my-2 text-[7rem] leading-none">
              {st}
            </motion.div>
            <div className="font-display text-3xl font-bold">New sticker!</div>
            <button className="mt-5 rounded-full bg-mint px-10 py-4 font-display text-2xl font-bold text-white shadow-[0_6px_0_0_var(--color-mint-deep)]">Yay!</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Simple round counter for games: call `next(ok)` after each answer. */
export function useRounds(total: number, activity: string) {
  const [round, setRound] = useState(0)
  const [stars, setStars] = useState(0)
  const store = useStore()
  const finished = round >= total
  const next = (ok: boolean) => {
    if (ok) setStars((s) => s + 1)
    const r = round + 1
    setRound(r)
    if (r >= total) {
      store.logPlay(activity)
      store.earnSticker()
    }
  }
  const restart = () => {
    setRound(0)
    setStars(0)
  }
  return { round, stars, finished, next, restart }
}

/** Shown at the end of a game. */
export function AllDone({ onAgain, color = '#2ec4b6' }: { onAgain: () => void; color?: string }) {
  const nav = useNavigate()
  useEffect(() => {
    const t = setTimeout(() => say(SAY.allDone), 2600)
    return () => clearTimeout(t)
  }, [])
  return (
    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mt-10 flex flex-col items-center gap-6 text-center">
      <Chirpy size={170} mood="happy" />
      <div className="font-display text-4xl font-bold">All done!</div>
      <div className="flex flex-wrap justify-center gap-4">
        <BigBtn color={color} onClick={onAgain}>
          Again!
        </BigBtn>
        <BigBtn color="#9b5de5" onClick={() => nav('/')}>
          Home
        </BigBtn>
      </div>
    </motion.div>
  )
}

export function BigBtn({ children, onClick, color = '#2ec4b6', className = '', disabled }: { children: ReactNode; onClick?: () => void; color?: string; className?: string; disabled?: boolean }) {
  return (
    <motion.button disabled={disabled} whileTap={{ scale: 0.92, y: 4 }} onClick={onClick} className={`rounded-full px-8 py-4 font-display text-2xl font-bold text-white shadow-[0_6px_0_0_rgba(0,0,0,0.18)] disabled:opacity-40 ${className}`} style={{ background: color }}>
      {children}
    </motion.button>
  )
}

/** Shuffle helper */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export const sample = <T,>(arr: readonly T[], n: number): T[] => shuffle([...arr]).slice(0, n)
