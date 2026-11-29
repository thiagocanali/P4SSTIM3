import { lazy } from 'react';
import { createGameRegistry, selectRandomGame } from './gameFactory';
import type { Game } from './gameFactory';

export type { Props, Game } from './gameFactory';

/**
 * Game Factory V1: lazy components and validated metadata in one registry.
 * New games must implement Props and be registered here; see docs/GAME_FACTORY.md.
 */
export const games: Game[] = createGameRegistry([
  {
    id: 'neon-dodger', name: 'NEON DODGER', category: 'Arcade', minutes: 2,
    description: 'Dodge falling blocks and survive the neon storm.',
    symbol: '✦', color: '#b7ff59',
    instructions: 'Move with A/D, arrows or touch controls.',
    version: 1, difficulty: 'medium', controls: ['keyboard', 'touch'],
    component: lazy(() => import('./games/NeonDodger')),
  },
  {
    id: 'signal-match', name: 'SIGNAL MATCH', category: 'Puzzle', minutes: 3,
    description: 'Find all eight pairs with the fewest moves.',
    symbol: '▦', color: '#ff88c6',
    instructions: 'Tap two cards at a time to reveal matching symbols.',
    version: 1, difficulty: 'easy', controls: ['mouse', 'touch'],
    component: lazy(() => import('./games/SignalMatch')),
  },
  {
    id: 'pixel-dash', name: 'PIXEL DASH', category: 'Runner', minutes: 2,
    description: 'Jump over obstacles and keep running.',
    symbol: '▸', color: '#ffb36b',
    instructions: 'Press Space, Arrow Up or tap to jump.',
    version: 1, difficulty: 'medium', controls: ['keyboard', 'touch'],
    component: lazy(() => import('./games/PixelDash')),
  },
  {
    id: 'code-breaker', name: 'CODE BREAKER', category: 'Logic', minutes: 4,
    description: 'Crack the secret three-digit code in eight attempts.',
    symbol: '⌘', color: '#83aaff',
    instructions: 'Guess three distinct digits. Exact means right place; misplaced means wrong place.',
    version: 1, difficulty: 'medium', controls: ['keyboard', 'mouse', 'touch'],
    component: lazy(() => import('./games/CodeBreaker')),
  },
  {
    id: 'chaos-button', name: 'CHAOS BUTTON', category: 'Experimental', minutes: 1,
    description: 'Press the button. Unless it tells you not to.',
    symbol: '!?', color: '#bb94ff',
    instructions: 'Press when green. Wait when red. Survive 30 seconds.',
    version: 1, difficulty: 'easy', controls: ['mouse', 'touch', 'keyboard'],
    component: lazy(() => import('./games/ChaosButton')),
  },
  {
    id: 'neon-snake', name: 'NEON SNAKE', category: 'Arcade', minutes: 2,
    description: 'Collect food without hitting walls or your tail.',
    symbol: '◆', color: '#83aaff',
    instructions: 'Move with arrows or directional buttons.',
    version: 1, difficulty: 'medium', controls: ['keyboard', 'mouse', 'touch'],
    component: lazy(() => import('./games/Snake')),
  },
  {
    id: 'cyber-tac-toe', name: 'CYBER TAC TOE', category: 'Logic', minutes: 2,
    description: 'Beat the computer in a three by three grid.',
    symbol: '◆', color: '#83aaff',
    instructions: 'Select an empty square to place your mark.',
    version: 1, difficulty: 'easy', controls: ['mouse', 'touch'],
    component: lazy(() => import('./games/TacToe')),
  },
  {
    id: 'reflex-arena', name: 'REFLEX ARENA', category: 'Arcade', minutes: 2,
    description: 'React to ten green signals.',
    symbol: '◆', color: '#83aaff',
    instructions: 'Wait for green and press the signal button.',
    version: 1, difficulty: 'medium', controls: ['mouse', 'touch', 'keyboard'],
    component: lazy(() => import('./games/Reflex')),
  },
  {
    id: 'mine-protocol', name: 'MINE PROTOCOL', category: 'Puzzle', minutes: 2,
    description: 'Reveal safe squares without hitting mines.',
    symbol: '◆', color: '#83aaff',
    instructions: 'Select squares; numbers show adjacent mines.',
    version: 1, difficulty: 'medium', controls: ['mouse', 'touch'],
    component: lazy(() => import('./games/Mines')),
  },
  {
    id: 'color-rush', name: 'COLOR RUSH', category: 'Arcade', minutes: 2,
    description: 'Match the displayed ink color before time runs out.',
    symbol: '◆', color: '#83aaff',
    instructions: 'Choose the ink color, not the written word.',
    version: 1, difficulty: 'medium', controls: ['mouse', 'touch', 'keyboard'],
    component: lazy(() => import('./games/Colors')),
  },
  {
    id: 'fusion-tiles', name: 'FUSION 2048', category: 'Puzzle', minutes: 5,
    description: 'Merge matching tiles to reach 2048.',
    symbol: '▦', color: '#ffb36b',
    instructions: 'Use arrows or direction buttons to merge equal tiles.',
    version: 1, difficulty: 'hard', controls: ['keyboard', 'mouse', 'touch'],
    component: lazy(() => import('./games/Fusion')),
  },
]);

export function randomGame(exclude?: string): Game {
  return selectRandomGame(games, exclude);
}
