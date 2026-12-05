import { useEffect } from 'react'
import { motion } from 'motion/react'
import { KidShell } from '../../components/kid'
import { useStore, STICKERS } from '../../lib/store'
import { say } from '../../lib/voice'
import { SAY } from '../../data/phrases'

export function Stickers() {
  const stickers = useStore((s) => s.stickers)
  useEffect(() => {
    say(SAY.stickersIntro)
  }, [])
  const unique = [...new Set(stickers)]
  return (
    <KidShell title={`My stickers ⭐ ${stickers.length}`} color="#ffd166" mood="happy">
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
        {STICKERS.map((s, i) => {
          const have = unique.includes(s)
          return (
            <motion.div key={s} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.02 }} className={`grid aspect-square place-items-center rounded-[1.6rem] text-5xl sm:text-6xl ${have ? 'bg-white shadow-[0_6px_0_0_rgba(0,0,0,0.1)]' : 'border-4 border-dashed border-white/80 bg-white/30'}`}>
              {have ? s : <span className="text-3xl opacity-30">?</span>}
            </motion.div>
          )
        })}
      </div>
    </KidShell>
  )
}
