(()=>{
 const hero=document.querySelector('#home'),about=document.querySelector('#about');
 const shell=document.createElement('div');shell.className='entrance-sequence';hero.before(shell);shell.append(hero,about);
 const clamp=x=>Math.max(0,Math.min(1,x));let scheduled=false;
 function update(){scheduled=false;hero.style.setProperty('--hero-top',`${Math.min(0,innerHeight-hero.offsetHeight)}px`);const r=about.getBoundingClientRect(),p=clamp((innerHeight-r.top)/innerHeight),enabled=!paused;shell.style.setProperty('--entrance-progress',enabled?p:0);hero.style.setProperty('--entrance-lift',enabled?`${p*-70}px`:'0px');hero.style.setProperty('--entrance-scale',enabled?1-p*.045:1);hero.style.setProperty('--entrance-opacity',enabled?1-p*.32:1);about.style.setProperty('--context-x',enabled?`${(1-p)*70}px`:'0px');about.style.setProperty('--context-inset',enabled?`${(1-p)*6}%`:'0%');about.style.setProperty('--context-opacity',enabled?.5+p*.5:1);about.style.setProperty('--context-radius',enabled?`${(1-p)*55}px`:'0px');about.style.setProperty('--context-slide',enabled?`${(1-p)*55}px`:'0px');}
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);motionPreference.addEventListener('change',schedule);update();
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('arrived');observer.unobserve(target)}}),{threshold:.12});
 function watchCards(){document.querySelectorAll('.award-card').forEach((card,i)=>{card.classList.add('scroll-piece');card.style.setProperty('--piece-delay',`${i%3*65}ms`);observer.observe(card)})}
 const baseSelect=selectCategory;selectCategory=function(id){baseSelect(id);document.querySelector('#detail-dialog').dataset.theme=id;watchCards()};watchCards();
 document.querySelectorAll('.life-card').forEach(card=>{card.classList.add('scroll-piece');observer.observe(card)});
 // Sound is synthesized locally, only after a deliberate click; no autoplay or network audio.
})();