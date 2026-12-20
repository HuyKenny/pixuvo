// Both puzzles have a small exact solver. Hints follow the current board, even after a detour.
export const arrows = ['↑','→','↓','←'];
export function neighbor(i,d,n) {
  const x = i%n+[0,1,0,-1][d], y=Math.floor(i/n)+[-1,0,1,0][d];
  return x<0 || y<0 || x>=n || y>=n ? -1 : y*n+x;
}
export function light(state,i,n) {
  let bits=state^(1<<i);
  for(let d=0;d<4;d++){const j=neighbor(i,d,n);if(j>=0)bits^=1<<j;}
  return bits;
}
export function dawn(state,n) {
  let best;
  // After choosing row one, every dark light forces a tap directly below.
  for(let r=0;r<1<<n;r++){
    let b=state;
    const steps=[];
    for(let i=0;i<n*n;i++){
      if(i<n ? r&(1<<i) : !(b&(1<<(i-n)))){
        b=light(b,i,n);steps.push(i);
      }
    }
    if(b===(1<<(n*n))-1 && (!best||steps.length<best.length)) best=steps;
  }
  return best;
}
export function sail(board,state,d){
  let [i,mask]=state;
  for(;;){
    const j=neighbor(i,d,board.n);
    if(j<0||board.rocks.has(j))break;
    i=j;
    const cargo=board.cargo.indexOf(j);
    if(cargo!==-1)mask|=1<<cargo;
  }
  return [i,mask];
}
export function route(board,state) {
  const queue=[[state,[]]], seen=new Set();
  for(let k=0;k<queue.length;k++){
    const [s,path]=queue[k], id=s[0]*16+s[1];
    if(seen.has(id))continue;
    seen.add(id);
    if(s[0]===board.port && s[1]===(1<<board.cargo.length)-1)return path;
    for(let d=0;d<4;d++)queue.push([sail(board,s,d),path.concat(d)]);
  }
}
export function puzzle(mode,level) {
  let seed=3187+level*997;
  const rand=limit=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*limit/4294967296)};
  if(mode==='glow-orchard'){
    const n=level<=3?3:level<=7?4:5;
    for(let t=0;t<500;t++){
      let state=(1<<(n*n))-1;
      const target=Math.min(n===3?4:n===4?6:11,level+1);
      const taps=new Set();
      while(taps.size<target)taps.add(rand(n*n));
      for(const i of taps) state=light(state,i,n);
      const solution=dawn(state,n);
      if(solution.length>=target-1 && solution.length>1)return {n,state,solution};
    }
  } else {
    const n=level<4?5:6;
    for(let t=0;t<2000;t++){
      const cells=Array.from({length:n*n},(_,i)=>i);
      const take=()=>cells.splice(rand(cells.length),1)[0];
      const rocks=new Set(Array.from({length:n+1},take)), port=take();
      const cargo=Array.from({length:level<3?1:level<7?2:3},take);
      const board={n,rocks,port,cargo,state:[take(),0]};
      const solution=route(board,board.state);
      if(solution && solution.length>=level+2 && solution.length<=level+4)return {...board,solution};
    }
  }
  throw Error('Could not generate puzzle '+level);
}
