import { useState } from 'react'
import { Printer, Trash2 } from 'lucide-react'
import { Page, PageHeader, Card, Button } from '../../components/ui'
import { useStore, streak } from '../../lib/store'
import { SOUNDS, CONTRASTS } from '../../data/kids'
import { TILES } from '../../data/phrases'

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)

export function ProgressPage() {
  const s = useStore()
  const [note, setNote] = useState('')
  const totals: Record<string, number> = {}
  Object.values(s.days).forEach((d) => Object.entries(d.activities).forEach(([k, v]) => (totals[k] = (totals[k] ?? 0) + v)))
  const daysPlayed = Object.keys(s.days).length
  const rated = SOUNDS.filter((x) => s.ratings[x.id])
  const words = Object.entries(s.wordRatings).sort((a, b) => b[1].great + b[1].close + b[1].again - (a[1].great + a[1].close + a[1].again)).slice(0, 12)
  return (
    <Page className="max-w-4xl">
      <PageHeader
        title="Progress & notes"
        subtitle="A simple picture of what your child has practised. Print it to share with a speech pathologist."
        back="/grown"
        emoji="📈"
        right={
          <Button variant="secondary" className="no-print" onClick={() => window.print()}>
            <Printer size={18} /> Print
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { n: daysPlayed, l: 'days played' },
          { n: streak(s.days), l: 'day streak' },
          { n: s.stickers.length, l: 'stickers' },
          { n: Object.values(totals).reduce((a, b) => a + b, 0), l: 'activities done' },
        ].map((x) => (
          <Card key={x.l} className="p-4 text-center">
            <div className="font-display text-3xl font-bold text-violet">{x.n}</div>
            <div className="text-sm text-ink-soft">{x.l}</div>
          </Card>
        ))}
      </div>

      <Card className="mt-4 p-5">
        <h2 className="font-bold">Activities completed</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {Object.keys(totals).length === 0 && <span className="text-ink-soft">Nothing yet — have a play!</span>}
          {Object.entries(totals).map(([k, v]) => (
            <span key={k} className="rounded-full bg-violet-soft px-3 py-1 text-sm font-semibold">
              {TILES[k] ?? k}: {v}
            </span>
          ))}
        </div>
      </Card>

      <Card className="mt-4 p-5">
        <h2 className="font-bold">Speech sounds (your ratings in Say it!)</h2>
        {rated.length === 0 ? (
          <p className="mt-2 text-ink-soft">No ratings yet. In Say it!, tap Great / Close / Again after each try.</p>
        ) : (
          <table className="mt-3 w-full text-sm">
            <thead>
              <tr className="text-left text-ink-soft">
                <th className="py-1">Sound</th>
                <th>Tries</th>
                <th>⭐ Great</th>
                <th>👍 Close</th>
                <th>🔁 Again</th>
                <th className="w-1/3">Great or close</th>
              </tr>
            </thead>
            <tbody>
              {rated.map((x) => {
                const r = s.ratings[x.id]
                const n = r.great + r.close + r.again
                return (
                  <tr key={x.id} className="border-t border-line">
                    <td className="py-2 font-display text-lg font-bold" style={{ color: x.color }}>
                      {x.label}
                    </td>
                    <td>{n}</td>
                    <td>{r.great}</td>
                    <td>{r.close}</td>
                    <td>{r.again}</td>
                    <td>
                      <div className="h-2.5 rounded-full bg-line">
                        <div className="h-full rounded-full bg-mint" style={{ width: `${pct(r.great + r.close, n)}%` }} />
                      </div>
                      <span className="text-xs text-ink-soft">{pct(r.great + r.close, n)}%</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
        {words.length > 0 && (
          <div className="mt-4">
            <div className="text-sm font-semibold text-ink-soft">Most practised words</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {words.map(([w, r]) => (
                <span key={w} className="rounded-full bg-cream px-3 py-1 text-sm">
                  {w} <b className="text-mint-deep">{r.great}</b>/<b className="text-sun-deep">{r.close}</b>/<b className="text-sky">{r.again}</b>
                </span>
              ))}
            </div>
          </div>
        )}
      </Card>

      <Card className="mt-4 p-5">
        <h2 className="font-bold">Listening games</h2>
        <div className="mt-3 space-y-2">
          {CONTRASTS.filter((c) => s.listening[c.id]).length === 0 && <span className="text-ink-soft">No listening games yet.</span>}
          {CONTRASTS.filter((c) => s.listening[c.id]).map((c) => {
            const t = s.listening[c.id]
            return (
              <div key={c.id} className="flex items-center gap-3 text-sm">
                <span className="w-44">
                  {c.emoji} {c.name}
                </span>
                <div className="h-2.5 flex-1 rounded-full bg-line">
                  <div className="h-full rounded-full bg-sky" style={{ width: `${pct(t.right, t.right + t.wrong)}%` }} />
                </div>
                <span className="w-24 text-right text-ink-soft">
                  {t.right}/{t.right + t.wrong} right
                </span>
              </div>
            )
          })}
        </div>
      </Card>

      <Card className="mt-4 p-5">
        <h2 className="font-bold">Notes</h2>
        <p className="text-sm text-ink-soft">Jot down new words, sounds you’ve noticed, or questions for your speech pathologist.</p>
        <div className="no-print mt-3 flex gap-2">
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Said “more juice” at breakfast!" className="flex-1 rounded-2xl border-2 border-line px-4 py-2.5 outline-none focus:border-violet" onKeyDown={(e) => e.key === 'Enter' && note.trim() && (s.addNote(note.trim()), setNote(''))} />
          <Button onClick={() => note.trim() && (s.addNote(note.trim()), setNote(''))}>Add</Button>
        </div>
        <ul className="mt-3 space-y-2">
          {s.notes.map((n) => (
            <li key={n.at} className="flex items-start gap-3 rounded-2xl bg-cream px-4 py-2.5">
              <span className="shrink-0 text-xs font-semibold text-ink-soft">{new Date(n.at).toLocaleDateString('en-AU')}</span>
              <span className="flex-1">{n.text}</span>
              <button onClick={() => s.removeNote(n.at)} className="no-print text-ink-soft" aria-label="Delete note">
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </Page>
  )
}
