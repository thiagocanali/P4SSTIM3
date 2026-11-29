import { describe, expect, it } from 'vitest';
import { games, randomGame } from './catalog';
import { createGameRegistry } from './gameFactory';

describe('arcade catalog', () => {
  it('registers all eleven games with complete Game Factory V1 metadata', () => {
    expect(games).toHaveLength(11);
    expect(createGameRegistry(games)).toHaveLength(games.length);
    expect(new Set(games.map(game => game.id)).size).toBe(games.length);
    for (const game of games) {
      expect(game.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(game.minutes).toBeGreaterThan(0);
      expect(game.instructions.length).toBeGreaterThan(10);
      expect(game.version).toBe(1);
      expect(game.controls.length).toBeGreaterThan(0);
      expect(['easy', 'medium', 'hard']).toContain(game.difficulty);
    }
  });
  it('never selects the game being excluded', () => {
    for (const game of games) {
      for (let i = 0; i < 30; i++) expect(randomGame(game.id).id).not.toBe(game.id);
    }
  });
});
