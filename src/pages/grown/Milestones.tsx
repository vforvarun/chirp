import { useState } from 'react'
import { ExternalLink, Phone } from 'lucide-react'
import { Page, PageHeader, Card } from '../../components/ui'
import { MILESTONES, RED_FLAGS, RESOURCES } from '../../data/grownups'
import { useStore } from '../../lib/store'

export function MilestonesPage() {
  const age = useStore((s) => s.profile.age)
  const [tab, setTab] = useState(Math.min(3, Math.max(0, age - 3)))
  const m = MILESTONES[tab]
  return (
    <Page className="max-w-4xl">
      <PageHeader title="Milestones & getting help" subtitle="Every child develops at their own pace. These are rough guides — not tests." back="/grown" emoji="🧭" />
      <div className="mb-4 flex flex-wrap gap-2">
        {MILESTONES.map((x, i) => (
          <button key={x.age} onClick={() => setTab(i)} className={`rounded-full px-4 py-2 font-semibold ${tab === i ? 'bg-violet text-white' : 'bg-white shadow-sm'}`}>
            {x.age}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-bold text-violet">Understanding</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            {m.understands.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <h2 className="font-bold text-violet">Talking</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            {m.says.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-4 border-2 border-coral/30 p-5">
        <h2 className="text-lg font-bold text-coral-deep">When to get advice</h2>
        <p className="mt-1 text-ink-soft">Don’t “wait and see” — getting help early makes a real difference. Talk to a speech pathologist or your GP if:</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          {RED_FLAGS.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <div className="mt-4 rounded-2xl bg-cream p-4 text-sm leading-relaxed">
          <b>In Australia:</b> you can see a speech pathologist directly — no referral needed. Your GP can advise on Medicare-subsidised sessions and arrange a hearing check. Young children with developmental concerns may also get support through the NDIS early childhood approach. Many community health centres offer free or low-cost services.
        </div>
        <a href="tel:1300368835" className="mt-3 inline-flex items-center gap-2 font-semibold text-violet">
          <Phone size={16} /> Speech Pathology Australia: 1300 368 835
        </a>
      </Card>

      <h2 className="mb-2 mt-6 text-lg font-bold">Helpful, trustworthy resources</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {RESOURCES.map((r) => (
          <a key={r.url} href={r.url} target="_blank" rel="noreferrer" className="card lift block p-4">
            <div className="flex items-center gap-2 font-semibold">
              {r.name} <ExternalLink size={14} className="text-ink-soft" />
            </div>
            <div className="text-sm text-ink-soft">{r.what}</div>
          </a>
        ))}
      </div>
    </Page>
  )
}
