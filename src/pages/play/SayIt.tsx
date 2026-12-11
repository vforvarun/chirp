import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Mic, Square } from 'lucide-react'
import { STEPS, hereIs } from '../../data/soundSteps'
import { CUE_PIC } from '../../data/pictoKeys'
import { Picto } from '../../components/Picto'
import { KidShell, Pic, SpeakBtn, AllDone, shuffle } from '../../components/kid'
import { SOUNDS, type Sound } from '../../data/kids'
import { SAY, T } from '../../data/phrases'
import { wordOf } from '../../data/words'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { recordClip, playUrl, micSupported, useMicLevel } from '../../lib/mic'
import { sfx } from '../../lib/fx'

const COLOR = '#ff6b6b'

function SoundCard({ s, star }: { s: Sound; star?: boolean }) {
  const nav = useNavigate()
  return (
    <motion.button
      whileTap={{ scale: 0.93 }}
      onClick={() => {
        say(T.soundIntro(s.name))
        nav('/say/' + s.id)
      }}
      className="relative flex flex-col items-center rounded-[1.8rem] bg-white p-3 shadow-[0_6px_0_0_rgba(0,0,0,0.1)]"
    >
      {star && <span className="absolute -right-1 -top-2 text-2xl">⭐</span>}
      <span className="h-16 w-16">
        <Picto k={CUE_PIC[s.id]} fallback={s.emoji} />
      </span>
      <span className="font-display text-4xl font-bold" style={{ color: s.color }}>
        {s.label}
      </span>
    </motion.button>
  )
}

export function SayHome() {
  const targets = useStore((s) => s.profile.targets)
  const mine = SOUNDS.filter((s) => targets.includes(s.id))
  useEffect(() => {
    say(SAY.pickSound)
  }, [])
  return (
    <KidShell title="Say it!" color={COLOR}>
      {mine.length > 0 && (
        <>
          <div className="mb-2 font-display text-xl font-bold text-ink/70">⭐ My sounds</div>
          <div className="mb-6 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-6">
            {mine.map((s) => (
              <SoundCard key={s.id} s={s} star />
            ))}
          </div>
        </>
      )}
      <div className="mb-2 font-display text-xl font-bold text-ink/70">All sounds</div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-6">
        {SOUNDS.map((s) => (
          <SoundCard key={s.id} s={s} />
        ))}
      </div>
    </KidShell>
  )
}

export function RecordButton({ onDone }: { onDone: (url: string | null) => void }) {
  const [rec, setRec] = useState(false)
  const stopRef = useRef<() => void>(() => {})
  const { level } = useMicLevel(rec)
  const peak = useRef(0)
  const [quiet, setQuiet] = useState(false)
  useEffect(() => {
    if (rec) peak.current = Math.max(peak.current, level)
  }, [rec, level])
  // if nothing loud has come through after a moment, show a friendly “big voice” reminder
  useEffect(() => {
    if (!rec) return setQuiet(false)
    const t = setTimeout(() => setQuiet(peak.current < 0.12), 1600)
    return () => clearTimeout(t)
  }, [rec])
  const start = async () => {
    peak.current = 0
    setRec(true)
    sfx.tap()
    const url = await recordClip(3500, (stop) => (stopRef.current = stop))
    setRec(false)
    onDone(url)
  }
  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => (rec ? stopRef.current() : start())}
        animate={rec ? { scale: 1 + level * 0.35 } : { scale: [1, 1.06, 1] }}
        transition={rec ? { duration: 0.1 } : { duration: 1.4, repeat: Infinity }}
        className={`grid h-28 w-28 place-items-center rounded-full text-white shadow-[0_8px_0_0_rgba(0,0,0,0.18)] ${rec ? 'bg-coral' : 'bg-mint'}`}
        aria-label={rec ? 'Stop' : 'Record'}
      >
        {rec ? <Square size={44} fill="white" /> : <Mic size={54} strokeWidth={2.4} />}
      </motion.button>
      <div className="font-display text-xl font-bold text-ink/70">{rec ? 'I’m listening…' : 'Your turn!'}</div>
      <AnimatePresence>
        {rec && quiet && (
          <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} className="rounded-full bg-sun px-4 py-1.5 font-display text-lg font-bold text-ink shadow-sm">
            <span className="inline-flex items-center gap-2">
              <Picto k="tile:voice" fallback="📣" className="h-9 w-9 rounded-full bg-white" /> Big voice!
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}


