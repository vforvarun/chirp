import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { KidShell, SpeakBtn, Stars, AllDone, shuffle, sample } from '../../components/kid'
import { FACE_PARTS, PACK_ITEMS, HS, type FacePart } from '../../data/games'
import { SAY } from '../../data/phrases'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { Picto, pictoUrl } from '../../components/Picto'

const COLOR = '#ef476f'
type Kid = 'boy' | 'girl'
const GAMES = [
  { id: 'faces', k: 'face', name: 'Silly faces', emoji: '🤪', hint: '“Who wants the hat?” — “He does!”' },
  { id: 'faces-has', k: 'board:look', name: 'Silly faces: look and say', emoji: '👀', hint: '“Who has the glasses?” — no clues!' },
  { id: 'pack', k: 'suitcase', name: 'Pack the suitcases', emoji: '🧳', hint: '“Who needs the swimsuit?” — “She does!”' },
  { id: 'whose', k: 'question', name: 'Whose is it?', emoji: '🔍', hint: '“It’s his cap!” · “It’s her dress!”' },
]

export function HeSheHome() {
  const nav = useNavigate()
  return (
    <KidShell title="He or she?" color={COLOR}>
      <div className="grid gap-4 sm:grid-cols-2">
        {GAMES.map((g) => (
          <motion.button key={g.id} whileTap={{ scale: 0.95 }} onClick={() => nav('/heshe/' + g.id)} className="flex items-center gap-4 rounded-[2rem] bg-white p-5 text-left shadow-[0_6px_0_0_rgba(0,0,0,0.1)]">
            <Picto k={g.k} fallback={g.emoji} className="h-20 w-20" />
            <span>
              <span className="block font-display text-2xl font-bold">{g.name}</span>
              <span className="text-sm text-ink-soft">{g.hint}</span>
            </span>
          </motion.button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-ink/60">
        Grown-up tip: encourage your child to SAY “He does!” or “She does!” as they tap. If they mix them up, just model it: “He’s a boy — we say <b>he</b>.” Everyday practice: talk about people in books and photos (“I see a girl — <b>she</b> is running!”).
      </p>
    </KidShell>
  )
}

// ---------- the two buddies ----------
const SLOT_POS: Record<FacePart['slot'], { x: number; y: number; size: number }[]> = {
  eyes: [{ x: 100, y: 118, size: 40 }],
  glasses: [{ x: 100, y: 116, size: 56 }],
  nose: [{ x: 100, y: 152, size: 32 }],
  mouth: [{ x: 100, y: 188, size: 36 }],
  ears: [
    { x: 26, y: 140, size: 32 },
    { x: 174, y: 140, size: 32 },
  ],
  top: [{ x: 100, y: 46, size: 58 }],
  neck: [{ x: 100, y: 238, size: 44 }],
  feet: [
    { x: 66, y: 282, size: 36 },
    { x: 134, y: 282, size: 36 },
  ],
  hand: [{ x: 178, y: 210, size: 44 }],
}

/** Eyes, nose, mouth and ears are drawn; hats, glasses and other things are pictures. */
function FaceBit({ p }: { p: FacePart }) {
  if (p.slot === 'eyes')
    return (
      <g>
        {[84, 116].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={118} rx={11} ry={13} fill="white" stroke="#333" strokeWidth={2} />
            <circle cx={x + 2} cy={120} r={6} fill="#333" />
          </g>
        ))}
      </g>
    )
  if (p.slot === 'nose') return <ellipse cx={100} cy={150} rx={10} ry={8} fill="#e07a5f" />
  if (p.slot === 'mouth') return <path d="M78 180 Q100 204 122 180" stroke="#c0392b" strokeWidth={6} fill="none" strokeLinecap="round" />
  if (p.slot === 'ears')
    return (
      <g fill="#f6c9a8" stroke="#00000022" strokeWidth={2}>
        <ellipse cx={24} cy={140} rx={13} ry={19} />
        <ellipse cx={176} cy={140} rx={13} ry={19} />
      </g>
    )
  const pos = SLOT_POS[p.slot][0]
  const url = pictoUrl(p.word)
  const w = pos.size * 1.35
  const xs = p.slot === 'feet' ? [100] : [pos.x] // the shoes picture already shows a pair
  return (
    <g>
      {xs.map((x) =>
        url ? (
          <image key={x} href={url} x={x - w / 2} y={pos.y - w / 2} width={w} height={w} />
        ) : (
          <text key={x} x={x} y={pos.y} fontSize={pos.size} textAnchor="middle" dominantBaseline="middle">
            {p.emoji}
          </text>
        ),
      )}
    </g>
  )
}

function Buddy({ kid, parts, waving, size = 230 }: { kid: Kid; parts: FacePart[]; waving?: boolean; size?: number }) {
  const body = kid === 'boy' ? '#8ecae6' : '#ffafcc'
  const hair = kid === 'boy' ? '#6d4c41' : '#8d5524'
  // the latest item in a slot wins (a crown replaces a hat)
  const bySlot = new Map<string, FacePart>()
  parts.forEach((p) => bySlot.set(p.slot, p))
  return (
    <motion.div animate={waving ? { y: [0, -16, 0], rotate: [0, -4, 4, 0] } : { y: 0 }} transition={waving ? { duration: 0.8, repeat: Infinity } : {}} className="relative">
      {waving && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white px-4 py-1 font-display text-xl font-bold shadow-md">
          Me!
        </motion.div>
      )}
      <svg viewBox="0 0 200 300" width={size} height={size * 1.5}>
        {kid === 'girl' && (
          <>
            <circle cx={36} cy={80} r={22} fill={hair} />
            <circle cx={164} cy={80} r={22} fill={hair} />
          </>
        )}
        <ellipse cx={100} cy={155} rx={74} ry={100} fill={body} stroke="#00000018" strokeWidth={3} />
        {kid === 'boy' ? <path d="M50 78 Q60 40 100 44 Q140 40 150 78 Q130 60 100 62 Q70 60 50 78 Z" fill={hair} /> : <path d="M42 90 Q50 44 100 42 Q150 44 158 90 Q140 66 100 66 Q60 66 42 90 Z" fill={hair} />}
        {/* faint guides where parts go */}
        {!bySlot.has('eyes') && <g opacity={0.25}><circle cx={84} cy={118} r={7} fill="#000" /><circle cx={116} cy={118} r={7} fill="#000" /></g>}
        {[...bySlot.values()].map((p) => (
          <motion.g key={p.word} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5 }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <FaceBit p={p} />
          </motion.g>
        ))}
      </svg>
      <div className="text-center font-display text-xl font-bold text-ink/70">{kid === 'boy' ? 'boy' : 'girl'}</div>
    </motion.div>
  )
}

