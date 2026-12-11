// A picture from the ARASAAC pictogram set (stored in public/pics, cached for offline use).
// Pictographic symbols: Sergio Palao. Origin: ARASAAC (https://arasaac.org). Licence: CC BY-NC-SA 4.0.
import MAP from '../data/pictos.json'

const IDS = MAP as Record<string, number>
export const pictoUrl = (k: string) => (IDS[k] ? `${import.meta.env.BASE_URL}pics/${IDS[k]}.webp` : '')
export const hasPicto = (k: string) => !!IDS[k]

/** `k` is a picture key: a word ("dog"), or "act:eating", "feel:happy", "place:beach", "board:want", "tile:say"… */
export function Picto({ k, className = 'h-full w-full', fallback = '', alt }: { k: string; className?: string; fallback?: string; alt?: string }) {
  const url = pictoUrl(k)
  if (!url) return <span className={`grid place-items-center leading-none ${className}`}>{fallback}</span>
  return <img src={url} alt={alt ?? k.replace(/^\w+:/, '').replace(/\d+$/, '')} draggable={false} loading="lazy" className={`select-none object-contain ${className}`} />
}
