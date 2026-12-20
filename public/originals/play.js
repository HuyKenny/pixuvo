import {puzzle,arrows,light,dawn,route,sail} from './logic.js';
const art = {
  sail:'<path d="M7 43 Q30 50 58 41 L47 55 Q28 60 17 55Z" fill="#fa593a" stroke="#812956" stroke-width="2"/><path d="M13 47Q30 52 54 46" stroke="#ffe0a9" stroke-width="3"/><path d="M31 7v38" stroke="#3b2852" stroke-width="3"/><path d="M29 9 Q13 22 9 40 L29 37Z" fill="#ffbd3c"/><path d="M34 10 Q51 22 54 38 L34 40Z" fill="#fffbed"/><path d="M30 4L13 8L30 12Z" fill="#fc5841"/>',
  rock:'<ellipse cx="32" cy="41" rx="29" ry="15" fill="#62dcca"/><ellipse cx="32" cy="36" rx="27" ry="15" fill="#f3ce88"/><path d="M6 38L17 24L27 27L40 11L57 41Z" fill="#36506b"/><path d="M13 31L17 24L26 27L40 11L36 24L48 25L40 32L29 32Z" fill="#68959e"/><path d="M14 37Q8 16 24 30Q28 10 34 31Q25 37 14 37" fill="#4fc071"/>',
  port:'<path d="M2 54L14 44L51 44L62 54Z" fill="#f0ce99"/><path d="M17 49 L24 14H40L47 49Z" fill="ivory"/><path d="M21 27h22l2 9H19Z M18 14L32 2L46 14Z" fill="#ff6341"/><path d="M24 15h16v9H24Z" fill="#ffde53" stroke="#233d5b" stroke-width="3"/><path d="M31 49v-7" stroke="#233d5b" stroke-width="6"/>',
  cargo:'<g transform="rotate(-10 32 32)"><rect x="7" y="15" width="50" height="35" rx="6" fill="#ffca4c" stroke="#93522a" stroke-width="2"/><path d="M10 19L32 37L54 19" fill="#fff3bc" stroke="#d87929" stroke-width="3"/><circle cx="32" cy="35" r="6" fill="#f85255"/></g>',
  wave:'<path d="M15 30q6 7 11 0q6 7 11 0q6 7 11 0M22 39q6 7 11 0q6 7 11 0" fill="none" stroke="#87ffea" opacity=".34" stroke-width="3" stroke-linecap="round"/>',
  fruit:'<path d="M32 22Q29 5 13 8Q16 21 32 22" fill="#74e4a8"/><path d="M30 22Q32 8 44 4" stroke="#f6bb73" stroke-width="4" fill="none"/><path d="M31 19C1 5 3 62 32 57C61 62 63 5 31 19" fill="currentColor"/><path d="M23 25Q15 27 16 35" fill="none" stroke="#fff4cc" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M35 25L38 33L46 36L38 39L35 47L32 39L24 36L32 33Z" fill="#fff9d6"/>'
};
const svg=k=>'<svg viewBox="0 0 64 64" aria-hidden="true">'+art[k]+'</svg>';
for(const root of document.querySelectorAll('[data-original]')){
 const mode=root.dataset.original, garden=mode==='glow-orchard', $=s=>root.querySelector(s);
 const board=$('.pxboard'), msg=$('.pxmessage'), level=$('select'), next=$('[data-next]');
 let b,state,history,solved,mark=-1;
 const dirs=['Up','Right','Down','Left'];
 const label=i=>String.fromCharCode(65+i%b.n)+(1+Math.floor(i/b.n));
 const solution=()=>garden?dawn(state,b.n):route(b,state);
 function render(note=''){
   const path=solution(),count=history.length;
   solved=path?.length===0;
   $('[data-moves]').textContent=count;
   $('[data-best]').textContent=b.solution.length;
   $('[data-undo]').disabled=!count;
   next.hidden=!solved;
   next.textContent=level.value==='12'?'Play again':'Next level →';
   $('[data-hint]').disabled=solved;
   if(solved) note=count===b.solution.length?'Perfect! You found a shortest solution.':'Solved! Try again to match the fewest moves.';
   else if(!path)note='Stranded! Undo your last turn or restart.';
   msg.textContent=note||(garden?'Light every fruit. Tap a fruit to flip its cross.':'Collect all letters. Stop at the lighthouse.');
   for(const [i,tile] of Array.from(board.children).entries()){
     let kind;
     if(garden){
       kind=state&(1<<i)?'lit':'dim';
       tile.setAttribute('aria-label',label(i)+' '+kind);
       tile.setAttribute('aria-pressed',String(kind==='lit'));
     }else{
       const idx=b.cargo.indexOf(i);
       kind=state[0]===i?'sail':b.rocks.has(i)?'rock':b.port===i?'port':idx!==-1&&!(state[1]&(1<<idx))?'cargo':'wave';
       tile.setAttribute('aria-label',label(i)+' '+({sail:'boat',rock:'island',port:'lighthouse',cargo:'letter',wave:'water'})[kind]);
     }
     if(tile.dataset.kind!==kind){
       tile.innerHTML=svg(garden?'fruit':kind)+(kind==='sail'&&i===b.port?'<span>⚓</span>':'');
       tile.dataset.kind=kind;
     }
     tile.classList.toggle('pxmark',garden&&i===mark);
   }
   for(const [d,button] of Array.from($('.pxdirs').children).entries()){
      button.classList.toggle('pxmark',mark===d);
      button.disabled=solved;
   }
 }
 function start(){
   b=puzzle(mode,Number(level.value));
   state=b.state;history=[];mark=-1;
   board.style.setProperty('--n',b.n);
   board.replaceChildren();
   for(let i=0;i<b.n*b.n;i++){
     const tile=document.createElement(garden?'button':'div');
     if(garden){tile.type='button';tile.addEventListener('click',()=>move(i));}
     else tile.setAttribute('role','img');
     board.appendChild(tile);
   }
   render();
 }
 function move(step){
   if(solved)return;
   const result=garden?light(state,step,b.n):sail(b,state,step);
   mark=-1;
   if(!garden&&result[0]===state[0]){render('That way is blocked. Try another heading.');return;}
   history.push(state);state=result;render();
 }
 if(!garden){
   arrows.forEach((a,i)=>{
     const btn=document.createElement('button');btn.type='button';btn.textContent=a;
     btn.setAttribute('aria-label',dirs[i]);btn.addEventListener('click',()=>move(i));$('.pxdirs').appendChild(btn);
   });
   root.addEventListener('keydown',e=>{
     if(e.target===level || e.ctrlKey || e.metaKey || e.altKey)return;
     const i=dirs.findIndex(d=>'Arrow'+d===e.key);
     if(i!==-1){e.preventDefault();move(i);}
   });
   let point;
   board.addEventListener('pointerdown',e=>{point=[e.clientX,e.clientY];board.setPointerCapture(e.pointerId);root.focus({preventScroll:true});});
   board.addEventListener('pointerup',e=>{
     if(!point)return;
     const x=e.clientX-point[0],y=e.clientY-point[1];point=null;
     if(Math.max(Math.abs(x),Math.abs(y))>14)move(Math.abs(x)>Math.abs(y)?(x<0?3:1):(y<0?0:2));
   });
   board.addEventListener('pointercancel',()=>point=null);
 }
 $('[data-undo]').onclick=()=>{if(history.length){state=history.pop();mark=-1;render();}};
 $('[data-reset]').onclick=start;
 $('[data-hint]').onclick=()=>{const p=solution();if(!p?.length)return;mark=p[0];render((garden?'Tap '+label(mark):'Sail '+dirs[mark].toLowerCase())+' · '+p.length+' left');};
 next.onclick=()=>{level.value=String(Number(level.value)%12+1);start();};
 level.onchange=start;
 start();
}
