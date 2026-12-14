const menu=document.querySelector('.menu-key');
menu.onclick=()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'));
document.querySelector('#main-nav').addEventListener('click',()=>menu.setAttribute('aria-expanded','false'));
const speaker=document.createElement('button');
speaker.id='sound-toggle';speaker.innerHTML='<span></span>';document.body.append(speaker);
 let audio,sound=true;const toggle=document.querySelector('#sound-toggle');try{sound=localStorage.getItem('vrajesh-sound')!=='off'}catch{}
 function soundUI(){toggle.setAttribute('aria-pressed',String(sound));toggle.setAttribute('aria-label',sound?'Mute click sounds':'Enable click sounds');toggle.querySelector('span').textContent=sound?'◖))':'◖×'}soundUI();
 toggle.onclick=()=>{sound=!sound;try{localStorage.setItem('vrajesh-sound',sound?'◖))':'◖×')}catch{}soundUI()};
 async function play(certificate){if(!sound)return;try{audio??=new(window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')await audio.resume();const now=audio.currentTime;const length=certificate?.055:.035;const buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*length),audio.sampleRate);const samples=buffer.getChannelData(0);for(let i=0;i<samples.length;i++){const t=i/samples.length;samples[i]=(Math.random()*2-1)*Math.exp(-t*11)}const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),volume=audio.createGain();source.buffer=buffer;filter.type='lowpass';filter.frequency.value=certificate?1350:1050;volume.gain.value=certificate?.075:.055;source.connect(filter);filter.connect(volume);volume.connect(audio.destination);source.start(now);}catch{}}
 document.addEventListener('click',event=>{const target=event.target.closest('button,a');if(!target||target.disabled)return;play(target.hasAttribute('data-award')||target.id==='next-award'||target.id==='previous-award')});
