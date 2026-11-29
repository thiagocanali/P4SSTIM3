# Game Factory V1 — how to register minigames

The current factory is a **validated, lazy-loaded game registry**, not yet a generator or full shared lifecycle engine. It keeps all eleven existing game implementations intact while establishing reusable metadata rules. There is no separate runtime/plugin engine or automatic game creator yet.

## Files
- `src/gameFactory.ts`: `Props`, `Game`, `createGameRegistry`, and testable `selectRandomGame`.
- `src/catalog.ts`: authoritative list of registered game definitions.
- `src/games/`: individual React components implementing `Props`.
- `src/GameSession.tsx`: one-time safe score completion guard.
- `src/lib/`: independently testable gameplay rules.

## V1 contract
Each game has: unique URL-safe `id`, nonempty `name`, `category`, `description`, `instructions`, `minutes > 0`, `symbol`, `color`, a positive integer `version`, `difficulty` (`easy|medium|hard`), `controls` (one or more of `keyboard|mouse|touch`), and a lazy React `component`.

`version` describes the gameplay rules/score contract, not the whole site release. The registry rejects missing or duplicate metadata at startup. `difficulty` is editorial rather than a verified skill rating. Input support must be tested on the device before marking it complete.

Games receive `{ onScore, restart, paused }` and must respect pause and complete exactly once. For now, the host's `GameSession` guarantees at-most-once score submission for a mounted session. The existing `/play/:id` route, records, favorites and history continue to work.

## Adding a game safely
1. Implement one isolated `src/games/YourGame.tsx` component using `Props` and existing CSS/controls patterns; keep pure mechanics under `src/lib/`.
2. Register its metadata once in `src/catalog.ts` with `lazy(() => import('./games/YourGame'))`.
3. Add unit tests for mechanics, registry metadata, win/loss, pause, restart and exactly-once submission. Add desktop/mobile-emulated Playwright smoke plus full end-to-end gameplay as appropriate.
4. Confirm lint, typecheck/build, tests and CI on the exact SHA. Document gameplay and controls in README.

## Planned V2 (not implemented)
Introduce lifecycle states `ready/playing/paused/won/lost/abandoned/error`, session IDs and canonical game result events, result/version migrations, reusable pause/timer primitives and a scaffolding template. Pilot on Code Breaker, then migrate gradually. Do not invent support in existing games.

## V2 pilot — Code Breaker
Pure lifecycle transitions in `src/lib/lifecycle.ts` now drive Code Breaker ready/playing/won/lost and its projected pause state. Terminal outcomes cannot transition or resubmit. Host remount resets the round. Abandon/error transitions are unit-tested primitives, not yet wired to host events. Other games retain their existing contract; session IDs and persisted result events remain pending.
