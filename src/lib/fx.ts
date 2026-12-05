import confetti from 'canvas-confetti'
import { useStore } from './store'

let ctx: AudioContext | null = null

function tone(freqs: number[], dur = 0.12, type: OscillatorType = 'sine', gap = 0.09) {
  if (!useStore.getState().profile.sound) return
  try {
    ctx ??= new AudioContext()
    const t0 = ctx.currentTime
    freqs.forEach((f, i) => {
      const o = ctx!.createOscillator()
      const g = ctx!.createGain()
      o.type = type
      o.frequency.value = f
      g.gain.setValueAtTime(0.0001, t0 + i * gap)
      g.gain.exponentialRampToValueAtTime(0.18, t0 + i * gap + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * gap + dur)
      o.connect(g).connect(ctx!.destination)
      o.start(t0 + i * gap)
      o.stop(t0 + i * gap + dur + 0.02)
    })
  } catch {
    /* audio not available */
  }
}

export const sfx = {
  right: () => tone([660, 880, 1175], 0.14, 'sine', 0.08),
  wrong: () => tone([330, 294], 0.14, 'sine', 0.12),
  tap: () => tone([880], 0.05, 'sine'),
  pop: () => tone([1200, 600], 0.06, 'square', 0.03),
  cheer: () => tone([523, 659, 784, 1046, 1318], 0.16, 'sine', 0.09),
}

export function celebrate() {
  const colors = ['#ff6b6b', '#ffbe0b', '#2ec4b6', '#3a86ff', '#f15bb5', '#9b5de5']
  confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors })
  setTimeout(() => confetti({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0 }, colors }), 200)
  setTimeout(() => confetti({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1 }, colors }), 350)
}
