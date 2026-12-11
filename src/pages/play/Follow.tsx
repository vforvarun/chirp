import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { KidShell, SpeakBtn, Stars, AllDone, useRounds, sample, shuffle } from '../../components/kid'
import { CATEGORIES, FOLLOW_SETS, COLOURS, SHAPES, SIZE_WORDS, PLACES, PLACE_THINGS } from '../../data/kids'
import { SAY, T } from '../../data/phrases'
import { pic } from '../../data/words'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { Picto, pictoUrl } from '../../components/Picto'

const COLOR = '#06d6a0'
const LEVELS = [
  { id: '1', k: 'tile:follow', name: 'Touch it', emoji: '👆', hint: 'One-step instructions' },
  { id: '2', k: 'colours', name: 'Colours & shapes', emoji: '🔴', hint: 'Listening for two details' },
  { id: '3', k: 'board:big', name: 'Big & little', emoji: '🐘', hint: 'Size words' },
  { id: '4', k: 'two', name: 'Two steps', emoji: '✌️', hint: 'Remembering two things in order' },
  { id: '5', k: 'box', name: 'Where is it?', emoji: '📦', hint: 'In, on, under, next to' },
]
const HEX: Record<string, string> = { red: '#ef476f', blue: '#3a86ff', yellow: '#ffd166', green: '#06d6a0' }