// ---------- practice ladder ----------
type Level = 'sound' | 'syllable' | 'word' | 'phrase' | 'sentence'
type Pos = 'start' | 'middle' | 'end'
const LEVELS: { id: Level; label: string }[] = [
  { id: 'sound', label: '1 · Sound' },
  { id: 'syllable', label: '2 · Bits' },
  { id: 'word', label: '3 · Words' },
  { id: 'phrase', label: '4 · Here is…' },
  { id: 'sentence', label: '5 · Sentences' },
]
const TRIES = 5 // tries before a play break (“5 then a turn”)

/** Front camera, mirrored, shown only on this device — nothing is saved or sent. */
function MirrorView({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [err, setErr] = useState(false)
  useEffect(() => {
    let stream: MediaStream | null = null
    let dead = false
    navigator.mediaDevices
      ?.getUserMedia({ video: { facingMode: 'user' }, audio: false })
      .then((s) => {
        if (dead) return s.getTracks().forEach((t) => t.stop())
        stream = s
        if (ref.current) ref.current.srcObject = s
      })
      .catch(() => setErr(true))
    return () => {
      dead = true
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [])
  return (
    <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative">
      <div className="grid h-56 w-56 place-items-center overflow-hidden rounded-[2rem] border-8 border-white bg-ink/80 shadow-[0_8px_0_0_rgba(0,0,0,0.12)] sm:h-64 sm:w-64">
        {err ? (
          <div className="p-4 text-center text-sm font-semibold text-white">Ask a grown-up to let Chirp use the camera — or use a real mirror!</div>
        ) : (
          <video ref={ref} autoPlay playsInline muted className="h-full w-full object-cover" style={{ transform: 'scaleX(-1)' }} />
        )}
      </div>
      <button onClick={onClose} className="absolute -right-2 -top-2 grid h-10 w-10 place-items-center rounded-full bg-white text-lg shadow" aria-label="Close mirror">
        ✕
      </button>
    </motion.div>
  )
}

/** Race car moves one step per try; the flag is the play break. */
function RaceTrack({ tries }: { tries: number }) {
  const at = tries % TRIES
  return (
    <div className="relative h-14 w-full max-w-md rounded-full bg-white/80 shadow-inner">
      <div className="absolute inset-x-6 top-1/2 border-t-4 border-dashed border-ink/15" />
      {Array.from({ length: TRIES }, (_, k) => (
        <div key={k} className={`absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full ${k < at ? 'bg-mint' : 'bg-ink/15'}`} style={{ left: `calc(${(k / TRIES) * 82 + 6}% + 6px)` }} />
      ))}
      <span className="absolute right-2 top-1/2 h-11 w-11 -translate-y-1/2">
        <Picto k="finish" fallback="🏁" />
      </span>
      <motion.span className="absolute top-1/2 h-12 w-16" style={{ y: '-50%' }} animate={{ left: `${2 + (at / TRIES) * 78}%` }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
        <Picto k="racing car" fallback="🏎️" />
      </motion.span>
    </div>
  )
}

const BALLOON_COLOURS = ['#ff6b6b', '#ffbe0b', '#2ec4b6', '#3a86ff', '#f15bb5', '#9b5de5', '#fb8500']
/** A short play break after five tries — pop all the balloons, then back to practising. */
function BalloonBreak({ onDone }: { onDone: () => void }) {
  const balloons = useMemo(() => BALLOON_COLOURS.map((c, k) => ({ c, x: 6 + k * 13 + Math.random() * 4, d: 3 + Math.random() * 2.5, delay: Math.random() * 0.8 })), [])
  const [popped, setPopped] = useState<number[]>([])
  const all = popped.length === balloons.length
  useEffect(() => {
    say(SAY.playTime)
  }, [])
  useEffect(() => {
    if (all) say(SAY.backToWork)
  }, [all])
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-40 overflow-hidden bg-gradient-to-b from-sky to-[#8ecae6]">
      <div className="absolute inset-x-0 top-6 text-center font-display text-3xl font-bold text-white drop-shadow">Pop the balloons!</div>
      {balloons.map((b, k) =>
        popped.includes(k) ? (
          <motion.span key={k} initial={{ scale: 1, opacity: 1 }} animate={{ scale: 2.2, opacity: 0 }} className="pointer-events-none absolute text-6xl" style={{ left: `${b.x}%`, top: '45%' }}>
            💥
          </motion.span>
        ) : (
          <motion.button
            key={k}
            onPointerDown={() => (sfx.pop(), setPopped((p) => [...p, k]))}
            initial={{ y: '110vh' }}
            animate={{ y: ['70vh', '18vh', '70vh'] }}
            transition={{ duration: b.d * 2, delay: b.delay, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 h-28 w-20"
            style={{ left: `${b.x}%` }}
            aria-label="Balloon"
          >
            <svg viewBox="0 0 60 90" className="h-full w-full drop-shadow-md">
              <ellipse cx="30" cy="32" rx="26" ry="31" fill={b.c} />
              <ellipse cx="21" cy="21" rx="6" ry="9" fill="white" opacity="0.35" />
              <path d="M27 62 L33 62 L30 67 Z" fill={b.c} />
              <path d="M30 67 Q24 76 31 90" stroke="#555" strokeWidth="1.5" fill="none" />
            </svg>
          </motion.button>
        ),
      )}
      {all && (
        <div className="absolute inset-x-0 bottom-10 flex justify-center">
          <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }} whileTap={{ scale: 0.92 }} onClick={onDone} className="rounded-full bg-white px-8 py-4 font-display text-3xl font-bold text-ink shadow-[0_6px_0_0_rgba(0,0,0,0.15)]">
            Back to practising!
          </motion.button>
        </div>
      )}
      <button onClick={onDone} className="absolute bottom-3 right-4 text-sm font-semibold text-white/80 underline">
        skip
      </button>
    </motion.div>
  )
}

export function SayPractice() {
  const { id } = useParams()
  const s = SOUNDS.find((x) => x.id === id)!
  const st = STEPS[s.id]
  const store = useStore()
  const wordsAt: Record<Pos, string[]> = { start: s.start, middle: st.mid, end: s.end }
  const positions = (['start', 'middle', 'end'] as const).filter((p) => wordsAt[p].length > 0)
  const levels = LEVELS.filter((l) => l.id !== 'syllable' || st.syllables.length > 0)
  const [level, setLevel] = useState<Level>('word')
  const [pos, setPos] = useState<Pos>('start')
  const [seed, setSeed] = useState(0)
  const usesWords = level === 'word' || level === 'phrase' || level === 'sentence'
  const deck = useMemo(() => {
    if (level === 'sound') return Array.from({ length: TRIES }, () => 'sound')
    if (level === 'syllable') return shuffle(st.syllables).slice(0, TRIES)
    return shuffle(wordsAt[pos]).slice(0, 10)
  }, [s, level, pos, seed]) // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0)
  const [tries, setTries] = useState(0)
  const [breakTime, setBreakTime] = useState(false)
  const [phase, setPhase] = useState<'model' | 'turn' | 'rate'>('model')
  const [clip, setClip] = useState<string | null>(null)
  const [showTip, setShowTip] = useState(false)
  const [mirror, setMirror] = useState(false)
  const [mood, setMood] = useState<'idle' | 'happy' | 'listen'>('idle')
  const hasMic = micSupported()
  const w = deck[i]
  const total = deck.length

  const textFor = (x: string) => (level === 'sound' ? st.kidCue : level === 'syllable' ? x : level === 'word' ? wordOf(x) : level === 'phrase' ? hereIs(wordOf(x)) : T.sentence(x))
  const shown = (x: string) => (level === 'sound' ? `${s.label}${s.label.length === 1 ? s.label + s.label : ''}` : textFor(x))
  // what Chirpy says to model it: the cue for the sound, otherwise lots of good examples
  const modelLine = (x: string) => (level === 'sound' ? [SAY.watchMe, st.kidCue] : level === 'syllable' ? [SAY.listen, x, x, x] : level === 'word' ? [SAY.listen, textFor(x), textFor(x), textFor(x)] : [SAY.listen, textFor(x), textFor(x)])

  const model = async () => {
    setPhase('model')
    setClip(null)
    await say(modelLine(w), 450)
    setPhase(hasMic ? 'turn' : 'rate')
    if (hasMic) say(SAY.yourTurn)
  }
  useEffect(() => {
    if (i < total && !breakTime) model()
  }, [i, level, pos, seed]) // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (l: Level, p = pos) => {
    setLevel(l)
    setPos(p)
    setI(0)
  }
  const afterRecord = async (url: string | null) => {
    setPhase('rate')
    if (url) {
      setClip(url)
      await say(SAY.playBack)
      await playUrl(url)
    }
  }
  const rate = (r: 'great' | 'close' | 'again') => {
    store.rate(s.id, level === 'sound' ? `${s.label} sound` : w, r)
    const t = tries + 1
    setTries(t)
    const needBreak = t % TRIES === 0
    if (r === 'again') {
      sfx.tap()
      if (needBreak) return setBreakTime(true)
      setPhase('model')
      say([SAY.greatTrying, ...modelLine(w).slice(level === 'sound' ? 1 : 0)], 400).then(() => setPhase(hasMic ? 'turn' : 'rate'))
      return
    }
    sfx.right()
    setMood('happy')
    setTimeout(() => setMood('idle'), 1200)
    const n = i + 1
    if (n >= total) {
      store.logPlay('say')
      store.earnSticker()
      setI(n)
      return
    }
    if (needBreak) {
      setBreakTime(true)
      setI(n)
      return
    }
    say(r === 'great' ? pickOne(SAY.great) : SAY.greatTalking)
    setI(n)
  }
  const endBreak = () => {
    setBreakTime(false)
    model()
  }

  const chooser = (
    <div className="mb-3 flex flex-col items-center gap-2">
      <div className="flex flex-wrap justify-center gap-1.5 rounded-full bg-white/60 p-1.5">
        {levels.map((l) => (
          <button key={l.id} onClick={() => pick(l.id)} className={`rounded-full px-3 py-2 font-display text-base font-bold sm:px-4 sm:text-lg ${level === l.id ? 'bg-violet text-white shadow' : ''}`}>
            {l.label}
          </button>
        ))}
      </div>
      {usesWords && positions.length > 1 && (
        <div className="flex flex-wrap justify-center gap-2">
          {positions.map((p) => (
            <button key={p} onClick={() => pick(level, p)} className={`rounded-full px-4 py-1.5 font-display text-base font-bold ${pos === p ? 'bg-ink text-white' : 'bg-white/80'}`}>
              {p === 'start' ? `${s.label}__ start` : p === 'middle' ? `_${s.label}_ middle` : `__${s.label} end`}
            </button>
          ))}
        </div>
      )}
    </div>
  )

  const mirrorBtn = (
    <motion.button whileTap={{ scale: 0.9 }} onClick={() => (setMirror(!mirror), !mirror && say(SAY.mirror))} className={`grid h-14 w-14 place-items-center rounded-full text-3xl shadow-[0_5px_0_0_rgba(0,0,0,0.12)] ${mirror ? 'bg-sun' : 'bg-white'}`} aria-label="Mirror">
      <Picto k="mirror" fallback="🪞" className="h-10 w-10" />
    </motion.button>
  )

  return (
    <KidShell title={`${s.label} · ${st.cueName}`} color={s.color} mood={phase === 'turn' ? 'listen' : mood} back="/say" right={mirrorBtn}>
      {breakTime && <BalloonBreak onDone={endBreak} />}
      {chooser}
      {i >= total ? (
        <AllDone color={s.color} onAgain={() => (setSeed(seed + 1), setI(0))} />
      ) : (
        <div className="flex flex-col items-center gap-4">
          <RaceTrack tries={tries} />
          <div className="flex flex-wrap items-center justify-center gap-5">
            <AnimatePresence mode="wait">
              <motion.div key={w + level + i} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
                {usesWords ? (
                  <Pic w={w} size="xl" speak={false} label={false} onClick={() => say(textFor(w))} />
                ) : (
                  <motion.button whileTap={{ scale: 0.94 }} onClick={() => say(modelLine(w).slice(1), 400)} className="flex h-56 w-56 flex-col items-center justify-center gap-1 rounded-[2rem] bg-white shadow-[0_8px_0_0_rgba(0,0,0,0.1)] sm:h-64 sm:w-64">
                    <span className="h-36 w-36 sm:h-40 sm:w-40">
                      <Picto k={CUE_PIC[s.id]} fallback={st.cueEmoji} />
                    </span>
                    <span className="font-display text-xl font-bold text-ink/70">{st.cueName}</span>
                  </motion.button>
                )}
              </motion.div>
            </AnimatePresence>
            {mirror && <MirrorView onClose={() => setMirror(false)} />}
          </div>
          <div className="max-w-xl rounded-full bg-white px-6 py-2 text-center font-display text-3xl font-bold shadow-sm" style={level === 'sound' || level === 'syllable' ? { color: s.color, fontSize: '2.6rem' } : undefined}>
            {shown(w)}
          </div>
          {level === 'sound' && <div className="max-w-md text-center font-display text-lg text-ink/70">{st.kidCue}</div>}
          <div className="flex items-center gap-5">
            <SpeakBtn text={modelLine(w).slice(1)} />
            {phase === 'turn' && <RecordButton onDone={afterRecord} />}
            {clip && phase === 'rate' && (
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => playUrl(clip)} className="grid h-16 w-16 place-items-center rounded-full bg-white text-3xl shadow-[0_5px_0_0_rgba(0,0,0,0.12)]" aria-label="Hear me again">
                <Picto k="tile:listen" fallback="🙉" className="h-11 w-11" />
              </motion.button>
            )}
          </div>
          {phase === 'rate' && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-xl rounded-[1.6rem] bg-white/90 p-4 text-center shadow-sm">
              <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-soft">Grown-up: how did it sound?</div>
              <div className="grid grid-cols-3 gap-3">
                <button onClick={() => rate('great')} className="rounded-2xl bg-mint py-3 font-display text-xl font-bold text-white shadow-[0_5px_0_0_var(--color-mint-deep)]">
                  Great
                </button>
                <button onClick={() => rate('close')} className="rounded-2xl bg-sun py-3 font-display text-xl font-bold text-ink shadow-[0_5px_0_0_#d99c00]">
                  Close
                </button>
                <button onClick={() => rate('again')} className="rounded-2xl bg-sky py-3 font-display text-xl font-bold text-white shadow-[0_5px_0_0_#1f5fd1]">
                  Again
                </button>
              </div>
              <div className="mt-2 text-xs text-ink-soft">Praise the try. If it wasn’t quite right, just say it back clearly — no need to say “wrong”. Every try moves the race car; after {TRIES} tries there’s a play break.</div>
            </motion.div>
          )}
          <button onClick={() => setShowTip(!showTip)} className="text-sm font-semibold text-ink/60 underline">
            {showTip ? 'Hide' : 'Grown-up tip: how to make this sound'}
          </button>
          {showTip && (
            <div className="max-w-xl space-y-2 rounded-2xl bg-white/90 p-4 text-[0.95rem] leading-relaxed shadow-sm">
              <div>
                <b>{s.label}</b> — {s.cue}
              </div>
              <div>
                <b>
                  Cue: {st.cueEmoji} the “{st.cueName}”.
                </b>{' '}
                Use the same name every time, and show it with your hand or a mirror.
              </div>
              <div>
                <b>The ladder:</b> stay on a step until most tries are “Great”, then move up one: sound → bits (like “{st.syllables[0] ?? s.label}”) → words (start, then end, then middle) → “Here is a…” → sentences. If it gets hard, step back down.
              </div>
              <div className="text-xs text-ink-soft">Most children say this sound clearly {s.age}. Follow your speech pathologist’s plan if it differs.</div>
            </div>
          )}
        </div>
      )}
    </KidShell>
  )
}
