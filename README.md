# Chirp! — talking & listening play (ages 3–7)

A free, kid-friendly app for children with speech and language difficulties — and the grown-ups who help them.
It is designed to **support** speech pathology, not replace it.

**For children** (no reading needed — everything is spoken by Chirpy the bird):
- **Say it!** — speech-sound practice: hear the word modelled several times, record yourself, hear it back; a grown-up gives gentle feedback (Great / Close / Again). Words, 2-word phrases and sentences; sounds at the start or end of words.
- **Listen and find** — minimal-pair listening games (moo/moon, nail/snail, pear/bear, tea/key…).
- **Word world**, **Follow me** (1-step to 2-step directions, colours, sizes, in/on/under), **Make a sentence**, **Talk board** (AAC core-word board), **Story time** (dialogic reading + first/next/last), **Voice games** (microphone-driven: rocket, balloons, animal turn-taking, whisper/roar), **Rhymes and claps**, **Feelings**, sticker rewards.

**For grown-ups** (behind a simple adult check):
- 20 strategy cards inspired by research-supported parent-coaching approaches (e.g. The Hanen Centre’s OWL, “make words stand out”, following the child’s lead), plus expansion, recasting, dialogic reading, AAC modelling, stuttering support and more — all in our own words, with links to the original sources.
- Everyday routine guides, progress & notes (printable for a speech pathologist), milestones, warning signs and where to get help in Australia.

Private by design: no accounts, everything stays on the device, recordings are never uploaded.
Not affiliated with or endorsed by The Hanen Centre or any organisation mentioned.

```bash
npm install
npm run dev
npm run check   # content integrity (pictures, games, phrases)
npm run build
```

Chirpy’s voice is pre-recorded. Chirpy's own lines, Say it, Listening and Word world use the ElevenLabs voice
“Milly – Cheerful Aussie Presenter” (eleven_v3, files `public/voice/el-*.m4a`); the rest still uses Kokoro
(`scripts/narrate.ts`, which keeps the `el-` clips). ElevenLabs recording works in batches: `scripts/eleven-batches.ts`
plans them, each batch is generated as one take, `scripts/eleven-words.py` (local Whisper, MLX) times the words when
ElevenLabs doesn't return timestamps, `scripts/eleven-split.py` cuts one clip per phrase at the pauses, and
`scripts/eleven-verify.py` re-transcribes the clips and sends any doubtful one back to Kokoro for a redo.

Deploy: `npm run deploy` publishes `dist/` to the `gh-pages` branch (GitHub Pages).

## Pictures

The pictographic symbols used are the property of the Government of Aragón and have been created by
Sergio Palao for ARASAAC (https://arasaac.org), which distributes them under a Creative Commons licence
(BY-NC-SA 4.0). The files in `public/pics/` are those symbols, resized; they stay under that licence.
Chirp is free and non-commercial.

To change a picture: edit `scripts/picto-overrides.ts` (key → ARASAAC id) and run `npx tsx scripts/pictos.ts`.
Run with `REVIEW=<folder>` to get contact sheets of every picture for checking.
