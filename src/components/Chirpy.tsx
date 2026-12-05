import { motion } from 'motion/react'
import { useSpeaking } from '../lib/voice'

export type Mood = 'idle' | 'happy' | 'listen' | 'think'

/** Chirpy the bird — blinks, talks while audio plays, cheers and listens. */
export function Chirpy({ size = 120, mood = 'idle', talking, className = '' }: { size?: number; mood?: Mood; talking?: boolean; className?: string }) {
  const speaking = useSpeaking((s) => s.speaking)
  const talk = talking ?? speaking
  return (
    <motion.svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      animate={mood === 'happy' ? { y: [0, -14, 0, -8, 0] } : mood === 'listen' ? { rotate: [0, -8, -8, 0] } : { y: [0, -3, 0] }}
      transition={mood === 'happy' ? { duration: 0.9 } : mood === 'listen' ? { duration: 2, repeat: Infinity } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      aria-hidden
    >
      {/* feet */}
      <path d="M48 104 l-6 8 M48 104 l0 9 M48 104 l6 8 M72 104 l-6 8 M72 104 l0 9 M72 104 l6 8" stroke="#f08c00" strokeWidth={3.5} strokeLinecap="round" />
      {/* wings */}
      <motion.ellipse cx={22} cy={70} rx={10} ry={18} fill="#f7b801" animate={mood === 'happy' ? { rotate: [0, -35, 0, -35, 0] } : { rotate: 0 }} transition={{ duration: 0.9 }} style={{ originX: '28px', originY: '58px' }} />
      <motion.ellipse cx={98} cy={70} rx={10} ry={18} fill="#f7b801" animate={mood === 'happy' ? { rotate: [0, 35, 0, 35, 0] } : { rotate: 0 }} transition={{ duration: 0.9 }} style={{ originX: '92px', originY: '58px' }} />
      {/* tuft */}
      <path d="M56 22 q-6 -12 2 -16 q0 8 4 12 q2 -10 10 -10 q-4 6 -4 14 z" fill="#ff9f1c" />
      {/* body */}
      <circle cx={60} cy={64} r={42} fill="#ffd23f" />
      <ellipse cx={60} cy={80} rx={26} ry={22} fill="#fff1b8" />
      {/* cheeks */}
      <circle cx={34} cy={66} r={7} fill="#ff8fab" opacity={0.7} />
      <circle cx={86} cy={66} r={7} fill="#ff8fab" opacity={0.7} />
      {/* eyes */}
      {[44, 76].map((x) => (
        <g key={x}>
          <circle cx={x} cy={52} r={11} fill="white" />
          <motion.g animate={{ scaleY: [1, 1, 0.1, 1] }} transition={{ duration: 4, times: [0, 0.92, 0.96, 1], repeat: Infinity }} style={{ originX: `${x}px`, originY: '52px' }}>
            <circle cx={x + (mood === 'think' ? 3 : 1)} cy={mood === 'think' ? 49 : 54} r={6} fill="#1d1b3a" />
            <circle cx={x + 3} cy={51} r={2} fill="white" />
          </motion.g>
        </g>
      ))}
      {/* beak */}
      <path d="M50 64 L70 64 L60 74 Z" fill="#ff7b00" />
      <motion.path d="M52 70 L68 70 L60 80 Z" fill="#e85d04" animate={talk ? { y: [0, 5, 0, 4, 0] } : { y: 0 }} transition={talk ? { duration: 0.45, repeat: Infinity } : { duration: 0.2 }} />
      {/* listening waves */}
      {mood === 'listen' && (
        <motion.g animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity }}>
          <path d="M106 40 q8 10 0 20 M112 34 q12 16 0 32" stroke="#3a86ff" strokeWidth={3} fill="none" strokeLinecap="round" />
        </motion.g>
      )}
    </motion.svg>
  )
}
