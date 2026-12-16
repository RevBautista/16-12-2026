(()=>{
 const $=id=>document.getElementById(id),c=$('strip'),ctx=c.getContext('2d'),booth=c.closest('.booth'),save=$('saveStrip'),button=$('develop');
 const sets=[[5372,5379,5416],[5395,5377,5365],[5407,5387,5425],[5423,5405,5415]];
 let index=0,shown=false;
 async function draw(){
 button.disabled=true;
 try{
 const pics=await Promise.all(sets[index].map(async id=>{const im=new Image();im.src='assets/'+id+'.webp';await im.decode();return im}));
 ctx.fillStyle='#fffdf5';ctx.fillRect(0,0,720,1720);
 ctx.fillStyle='#7d2341';ctx.textAlign='center';ctx.font='italic 52px Georgia';ctx.fillText('Tú y yo',360,80);
 pics.forEach((im,i)=>{
 const scale=Math.max(648/im.width,468/im.height),w=648/scale,h=468/scale;
 ctx.drawImage(im,(im.width-w)/2,(im.height-h)*(sets[index][i]===5416||sets[index][i]===5415?.5:.32),w,h,36,118+i*492,648,468)
 });
 ctx.font='42px Georgia';ctx.fillText('16 · 10 · 2026   ♥   16 · 12 · 2026',360,1665);
 try{save.href=c.toDataURL('image/jpeg',.94)}catch{save.removeAttribute('href')}
 }catch{button.textContent='Volver a intentar';return false}finally{button.disabled=false}
 return true
 }
 draw();
 button.onclick=async()=>{
 if(shown)index=(index+1)%sets.length;
 if(!await draw())return;
 if(shown&&!matchMedia('(prefers-reduced-motion: reduce)').matches)c.animate([{transform:'translateY(-100%)'},{transform:'translateY(0)'}],{duration:900,easing:'ease-out'});
 booth.classList.add('ready');shown=true;save.hidden=!save.hasAttribute("href");button.textContent='Otra tira';burst(booth)
 };
 const plans=[['Cine en casa','Tú eliges la peli, yo preparo las palomitas. Si te quedas dormida en mi hombro, prometo no cambiarle.'],['Helado y paseo','Vamos por dos sabores distintos para que me robes del mío. De regreso, caminamos de la mano.'],['Un picnic para dos','Yo llevo la cobija y algo rico para compartir. Tú elige una canción para escuchar juntos.'],['Una tarde de fotos','Busquemos un lugar bonito y tomémonos una foto seria por cada tres haciendo caras. Se valen filtros.']];
 let n=0;
 function show(){ $('planTitle').textContent=plans[n][0];$('planText').textContent=plans[n][1];$('chosen').textContent='';$('claim').textContent='Quiero esta cita'}
 show();
 $('another').onclick=()=>{n=(n+1)%plans.length;show();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelector('.ticket').animate([{opacity:.5,transform:'rotate(-2deg) translateX(-10px)'},{opacity:1,transform:'none'}],{duration:350})};
 $('claim').onclick=()=>{burst($('claim'));$('claim').textContent='Elegida ♡';$('chosen').textContent='¡Tenemos cita! Mándame una captura de este boleto y ponemos fecha. Te amo.'}
})();
