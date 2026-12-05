import { useRef, useState } from 'react'
import { Download, Upload, RotateCcw } from 'lucide-react'
import { Page, PageHeader, Card, Button } from '../../components/ui'
import { useStore } from '../../lib/store'
import { SOUNDS } from '../../data/kids'
import { say } from '../../lib/voice'

function Row({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-line py-4 last:border-0">
      <div className="min-w-0 flex-1">
        <div className="font-semibold">{title}</div>
        {sub && <div className="text-sm text-ink-soft">{sub}</div>}
      </div>
      <div>{children}</div>
    </div>
  )
}
function Seg<T extends string | number>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="flex rounded-2xl bg-cream p-1">
      {options.map(([v, l]) => (
        <button key={String(v)} onClick={() => onChange(v)} className={`rounded-xl px-3 py-1.5 text-sm font-semibold ${value === v ? 'bg-white shadow' : 'text-ink-soft'}`}>
          {l}
        </button>
      ))}
    </div>
  )
}

export function SettingsPage() {
  const s = useStore()
  const p = s.profile
  const file = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')
  const [confirm, setConfirm] = useState(false)
  return (
    <Page className="max-w-3xl">
      <PageHeader title="Settings" back="/grown" emoji="⚙️" />
      <Card className="px-5">
        <Row title="Child’s name">
          <input value={p.name} onChange={(e) => s.setProfile({ name: e.target.value })} className="w-40 rounded-xl border-2 border-line px-3 py-2 font-semibold outline-none focus:border-violet" />
        </Row>
        <Row title="Age">
          <Seg value={p.age} options={[3, 4, 5, 6, 7].map((a) => [a, String(a)] as [number, string])} onChange={(v) => s.setProfile({ age: v })} />
        </Row>
        <Row title="Chirpy’s voice" sub="Natural = recorded voice; Device = your device’s built-in voice">
          <Seg value={p.voice} options={[['natural', 'Natural'], ['device', 'Device']]} onChange={(v) => (s.setProfile({ voice: v }), setTimeout(() => say('Hi! I’m Chirpy. Let’s play!'), 100))} />
        </Row>
        <Row title="Speech speed" sub="Slower speech can help some children">
          <Seg value={p.rate} options={[[0.85, 'Slower'], [1, 'Normal']]} onChange={(v) => (s.setProfile({ rate: v }), setTimeout(() => say('Hi! I’m Chirpy. Let’s play!'), 100))} />
        </Row>
        <Row title="Sound effects">
          <Seg value={p.sound ? 'on' : 'off'} options={[['on', 'On'], ['off', 'Off']]} onChange={(v) => s.setProfile({ sound: v === 'on' })} />
        </Row>
      </Card>
      <Card className="mt-4 p-5">
        <div className="font-semibold">Target sounds</div>
        <p className="text-sm text-ink-soft">These appear first in Say it! Choose the sounds your speech pathologist is working on.</p>
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {SOUNDS.map((x) => {
            const on = p.targets.includes(x.id)
            return (
              <button key={x.id} onClick={() => s.setProfile({ targets: on ? p.targets.filter((t) => t !== x.id) : [...p.targets, x.id] })} className={`rounded-2xl border-2 py-2 font-display text-xl font-bold ${on ? 'border-transparent text-white' : 'border-line'}`} style={on ? { background: x.color } : {}}>
                {x.label}
              </button>
            )
          })}
        </div>
      </Card>
      <Card className="mt-4 p-5">
        <div className="font-semibold">Move progress to another device</div>
        <p className="text-sm text-ink-soft">Progress is saved on this device only. Download a file and load it on another device.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() => {
              const a = document.createElement('a')
              a.href = URL.createObjectURL(new Blob([localStorage.getItem('chirp-v1') ?? '{}'], { type: 'application/json' }))
              a.download = `chirp-progress-${new Date().toISOString().slice(0, 10)}.json`
              a.click()
            }}
          >
            <Download size={18} /> Save progress file
          </Button>
          <Button variant="secondary" onClick={() => file.current?.click()}>
            <Upload size={18} /> Load progress
          </Button>
          <input ref={file} type="file" accept=".json,application/json" className="hidden" onChange={async (e) => e.target.files?.[0] && setMsg(s.importAll(await e.target.files[0].text()) ? 'Progress loaded ✓' : 'That doesn’t look like a Chirp progress file.')} />
        </div>
        {msg && <div className="mt-3 rounded-xl bg-mint-soft p-3 text-sm font-semibold">{msg}</div>}
      </Card>
      <Card className="mt-4 p-5">
        <div className="font-semibold">Install as an app</div>
        <ul className="mt-1 list-disc pl-5 text-sm text-ink-soft">
          <li>
            <b className="text-ink">iPad / iPhone (Safari):</b> Share → “Add to Home Screen”.
          </li>
          <li>
            <b className="text-ink">Android / Windows (Chrome or Edge):</b> menu → “Install app”.
          </li>
        </ul>
        <div className="mt-4 border-t border-line pt-4">
          {!confirm ? (
            <button onClick={() => setConfirm(true)} className="inline-flex items-center gap-2 text-sm font-semibold text-coral">
              <RotateCcw size={16} /> Reset everything
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-coral">Delete all progress on this device?</span>
              <Button variant="danger" className="px-3 py-2 text-sm" onClick={() => (s.resetAll(), setConfirm(false))}>
                Yes, reset
              </Button>
              <Button variant="ghost" className="px-3 py-2 text-sm" onClick={() => setConfirm(false)}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      </Card>
    </Page>
  )
}
