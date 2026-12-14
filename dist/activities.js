const byId=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(byId('puzzle')){
 const board=byId('puzzle'),status=byId('feedback');
 let queen,king,step,selected;
 function draw(){
  board.replaceChildren();
  for(let rank=8;rank;rank--)for(const [i,file] of [...'abcdefgh'].entries()){
   const square=file+rank,cell=document.createElement('button');
   const piece=square===queen?'♕':square===king?'♚':square==='c6'?'♔':'';
   cell.textContent=piece;cell.className=(i+rank)%2?'dark':'light';
   cell.setAttribute('aria-label',square+' '+({'♕':'white queen','♚':'black king','♔':'white king'}[piece]||'empty'));
   if(square===queen&&selected)cell.classList.add('selected');
   cell.onclick=()=>play(square);board.append(cell);
  }
 }
 function play(square){
  if(step===2)return;
  if(square===queen){selected=true;status.textContent='Choose a destination for the queen.';}
  else if(selected&&square===(step===0?'b2':'b7')){
   queen=square;selected=false;step++;
   if(step===1){king='a7';status.textContent='Qb2 leaves Black only Ka7. Find the mate.';}
   else status.textContent='Qb7# — the king on c6 protects the queen.';
  }else status.textContent=selected?'Try the puzzle line. Look for control of the b-file.':'Select the queen first.';
  draw();
 }
 function reset(){queen='d2';king='a8';step=0;selected=false;status.textContent='White to move.';draw();}
 byId('restart').onclick=reset;reset();
}
if(byId('hello')){
 const greetings=[['Telugu','నమస్కారం','te'],['English','Hello','en'],['Hindi','नमस्ते','hi'],['Spanish','Hola','es']];let current=0;
 byId('hello').onclick=()=>{current=(current+1)%4;const [name,word,lang]=greetings[current];byId('greeting').textContent=word;byId('greeting').lang=lang;byId('hello').textContent=name+' · Next greeting →';};
}
if(byId('guide')){
 let timer;
 byId('guide').onclick=()=>{const button=byId('guide'),orb=document.querySelector('.breath-orbit');if(timer){clearInterval(timer);timer=0;orb.classList.remove('running');byId('phase').textContent='';button.textContent='Start guided breathing';return;}
 let inhale=true;orb.classList.add('running');button.textContent='Stop';byId('phase').textContent='Inhale';timer=setInterval(()=>{inhale=!inhale;byId('phase').textContent=inhale?'Inhale':'Exhale';},4000);};
}
if(byId('dna')){
 const canvas=byId('dna'),ctx=canvas.getContext('2d');let angle=0,lastX=null;
 function draw(){ctx.clearRect(0,0,700,260);for(let i=0;i<95;i++){const t=i*.105+angle,x=20+i*7,y=80*Math.sin(t);if(i%4===0){ctx.strokeStyle='#77aaa5';ctx.beginPath();ctx.moveTo(x,130-y);ctx.lineTo(x,130+y);ctx.stroke();}for(const side of [-1,1]){ctx.fillStyle=side===1?'#f0f7ed':'#86d6c8';ctx.beginPath();ctx.arc(x,130+side*y,3+side*Math.cos(t),0,Math.PI*2);ctx.fill();}}}
 canvas.onpointerdown=e=>{lastX=e.clientX;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(lastX!==null){angle+=(e.clientX-lastX)*.025;lastX=e.clientX;draw();}};
 canvas.onpointerup=canvas.onpointercancel=()=>lastX=null;
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowRight'?.2:-.2;draw();}};draw();
}
