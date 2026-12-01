export function acceptScore(completed:boolean,score:number):boolean {
 return !completed && Number.isSafeInteger(score) && score>=0;
}

/** A mounted game owns one completion gate. Cleanup invalidates stale callbacks. */
export function createCompletionGate() {
 let active = false;
 let completed = false;
 return {
  activate() { active = true; },
  deactivate() { active = false; },
  submit(score: number) {
   if (!active || !acceptScore(completed, score)) return false;
   completed = true;
   return true;
  },
 };
}
