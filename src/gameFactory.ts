import type { ComponentType } from 'react';

/** Shared gameplay props for every registered arcade game. */
export type Props = {
  onScore: (score: number) => void;
  restart: number;
  paused: boolean;
};

export type InputMethod = 'keyboard' | 'mouse' | 'touch';
export type Difficulty = 'easy' | 'medium' | 'hard';

/**
 * V1 metadata contract. The game component remains lazy-loaded by the catalog.
 * A version belongs to the game rules, not to the application's release number.
 */
export type Game = {
  id: string;
  name: string;
  category: string;
  minutes: number;
  description: string;
  symbol: string;
  color: string;
  instructions: string;
  version: number;
  difficulty: Difficulty;
  controls: readonly InputMethod[];
  component: ComponentType<Props>;
};

/** Fail fast on broken metadata instead of rendering inaccessible game cards. */
export function createGameRegistry(definitions: readonly Game[]): Game[] {
  if (definitions.length === 0) throw new Error('Game registry must include at least one game');
  const ids = new Set<string>();
  for (const game of definitions) {
    if (!/^[a-z]+(?:-[a-z]+)*$/.test(game.id)) throw new Error('Invalid game ID: ' + game.id);
    if (ids.has(game.id)) throw new Error('Duplicate game ID: ' + game.id);
    ids.add(game.id);
    if (!Number.isSafeInteger(game.version) || game.version < 1) throw new Error('Invalid version: ' + game.id);
    if (!Number.isFinite(game.minutes) || game.minutes <= 0) throw new Error('Invalid duration: ' + game.id);
    if (![game.name, game.category, game.description, game.instructions].every(value =>
      typeof value === 'string' && value.trim().length > 0)) {
      throw new Error('Missing game metadata: ' + game.id);
    }
    if (!['easy', 'medium', 'hard'].includes(game.difficulty)) throw new Error('Invalid difficulty: ' + game.id);
    if (!Array.isArray(game.controls) || game.controls.length === 0 ||
      game.controls.some(control => !['keyboard', 'mouse', 'touch'].includes(control)) ||
      new Set(game.controls).size !== game.controls.length) {
      throw new Error('Invalid controls: ' + game.id);
    }
    if (typeof game.component !== 'function' && typeof game.component !== 'object') {
      throw new Error('Missing game component: ' + game.id);
    }
  }
  return [...definitions];
}

/** Selection is testable with a deterministic RNG and never returns an excluded game when alternatives exist. */
export function selectRandomGame(catalog: readonly Game[], exclude?: string, random: () => number = Math.random): Game {
  const pool = catalog.filter(game => game.id !== exclude);
  const choices = pool.length > 0 ? pool : catalog;
  if (choices.length === 0) throw new Error('Cannot select from an empty game registry');
  const value = random();
  const index = Number.isFinite(value) ? Math.min(choices.length - 1, Math.max(0, Math.floor(value * choices.length))) : 0;
  return choices[index];
}
