import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Chirpy } from '../components/Chirpy'
import { useStore } from '../lib/store'
import { SOUNDS } from '../data/kids'
import { useMicLevel, micSupported } from '../lib/mic'
import { say } from '../lib/voice'
import { SAY } from '../data/phrases'

const AVATARS = ['🐣', '🦄', '🐶', '🐱', '🦖', '🐼', '🦊', '🐸', '🐵', '🐰', '🦁', '🐙']

function MicTest() {
  const [on, setOn] = useState(false)
  const { level, error } = useMicLevel(on)
  if (!micSupported()) return <p className="text-sm text-ink-soft">This browser can’t use the microphone — the voice games will be hidden, everything else works.</p>
  return (
    <div>
      <button onClick={() => setOn(true)} className="rounded-2xl bg-violet px-5 py-3 font-semibold text-white">
        🎤 {on ? 'Listening… say something!' : 'Test the microphone'}
      </button>
      {on && !error && (
        <div className="mt-3 h-4 overflow-hidden rounded-full bg-violet-soft">
          <div className="h-full rounded-full bg-mint transition-[width]" style={{ width: `${Math.round(level * 100)}%` }} />
        </div>
      )}
      {error && <p className="mt-2 text-sm text-coral">Microphone access was blocked. You can allow it later in the browser settings.</p>}
    </div>
  )
}

export function Welcome() {
  const nav = useNavigate()
  const { profile, setProfile } = useStore()
  const [step, setStep] = useState(0)
  const [name, setName] = useState(profile.name)
  const [age, setAge] = useState(profile.age)
  const [avatar, setAvatar] = useState(profile.avatar)
  const [targets, setTargets] = useState<string[]>(profile.targets)
  const finish = () => {
    setProfile({ name: name.trim(), age, avatar, targets, setup: true })
    say(SAY.hello)
    nav('/')
  }
  return (
    <div className="kid-bg min-h-dvh px-4 py-8" style={{ ['--kid' as string]: '#3a86ff' }}>
      <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl rounded-[2rem] bg-white p-6 shadow-[var(--shadow-lift)] sm:p-8">
        <div className="flex items-center gap-4">
          <Chirpy size={90} mood={step === 3 ? 'happy' : 'idle'} />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-violet">For grown-ups · step {step + 1} of 4</div>
            <h1 className="text-3xl font-bold">{['Welcome to Chirp!', 'About your child', 'Sounds to practise', 'Let Chirpy listen'][step]}</h1>
          </div>
        </div>

        {step === 0 && (
          <div className="mt-5 space-y-3 text-[1.05rem] leading-relaxed">
            <p>Chirp is a free, playful helper for children aged 3–7 who are learning to talk, understand and be understood.</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li><b>For your child:</b> listening games, sound practice, words, stories, a talking picture board, voice games and more — everything is spoken, so no reading is needed.</li>
              <li><b>For you:</b> simple, research-based ways to help your child communicate during everyday life — inspired by parent-coaching programs such as those from The Hanen Centre, plus dialogic reading and AAC research.</li>
            </ul>
            <div className="rounded-2xl bg-sun-soft p-4 text-sm">
              <b>Please note:</b> Chirp supports — but does not replace — a speech pathologist. If you have any concerns about your child’s talking, please don’t wait: see the Milestones section in the grown-ups area.
            </div>
            <div className="rounded-2xl bg-mint-soft p-4 text-sm">
              <b>Private by design:</b> nothing leaves this device. Voice recordings are only kept until the screen closes, and are never uploaded.
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="mt-5 space-y-5">
            <label className="block">
              <span className="font-semibold">Child’s first name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mia" className="mt-1.5 w-full rounded-2xl border-2 border-line px-4 py-3 text-lg font-semibold outline-none focus:border-violet" />
            </label>
            <div>
              <div className="font-semibold">Age</div>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {[3, 4, 5, 6, 7].map((a) => (
                  <button key={a} onClick={() => setAge(a)} className={`h-14 w-14 rounded-2xl border-2 font-display text-2xl font-bold ${age === a ? 'border-violet bg-violet text-white' : 'border-line'}`}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="font-semibold">Pick a buddy</div>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {AVATARS.map((a) => (
                  <button key={a} onClick={() => setAvatar(a)} className={`grid h-14 w-14 place-items-center rounded-2xl text-3xl ${avatar === a ? 'bg-sun ring-4 ring-sun/40' : 'bg-cream'}`}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-4">
            <p className="text-ink-soft">If your child’s speech pathologist has chosen sounds to work on, select them here — they’ll be shown first in <b>Say it!</b> Not sure? Skip this; you can change it any time in Settings.</p>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {SOUNDS.map((s) => {
                const on = targets.includes(s.id)
                return (
                  <button key={s.id} onClick={() => setTargets(on ? targets.filter((x) => x !== s.id) : [...targets, s.id])} className={`rounded-2xl border-2 p-2 text-center ${on ? 'border-transparent text-white' : 'border-line'}`} style={on ? { background: s.color } : {}}>
                    <div className="font-display text-2xl font-bold">{s.label}</div>
                    <div className={`text-[11px] ${on ? 'text-white/90' : 'text-ink-soft'}`}>{s.age}</div>
                  </button>
                )
              })}
            </div>
            <p className="mt-3 text-xs text-ink-soft">Ages show roughly when most children say each sound clearly. Many children are still learning later sounds like r and th until 6 or 7.</p>
          </div>
        )}

        {step === 3 && (
          <div className="mt-5 space-y-4">
            <p>Some games use the microphone: your child hears their own voice played back, and the voice games react to sounds. Chirp never judges or scores your child’s speech automatically — <b>you</b> give the gentle feedback.</p>
            <MicTest />
          </div>
        )}

        <div className="mt-8 flex justify-between gap-3">
          {step > 0 ? (
            <button onClick={() => setStep(step - 1)} className="rounded-2xl px-5 py-3 font-semibold text-ink-soft">
              ← Back
            </button>
          ) : (
            <span />
          )}
          {step < 3 ? (
            <button onClick={() => setStep(step + 1)} className="rounded-2xl bg-violet px-7 py-3 font-semibold text-white shadow-[0_5px_0_0_var(--color-violet-deep)]">
              {step === 2 && !targets.length ? 'Skip' : 'Next'} →
            </button>
          ) : (
            <button onClick={finish} className="rounded-2xl bg-mint px-7 py-3 font-display text-xl font-bold text-white shadow-[0_5px_0_0_var(--color-mint-deep)]">
              Let’s play! 🎉
            </button>
          )}
        </div>
      </motion.div>
    </div>
  )
}
