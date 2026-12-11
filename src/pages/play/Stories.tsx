import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { KidShell, SpeakBtn, AllDone, BigBtn, shuffle } from '../../components/kid'
import { STORIES, type Story } from '../../data/kids'
import { SAY } from '../../data/phrases'
import { say, pickOne } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { Picto } from '../../components/Picto'
import { STORY_PIC } from '../../data/pictoKeys'

const COLOR = '#f15bb5'

export function StoriesHome() {
  const nav = useNavigate()
  useEffect(() => {
    say(SAY.pickStory)
  }, [])
  return (
    <KidShell title="Story time" color={COLOR}>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
        {STORIES.map((s) => (
          <motion.button key={s.id} whileTap={{ scale: 0.93 }} onClick={() => (say(s.title), nav('/stories/' + s.id))} className="flex flex-col items-center gap-2 rounded-[2rem] p-5 text-white shadow-[0_8px_0_0_rgba(0,0,0,0.15)]" style={{ background: s.color }}>
            <span className="h-28 w-28 rounded-[1.6rem] bg-white p-2 sm:h-32 sm:w-32">
              <Picto k={STORY_PIC[s.id]} fallback={s.cover} />
            </span>
            <span className="text-center font-display text-xl font-bold leading-tight drop-shadow-sm">{s.title}</span>
          </motion.button>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-ink/60">Grown-up tip: read together and chat — each page has a question for your child and an idea for you. Let your child take turns talking.</p>
    </KidShell>
  )
}

function Scene({ items, bg }: { items: string[]; bg: string }) {
  return (
    <div className="relative flex h-64 items-center justify-center gap-3 overflow-hidden rounded-[2.5rem] px-4 sm:h-80 sm:gap-5" style={{ background: bg }}>
      {items.map((e, i) => (
        <motion.span key={i + e} initial={{ y: 60, opacity: 0, scale: 0.5 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ delay: 0.15 + i * 0.25, type: 'spring', bounce: 0.45 }} className={`block rounded-[1.6rem] bg-white p-2 shadow-md ${i === 0 ? 'h-40 w-40 sm:h-52 sm:w-52' : 'h-28 w-28 sm:h-36 sm:w-36'}`}>
          <motion.span className="block h-full w-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 2 + i * 0.4, repeat: Infinity }}>
            <Picto k={e} />
          </motion.span>
        </motion.span>
      ))}
    </div>
  )
}

/** The first two pictures of a page, for the first-next-last cards. */
function Mini({ keys }: { keys: string[] }) {
  return (
    <span className="flex gap-1">
      {keys.slice(0, 2).map((k) => (
        <Picto key={k} k={k} className="h-14 w-14 sm:h-16 sm:w-16" />
      ))}
    </span>
  )
}

function OrderGame({ story, onDone }: { story: Story; onDone: () => void }) {
  const cards = useMemo(() => shuffle(story.order), [story])
  const [placed, setPlaced] = useState<number[]>([])
  const [shake, setShake] = useState<number | null>(null)
  useEffect(() => {
    say(SAY.firstNextLast)
  }, [])
  const tap = async (idx: number) => {
    if (placed.includes(idx)) return
    if (story.order[placed.length] === idx) {
      sfx.right()
      const p = [...placed, idx]
      setPlaced(p)
      say(story.pages[idx].text)
      if (p.length === 3) setTimeout(onDone, 2500)
    } else {
      sfx.wrong()
      setShake(idx)
      setTimeout(() => setShake(null), 600)
      say(SAY.tryAgain[1])
    }
  }
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="font-display text-2xl font-bold text-ink/70">First, next, last?</div>
      <div className="grid w-full max-w-3xl grid-cols-3 gap-3">
        {['First', 'Next', 'Last'].map((l, i) => (
          <div key={l} className="flex h-36 flex-col items-center justify-center rounded-3xl border-4 border-dashed border-white bg-white/50">
            {placed[i] !== undefined ? <Mini keys={story.pages[placed[i]].scene} /> : <span className="font-display text-xl font-bold text-ink/40">{i + 1}. {l}</span>}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        {cards.map((idx) => (
          <motion.button key={idx} whileTap={{ scale: 0.9 }} animate={shake === idx ? { x: [0, -8, 8, -4, 0] } : {}} onClick={() => tap(idx)} className={`rounded-3xl bg-white p-3 shadow-[0_6px_0_0_rgba(0,0,0,0.1)] ${placed.includes(idx) ? 'opacity-30' : ''}`}>
            <Mini keys={story.pages[idx].scene} />
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export function StoryReader() {
  const { id } = useParams()
  const story = STORIES.find((s) => s.id === id)!
  const store = useStore()
  const [i, setI] = useState(0)
  const [stage, setStage] = useState<'read' | 'order' | 'done'>('read')
  const page = story.pages[i]
  useEffect(() => {
    if (stage !== 'read') return
    let cancel = false
    ;(async () => {
      await new Promise((r) => setTimeout(r, 500))
      if (cancel) return
      await say(page.text)
      if (cancel || !page.ask) return
      await new Promise((r) => setTimeout(r, 900))
      if (!cancel) say(page.ask)
    })()
    return () => {
      cancel = true
    }
  }, [i, stage]) // eslint-disable-line react-hooks/exhaustive-deps
  const nextPage = () => {
    sfx.tap()
    if (i + 1 < story.pages.length) setI(i + 1)
    else {
      say(SAY.theEnd)
      setStage('order')
    }
  }
  return (
    <KidShell title={story.title} color={story.color} back="/stories" chirpy={stage !== 'read'}>
      {stage === 'done' ? (
        <AllDone color={story.color} onAgain={() => (setI(0), setStage('read'))} />
      ) : stage === 'order' ? (
        <OrderGame
          story={story}
          onDone={() => {
            say(pickOne(SAY.great))
            store.logPlay('stories')
            store.earnSticker()
            setStage('done')
          }}
        />
      ) : (
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -60, opacity: 0 }}>
              <Scene items={page.scene} bg={page.bg} />
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center gap-3">
            <motion.button whileTap={{ scale: 0.9 }} disabled={i === 0} onClick={() => setI(i - 1)} className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white shadow-[0_5px_0_0_rgba(0,0,0,0.1)] disabled:opacity-30" aria-label="Back a page">
              <ChevronLeft size={36} />
            </motion.button>
            <div className="flex-1 rounded-[1.6rem] bg-white px-5 py-4 text-center font-display text-2xl font-semibold leading-snug shadow-sm">{page.text}</div>
            <motion.button whileTap={{ scale: 0.9 }} onClick={nextPage} className="grid h-16 w-16 shrink-0 place-items-center rounded-full text-white shadow-[0_5px_0_0_rgba(0,0,0,0.15)]" style={{ background: story.color }} aria-label="Next page">
              <ChevronRight size={36} />
            </motion.button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <SpeakBtn text={page.text} />
            {page.ask && (
              <BigBtn color="#9b5de5" onClick={() => say(page.ask!)} className="!px-5 !py-3 !text-xl">
                {page.ask}
              </BigBtn>
            )}
          </div>
          {page.tip && <div className="mx-auto max-w-2xl rounded-2xl bg-white/70 px-4 py-2 text-center text-sm text-ink/70">Grown-up: {page.tip}</div>}
          <div className="flex justify-center gap-1.5">
            {story.pages.map((_, k) => (
              <span key={k} className={`h-2.5 w-2.5 rounded-full ${k === i ? 'bg-ink' : 'bg-ink/20'}`} />
            ))}
          </div>
        </div>
      )}
    </KidShell>
  )
}
