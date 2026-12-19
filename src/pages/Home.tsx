import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Lock } from 'lucide-react'
import { Chirpy } from '../components/Chirpy'
import { Picto } from '../components/Picto'
import { say } from '../lib/voice'
import { useStore } from '../lib/store'
import { SAY, TILES } from '../data/phrases'
import { sfx } from '../lib/fx'

export const ACTIVITIES: { id: string; emoji: string; color: string; ages?: string }[] = [
  { id: 'say', emoji: '🗣️', color: '#ff6b6b' },
  { id: 'listen', emoji: '👂', color: '#3a86ff' },
  { id: 'words', emoji: '📚', color: '#ffbe0b' },
  { id: 'stories', emoji: '📖', color: '#f15bb5' },
  { id: 'picture', emoji: '🖼️', color: '#ff9f1c' },
  { id: 'heshe', emoji: '👫', color: '#ef476f' },
  { id: 'shop', emoji: '🛒', color: '#2ec4b6' },
  { id: 'voice', emoji: '🎤', color: '#fb8500' },
  { id: 'follow', emoji: '👉', color: '#06d6a0' },
  { id: 'talk', emoji: '💬', color: '#00bbf9' },
  { id: 'feelings', emoji: '😊', color: '#9b5de5' },
  { id: 'isit', emoji: '❓', color: '#e76f51' },
  { id: 'rhymes', emoji: '🎵', color: '#7cb518' },
]

export function Home() {
  const nav = useNavigate()
  const { profile, stickers } = useStore()
  return (
    <div className="kid-bg min-h-dvh" style={{ ['--kid' as string]: '#ffbe0b' }}>
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-4">
        <div className="flex items-center justify-between gap-3">
          <motion.button whileTap={{ scale: 0.92 }} onClick={() => nav('/stickers')} className="flex items-center gap-2 rounded-full bg-white px-5 py-3 font-display text-2xl font-bold shadow-[0_5px_0_0_rgba(0,0,0,0.1)]">
            ⭐ {stickers.length}
          </motion.button>
          <button onClick={() => nav('/gate')} className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2.5 text-sm font-semibold text-ink-soft shadow-sm">
            <Lock size={16} /> Grown-ups
          </button>
        </div>

        <div className="mt-2 flex items-center justify-center gap-2 sm:gap-6">
          <motion.button whileTap={{ scale: 0.92 }} onClick={() => say([SAY.hello, SAY.pick])} aria-label="Say hello to Chirpy">
            <Chirpy size={150} mood="happy" />
          </motion.button>
          <div className="relative rounded-[2rem] bg-white px-6 py-4 shadow-[0_6px_0_0_rgba(0,0,0,0.08)]">
            <div className="font-display text-3xl font-bold sm:text-4xl">
              Hi{profile.name ? ` ${profile.name}` : ''}! {profile.avatar}
            </div>
            <div className="font-display text-xl text-ink-soft">What shall we play?</div>
            <div className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rotate-45 bg-white" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {ACTIVITIES.map((a, i) => (
            <motion.button
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileTap={{ scale: 0.93 }}
              whileHover={{ y: -4 }}
              onClick={() => {
                sfx.tap()
                say(TILES[a.id])
                nav('/' + a.id)
              }}
              className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-[2rem] p-3 text-white shadow-[0_8px_0_0_rgba(0,0,0,0.15)]"
              style={{ background: a.color }}
            >
              <span className="grid aspect-square w-[62%] place-items-center rounded-[1.4rem] bg-white p-2 shadow-inner">
                <Picto k={'tile:' + a.id} fallback={a.emoji} />
              </span>
              <span className="font-display text-xl font-bold leading-tight drop-shadow-sm sm:text-2xl">{TILES[a.id]}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
