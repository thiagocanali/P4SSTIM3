import {describe,it,expect} from 'vitest';
import {initialRound,transition} from './lifecycle';
describe('round lifecycle',()=>{
 it('restores ready or playing after pause',()=>{const ready=initialRound();expect(transition(transition(ready,{type:'pause'}),{type:'resume'})).toEqual(ready);const playing=transition(ready,{type:'start'});expect(transition(transition(playing,{type:'pause'}),{type:'resume'})).toEqual(playing)});
 it('rejects finish before start, while paused or with invalid score',()=>{const ready=initialRound();const finish={type:'finish',outcome:'won',score:100} as const;expect(transition(ready,finish)).toBe(ready);const playing=transition(ready,{type:'start'});const paused=transition(playing,{type:'pause'});expect(transition(paused,finish)).toBe(paused);expect(transition(playing,{...finish,score:-1})).toBe(playing)});
 it('keeps terminal outcomes immutable',()=>{const playing=transition(initialRound(),{type:'start'});for(const outcome of ['won','lost'] as const){const done=transition(playing,{type:'finish',outcome,score:0});expect(done.phase).toBe(outcome);expect(transition(done,{type:'start'})).toBe(done);expect(transition(done,{type:'finish',outcome:'won',score:100})).toBe(done)}});
 it('abandons or errors without a score',()=>{for(const type of ['abandon','error'] as const){const done=transition(initialRound(),{type});expect(done.score).toBeNull();expect(transition(done,{type:'start'})).toBe(done)}});
});
