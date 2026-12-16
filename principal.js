
const photos=[
[5372,'Nuestras sonrisas'],[5379,'Besitos que alegran el día'],[5381,'Tú y yo'],[5387,'Mi persona favorita'],[5405,'Hasta haciendo caras'],[5415,'De tu mano'],
[5364,'De Freddy en Día de Muertos'],[5369,'Juntos, siempre mejor'],[5390,'Cerquita de ti'],[5394,'Nuestras ocurrencias'],[5401,'Tonterías de las nuestras'],[5402,'Hasta el gatito cuenta'],[5407,'Una de mis fotos favoritas'],[5408,'Pequeños detalles'],[5421,'Un día cualquiera, contigo'],[5423,'Lo simple también es bonito'],[5425,'Más besitos'],[5426,'Otro pequeño recuerdo']];
const main=document.getElementById('gallery'),extra=document.getElementById('extraGallery');
photos.forEach(([id,caption],i)=>{const card=document.createElement('button');card.type='button';card.className='tile';card.setAttribute('aria-label','Ver foto: '+caption);const img=document.createElement('img');img.src='assets/'+id+'.webp';img.alt=caption;img.loading='lazy';const label=document.createElement('span');label.className='tile-cap';label.textContent=caption;const heart=document.createElement('b');heart.textContent='♡';heart.setAttribute('aria-hidden','true');label.append(heart);card.append(img,label);card.addEventListener('click',()=>openPhoto(i,card));(i<12?main:extra).append(card)});
const expand=document.getElementById('galleryToggle');expand.addEventListener('click',()=>{const isOpen=extra.classList.toggle('visible');expand.textContent=isOpen?'Ver menos recuerdos':'Ver más recuerdos';expand.setAttribute('aria-expanded',String(isOpen));if(!isOpen)expand.scrollIntoView({block:'center',behavior:'smooth'})});
const light=document.getElementById('lightbox'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCaption');let idx=0,priorFocus=null;
function renderPhoto(){const [id,caption]=photos[idx];lbImg.src='assets/'+id+'.webp';lbImg.alt=caption;lbCap.textContent=caption;lbImg.classList.remove('flip-in');void lbImg.offsetWidth;lbImg.classList.add('flip-in')}
function openPhoto(i,focus){idx=i;priorFocus=focus;renderPhoto();light.classList.add('open');light.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';light.querySelector('.lb-close').focus()}
function closePhoto(){light.classList.remove('open');light.setAttribute('aria-hidden','true');document.body.style.overflow='';priorFocus?.focus()}
function next(n){idx=(idx+n+photos.length)%photos.length;renderPhoto()}
light.querySelector('.lb-close').onclick=closePhoto;light.querySelector('.lb-next').onclick=()=>next(1);light.querySelector('.lb-prev').onclick=()=>next(-1);light.onclick=e=>{if(e.target===light)closePhoto()};
document.addEventListener('keydown',e=>{if(!light.classList.contains('open'))return;if(e.key==='Escape')closePhoto();if(e.key==='ArrowRight')next(1);if(e.key==='ArrowLeft')next(-1);if(e.key==='Tab'){const buttons=[...light.querySelectorAll('button')];const pos=buttons.indexOf(document.activeElement);if(e.shiftKey&&pos===0){e.preventDefault();buttons.at(-1).focus()}else if(!e.shiftKey&&pos===buttons.length-1){e.preventDefault();buttons[0].focus()}}});
let xStart=null;light.addEventListener('touchstart',e=>{xStart=e.touches[0].clientX},{passive:true});light.addEventListener('touchend',e=>{if(xStart===null)return;const dx=e.changedTouches[0].clientX-xStart;if(Math.abs(dx)>45)next(dx<0?1:-1);xStart=null},{passive:true});
function timeUpdate(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Mexico_City',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());const d=Object.fromEntries(parts.map(p=>[p.type,p.value]));const start=Date.UTC(2026,9,16);const today=Date.UTC(+d.year,+d.month-1,+d.day);const days=Math.max(0,Math.floor((today-start)/86400000));const months=Math.max(0,(+d.year-2026)*12+(+d.month-10)-(+d.day<16?1:0));document.getElementById('days').textContent=days;document.getElementById('months').textContent=months}
timeUpdate();setInterval(timeUpdate,60000);
const audio=document.getElementById('audio'),music=document.getElementById('music'),musicLabel=document.getElementById('musicLabel');audio.volume=.45;
function updateAudio(){musicLabel.textContent=audio.paused?'Cama y Mesa':'Pausar música';music.setAttribute('aria-pressed',String(!audio.paused))}
const nav=document.querySelector('.nav');
function sizeNav(){document.documentElement.style.setProperty('--nav-height',nav.offsetHeight+'px')}
sizeNav();new ResizeObserver(sizeNav).observe(nav);
const welcome=document.getElementById('welcome');
function enterSite(){if(welcome.open)welcome.close();updateAudio()}
audio.addEventListener('playing',enterSite,{once:true});
document.getElementById('enter').onclick=()=>{
 const playback=audio.play();enterSite();playback.catch(()=>{musicLabel.textContent='Reintentar música'})
};
document.getElementById('quiet').onclick=()=>{audio.pause();enterSite()};
welcome.oncancel=()=>audio.pause();
audio.play().then(updateAudio).catch(err=>{
 updateAudio();
 if(audio.paused&&err.name==='NotAllowedError'&&!welcome.open)welcome.showModal()
});
music.addEventListener('click',async()=>{if(!audio.paused){audio.pause();return}try{await audio.play()}catch{musicLabel.textContent='Reintentar música'}});audio.addEventListener('play',updateAudio);audio.addEventListener('pause',updateAudio);
document.querySelectorAll('.video-card').forEach(card=>{const video=card.querySelector('video');const button=card.querySelector('button');button.addEventListener('click',async()=>{document.querySelectorAll('video').forEach(v=>{if(v!==video)v.pause()});card.classList.add('playing');video.controls=true;try{await video.play()}catch{card.classList.remove('playing');video.controls=false}});video.addEventListener('play',()=>{document.querySelectorAll('video').forEach(v=>{if(v!==video)v.pause()})})});
const envelope=document.getElementById('openLetter'),letter=document.getElementById('letter'),hint=document.getElementById('letterHint');envelope.addEventListener('click',()=>{const show=!letter.classList.contains('open');letter.classList.toggle('open',show);envelope.classList.toggle('open',show);envelope.setAttribute('aria-expanded',String(show));letter.setAttribute('aria-hidden',String(!show));hint.textContent=show?'De mi corazón al tuyo.':'Toca el sobre para abrirlo.';if(show){setTimeout(()=>letter.classList.contains("open")&&letter.scrollIntoView({block:'start',behavior:'smooth'}),650);burst(envelope)}});
const surprise=document.getElementById('surprise'),promise=document.getElementById('promise');surprise.addEventListener('click',()=>{promise.classList.add('visible');surprise.setAttribute('aria-expanded','true');surprise.textContent='Te amo ♡';burst(surprise);promise.scrollIntoView({block:'nearest',behavior:'smooth'})});
function burst(el){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const rect=el.getBoundingClientRect();for(let i=0;i<24;i++){const heart=document.createElement('span');heart.className='heart-fall';heart.textContent=i%4===0?'♡':'♥';heart.setAttribute('aria-hidden','true');heart.style.left=(rect.left+rect.width/2)+'px';heart.style.top=(rect.top+rect.height/2)+'px';heart.style.fontSize=(12+Math.random()*20)+'px';heart.style.setProperty('--dx',(Math.random()-.5)*innerWidth*.9+'px');heart.style.setProperty('--dy',(-70-Math.random()*300)+'px');heart.style.animationDelay=Math.random()*.28+'s';document.body.append(heart);setTimeout(()=>heart.remove(),2200)}}
