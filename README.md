# DeitschLingo 🐴

Learn a little **Pennsylvania Dutch (Deitsch)** every day, guided by Dobbin, a horse who
cannot speak it but really wants you to. Free, no account.

**Live:** https://deitschlingo.vercel.app

## What's inside

- **79 lessons in 9 units**, from greetings to barn raising. Every word is introduced before it's quizzed.
- **Daily Hex**: spaced-repetition review where each right answer colors in part of a hex sign.
- **Two paces**: a steady trot with Hooves (energy) and unlocks, or barn doors open for serious study.
- **Free practice**: unlimited drills by topic, recognizing words or typing them from memory.
- **Reference pages**: dictionary, phrases, grammar, pronunciation, and a word list per topic.
- **Backups**: progress lives in your browser and can be downloaded or restored.

## How accurate is it?

The first draft was AI-written. In December 2026 all 269 entries were checked against published
sources, mainly [padutchdictionary.com](https://padutchdictionary.com/) and Wiktionary, and
dozens were corrected. **No native or heritage speaker has reviewed it yet**, and sentences are less
certain than single words. There is no audio, because a German computer voice would teach the
wrong sounds.

If you speak Deitsch, please [open an issue](https://github.com/arushis1212/pennsylvania-dutch/issues).
The app teaches the basics. It does not promise fluency.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Also: `npm run build`, `npm start`, `npm run lint`, `npm test`.

Set `NEXT_PUBLIC_SITE_URL` if you deploy to another domain. It drives canonical URLs, the sitemap
and structured data. `GOOGLE_SITE_VERIFICATION` overrides the Search Console ownership tag for a different owner or domain. Vercel Web
Analytics and Speed Insights load automatically on Vercel.

## Where things live

```
app/                 Pages, plus sitemap, robots, manifest, llms.txt and the share image
components/          UI: lesson player, exercises, learning path, Dobbin
content/lessons/     One JSON file per lesson
content/vocab/       Shared vocabulary: spelling, pronunciation, gender, plural, sources
lib/                 Pure logic (review, energy, streaks, grading) and site copy
lib/__tests__/       Unit tests, including content checks
```

To add a lesson, drop a JSON file in `content/lessons/`, then register it in `lib/content.ts` and
`content/units.ts`. The schema, spelling rules and art direction are in [`CLAUDE.md`](./CLAUDE.md),
and the product spec is in [`PRD.md`](./PRD.md).
