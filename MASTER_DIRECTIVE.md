# P4SSTIM3 — Master Development Directive

## Product
Find me something to play. A free, fast, original neon browser arcade with instant guest access, human benchmarks and competitive mechanical training. Never require registration to play. Preserve React 19, TypeScript, Vite, Vitest, Playwright and ESLint unless a documented technical reason warrants change. Mobile-first, accessible, responsive, lightweight, no intrusive ads or social friction.

## Product pillars
- Arcade: 52 distinct minigames, excluding benchmarks and training drills. Preserve the existing eleven.
- Discovery: Quick Play, daily game, mood, duration 1/3/5/10 minutes, categories, relaxing/competitive/skill/logic/difficult/funny games, favorites, real recent additions, locally grounded recommendations, popularity only from evidence, Continue Playing (do not imply saved sessions unless supported).
- Human Performance Lab: eleven benchmarks, personal records and analytics.
- Aim Lab: prominent homepage shooting-range banner and navigation; 2D and lazy-loaded 3D drills, configurable exercises and training routines.
- Studio: cross-promote FAISKO, VARZYA, IMPAKT and PEREGRINO without interrupting play.
- Gamification: XP for participation, levels, stable and secret achievements, daily challenges, streaks without pressure, statistics and per-game progress.
- Optional accounts: guest local data remains available; free accounts offer sync, profiles, history, achievements and records.
- Community: verified global/weekly/monthly rankings, friend challenges, turn-based challenges, Party Mode; real-time multiplayer later.
- Future monetization only after product validation: voluntary support, sponsorship, partnerships and optional cosmetics; no pay-to-win or intrusive advertising.
- Infrastructure: future personal cloud integration (NEXUS CLOUD/NuvemDaki) optional, never a current dependency.

## Architecture
Incrementally split App.tsx and CSS; versioned game manifest and lifecycle, shared session events and score validation; local persistence with migrations and defensive parsing; API/database/auth only when justified. Separate arcade, benchmark and training records. Lazy-load heavy engines; keep offline and cache updates reliable. Never copy third-party code, branding or assets. See specifications and ROADMAP.md.
