import {describe,it,expect} from 'vitest';
import {acceptScore,createCompletionGate} from './session';
describe('session score validation',()=>{
 it('accepts zero and positive integer scores',()=>{expect(acceptScore(false,0)).toBe(true);expect(acceptScore(false,100)).toBe(true)});
 it('rejects duplicate completions',()=>{expect(acceptScore(true,100)).toBe(false)});
 it('rejects invalid scores',()=>{for(const score of [-1,NaN,Infinity,1.5,Number.MAX_SAFE_INTEGER+1])expect(acceptScore(false,score)).toBe(false)});
});

describe('mounted session completion gate',()=>{
 it('rejects stale callbacks before mount and after cleanup',()=>{const gate=createCompletionGate();expect(gate.submit(10)).toBe(false);gate.activate();gate.deactivate();expect(gate.submit(10)).toBe(false)});
 it('allows one valid completion even after effect reactivation',()=>{const gate=createCompletionGate();gate.activate();gate.deactivate();gate.activate();expect(gate.submit(-1)).toBe(false);expect(gate.submit(0)).toBe(true);gate.deactivate();gate.activate();expect(gate.submit(10)).toBe(false)});
 it('isolates restarted sessions',()=>{const old=createCompletionGate();old.activate();old.deactivate();const next=createCompletionGate();next.activate();expect(old.submit(100)).toBe(false);expect(next.submit(100)).toBe(true)});
});
