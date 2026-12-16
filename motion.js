(()=>{
const q=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const dust=document.createElement('div');dust.className='dust';dust.setAttribute('aria-hidden','true');
for(let i=0;i<28;i++){
 const dot=document.createElement('i');
 dot.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*115+'%;animation-delay:-'+Math.random()*12+'s;animation-duration:'+(7+Math.random()*7)+'s';dust.append(dot)
}
q('.hero').prepend(dust);
let pending=false;
function progress(){pending=false;const root=document.documentElement;const ratio=scrollY/Math.max(1,root.scrollHeight-innerHeight);q('.nav').style.setProperty('--progress',Math.min(1,Math.max(0,ratio)))}
function schedule(){if(!pending){pending=true;requestAnimationFrame(progress)}}
addEventListener('scroll',schedule,{passive:true});new ResizeObserver(schedule).observe(document.body);progress();
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){
 if(!entry.isIntersecting)continue;
 const el=entry.target;observer.unobserve(el);
 if(reduce.matches)continue;
 if(el.matches('.tile,.video-card,.moment')){
 const columns=el.matches('.tile')&&innerWidth<=760?2:3;
 el.style.setProperty('--delay',Array.from(el.parentElement.children).indexOf(el)%columns*.095+'s')
 }
 el.classList.add('reveal');
 if(el.matches('.counter-card')){
 const days=q('#days'),n=Number(days.textContent),start=performance.now();
 function count(now){const t=Math.min(1,Math.max(0,(now-start)/1050));days.textContent=Math.round(n*(1-(1-t)**3));if(t<1)requestAnimationFrame(count)}
 requestAnimationFrame(count)
 }
 }},{threshold:.08});
 document.querySelectorAll('.section h2,.note,.counter-card,.moment,.tile,.video-card,.final-photo,.final h2,.envelope').forEach(el=>observer.observe(el))
}
const covers=[[5407,5365],[5372,5415],[5423,5379],[5405,5387]],main=q('.hero-photo img'),small=q('.hero-small img');
let current=0,busy=false;
q('.ribbon').onclick=async()=>{
 if(busy)return;busy=true;
 try{
 const next=(current+1)%covers.length;
 const images=await Promise.all(covers[next].map(async id=>{const pic=new Image();pic.src='assets/'+id+'.webp';await pic.decode();return pic}));
 for(const [i,el] of [main,small].entries()){
 el.src=images[i].src;el.alt=photos.find(p=>p[0]===covers[next][i])?.[1]||'Un beso juntos';
 if(!reduce.matches)el.parentElement.animate([{opacity:.45,rotate:i?'8deg':'-6deg',scale:.92},{opacity:1,rotate:'0deg',scale:1}],{duration:550,delay:i*70,easing:'ease-out',fill:'backwards'})
 }
 current=next;
 }finally{busy=false}
};
})();
