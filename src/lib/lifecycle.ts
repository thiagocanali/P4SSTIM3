export type Phase = 'ready' | 'playing' | 'paused' | 'won' | 'lost' | 'abandoned' | 'error';
export type Round = { phase: Phase; score: number | null; resumeTo: 'ready' | 'playing' };
export type RoundEvent = { type: 'start' | 'pause' | 'resume' | 'abandon' | 'error' } | { type: 'finish'; outcome: 'won' | 'lost'; score: number };
export const initialRound = (): Round => ({ phase: 'ready', score: null, resumeTo: 'ready' });
export function transition(round: Round, event: RoundEvent): Round {
 if (['won','lost','abandoned','error'].includes(round.phase)) return round;
 switch(event.type) {
  case 'start': return round.phase === 'ready' ? {...round,phase:'playing',resumeTo:'playing'} : round;
  case 'pause': return round.phase === 'ready' || round.phase === 'playing' ? {...round,resumeTo:round.phase,phase:'paused'} : round;
  case 'resume': return round.phase === 'paused' ? {...round,phase:round.resumeTo} : round;
  case 'abandon': return {...round,phase:'abandoned'};
  case 'error': return {...round,phase:'error'};
  case 'finish': return round.phase === 'playing' && Number.isSafeInteger(event.score) && event.score >= 0 ? {...round,phase:event.outcome,score:event.score} : round;
 }
}
