import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Profile {
  name: string
  age: number
  avatar: string
  targets: string[] // speech sounds chosen by the grown-up (or speech pathologist)
  voice: 'natural' | 'device'
  rate: number
  sound: boolean
  setup: boolean
}

export interface DayLog {
  plays: number
  activities: Record<string, number>
}
type Tally = { right: number; wrong: number }
type Rating = { great: number; close: number; again: number }

export const STICKERS = ['🦄', '🐬', '🦖', '🚀', '🌈', '🍩', '🦋', '🐙', '🌻', '🎈', '🐼', '🍉', '⭐', '🦁', '🐳', '🍭', '🚂', '🐞', '🎨', '🦒', '🐧', '🌙', '🍓', '🐢', '🏆', '🎸', '🦊', '🐝', '🍕', '👑']

interface State {
  profile: Profile
  stickers: string[]
  days: Record<string, DayLog>
  ratings: Record<string, Rating> // per speech sound
  wordRatings: Record<string, Rating> // per practised word
  listening: Record<string, Tally> // per contrast
  games: Record<string, Tally> // per activity
  notes: { at: number; text: string }[]
  tried: Record<string, number> // strategy id → last tried
  newSticker?: string
  setProfile: (p: Partial<Profile>) => void
  logPlay: (activity: string) => void
  rate: (sound: string, word: string, r: keyof Rating) => void
  scoreListen: (contrast: string, ok: boolean) => void
  scoreGame: (activity: string, ok: boolean) => void
  earnSticker: () => string
  clearNewSticker: () => void
  addNote: (text: string) => void
  removeNote: (at: number) => void
  markTried: (id: string) => void
  importAll: (json: string) => boolean
  resetAll: () => void
}

export const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const initial = {
  profile: { name: '', age: 4, avatar: '🐣', targets: [], voice: 'natural' as const, rate: 1, sound: true, setup: false },
  stickers: [] as string[],
  days: {} as Record<string, DayLog>,
  ratings: {} as Record<string, Rating>,
  wordRatings: {} as Record<string, Rating>,
  listening: {} as Record<string, Tally>,
  games: {} as Record<string, Tally>,
  notes: [] as { at: number; text: string }[],
  tried: {} as Record<string, number>,
}

const bump = <K extends string>(o: Record<string, Record<K, number>> , key: string, field: K, zero: Record<K, number>) => ({ ...o, [key]: { ...zero, ...o[key], [field]: (o[key]?.[field] ?? 0) + 1 } })

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      ...initial,
      setProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),
      logPlay: (activity) =>
        set((s) => {
          const k = todayKey()
          const d = s.days[k] ?? { plays: 0, activities: {} }
          return { days: { ...s.days, [k]: { plays: d.plays + 1, activities: { ...d.activities, [activity]: (d.activities[activity] ?? 0) + 1 } } } }
        }),
      rate: (sound, word, r) => {
        const zero = { great: 0, close: 0, again: 0 }
        set((s) => ({ ratings: bump(s.ratings, sound, r, zero), wordRatings: bump(s.wordRatings, word, r, zero) }))
      },
      scoreListen: (c, ok) => set((s) => ({ listening: bump(s.listening, c, ok ? 'right' : 'wrong', { right: 0, wrong: 0 }) })),
      scoreGame: (a, ok) => set((s) => ({ games: bump(s.games, a, ok ? 'right' : 'wrong', { right: 0, wrong: 0 }) })),
      earnSticker: () => {
        const owned = get().stickers
        const fresh = STICKERS.filter((x) => !owned.includes(x))
        const pool = fresh.length ? fresh : STICKERS
        const st = pool[Math.floor(Math.random() * pool.length)]
        set({ stickers: [...owned, st], newSticker: st })
        return st
      },
      clearNewSticker: () => set({ newSticker: undefined }),
      addNote: (text) => set((s) => ({ notes: [{ at: Date.now(), text }, ...s.notes] })),
      removeNote: (at) => set((s) => ({ notes: s.notes.filter((n) => n.at !== at) })),
      markTried: (id) => set((s) => ({ tried: { ...s.tried, [id]: Date.now() } })),
      importAll: (json) => {
        try {
          const data = JSON.parse(json)
          const st = data.state ?? data
          if (!st.profile) return false
          set({ ...initial, ...st })
          return true
        } catch {
          return false
        }
      },
      resetAll: () => set({ ...initial }),
    }),
    { name: 'chirp-v1', version: 1, partialize: (s) => ({ ...s, newSticker: undefined }) },
  ),
)

export function streak(days: Record<string, DayLog>) {
  let n = 0
  const d = new Date()
  if (!days[todayKey(d)]) d.setDate(d.getDate() - 1)
  while (days[todayKey(d)]) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}
