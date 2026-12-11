import { Page, PageHeader, Card } from '../../components/ui'

const SOURCES = [
  ['The Hanen Centre — parent tips (OWL, waiting, making words stand out)', 'https://www.hanen.org/information-tips'],
  ['Hanen — research summary for It Takes Two to Talk', 'https://hanen.org/about-us/who-we-are-research/it-takes-two-to-talk-research-summary'],
  ['Speech Pathology Australia — communication milestones', 'https://www.speechpathologyaustralia.org.au/Public/Public/Comm-swallow/Speech-development/Communication-milestones.aspx'],
  ['McLeod & Crowe (2018) — children’s consonant acquisition in 27 languages', 'https://pubs.asha.org/doi/10.1044/2018_AJSLP-17-0100'],
  ['ASHA — AAC in early intervention', 'https://www.asha.org/practice/early-intervention-provider-support/augmentative-and-alternative-communication-in-early-intervention'],
  ['Romski et al. — parent-implemented augmented language intervention and spoken vocabulary', 'https://pubmed.ncbi.nlm.nih.gov/33789437/'],
  ['Minimal pair approaches to phonological intervention (ASHA tutorial, 2021)', 'https://pubs.asha.org/doi/10.1044/2021_LSHSS-21-00105'],
  ['Caregiver dialogic reading trial (AJSLP, 2026)', 'https://pubs.asha.org/doi/full/10.1044/2026_AJSLP-25-00477'],
  ['Evidence review: non-speech oral motor exercises (why Chirp doesn’t include them)', 'https://pubs.asha.org/doi/10.1044/1058-0360(2009/09-0006)'],
]

export function AboutPage() {
  return (
    <Page className="max-w-3xl">
      <PageHeader title="About Chirp" back="/grown" emoji="🐦" />
      <Card className="space-y-3 p-6 leading-relaxed">
        <p>
          <b>Chirp</b> is a free app to help children aged 3–7 with speech and language difficulties — and the grown-ups who love them. It is designed to <b>support</b> the work of speech pathologists, not replace it.
        </p>
        <p>
          <b>Our approach.</b> Children learn to communicate through everyday, back-and-forth interactions with the people around them. So Chirp has two halves: playful activities for children, and simple, research-supported strategies for grown-ups to use during daily life. The strategies are inspired by publicly described parent-coaching approaches — especially the work of The Hanen Centre — along with dialogic reading, aided language (AAC) modelling and minimal-pair listening practice. All explanations are written in our own words; Chirp is not affiliated with or endorsed by The Hanen Centre or any other organisation mentioned. To learn the full programs, look for a Hanen-certified speech pathologist or visit hanen.org.
        </p>
        <p>
          <b>Gentle by design.</b> Chirp never automatically marks your child’s speech as right or wrong — speech recognition isn’t reliable for young children, and confidence matters. Children hear clear models, have a go, and hear themselves back; grown-ups give the feedback. Wrong answers in listening games get a friendly second listen, never a penalty.
        </p>
        <p>
          <b>What we left out.</b> Blowing and tongue exercises (“oral motor” exercises) aren’t included, because research doesn’t show they improve speech.
        </p>
        <p>
          <b>Privacy.</b> Chirp has no accounts, no ads and no tracking. Everything stays on this device. Voice recordings are kept only in memory until the screen closes and are never uploaded.
        </p>
      </Card>
      <Card className="mt-4 p-6">
        <h2 className="font-bold">Sources</h2>
        <ul className="mt-2 space-y-1.5 text-sm">
          {SOURCES.map(([t, u]) => (
            <li key={u}>
              <a href={u} target="_blank" rel="noreferrer" className="text-violet underline">
                {t}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-ink-soft">
          Pictures: the pictographic symbols used are the property of the Government of Aragón and have been created by Sergio Palao for{' '}
          <a className="underline" href="https://arasaac.org" target="_blank" rel="noreferrer">ARASAAC</a>, which distributes them under a{' '}
          <a className="underline" href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">Creative Commons BY-NC-SA licence</a>. Chirpy’s voice is generated with the open-source Kokoro text-to-speech model.
        </p>
      </Card>
    </Page>
  )
}
