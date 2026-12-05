import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { Page, PageHeader, Card } from '../../components/ui'
import { ROUTINES, STRATEGIES } from '../../data/grownups'

export function RoutinesPage() {
  const [open, setOpen] = useState<string | null>(ROUTINES[0].id)
  return (
    <Page className="max-w-3xl">
      <PageHeader title="Everyday routines" subtitle="Children learn to talk best during the daily routines they share with you. Here are words and ideas for each." back="/grown" emoji="🏠" />
      <div className="space-y-3">
        {ROUTINES.map((r) => (
          <Card key={r.id} className="overflow-hidden">
            <button onClick={() => setOpen(open === r.id ? null : r.id)} className="flex w-full items-center gap-3 p-4 text-left">
              <span className="text-3xl">{r.emoji}</span>
              <span className="flex-1 text-lg font-semibold">{r.title}</span>
              <ChevronDown className={`transition ${open === r.id ? 'rotate-180' : ''}`} />
            </button>
            {open === r.id && (
              <div className="space-y-4 border-t border-line px-5 py-4">
                <div>
                  <div className="text-sm font-bold text-violet">Words to use</div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {r.words.map((w) => (
                      <span key={w} className="rounded-full bg-violet-soft px-3 py-1 text-sm font-semibold">
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-violet">Things to say</div>
                  <ul className="mt-1 space-y-1">
                    {r.say.map((s) => (
                      <li key={s}>💬 {s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-sm font-bold text-violet">Turn-taking ideas</div>
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    {r.turns.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2 text-sm">
                  <span className="font-bold text-ink-soft">Strategies:</span>
                  {r.strategies.map((id) => {
                    const s = STRATEGIES.find((x) => x.id === id)!
                    return (
                      <Link key={id} to={`/grown/strategies/${id}`} className="font-semibold text-violet">
                        {s.emoji} {s.title}
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </Page>
  )
}
