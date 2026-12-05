// Chirpy's voice: natural pre-recorded clips (Kokoro) with the device voice as a fallback.
import { create } from 'zustand'
import manifest from '../data/voice.json'

const files = (manifest as { files: Record<string, string> }).files
export const useSpeaking = create<{ speaking: boolean }>(() => ({ speaking: false }))

let natural = true
let rate = 1
export function configureVoice(useNatural: boolean, r: number) {
  natural = useNatural
  rate = r
}

let el: HTMLAudioElement | null = null
const audio = () => (el ??= new Audio())
let token = 0
let cancel: (() => void) | null = null

export const hasClip = (text: string) => !!files[text]
const clipUrl = (text: string) => (files[text] ? `${import.meta.env.BASE_URL}voice/${files[text]}` : undefined)

function playClip(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const a = audio()
    let done = false
    const finish = (ok: boolean) => {
      if (done) return
      done = true
      clearTimeout(t)
      a.onended = a.onerror = null
      cancel = null
      resolve(ok)
    }
    cancel = () => {
      a.pause()
      finish(true)
    }
    a.onended = () => finish(true)
    a.onerror = () => finish(false)
    a.src = url
    a.playbackRate = rate
    const t = window.setTimeout(() => finish(false), 12000)
    a.play().catch(() => finish(false))
  })
}

function bestVoice() {
  const vs = window.speechSynthesis?.getVoices().filter((v) => v.lang.startsWith('en')) ?? []
  const score = (v: SpeechSynthesisVoice) => (/natural|premium|enhanced|neural/i.test(v.name) ? 50 : 0) + (v.lang === 'en-AU' ? 30 : v.lang === 'en-GB' ? 20 : 10) + (/female|karen|natasha|catherine|samantha|serena|libby|sonia/i.test(v.name) ? 5 : 0)
  return vs.sort((a, b) => score(b) - score(a))[0]
}

function tts(text: string): Promise<void> {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis
    if (!synth) return resolve()
    const u = new SpeechSynthesisUtterance(text)
    const v = bestVoice()
    if (v) u.voice = v
    u.rate = 0.9 * rate
    u.pitch = 1.1
    let done = false
    const finish = () => {
      if (!done) {
        done = true
        cancel = null
        resolve()
      }
    }
    cancel = () => {
      synth.cancel()
      finish()
    }
    u.onend = finish
    u.onerror = finish
    setTimeout(finish, Math.max(3000, text.length * 120))
    synth.speak(u)
  })
}

/** Say one phrase, or several in a row. Interrupts anything already playing. */
export async function say(parts: string | string[], gap = 120): Promise<void> {
  stopSay()
  const my = ++token
  const list = Array.isArray(parts) ? parts : [parts]
  useSpeaking.setState({ speaking: true })
  for (let i = 0; i < list.length; i++) {
    if (my !== token) return
    const url = natural ? clipUrl(list[i]) : undefined
    const ok = url ? await playClip(url) : false
    if (my !== token) return
    if (!ok) await tts(list[i])
    if (i < list.length - 1 && gap) await new Promise((r) => setTimeout(r, gap))
  }
  if (my === token) useSpeaking.setState({ speaking: false })
}

export function stopSay() {
  token++
  cancel?.()
  window.speechSynthesis?.cancel()
  useSpeaking.setState({ speaking: false })
}

/** iPad Safari only plays audio after a tap — call this from the first tap. */
export function unlockAudio() {
  const a = audio()
  if (a.src) return
  a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='
  a.play().catch(() => {})
}

export const pickOne = <T,>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)]
