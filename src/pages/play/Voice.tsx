import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { KidShell, Stars, AllDone, BigBtn, shuffle } from '../../components/kid'
import { Chirpy } from '../../components/Chirpy'
import { ANIMAL_SOUNDS } from '../../data/kids'
import { SAY, T } from '../../data/phrases'
import { pic } from '../../data/words'
import { say, pickOne } from '../../lib/voice'
import { useMicLevel, micSupported } from '../../lib/mic'
import { useStore } from '../../lib/store'
import { celebrate, sfx } from '../../lib/fx'
import { Picto } from '../../components/Picto'

const COLOR = '#fb8500'
const GAMES = [
  { id: 'rocket', k: 'rocket', name: 'Rocket', emoji: '🚀', hint: 'Make a long “aaah” sound' },
  { id: 'balloon', k: 'balloon', name: 'Balloons', emoji: '🎈', hint: 'Blow them up with your voice' },
  { id: 'animals', k: 'cow', name: 'Animal turns', emoji: '🐮', hint: 'Copy the animal sounds' },
  { id: 'loud', k: 'lion', name: 'Mouse & lion', emoji: '🦁', hint: 'Whisper and roar' },
]

export function VoiceHome() {
  const nav = useNavigate()
  return (
    <KidShell title="Voice games" color={COLOR}>
      {!micSupported() && <div className="mb-4 rounded-2xl bg-white p-4 text-center font-semibold">These games need a microphone. Try Safari on iPad or Edge/Chrome on a computer.</div>}
      <div className="grid gap-4 sm:grid-cols-2">
        {GAMES.map((g) => (
          <motion.button key={g.id} whileTap={{ scale: 0.95 }} onClick={() => nav('/voice/' + g.id)} className="flex items-center gap-4 rounded-[2rem] bg-white p-5 text-left shadow-[0_6px_0_0_rgba(0,0,0,0.1)]">
            <Picto k={g.k} fallback={g.emoji} className="h-20 w-20" />
            <span>
              <span className="block font-display text-2xl font-bold">{g.name}</span>
              <span className="text-sm text-ink-soft">{g.hint}</span>
            </span>
          </motion.button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-ink/60">Grown-up tip: these games reward any voice — sounds, words, singing. Have a go together and take turns!</p>
    </KidShell>
  )
}

const VOICE = 0.12 // level that counts as "making a sound"

function Rocket({ level, onWin }: { level: number; onWin: () => void }) {
  const [h, setH] = useState(0)
  const hr = useRef(0)
  const won = useRef(false)
  useEffect(() => {
    hr.current = level > VOICE ? Math.min(100, hr.current + 0.9 + level * 1.6) : Math.max(0, hr.current - 0.35)
    setH(hr.current)
    if (hr.current >= 100 && !won.current) {
      won.current = true
      setTimeout(onWin, 300)
    }
  }, [level, onWin])
  return (
    <div className="relative mx-auto h-[55vh] w-full max-w-md overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-[#1b1446] via-[#3a2a8a] to-[#7fd3ff]">
      {Array.from({ length: 20 }, (_, i) => (
        <span key={i} className="absolute text-xs text-white/70" style={{ left: `${(i * 37) % 95}%`, top: `${(i * 23) % 60}%` }}>
          ✦
        </span>
      ))}
      <div className="absolute bottom-0 h-10 w-full bg-[#7cb518]" />
      <motion.div className="absolute left-1/2 h-32 w-32 -translate-x-1/2 text-8xl" animate={{ bottom: `calc(${h * 0.8}% + 30px)`, rotate: level > VOICE ? [-2, 2, -2] : 0 }} transition={{ duration: 0.15 }}>
        <Picto k="rocket" fallback="🚀" />
        {level > VOICE && <motion.div className="mx-auto -mt-3 text-center text-5xl" animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.2, repeat: Infinity }}>🔥</motion.div>}
      </motion.div>
      <div className="absolute right-3 top-3 h-16 w-16 overflow-hidden rounded-xl">
        <Picto k="moon" fallback="🌙" />
      </div>
    </div>
  )
}

function Balloon({ level, onPop }: { level: number; onPop: () => void }) {
  const [size, setSize] = useState(1)
  const [popped, setPopped] = useState(false)
  const sz = useRef(1)
  useEffect(() => {
    if (popped || level <= VOICE) return
    sz.current = Math.min(3, sz.current + level * 0.05)
    setSize(sz.current)
    if (sz.current >= 3) {
      setPopped(true)
      sfx.pop()
      celebrate()
      setTimeout(() => {
        sz.current = 1
        setSize(1)
        setPopped(false)
        onPop()
      }, 1600)
    }
  }, [level, popped, onPop])
  return (
    <div className="grid h-[55vh] place-items-center">
      {popped ? (
        <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1.5 }} className="text-9xl">
          💥
        </motion.div>
      ) : (
        <motion.div animate={{ scale: size, rotate: level > VOICE ? [-3, 3, -3] : 0 }} transition={{ duration: 0.15 }} className="h-40 w-40">
          <Picto k="balloon" fallback="🎈" />
        </motion.div>
      )}
    </div>
  )
}

function Meter({ level, quiet }: { level: number; quiet?: boolean }) {
  return (
    <div className="mx-auto mt-4 flex max-w-xl items-center gap-3">
      <Picto k="mouse" fallback="🐭" className="h-14 w-14" />
      <div className="relative h-8 flex-1 overflow-hidden rounded-full bg-white shadow-inner">
        <motion.div className="h-full rounded-full" animate={{ width: `${Math.round(level * 100)}%`, background: quiet ? '#06d6a0' : '#ef476f' }} transition={{ duration: 0.1 }} />
      </div>
      <Picto k="lion" fallback="🦁" className="h-14 w-14" />
    </div>
  )
}