function Suitcase({ kid, items, glow }: { kid: Kid; items: string[]; glow?: boolean }) {
  return (
    <div className={`relative w-40 rounded-3xl border-[6px] p-2 sm:w-48 ${glow ? 'ring-8 ring-sun' : ''}`} style={{ borderColor: kid === 'boy' ? '#3a86ff' : '#f15bb5', background: kid === 'boy' ? '#e1ecff' : '#fde4f3' }}>
      <div className="absolute -top-5 left-1/2 h-5 w-16 -translate-x-1/2 rounded-t-xl border-[6px] border-b-0" style={{ borderColor: kid === 'boy' ? '#3a86ff' : '#f15bb5' }} />
      <div className="grid min-h-28 grid-cols-3 gap-1">
        <AnimatePresence>
          {items.map((e, i) => (
            <motion.span key={e + i} initial={{ scale: 0, y: -40 }} animate={{ scale: 1, y: 0 }} className="aspect-square rounded-lg bg-white p-0.5">
              <Picto k={e} />
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
      <div className="mt-1 text-center font-display text-sm font-bold text-ink/60">{kid === 'boy' ? 'his suitcase' : 'her suitcase'}</div>
    </div>
  )
}

function AnswerButtons({ onPick, labels, disabled }: { onPick: (k: Kid) => void; labels: [string, string]; disabled?: boolean }) {
  return (
    <div className="flex justify-center gap-4">
      {(['boy', 'girl'] as Kid[]).map((k, i) => (
        <motion.button key={k} disabled={disabled} whileTap={{ scale: 0.9 }} onClick={() => onPick(k)} className="flex items-center gap-2 rounded-full px-7 py-4 font-display text-3xl font-bold text-white shadow-[0_6px_0_0_rgba(0,0,0,0.18)] disabled:opacity-50" style={{ background: k === 'boy' ? '#3a86ff' : '#f15bb5' }}>
          <span className="h-12 w-12 rounded-full bg-white p-1">
            <Picto k={k} />
          </span>{' '}
          {labels[i]}
        </motion.button>
      ))}
    </div>
  )
}

// ---------- games ----------
interface Q {
  item: { word: string; emoji: string; part?: FacePart }
  owner: Kid
}

export function HeSheGame() {
  const { id = 'faces' } = useParams()
  const store = useStore()
  const game = GAMES.find((g) => g.id === id)!
  const isFaces = id.startsWith('faces')
  const cued = id === 'faces' || id === 'pack' // a character waves to show who wants it
  const total = 8
  const [seed, setSeed] = useState(0)

  // build the round plan
  const plan = useMemo(() => {
    const owners = shuffle(['boy', 'girl', 'boy', 'girl', 'boy', 'girl', 'boy', 'girl'] as Kid[])
    if (isFaces) {
      const parts = shuffle(FACE_PARTS.filter((p) => !['eyes', 'nose', 'mouth'].includes(p.word)))
      const core = FACE_PARTS.filter((p) => ['eyes', 'nose', 'mouth'].includes(p.word))
      if (id === 'faces') {
        const items = [...core, ...parts].slice(0, total)
        return { qs: items.map((p, i) => ({ item: { word: p.word, emoji: p.emoji, part: p }, owner: owners[i] })), start: { boy: [] as FacePart[], girl: [] as FacePart[] } }
      }
      // look-and-say: dress both buddies first (each item belongs to exactly one), then ask
      const extras = parts.filter((p) => p.slot !== 'top' || p.word === 'hat' || p.word === 'bow')
      const boyParts = [...core, ...extras.filter((_, i) => i % 2 === 0)]
      const girlParts = [...core, ...extras.filter((_, i) => i % 2 === 1)]
      const uniq = (xs: FacePart[], other: FacePart[]) => xs.filter((p) => !['eyes', 'nose', 'mouth'].includes(p.word) && !other.some((o) => o.slot === p.slot))
      const askable = shuffle([...uniq(boyParts, girlParts).map((p) => ({ p, o: 'boy' as Kid })), ...uniq(girlParts, boyParts).map((p) => ({ p, o: 'girl' as Kid }))]).slice(0, total)
      return { qs: askable.map(({ p, o }) => ({ item: { word: p.word, emoji: p.emoji, part: p }, owner: o })), start: { boy: boyParts, girl: girlParts } }
    }
    const items = sample(PACK_ITEMS, total)
    return { qs: items.map((it, i) => ({ item: it, owner: owners[i] })), start: { boy: [] as FacePart[], girl: [] as FacePart[] } }
  }, [id, seed, isFaces])

  const qs: Q[] = plan.qs
  const [i, setI] = useState(0)
  const [stars, setStars] = useState(0)
  const [boyParts, setBoyParts] = useState<FacePart[]>([])
  const [girlParts, setGirlParts] = useState<FacePart[]>([])
  const [packed, setPacked] = useState<Record<Kid, string[]>>({ boy: [], girl: [] })
  const [busy, setBusy] = useState(false)
  const [missed, setMissed] = useState(false)
  const q = qs[i]
  const done = i >= qs.length

  // whose-is-it: pre-pack the suitcases so every asked item is already in one
  useEffect(() => {
    setI(0)
    setStars(0)
    setBoyParts(plan.start.boy)
    setGirlParts(plan.start.girl)
    setPacked(id === 'whose' ? { boy: qs.filter((x) => x.owner === 'boy').map((x) => x.item.word), girl: qs.filter((x) => x.owner === 'girl').map((x) => x.item.word) } : { boy: [], girl: [] })
  }, [plan]) // eslint-disable-line react-hooks/exhaustive-deps

  const prompt = (x: Q) => (id === 'faces' ? HS.wants(x.item.word) : id === 'faces-has' ? HS.has(x.item.word) : id === 'pack' ? HS.needs(x.item.word) : HS.whose(x.item.word))
  useEffect(() => {
    if (done || !q) return
    setMissed(false)
    const t = setTimeout(() => say(prompt(q)), 450)
    return () => clearTimeout(t)
  }, [i, plan]) // eslint-disable-line react-hooks/exhaustive-deps

  const answer = async (k: Kid) => {
    if (busy || !q) return
    setBusy(true)
    const he = q.owner === 'boy'
    if (k === q.owner) {
      sfx.right()
      store.scoreGame('heshe', true)
      if (!missed) setStars((n) => n + 1)
      if (id === 'faces' && q.item.part) (he ? setBoyParts : setGirlParts)((ps) => [...ps, q.item.part!])
      if (id === 'pack') setPacked((p) => ({ ...p, [q.owner]: [...p[q.owner], q.item.word] }))
      const model =
        id === 'faces' ? (he ? HS.heWants(q.item.word) : HS.sheWants(q.item.word))
        : id === 'faces-has' ? (he ? HS.heHas(q.item.word) : HS.sheHas(q.item.word))
        : id === 'pack' ? (he ? HS.his(q.item.word) : HS.her(q.item.word))
        : he ? HS.itsHis(q.item.word) : HS.itsHer(q.item.word)
      await say(id === 'whose' ? [model, pickOne(SAY.great)] : [he ? HS.he : HS.she, model], 250)
      const n = i + 1
      setI(n)
      if (n >= qs.length) {
        store.logPlay('heshe')
        store.earnSticker()
      }
    } else {
      sfx.wrong()
      store.scoreGame('heshe', false)
      setMissed(true)
      // gentle model, then let them try again
      await say([he ? HS.heIsBoy : HS.sheIsGirl, id === 'whose' ? (he ? HS.itsHis(q.item.word) : HS.itsHer(q.item.word)) : he ? HS.he : HS.she], 300)
    }
    setBusy(false)
  }

  const waving = cued && q && !done ? q.owner : null
  return (
    <KidShell title={game.name} color={COLOR} back="/heshe" chirpy={false}>
      {done ? (
        <AllDone color={COLOR} onAgain={() => setSeed(seed + 1)} />
      ) : (
        <div className="flex flex-col items-center gap-4">
          <Stars total={qs.length} done={stars} />
          {q && (
            <div className="flex items-center gap-3">
              <SpeakBtn text={prompt(q)} />
              <motion.div key={i} initial={{ scale: 0.6 }} animate={{ scale: 1 }} className="flex items-center gap-2 rounded-full bg-white px-5 py-2 font-display text-2xl font-bold shadow-sm">
                <Picto k={q.item.word} fallback={q.item.emoji} className="h-14 w-14" /> {prompt(q)}
              </motion.div>
            </div>
          )}
          {isFaces ? (
            <div className="flex items-end justify-center gap-4 sm:gap-16">
              <Buddy kid="boy" parts={boyParts} waving={waving === 'boy'} />
              <Buddy kid="girl" parts={girlParts} waving={waving === 'girl'} />
            </div>
          ) : (
            <div className="flex items-end justify-center gap-4 sm:gap-12">
              {(['boy', 'girl'] as Kid[]).map((k) => (
                <div key={k} className="flex flex-col items-center gap-2">
                  <motion.div animate={waving === k ? { y: [0, -14, 0] } : {}} transition={{ duration: 0.8, repeat: waving === k ? Infinity : 0 }} className="relative h-32 w-24">
                    {waving === k && <span className="absolute -top-7 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-0.5 font-display text-base font-bold shadow">I need it!</span>}
                    <Picto k={k} />
                  </motion.div>
                  <Suitcase kid={k} items={packed[k]} glow={id === 'whose' && false} />
                </div>
              ))}
            </div>
          )}
          <AnswerButtons onPick={answer} disabled={busy} labels={id === 'whose' ? ['his', 'her'] : ['He does!', 'She does!']} />
        </div>
      )}
    </KidShell>
  )
}