export function FollowHome() {
  const nav = useNavigate()
  return (
    <KidShell title="Follow me" color={COLOR}>
      <div className="grid gap-4 sm:grid-cols-2">
        {LEVELS.map((l) => (
          <motion.button key={l.id} whileTap={{ scale: 0.95 }} onClick={() => nav('/follow/' + l.id)} className="flex items-center gap-4 rounded-[2rem] bg-white p-5 text-left shadow-[0_6px_0_0_rgba(0,0,0,0.1)]">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-white p-1 ring-4 ring-[#d9f6f3]">
              <Picto k={l.k} fallback={l.emoji} />
            </span>
            <span>
              <span className="block font-display text-2xl font-bold">{l.name}</span>
              <span className="text-sm text-ink-soft">{l.hint}</span>
            </span>
          </motion.button>
        ))}
      </div>
    </KidShell>
  )
}

function Shape({ shape, color, size = 110 }: { shape: string; color: string; size?: number }) {
  const c = HEX[color]
  return (
    <svg viewBox="0 0 100 100" width={size} height={size}>
      {shape === 'circle' && <circle cx={50} cy={50} r={40} fill={c} />}
      {shape === 'square' && <rect x={12} y={12} width={76} height={76} rx={8} fill={c} />}
      {shape === 'star' && <path d="M50 6 L62 38 L96 38 L68 58 L79 92 L50 71 L21 92 L32 58 L4 38 L38 38 Z" fill={c} />}
      {shape === 'heart' && <path d="M50 88 C10 60 4 34 22 20 C36 10 48 20 50 30 C52 20 64 10 78 20 C96 34 90 60 50 88 Z" fill={c} />}
    </svg>
  )
}

function BoxScene({ thing, place }: { thing: string; place: string }) {
  // a simple open box; the animal is placed in, on, under or next to it
  const e = pic(thing)
  const pos: Record<string, { x: number; y: number; behind?: boolean }> = { in: { x: 50, y: 52, behind: true }, on: { x: 50, y: 22 }, under: { x: 50, y: 96 }, 'next to': { x: 92, y: 72 } }
  const p = pos[place]
  const box = (
    <g>
      <path d="M22 48 L78 48 L78 88 L22 88 Z" fill="#c8915a" stroke="#8a5a2b" strokeWidth={3} />
      <path d="M22 48 L10 36 M78 48 L90 36" stroke="#8a5a2b" strokeWidth={3} />
    </g>
  )
  const sz = place === 'in' ? 40 : 34
  const url = pictoUrl(thing)
  const animal = url ? (
    <image href={url} x={p.x - sz / 2} y={p.y - sz / 2} width={sz} height={sz} />
  ) : (
    <text x={p.x} y={p.y} fontSize={place === 'in' ? 34 : 30} textAnchor="middle" dominantBaseline="middle">
      {e}
    </text>
  )
  return (
    <svg viewBox="0 0 120 120" className="h-44 w-44 sm:h-56 sm:w-56">
      {place === 'under' ? (
        <g>
          <line x1={26} y1={88} x2={26} y2={112} stroke="#8a5a2b" strokeWidth={4} />
          <line x1={74} y1={88} x2={74} y2={112} stroke="#8a5a2b" strokeWidth={4} />
          <g transform="translate(0 -12)">{box}</g>
          {animal}
        </g>
      ) : p.behind ? (
        <g>
          {animal}
          {box}
        </g>
      ) : (
        <g>
          {box}
          {animal}
        </g>
      )}
    </svg>
  )
}

interface Round {
  prompt: string[]
  options: { key: string; node: ReactNode }[]
  answer: string[] // keys to tap, in order
}

function makeRound(level: string): Round {
  if (level === '2') {
    const items = shuffle(COLOURS.flatMap((c) => SHAPES.map((s) => `${c} ${s}`))).filter((x, i, a) => a.findIndex((y) => y.split(' ')[0] === x.split(' ')[0] && y.split(' ')[1] === x.split(' ')[1]) === i)
    const opts = items.slice(0, 4)
    const t = pickOne(opts)
    const [c, s] = t.split(' ')
    return { prompt: [T.colourShape(c, s)], options: opts.map((k) => ({ key: k, node: <Shape color={k.split(' ')[0]} shape={k.split(' ')[1]} /> })), answer: [t] }
  }
  if (level === '3') {
    const [a, b] = sample(SIZE_WORDS, 2)
    const opts = shuffle([`big ${a}`, `little ${a}`, `big ${b}`, `little ${b}`])
    const t = pickOne(opts)
    const [sz, w] = [t.split(' ')[0], t.split(' ').slice(1).join(' ')]
    return { prompt: [T.size(sz === 'big', w)], options: opts.map((k) => ({ key: k, node: <Picto k={k.split(' ').slice(1).join(' ')} fallback={pic(k.split(' ').slice(1).join(' '))} className={k.startsWith('big') ? 'h-36 w-36' : 'h-14 w-14'} /> })), answer: [t] }
  }
  if (level === '5') {
    const thing = pickOne(PLACE_THINGS)
    const places = sample(PLACES, 3)
    const t = pickOne(places)
    return { prompt: [T.place(thing, t)], options: places.map((p) => ({ key: p, node: <BoxScene thing={thing} place={p} /> })), answer: [t] }
  }
  const setId = pickOne(FOLLOW_SETS)
  const set = CATEGORIES.find((c) => c.id === setId)!
  const opts = sample(set.words, 4)
  if (level === '4') {
    const [a, b] = sample(opts, 2)
    return { prompt: [T.touch(a), T.then(b)], options: opts.map((k) => ({ key: k, node: <Picto k={k} fallback={pic(k)} className="h-28 w-28" /> })), answer: [a, b] }
  }
  const t = pickOne(opts)
  return { prompt: [T.touch(t)], options: opts.map((k) => ({ key: k, node: <Picto k={k} fallback={pic(k)} className="h-28 w-28" /> })), answer: [t] }
}

export function FollowGame() {
  const { level = '1' } = useParams()
  const store = useStore()
  const total = 6
  const { round, stars, finished, next, restart } = useRounds(total, 'follow')
  const r = useMemo(() => makeRound(level), [round, level])
  const [taps, setTaps] = useState<string[]>([])
  const [wrong, setWrong] = useState<string | null>(null)
  useEffect(() => {
    if (finished) return
    setTaps([])
    setWrong(null)
    const t = setTimeout(() => say(r.prompt, 250), 350)
    return () => clearTimeout(t)
  }, [r, finished])

  const tap = async (key: string) => {
    if (taps.length >= r.answer.length) return
    const want = r.answer[taps.length]
    if (key === want) {
      sfx.tap()
      const t = [...taps, key]
      setTaps(t)
      if (t.length === r.answer.length) {
        sfx.right()
        store.scoreGame('follow', true)
        await say(pickOne(SAY.great))
        next(true)
      }
    } else {
      sfx.wrong()
      store.scoreGame('follow', false)
      setWrong(key)
      setTimeout(() => setWrong(null), 700)
      setTaps([])
      await say([SAY.tryAgain[1], ...r.prompt], 250)
    }
  }

  return (
    <KidShell title={LEVELS.find((l) => l.id === level)!.name} color={COLOR} back="/follow">
      {finished ? (
        <AllDone color={COLOR} onAgain={restart} />
      ) : (
        <div className="flex flex-col items-center gap-6">
          <Stars total={total} done={stars} />
          <SpeakBtn text={r.prompt} />
          <div className={`grid gap-5 ${r.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {r.options.map((o) => {
              const n = taps.indexOf(o.key)
              return (
                <motion.button
                  key={o.key + round}
                  whileTap={{ scale: 0.9 }}
                  animate={wrong === o.key ? { x: [0, -8, 8, -5, 0] } : n >= 0 ? { scale: [1, 1.1, 1] } : {}}
                  onClick={() => tap(o.key)}
                  className={`relative grid min-h-36 min-w-36 place-items-center rounded-[2rem] bg-white p-3 shadow-[0_6px_0_0_rgba(0,0,0,0.1)] ${n >= 0 ? 'ring-8 ring-mint' : ''}`}
                >
                  {o.node}
                  {n >= 0 && r.answer.length > 1 && <span className="absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-full bg-mint font-display text-xl font-bold text-white">{n + 1}</span>}
                </motion.button>
              )
            })}
          </div>
        </div>
      )}
    </KidShell>
  )
}
