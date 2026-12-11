import { useState } from 'react'
import { motion } from 'motion/react'
import { Play, Delete, X } from 'lucide-react'
import { KidShell } from '../../components/kid'
import { BOARD, BOARD_COLOURS, BOARD_FOLDERS, CATEGORIES } from '../../data/kids'
import { pic, wordOf } from '../../data/words'
import { say } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { Picto } from '../../components/Picto'
import { CATEGORY_PIC } from '../../data/pictoKeys'

const COLOR = '#00bbf9'
type Item = { word: string; k: string; emoji: string; bg: string }

export function TalkBoard() {
  const store = useStore()
  const [strip, setStrip] = useState<Item[]>([])
  const [folder, setFolder] = useState<string>('core')
  const [spoken, setSpoken] = useState(0)
  const items: Item[] =
    folder === 'core'
      ? BOARD.map((b) => ({ word: b.word, k: 'board:' + b.word, emoji: b.emoji, bg: BOARD_COLOURS[b.kind] }))
      : CATEGORIES.find((c) => c.id === folder)!.words.map((w) => ({ word: wordOf(w), k: w, emoji: pic(w), bg: '#ffe1c7' }))
  const add = (it: Item) => {
    sfx.tap()
    say(it.word)
    setStrip((s) => [...s, it].slice(-8))
  }
  const speakAll = () => {
    if (!strip.length) return
    say(strip.map((s) => s.word), 60)
    const n = spoken + 1
    setSpoken(n)
    if (n === 3) {
      store.logPlay('talk')
      store.earnSticker()
    }
  }
  return (
    <KidShell title="Talk board" color={COLOR} chirpy={false}>
      {/* sentence strip */}
      <div className="sticky top-2 z-10 mb-4 flex items-center gap-2 rounded-[1.6rem] bg-white p-2 shadow-[0_6px_0_0_rgba(0,0,0,0.1)]">
        <div className="flex min-h-20 flex-1 flex-wrap items-center gap-1.5 px-1">
          {strip.length === 0 && <span className="px-2 font-display text-lg text-ink/40">Tap pictures to talk…</span>}
          {strip.map((s, i) => (
            <span key={i} className="flex flex-col items-center rounded-xl px-2 py-1" style={{ background: s.bg }}>
              <span className="h-10 w-10 rounded-lg bg-white p-0.5">
                <Picto k={s.k} fallback={s.emoji} />
              </span>
              <span className="text-xs font-bold">{s.word}</span>
            </span>
          ))}
        </div>
        <motion.button whileTap={{ scale: 0.9 }} onClick={speakAll} className="grid h-16 w-16 place-items-center rounded-2xl bg-mint text-white" aria-label="Say it">
          <Play size={32} fill="white" />
        </motion.button>
        <button onClick={() => setStrip((s) => s.slice(0, -1))} className="grid h-16 w-12 place-items-center rounded-2xl bg-cream" aria-label="Delete last">
          <Delete size={24} />
        </button>
        <button onClick={() => setStrip([])} className="grid h-16 w-12 place-items-center rounded-2xl bg-cream" aria-label="Clear">
          <X size={24} />
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {['core', ...BOARD_FOLDERS].map((f) => {
          const c = CATEGORIES.find((x) => x.id === f)
          return (
            <button key={f} onClick={() => setFolder(f)} className={`flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 font-display text-lg font-bold ${folder === f ? 'bg-ink text-white' : 'bg-white/80'}`}>
              <span className="h-9 w-9 rounded-full bg-white p-0.5">
                <Picto k={f === 'core' ? 'tile:talk' : CATEGORY_PIC[f]} fallback={c?.emoji ?? '⭐'} />
              </span>
              {f === 'core' ? 'Talk' : c!.name}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
        {items.map((it) => (
          <motion.button key={it.word} whileTap={{ scale: 0.88 }} onClick={() => add(it)} className="flex aspect-square flex-col items-center justify-center rounded-2xl border-2 border-black/5 shadow-[0_4px_0_0_rgba(0,0,0,0.08)]" style={{ background: it.bg }}>
            <span className="aspect-square w-[70%] rounded-xl bg-white p-1">
              <Picto k={it.k} fallback={it.emoji} />
            </span>
            <span className="mt-1 text-sm font-bold sm:text-base">{it.word}</span>
          </motion.button>
        ))}
      </div>
      <p className="mt-5 text-center text-sm text-ink/60">Grown-up tip: talk WITH the board — point to the pictures as you speak (“I <b>want</b> <b>more</b>”). Pictures help speech grow; they don’t replace it.</p>
    </KidShell>
  )
}
