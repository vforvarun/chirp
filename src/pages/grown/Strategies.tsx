import { Link, useParams } from 'react-router-dom'
import { Check, ExternalLink } from 'lucide-react'
import { Page, PageHeader, Card, Button } from '../../components/ui'
import { STRATEGIES, type Strategy } from '../../data/grownups'
import { useStore } from '../../lib/store'

const GROUPS: Strategy['group'][] = ['Connect', 'Respond & model', 'Create chances', 'Language skills', 'Books & songs', 'Speech sounds', 'Special situations']

export function StrategiesPage() {
  const tried = useStore((s) => s.tried)
  return (
    <Page>
      <PageHeader title="Talking strategies" subtitle="Small changes in how we talk and play make a big difference. Pick one a week and use it in everyday moments." back="/grown" emoji="💡" />
      {GROUPS.map((g) => (
        <section key={g} className="mb-6">
          <h2 className="mb-2 text-lg font-bold text-ink-soft">{g}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {STRATEGIES.filter((s) => s.group === g).map((s) => (
              <Link key={s.id} to={`/grown/strategies/${s.id}`} className="card lift flex items-start gap-3 p-4">
                <span className="text-3xl">{s.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{s.title}</span>
                  <span className="line-clamp-2 text-sm text-ink-soft">{s.what}</span>
                </span>
                {tried[s.id] && <Check className="shrink-0 text-mint" />}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </Page>
  )
}

export function StrategyPage() {
  const { id } = useParams()
  const s = STRATEGIES.find((x) => x.id === id)!
  const { tried, markTried } = useStore()
  return (
    <Page className="max-w-3xl">
      <PageHeader title={s.title} back="/grown/strategies" emoji={s.emoji} />
      <Card className="p-6">
        <h3 className="font-bold text-violet">What it is</h3>
        <p className="mt-1 leading-relaxed">{s.what}</p>
        <h3 className="mt-4 font-bold text-violet">Why it helps</h3>
        <p className="mt-1 leading-relaxed">{s.why}</p>
        <h3 className="mt-4 font-bold text-violet">Try it today</h3>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          {s.tryIt.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Card>
      <Card className="mt-4 p-6">
        <h3 className="font-bold text-violet">What it sounds like</h3>
        <div className="mt-2 space-y-2">
          {s.example.map(([who, line], i) => (
            <div key={i} className={`flex gap-3 ${who === 'Child' ? 'justify-end' : ''}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-2 ${who === 'Child' ? 'bg-sun-soft' : who === 'Instead of' ? 'bg-coral-soft' : 'bg-violet-soft'}`}>
                <div className="text-xs font-bold text-ink-soft">{who}</div>
                {line}
              </div>
            </div>
          ))}
        </div>
      </Card>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button variant={tried[s.id] ? 'success' : 'primary'} onClick={() => markTried(s.id)}>
          <Check size={18} /> {tried[s.id] ? `Tried ${new Date(tried[s.id]).toLocaleDateString('en-AU')}` : 'I tried this today'}
        </Button>
        {s.learnMore && (
          <a href={s.learnMore.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-violet">
            {s.learnMore.label} <ExternalLink size={15} />
          </a>
        )}
      </div>
    </Page>
  )
}
