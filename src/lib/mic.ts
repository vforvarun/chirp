// Microphone helpers: a live loudness level (for voice games) and record-and-play-back.
// Nothing is uploaded or saved — recordings live only in memory until the page closes.
import { useEffect, useRef, useState } from 'react'

let stream: MediaStream | null = null
async function getStream() {
  if (stream && stream.getTracks().every((t) => t.readyState === 'live')) return stream
  stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
  return stream
}
export function releaseMic() {
  stream?.getTracks().forEach((t) => t.stop())
  stream = null
}
export const micSupported = () => typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

/** Live voice level 0..1 while `on` is true. */
export function useMicLevel(on: boolean) {
  const [level, setLevel] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const raf = useRef(0)
  useEffect(() => {
    if (!on) return
    let ctx: AudioContext | null = null
    let alive = true
    ;(async () => {
      try {
        const s = await getStream()
        if (!alive) return
        ctx = new AudioContext()
        await ctx.resume()
        const src = ctx.createMediaStreamSource(s)
        const an = ctx.createAnalyser()
        an.fftSize = 1024
        src.connect(an)
        const buf = new Float32Array(an.fftSize)
        let smooth = 0
        const tick = () => {
          an.getFloatTimeDomainData(buf)
          let sum = 0
          for (const v of buf) sum += v * v
          const rms = Math.sqrt(sum / buf.length)
          const lvl = Math.min(1, Math.max(0, (rms - 0.01) * 9))
          smooth = smooth * 0.7 + lvl * 0.3
          setLevel(smooth)
          raf.current = requestAnimationFrame(tick)
        }
        tick()
      } catch {
        setError('mic')
      }
    })()
    return () => {
      alive = false
      cancelAnimationFrame(raf.current)
      ctx?.close().catch(() => {})
      setLevel(0)
    }
  }, [on])
  return { level, error }
}

/** Record up to maxMs of audio; resolves with a playable object URL. */
export async function recordClip(maxMs = 4000, onStop?: (stop: () => void) => void): Promise<string | null> {
  try {
    const s = await getStream()
    const rec = new MediaRecorder(s)
    const chunks: Blob[] = []
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data)
    const done = new Promise<string>((resolve) => {
      rec.onstop = () => resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/mp4' })))
    })
    rec.start()
    const stop = () => rec.state === 'recording' && rec.stop()
    onStop?.(stop)
    setTimeout(stop, maxMs)
    return await done
  } catch {
    return null
  }
}

export function playUrl(url: string): Promise<void> {
  return new Promise((resolve) => {
    const a = new Audio(url)
    a.onended = () => resolve()
    a.onerror = () => resolve()
    a.play().catch(() => resolve())
  })
}
