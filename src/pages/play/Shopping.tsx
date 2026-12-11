import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { KidShell, AllDone, BigBtn, shuffle, sample } from '../../components/kid'
import { SHOP_ITEMS, SHOP } from '../../data/games'
import { say } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { celebrate, sfx } from '../../lib/fx'
import { Picto } from '../../components/Picto'

const COLOR = '#06d6a0'
const LEVELS = [
  { id: '1', k: 'shopping list', name: 'Look at the list', emoji: '📝', hint: 'Match the pictures on the list', n: 3 },
  { id: '2', k: 'remember', name: 'Remember the list', emoji: '🧠', hint: 'The list hides — can you remember?', n: 3 },
  { id: '3', k: 'board:big', name: 'Big or little?', emoji: '🔍', hint: 'Listen for describing words', n: 3 },
]

export function ShoppingHome() {
  const nav = useNavigate()
  return (
    <KidShell title="Shopping trip" color={COLOR}>
      <div className="grid gap-4 sm:grid-cols-3">
        {LEVELS.map((l) => (
          <motion.button key={l.id} whileTap={{ scale: 0.95 }} onClick={() => nav('/shop/' + l.id)} className="flex flex-col items-center gap-2 rounded-[2rem] bg-white p-6 text-center shadow-[0_6px_0_0_rgba(0,0,0,0.1)]">
            <Picto k={l.k} fallback={l.emoji} className="h-20 w-20" />
            <span className="font-display text-2xl font-bold">{l.name}</span>
            <span className="text-sm text-ink-soft">{l.hint}</span>
          </motion.button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-ink/60">Grown-up tip: say the list together — “We need milk… and bread… and apples!” Next time you shop, give your child a picture list to find things in the real shop.</p>
    </KidShell>
  )
}

interface Want {
  word: string
  emoji: string
  size?: 'big' | 'little'
}

export function ShoppingGame() {
  const { level = '1' } = useParams()
  const store = useStore()
  const cfg = LEVELS.find((l) => l.id === level)!
  const [trip, setTrip] = useState(0)
  const trips = 3
  const sized = level === '3'
  const listLen = sized ? 2 : level === '2' ? 3 : 3 + Math.min(trip, 1)

  const { list, shelf } = useMemo(() => {
    const wants: Want[] = sample(SHOP_ITEMS, listLen).map((it) => ({ ...it, size: sized ? (Math.random() < 0.5 ? 'big' : 'little') : undefined }))
    const others = sample(SHOP_ITEMS.filter((it) => !wants.some((w) => w.word === it.word)), sized ? 4 : 9)
    // in "big or little", every wanted item is on the shelf in both sizes
    const shelfItems: Want[] = sized ? [...wants.flatMap((w) => [{ ...w, size: 'big' as const }, { ...w, size: 'little' as const }]), ...others.map((o) => ({ ...o, size: (Math.random() < 0.5 ? 'big' : 'little') as 'big' | 'little' }))] : [...wants, ...others]
    return { list: wants, shelf: shuffle(shelfItems) }
  }, [trip, level]) // eslint-disable-line react-hooks/exhaustive-deps

  const [got, setGot] = useState<Want[]>([])
  const [hidden, setHidden] = useState(false)
  const [shake, setShake] = useState<number | null>(null)
  const [paid, setPaid] = useState(false)
  const done = trip >= trips
  const listSpeech = () => {
    const words = list.map((w) => (w.size ? (w.size === 'big' ? SHOP.big(w.word) : SHOP.little(w.word)) : w.word))
    return [level === '3' ? SHOP.listen : level === '2' ? SHOP.remember : SHOP.look, SHOP.weNeed, ...words.flatMap((w, i) => (i === words.length - 1 && words.length > 1 ? [SHOP.and, w] : [w]))]
  }
  useEffect(() => {
    if (done) return
    setGot([])
    setPaid(false)
    setHidden(false)
    let t2: number | undefined
    const t = window.setTimeout(async () => {
      await say(listSpeech(), 180)
      if (level === '2') t2 = window.setTimeout(() => setHidden(true), 1500) // hide the list after it’s read
    }, 400)
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
    }
  }, [trip, level, done]) // eslint-disable-line react-hooks/exhaustive-deps

  const matches = (a: Want, b: Want) => a.word === b.word && (!sized || a.size === b.size)
  const tap = async (item: Want, idx: number) => {
    if (paid) return
    if (got.some((g) => matches(g, item))) return
    const need = list.find((w) => matches(w, item))
    say(item.size ? (item.size === 'big' ? SHOP.big(item.word) : SHOP.little(item.word)) : item.word)
    if (need) {
      sfx.right()
      store.scoreGame('shop', true)
      const g = [...got, item]
      setGot(g)
      if (g.length === list.length) {
        setPaid(true)
        setTimeout(async () => {
          celebrate()
          sfx.cheer()
          await say(SHOP.full)
          const n = trip + 1
          setTrip(n)
          if (n >= trips) {
            store.logPlay('shop')
            store.earnSticker()
          }
        }, 900)
      }
    } else {
      sfx.wrong()
      store.scoreGame('shop', false)
      setShake(idx)
      setTimeout(() => setShake(null), 600)
      setTimeout(() => say(sized && list.some((w) => w.word === item.word) ? SHOP.wrongSize : SHOP.oops), 700)
    }
  }

  return (
    <KidShell title={cfg.name} color={COLOR} back="/shop" chirpy={false}>
      {done ? (
        <AllDone color={COLOR} onAgain={() => setTrip(0)} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[16rem_1fr]">
          {/* shopping list */}
          <div className="rounded-[1.8rem] bg-white p-4 shadow-[0_6px_0_0_rgba(0,0,0,0.08)]" style={{ backgroundImage: 'repeating-linear-gradient(#fff 0 38px, #e8f1ff 38px 40px)' }}>
            <div className="mb-2 flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-2xl font-bold">
                <Picto k="shopping list" className="h-10 w-10" /> List
              </span>
              <button onClick={() => (setHidden(false), say([SHOP.peek, ...listSpeech().slice(1)], 180), level === '2' && setTimeout(() => setHidden(true), 4000))} className="rounded-full bg-sky-soft px-3 py-1 font-display font-bold text-[#1f5fd1]">
                {level === '2' ? 'Peek' : 'Hear'}
              </button>
            </div>
            <div className="flex flex-row flex-wrap gap-2 lg:flex-col">
              {list.map((w) => {
                const have = got.some((g) => matches(g, w))
                return (
                  <div key={w.word + (w.size ?? '')} className="flex items-center gap-2 rounded-2xl bg-cream/70 px-3 py-2">
                    <span className={`grid shrink-0 place-items-center ${w.size === 'big' ? 'h-14 w-14' : w.size === 'little' ? 'h-8 w-8' : 'h-11 w-11'}`}>
                      {hidden && !have ? <span className="text-3xl text-ink/30">?</span> : <Picto k={w.word} fallback={w.emoji} />}
                    </span>
                    <span className="font-display text-lg font-semibold">{hidden && !have ? '' : `${w.size ? w.size + ' ' : ''}${w.word}`}</span>
                    {have && <span className="ml-auto text-2xl font-bold text-mint-deep">✓</span>}
                  </div>
                )
              })}
            </div>
          </div>
          {/* shelves */}
          <div>
            <div className="rounded-[1.8rem] border-[6px] border-[#c8915a] bg-[#fff8ec] p-3">
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {shelf.map((it, idx) => {
                  const taken = got.some((g) => matches(g, it) && g === it)
                  return (
                    <motion.button key={idx} whileTap={{ scale: 0.88 }} animate={shake === idx ? { x: [0, -8, 8, -5, 0] } : {}} onClick={() => tap(it, idx)} disabled={taken} className={`grid aspect-square place-items-center rounded-2xl border-b-[6px] border-[#e2c39d] bg-white ${taken ? 'opacity-20' : ''}`}>
                      <span className={it.size === 'big' ? 'h-[92%] w-[92%]' : it.size === 'little' ? 'h-[45%] w-[45%]' : 'h-[72%] w-[72%]'}>
                        <Picto k={it.word} fallback={it.emoji} />
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </div>
            {/* trolley */}
            <motion.div animate={paid ? { x: [0, 30, 600] } : { x: 0 }} transition={{ duration: 1.2 }} className="mt-4 flex items-end gap-2">
              <Picto k="tile:shop" fallback="🛒" className="h-24 w-24 shrink-0" />
              <div className="flex min-h-14 flex-wrap items-end gap-1 rounded-2xl bg-white/70 px-3 py-2">
                <AnimatePresence>
                  {got.map((g, i) => (
                    <motion.span key={g.word + i} initial={{ y: -80, scale: 0.4 }} animate={{ y: 0, scale: 1 }} className={g.size === 'little' ? 'h-7 w-7' : 'h-11 w-11'}>
                      <Picto k={g.word} fallback={g.emoji} />
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
            <div className="mt-3 flex justify-center gap-2">
              {Array.from({ length: trips }, (_, k) => (
                <span key={k} className={`h-10 w-10 ${k < trip ? '' : 'opacity-25 grayscale'}`}>
                  <Picto k="tile:shop" fallback="🛒" />
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
      {!done && level === '2' && hidden && got.length === 0 && (
        <div className="mt-4 flex justify-center">
          <BigBtn color="#9b5de5" onClick={() => say(SHOP.remember)}>
            What did we need?
          </BigBtn>
        </div>
      )}
    </KidShell>
  )
}
