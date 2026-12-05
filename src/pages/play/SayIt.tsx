import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Mic, Square } from 'lucide-react'
import { KidShell, Pic, SpeakBtn, Stars, AllDone, shuffle } from '../../components/kid'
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
      <span className="text-4xl">{s.emoji}</span>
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

type Level = 'word' | 'phrase' | 'sentence'
const textFor = (w: string, l: Level) => (l === 'word' ? wordOf(w) : l === 'phrase' ? T.phrase(w) : T.sentence(w))

function RecordButton({ onDone }: { onDone: (url: string | null) => void }) {
  const [rec, setRec] = useState(false)
  const stopRef = useRef<() => void>(() => {})
  const { level } = useMicLevel(rec)
  const start = async () => {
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
    </div>
  )
}

export function SayPractice() {
  const { id } = useParams()
  const s = SOUNDS.find((x) => x.id === id)!
  const store = useStore()
  const [pos, setPos] = useState<'start' | 'end'>('start')
  const [level, setLevel] = useState<Level>('word')
  const [seed, setSeed] = useState(0)
  const deck = useMemo(() => shuffle(pos === 'start' ? s.start : s.end).slice(0, 8), [s, pos, seed]) // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0)
  const [phase, setPhase] = useState<'model' | 'turn' | 'rate'>('model')
  const [clip, setClip] = useState<string | null>(null)
  const [showTip, setShowTip] = useState(false)
  const [mood, setMood] = useState<'idle' | 'happy' | 'listen'>('idle')
  const hasMic = micSupported()
  const w = deck[i]
  const total = deck.length

  // model the word: "Listen." then the word three times (lots of good examples)
  const model = async () => {
    setPhase('model')
    setClip(null)
    const t = textFor(w, level)
    await say([SAY.listen, t, t, t], 450)
    setPhase(hasMic ? 'turn' : 'rate')
    if (hasMic) say(SAY.yourTurn)
  }
  useEffect(() => {
    if (i < total) model()
  }, [i, level, pos, seed]) // eslint-disable-line react-hooks/exhaustive-deps

  const afterRecord = async (url: string | null) => {
    setPhase('rate')
    if (url) {
      setClip(url)
      await say(SAY.playBack)
      await playUrl(url)
    }
  }
  const rate = (r: 'great' | 'close' | 'again') => {
    store.rate(s.id, w, r)
    if (r === 'again') {
      sfx.tap()
      say([SAY.greatTrying, SAY.listen, textFor(w, level), textFor(w, level)], 400).then(() => setPhase(hasMic ? 'turn' : 'rate'))
      setPhase('model')
      return
    }
    sfx.right()
    setMood('happy')
    setTimeout(() => setMood('idle'), 1200)
    say(r === 'great' ? pickOne(SAY.great) : SAY.greatTalking)
    const n = i + 1
    setI(n)
    if (n >= total) {
      store.logPlay('say')
      store.earnSticker()
    }
  }

  const chooser = (
    <div className="mb-4 flex flex-wrap justify-center gap-2">
      {s.end.length > 0 &&
        (['start', 'end'] as const).map((p) => (
          <button key={p} onClick={() => (setPos(p), setI(0))} className={`rounded-full px-4 py-2 font-display text-lg font-bold ${pos === p ? 'bg-ink text-white' : 'bg-white/80'}`}>
            {p === 'start' ? `${s.label}___ start` : `___${s.label} end`}
          </button>
        ))}
      {(['word', 'phrase', 'sentence'] as const).map((l) => (
        <button key={l} onClick={() => (setLevel(l), setI(0))} className={`rounded-full px-4 py-2 font-display text-lg font-bold ${level === l ? 'bg-violet text-white' : 'bg-white/80'}`}>
          {l === 'word' ? '1 word' : l === 'phrase' ? '2 words' : 'sentence'}
        </button>
      ))}
    </div>
  )

  return (
    <KidShell title={`${s.emoji} ${s.label}`} color={s.color} mood={phase === 'turn' ? 'listen' : mood} back="/say">
      {chooser}
      {i >= total ? (
        <AllDone color={s.color} onAgain={() => (setSeed(seed + 1), setI(0))} />
      ) : (
        <div className="flex flex-col items-center gap-5">
          <Stars total={total} done={i} />
          <AnimatePresence mode="wait">
            <motion.div key={w + level} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
              <Pic w={w} size="xl" speak={false} label={false} onClick={() => say(textFor(w, level))} />
            </motion.div>
          </AnimatePresence>
          <div className="rounded-full bg-white px-6 py-2 font-display text-3xl font-bold shadow-sm">{textFor(w, level)}</div>
          <div className="flex items-center gap-5">
            <SpeakBtn text={textFor(w, level)} />
            {phase === 'turn' && <RecordButton onDone={afterRecord} />}
            {clip && phase === 'rate' && (
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => playUrl(clip)} className="grid h-16 w-16 place-items-center rounded-full bg-white text-3xl shadow-[0_5px_0_0_rgba(0,0,0,0.12)]" aria-label="Hear me again">
                🙉
              </motion.button>
            )}
          </div>
          {phase === 'rate' && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-xl rounded-[1.6rem] bg-white/90 p-4 text-center shadow-sm">
              <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-soft">Grown-up: how did it sound?</div>
              <div className="grid grid-cols-3 gap-3">
                <button onClick={() => rate('great')} className="rounded-2xl bg-mint py-3 font-display text-xl font-bold text-white shadow-[0_5px_0_0_var(--color-mint-deep)]">
                  ⭐ Great
                </button>
                <button onClick={() => rate('close')} className="rounded-2xl bg-sun py-3 font-display text-xl font-bold text-ink shadow-[0_5px_0_0_#d99c00]">
                  👍 Close
                </button>
                <button onClick={() => rate('again')} className="rounded-2xl bg-sky py-3 font-display text-xl font-bold text-white shadow-[0_5px_0_0_#1f5fd1]">
                  🔁 Again
                </button>
              </div>
              <div className="mt-2 text-xs text-ink-soft">Praise the try. If it wasn’t quite right, just say the word back clearly — no need to say “wrong”.</div>
            </motion.div>
          )}
          <button onClick={() => setShowTip(!showTip)} className="text-sm font-semibold text-ink/60 underline">
            {showTip ? 'Hide' : 'Grown-up tip: how to make this sound'}
          </button>
          {showTip && (
            <div className="max-w-xl rounded-2xl bg-white/90 p-4 text-[0.95rem] leading-relaxed shadow-sm">
              <b>{s.label}</b> — {s.cue}
              <div className="mt-1 text-xs text-ink-soft">Most children say this sound clearly {s.age}.</div>
            </div>
          )}
        </div>
      )}
    </KidShell>
  )
}
