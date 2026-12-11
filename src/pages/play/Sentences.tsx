import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { KidShell, Pic, SpeakBtn, BigBtn } from '../../components/kid'
import { WHO, DOING, ACTIONS, sentence, WANT, request } from '../../data/kids'
import { SAY } from '../../data/phrases'
import { pic, wordOf } from '../../data/words'
import { say } from '../../lib/voice'
import { useStore } from '../../lib/store'
import { sfx } from '../../lib/fx'
import { Picto } from '../../components/Picto'

const COLOR = '#9b5de5'

function Action({ a, onClick, picked }: { a: string; onClick: () => void; picked?: boolean }) {
  return (
    <motion.button whileTap={{ scale: 0.9 }} onClick={() => (sfx.tap(), say(a), onClick())} className="flex flex-col items-center gap-1">
      <span className={`grid h-28 w-28 place-items-center rounded-[1.8rem] bg-white p-2.5 text-6xl shadow-[0_6px_0_0_rgba(0,0,0,0.1)] ${picked ? 'ring-8 ring-sun' : ''}`}>
        <Picto k={'act:' + a} fallback={ACTIONS[a]} />
      </span>
      <span className="font-display text-lg font-semibold text-ink/80">{a}</span>
    </motion.button>
  )
}

export function Sentences() {
  const store = useStore()
  const [tab, setTab] = useState<'who' | 'want'>('who')
  const [who, setWho] = useState<string | null>(null)
  const [doing, setDoing] = useState<string | null>(null)
  const [want, setWant] = useState<string | null>(null)
  const [made, setMade] = useState(0)
  useEffect(() => {
    say(tab === 'who' ? SAY.makeSentence : SAY.iWant)
  }, [tab])
  const madeOne = () => {
    const n = made + 1
    setMade(n)
    if (n % 5 === 0) {
      store.logPlay('sentences')
      store.earnSticker()
    }
  }
  const pickDoing = (d: string) => {
    setDoing(d)
    setTimeout(() => {
      sfx.right()
      say(sentence(who!, d))
      madeOne()
    }, 600)
  }
  return (
    <KidShell title="Make a sentence" color={COLOR}>
      <div className="mb-5 flex justify-center gap-3">
        <button onClick={() => setTab('who')} className={`rounded-full px-5 py-3 font-display text-xl font-bold ${tab === 'who' ? 'bg-violet text-white' : 'bg-white/80'}`}>
          Who’s doing what?
        </button>
        <button onClick={() => setTab('want')} className={`rounded-full px-5 py-3 font-display text-xl font-bold ${tab === 'want' ? 'bg-violet text-white' : 'bg-white/80'}`}>
          I want…
        </button>
      </div>

      {tab === 'who' && (
        <>
          <AnimatePresence mode="wait">
            {who && doing ? (
              <motion.div key="result" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-5">
                <div className="flex items-end gap-2 rounded-[2.5rem] bg-white px-10 py-6 shadow-[0_8px_0_0_rgba(0,0,0,0.1)]">
                  <motion.span animate={{ y: [0, -10, 0] }} transition={{ duration: 1, repeat: Infinity }} className="h-36 w-36">
                    <Picto k={who} fallback={pic(who)} />
                  </motion.span>
                  <span className="h-32 w-32">
                    <Picto k={'act:' + doing} fallback={ACTIONS[doing]} />
                  </span>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {sentence(who, doing).replace('.', '').split(' ').map((w, i) => (
                    <motion.span key={i} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.25 }} className={`rounded-2xl px-4 py-2 font-display text-3xl font-bold ${w === who ? 'bg-sun-soft' : w === doing ? 'bg-mint-soft' : 'bg-white'}`}>
                      {w}
                    </motion.span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <SpeakBtn text={sentence(who, doing)} />
                  <BigBtn color={COLOR} onClick={() => (setWho(null), setDoing(null))}>
                    Another!
                  </BigBtn>
                </div>
              </motion.div>
            ) : !who ? (
              <motion.div key="who" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="mb-3 text-center font-display text-2xl font-bold text-ink/70">Who?</div>
                <div className="grid grid-cols-4 gap-4">
                  {WHO.map((w) => (
                    <Pic key={w} w={w} size="md" onClick={() => setTimeout(() => setWho(w), 500)} />
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="doing" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="mb-3 flex items-center justify-center gap-3 font-display text-2xl font-bold text-ink/70">
                  <Picto k={who} fallback={pic(who)} className="h-16 w-16" /> is…
                </div>
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                  {DOING.filter((d) => d !== 'flying' || who === 'bird').map((d) => (
                    <Action key={d} a={d} onClick={() => pickDoing(d)} picked={doing === d} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <p className="mt-6 text-center text-sm text-ink/60">Grown-up tip: when your child makes a sentence, add a little more — “The dog is running… running to the park!”</p>
        </>
      )}

      {tab === 'want' && (
        <div className="flex flex-col items-center gap-5">
          {want && (
            <motion.div key={want} initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-3 rounded-[2rem] bg-white px-6 py-4 font-display text-3xl font-bold shadow-[0_6px_0_0_rgba(0,0,0,0.1)]">
              I want the <Picto k={want} fallback={pic(want)} className="h-16 w-16" /> {wordOf(want)}, please.
            </motion.div>
          )}
          <div className="grid grid-cols-4 gap-4 sm:grid-cols-8">
            {WANT.map((w) => (
              <Pic key={w} w={w} size="sm" speak={false} onClick={() => (setWant(w), say(request(w)), madeOne())} />
            ))}
          </div>
        </div>
      )}
    </KidShell>
  )
}