export function VoiceGame() {
  const { id = 'rocket' } = useParams()
  const store = useStore()
  const game = GAMES.find((g) => g.id === id)!
  const [on, setOn] = useState(false)
  const { level, error } = useMicLevel(on)
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)
  const [mood, setMood] = useState<'idle' | 'happy' | 'listen'>('listen')
  const target = id === 'balloon' ? 3 : id === 'rocket' ? 1 : 6
  const [animals] = useState(() => shuffle(ANIMAL_SOUNDS).slice(0, 6))
  const [turn, setTurn] = useState<'chirpy' | 'child'>('chirpy')
  const heard = useRef(0)

  const win = () => {
    const n = count + 1
    setCount(n)
    setMood('happy')
    sfx.cheer()
    say(pickOne(SAY.great))
    setTimeout(() => setMood('listen'), 1200)
    if (n >= target) {
      setOn(false)
      setDone(true)
      store.logPlay('voice')
      store.earnSticker()
    }
  }

  const start = () => {
    setOn(true)
    setCount(0)
    setDone(false)
    if (id === 'rocket') say(SAY.rocket)
    if (id === 'balloon') say(SAY.balloon)
    if (id === 'animals') prompt(0)
    if (id === 'loud') loudPrompt(0)
  }

  // animal turn-taking: Chirpy says it, then waits for the child's voice
  const prompt = async (k: number) => {
    setTurn('chirpy')
    await say(T.animal(animals[k].animal, animals[k].sound))
    heard.current = 0
    setTurn('child')
  }
  const loudPrompt = async (k: number) => {
    setTurn('chirpy')
    await say(k % 2 === 0 ? SAY.mouse : SAY.lion)
    heard.current = 0
    setTurn('child')
  }
  // detect the child's turn
  useEffect(() => {
    if (!on || turn !== 'child' || done) return
    const quietRound = id === 'loud' && count % 2 === 0
    const ok = id === 'loud' ? (quietRound ? level > 0.05 && level < 0.45 : level > 0.5) : level > VOICE
    if (ok) heard.current += 1
    if (heard.current > 12) {
      setTurn('chirpy')
      heard.current = 0
      const n = count + 1
      if (id === 'loud') say(quietRound ? SAY.quiet : SAY.loud)
      else say(SAY.heardYou)
      setTimeout(() => {
        win()
        if (n < target) setTimeout(() => (id === 'loud' ? loudPrompt(n) : prompt(n)), 1500)
      }, 900)
    }
  }, [level]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <KidShell title={game.name} color={COLOR} back="/voice" chirpy={id !== 'animals'} mood={mood}>
      {done ? (
        <AllDone color={COLOR} onAgain={start} />
      ) : !on ? (
        <div className="mt-10 flex flex-col items-center gap-6 text-center">
          <Picto k={game.k} fallback={game.emoji} className="h-44 w-44" />
          <BigBtn color={COLOR} onClick={start} className="!text-3xl">
            Start!
          </BigBtn>
          <p className="max-w-md text-sm text-ink/60">The microphone listens for sounds only while the game is open. Nothing is recorded or saved.</p>
          {error && <p className="font-semibold text-coral">{SAY.micHelp}</p>}
        </div>
      ) : (
        <div>
          {target > 1 && <Stars total={target} done={count} />}
          {id === 'rocket' && <Rocket level={level} onWin={win} />}
          {id === 'balloon' && <Balloon level={level} onPop={win} />}
          {id === 'animals' && animals[count] && (
            <div className="mt-6 flex flex-col items-center gap-4">
              <div className="flex items-end gap-6">
                <motion.span key={count} initial={{ scale: 0.4 }} animate={{ scale: 1, rotate: turn === 'child' && level > VOICE ? [-6, 6, -6] : 0 }} className="h-44 w-44">
                  <Picto k={animals[count].animal} fallback={pic(animals[count].animal)} />
                </motion.span>
                <Chirpy size={130} mood={turn === 'child' ? 'listen' : mood} />
              </div>
              <div className="rounded-full bg-white px-6 py-3 font-display text-3xl font-bold">“{animals[count].sound}!”</div>
              <div className="font-display text-2xl font-bold text-ink/60">{turn === 'child' ? 'Your turn!' : 'Chirpy’s turn'}</div>
            </div>
          )}
          {id === 'loud' && (
            <div className="mt-6 text-center">
              <motion.div animate={{ scale: 1 + level * 0.6 }} transition={{ duration: 0.1 }} className="mx-auto h-36 w-36">
                <Picto k={count % 2 === 0 ? 'mouse' : 'lion'} fallback={count % 2 === 0 ? '🐭' : '🦁'} />
              </motion.div>
              <div className="mt-2 font-display text-3xl font-bold">{count % 2 === 0 ? 'Whisper like a mouse' : 'Roar like a lion!'}</div>
              <Meter level={level} quiet={count % 2 === 0} />
            </div>
          )}
          {id !== 'loud' && (
            <div className="mx-auto mt-4 h-4 max-w-md overflow-hidden rounded-full bg-white/70">
              <motion.div className="h-full rounded-full bg-mint" animate={{ width: `${Math.round(level * 100)}%` }} transition={{ duration: 0.1 }} />
            </div>
          )}
        </div>
      )}
    </KidShell>
  )
}
