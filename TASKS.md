# Tasks — Muhandis+ / StudyFlix Arabic

## In Progress
- [ ] (agent name): task description

## Next
- [ ] Add missing components mentioned in README: VideoCard, SubjectGrid (Search exists as Search.tsx, README calls it SearchBar)
- [ ] Add first own videos to `public/videos/` + Arabic subtitles in `public/subtitles/`
- [ ] Backend: API routes for user auth and video catalog
- [ ] Deploy to Vercel

## Done
- [x] (claude) Homepage redesign with Magic UI (Bento Grid, Animated Beam, Magic Card, Number Ticker, Animated Grid Pattern, Shimmer Button) + Thermo course published under `public/thermo/`
- [x] Initial commit: Next.js 14 + RTL + i18n (ar/de) + Video.js player + subtitle translation script

## Handoff notes
- 2026-12-13: Setup files AGENTS.md / CLAUDE.md / TASKS.md prepared. README describes some components that do not exist yet in `src/components/` (only Hero, Navbar, Search, VideoPlayer are present).
- 2026-12-27 (claude/magic-ui-redesign): New homepage sections Hero with live piston simulation, Paths (Animated Beam), Lab (Thermo embed + Bento Grid), Lessons (existing Fuse search, Magic Card UI), Tools, Applications. Tailwind upgraded to v4 (postcss.config.mjs), fonts self-hosted via @fontsource, `@/*` path alias, all new UI text in ar/de locale files. Fixed `.gitignore` (it ignored src/ and package.json). Open: language switch (de) is not wired to the page yet; login/register buttons have no backend.

