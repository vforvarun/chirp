import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Page, Card } from '../../components/ui'
import { useStore, streak, todayKey } from '../../lib/store'
import { STRATEGIES } from '../../data/grownups'

const LINKS = [
  { to: '/grown/strategies', emoji: '💡', title: 'Talking strategies', sub: 'Simple ways to help, every day', color: '#ece8ff' },
  { to: '/grown/routines', emoji: '🏠', title: 'Everyday routines', sub: 'Meals, bath, bedtime and more', color: '#d9f6f3' },
  { to: '/grown/progress', emoji: '📈', title: 'Progress & notes', sub: 'What your child has practised', color: '#fff3cc' },
  { to: '/grown/milestones', emoji: '🧭', title: 'Milestones & getting help', sub: 'What to expect, when to ask', color: '#ffe5e5' },
  { to: '/grown/settings', emoji: '⚙️', title: 'Settings', sub: 'Child, target sounds, voice', color: '#e1ecff' },
  { to: '/grown/about', emoji: 'ℹ️', title: 'About Chirp', sub: 'Approach, privacy, sources', color: '#f3f1fa' },
]

export function GrownHome() {
  const nav = useNavigate()
  const s = useStore()
  const day = Math.floor(Date.now() / 86400000)
  const tip = STRATEGIES[day % STRATEGIES.length]
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return { label: d.toLocaleDateString('en-AU', { weekday: 'narrow' }), n: s.days[todayKey(d)]?.plays ?? 0 }
  })
  const max = Math.max(1, ...week.map((w) => w.n))
  return (
    <Page>
      <div className="mb-5 flex items-center justify-between">
        <button onClick={() => nav('/')} className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 font-semibold shadow-[var(--shadow-card)]">
          <ArrowLeft size={18} /> Back to playing
        </button>
      </div>
      <h1 className="text-3xl font-bold">
        Hello! Here’s how {s.profile.name || 'your child'} is going {s.profile.avatar}
      </h1>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <div className="text-sm font-semibold text-ink-soft">This week</div>
          <div className="mt-3 flex h-24 items-end gap-2">
            {week.map((w, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className="w-full rounded-t-lg bg-mint" style={{ height: `${(w.n / max) * 72 + (w.n ? 6 : 2)}px`, opacity: w.n ? 1 : 0.25 }} />
                <span className="text-xs text-ink-soft">{w.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 text-sm">🔥 {streak(s.days)}-day streak · ⭐ {s.stickers.length} stickers</div>
        </Card>
        <Card className="p-5 md:col-span-2">
          <div className="text-xs font-bold uppercase tracking-wider text-violet">Today’s strategy to try</div>
          <div className="mt-1 text-2xl font-bold">
            {tip.emoji} {tip.title}
          </div>
          <p className="mt-1 text-ink-soft">{tip.what}</p>
          <Link to={`/grown/strategies/${tip.id}`} className="mt-3 inline-block font-semibold text-violet">
            How to do it →
          </Link>
        </Card>
      </div>
      <Card className="mt-4 p-5">
        <div className="font-semibold">A good daily routine (10–15 minutes)</div>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-ink-soft">
          <li>
            <b className="text-ink">Play together</b> on Chirp for 5–10 minutes — sit beside your child and talk about what you see. Short and fun beats long and tired.
          </li>
          <li>
            <b className="text-ink">Use one strategy</b> during an everyday routine (meal, bath, car) — try today’s strategy above.
          </li>
          <li>
            <b className="text-ink">Read one story</b> together, the chatty way.
          </li>
        </ol>
      </Card>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LINKS.map((l) => (
          <Link key={l.to} to={l.to} className="card lift flex items-center gap-4 p-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-3xl" style={{ background: l.color }}>
              {l.emoji}
            </span>
            <span>
              <span className="block font-semibold">{l.title}</span>
              <span className="text-sm text-ink-soft">{l.sub}</span>
            </span>
          </Link>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-ink-soft">Chirp supports, but doesn’t replace, a speech pathologist. If you’re worried, see Milestones & getting help.</p>
    </Page>
  )
}
