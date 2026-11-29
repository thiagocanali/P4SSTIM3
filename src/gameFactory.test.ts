import { describe, expect, it } from 'vitest';
import { createGameRegistry, selectRandomGame } from './gameFactory';
import type { Game } from './gameFactory';

const sample: Game = {
  id: 'sample-game', name: 'SAMPLE GAME', category: 'Arcade', minutes: 3,
  description: 'Test-only sample game.', instructions: 'Click to complete the round.',
  symbol: '✦', color: '#b7ff59', version: 1, difficulty: 'easy',
  controls: ['mouse'], component: () => null,
};

describe('Game Factory v1 registry', () => {
  it('registers validated games without mutating input definitions', () => {
    const source = [sample];
    const registry = createGameRegistry(source);
    expect(registry).toEqual(source);
    expect(registry).not.toBe(source);
  });

  it('rejects empty registries, duplicate IDs and malformed metadata', () => {
    expect(() => createGameRegistry([])).toThrow(/at least one/);
    expect(() => createGameRegistry([sample, sample])).toThrow(/Duplicate/);
    expect(() => createGameRegistry([{ ...sample, id: 'Not Valid' }])).toThrow(/Invalid game ID/);
    expect(() => createGameRegistry([{ ...sample, version: 0 }])).toThrow(/Invalid version/);
    expect(() => createGameRegistry([{ ...sample, minutes: 0 }])).toThrow(/Invalid duration/);
    expect(() => createGameRegistry([{ ...sample, instructions: ' ' }])).toThrow(/Missing game metadata/);
    expect(() => createGameRegistry([{ ...sample, controls: [] }])).toThrow(/Invalid controls/);
    expect(() => createGameRegistry([{ ...sample, controls: ['mouse', 'mouse'] }])).toThrow(/Invalid controls/);
  });

  it('selects deterministically and excludes the active game', () => {
    const second = { ...sample, id: 'another-game' };
    const games = createGameRegistry([sample, second]);
    expect(selectRandomGame(games, undefined, () => 0)).toBe(sample);
    expect(selectRandomGame(games, undefined, () => 0.999)).toBe(second);
    expect(selectRandomGame(games, sample.id, () => 0)).toBe(second);
    expect(selectRandomGame(games, second.id, () => 0.999)).toBe(sample);
    expect(selectRandomGame(games, undefined, () => Number.NaN)).toBe(sample);
    expect(() => selectRandomGame([])).toThrow(/empty/);
  });
});
