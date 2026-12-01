# Roadmap — prioritized, incremental

Status: [x] delivered with evidence; [ ] pending. A phase is not complete until its acceptance criteria are verified. The first Aim Lab and studio slice was delivered early at user request; foundation remains mandatory.

## 01 Foundation & Quality
- [ ] Real npm-generated lockfile, npm ci, dependency/security review and supported CI actions.
- [ ] All 11 games: win/loss, restart, pause, timing, exactly-once completion, persistence, malformed storage.
- [ ] Keyboard/focus, mobile layout, accessibility, error boundaries, performance budgets, cross-browser and physical-device smoke tests.
- [ ] PWA offline, version updates and cache invalidation; production smoke; reconcile QUALITY_CHECKLIST.md.

## 02 Arcade Experience
- [ ] Quick Play, daily game, mood, duration, categories, genuine recently added, favorites, local recommendations and Continue Playing.
- [x] Initial homepage Aim Lab banner and studio showcase (a15e856; CI 46288190458).
- [ ] Official artwork, verify external gameplay URLs, responsive showcase and contextual recommendations.

## 03 Game Factory
- [ ] V1 validated registry with game version, difficulty, declared controls and selection tests (implemented in the pending Game Factory PR; mark complete only after CI and merge).
- [ ] Versioned manifest: ID, name, description, category, difficulty, duration, instructions, controls, version and lazy loader.
- [ ] Lifecycle ready/playing/paused/won/lost/abandoned/error; initialization, restart, completion, score and session IDs.
- [ ] Shared contract tests, template/generator, incremental adapters for existing games; pilot Code Breaker.

## 04 Human Performance Lab
- [ ] Eleven benchmarks, versioned protocols, local results, history and records; see docs/BENCHMARKS.md.

## 05 Aim Lab 2D
- [x] Classic Aim initial 30-target exercise, hits/misses, mean elapsed time per target, accuracy, restart/cancel; Reflex Arena link (a15e856).
- [ ] Harden input/timing and test misses, cancellation, focus loss, mobile and result persistence.
- [ ] Gridshot, Micro Flick, Wide Flick, Smooth Tracking, Reactive Tracking, Target Switching, Precision Shot, Strafe Aim, Reflex Shot, Airshot Trainer, Reaction Defense.
- [ ] Settings, difficulty, duration, standardized scoring and analytics.

## 06 Aim Lab 3D
- [ ] Lazy-loaded WebGL/Three.js prototype after performance review; pointer lock, sensitivity, FOV, crosshair, moving targets, optional movement, FPS and frame time.
- [ ] Verified sensitivity conversions and graceful fallback.

## 07 Training Academy
- [ ] Seven routines, custom sessions, warmups and progress; see docs/AIM_LAB.md.

## 08 Arcade expansion
- [ ] 52 distinct minigames total; 11 currently registered. First candidates Brick Breaker, Cyber Pong, Block Stack, Galaxy Defender; later Turbo Rush, Maze Escape, Gravity Flip, Neon Checkers, Tower Defense and P4 Strike 3D fictional arcade FPS. Add small tested batches.

## 09 Performance Analytics
- [ ] Personal history, trends, accuracy, timing, consistency, device-separated comparisons; no invented percentiles or clinical claims.

## 10 Gamification 2.0
- [ ] Participation XP, levels, achievements, daily challenges, non-abusive streaks, per-game stats.

## 11 Player Accounts
- [ ] Optional authentication, guest migration, sync, privacy, data export/deletion and secure API/database.

## 12 Community & Rankings
- [ ] Server-validated scores where feasible, anti-cheat, global/weekly/monthly boards, friend challenges, Party Mode, future multiplayer.
- [ ] Evaluate non-invasive monetization only after product validation.

## Delivery gate
Small changes, tests, lint, build, CI for exact SHA, evidence in PROGRESS.md and QUALITY_CHECKLIST.md. Do not declare production deployment without verification.
