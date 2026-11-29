import {useLayoutEffect,useState,useCallback} from 'react';
import type {ComponentType} from 'react';
import type {Props} from './catalog';
import {createCompletionGate} from './lib/session';
export function GameSession({component:Game,restart,paused,onScore}:Props & {component:ComponentType<Props>}) {
 const [gate]=useState(createCompletionGate);
 useLayoutEffect(()=>{gate.activate();return ()=>gate.deactivate()},[gate]);
 const submit=useCallback((score:number)=>{if(gate.submit(score))onScore(score)},[gate,onScore]);
 return <Game restart={restart} paused={paused} onScore={submit}/>;
}
