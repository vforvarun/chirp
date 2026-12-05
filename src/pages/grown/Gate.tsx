import { useMemo, useState } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import { Lock } from 'lucide-react'

const KEY = 'chirp-grownup'
export const isGrownUp = () => sessionStorage.getItem(KEY) === '1'

/** A tiny check so children don't wander into the grown-ups area. */
export function Gate() {
  const nav = useNavigate()
  const [a, b] = useMemo(() => [12 + Math.floor(Math.random() * 20), 11 + Math.floor(Math.random() * 20)], [])
  const [v, setV] = useState('')
  const [bad, setBad] = useState(false)
  const submit = () => {
    if (Number(v) === a + b) {
      sessionStorage.setItem(KEY, '1')
      nav('/grown', { replace: true })
    } else {
      setBad(true)
      setV('')
    }
  }
  return (
    <div className="grid min-h-dvh place-items-center bg-cream px-4">
      <div className="w-full max-w-sm rounded-[2rem] bg-white p-7 text-center shadow-[var(--shadow-lift)]">
        <Lock className="mx-auto text-violet" size={34} />
        <h1 className="mt-2 text-2xl font-bold">For grown-ups</h1>
        <p className="mt-1 text-ink-soft">Please answer to continue.</p>
        <div className="mt-5 font-display text-4xl font-bold">
          {a} + {b} = ?
        </div>
        <input autoFocus inputMode="numeric" value={v} onChange={(e) => setV(e.target.value.replace(/\D/g, ''))} onKeyDown={(e) => e.key === 'Enter' && submit()} className={`mt-4 w-full rounded-2xl border-2 px-4 py-3 text-center text-2xl font-bold outline-none ${bad ? 'border-coral' : 'border-line focus:border-violet'}`} />
        <button onClick={submit} className="mt-4 w-full rounded-2xl bg-violet py-3 font-semibold text-white">
          Continue
        </button>
        <button onClick={() => nav('/')} className="mt-2 w-full py-2 text-sm font-semibold text-ink-soft">
          ← Back to playing
        </button>
      </div>
    </div>
  )
}

export function GrownRoute() {
  return isGrownUp() ? <Outlet /> : <Navigate to="/gate" replace />
}
