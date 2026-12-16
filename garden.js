(()=>{
const field=document.getElementById('meadow'),garden=document.getElementById('jardin'),note=document.getElementById('petalNote'),count=document.getElementById('flowerCount');
const rows=[
[12,46,'rosa','#ffdfdf','#ff8d9d','#ac3658','Me encanta tu sonrisa.'],
[30,68,'durazno','#fff1bf','#ffac70','#ca524a','Contigo puedo ser yo.'],
[50,52,'roja','#ffb3aa','#f54b65','#951739','Amo tus abrazos.'],
[70,67,'lila','#f5dcff','#c791df','#834990','Me haces reír.'],
[88,42,'crema','#fffbea','#ffe0ab','#ef8e69','Me encanta cómo me cuidas.']];
function add(to,cls,style,tag='i'){const e=document.createElement(tag);e.className=cls;e.style.cssText=style;to.append(e);return e}
for(let i=0;i<76;i++){
 const x=Math.random()*100;
 add(field,'blade','left:'+x+'%;height:'+(10+Math.random()*23)+'%;rotate:'+(Math.random()*65-32)+'deg;opacity:'+(Math.random()*.5+.25));
 const size=i%4===0?3:1.5;
 add(field,'glint','width:'+size+'px;height:'+size+'px;left:'+Math.random()*100+'%;top:'+Math.random()*88+'%;animation-delay:-'+Math.random()*5+'s')
}
const seen=new Set();
rows.forEach(([x,h,name,l,m,d,words],i)=>{
 const stem=add(field,'sprig','left:'+x+'%;height:'+h+'%','div');
 add(stem,'leaf','');add(stem,'leaf','');
 const btn=add(stem,'bloom','--light:'+l+';--mid:'+m+';--dark:'+d+';--lag:-'+i*.48+'s','button');
 btn.setAttribute('aria-label','Flor '+name);btn.setAttribute('aria-pressed','false');btn.setAttribute('aria-controls','petalNote');
 const flower=add(btn,'corolla','');flower.setAttribute('aria-hidden','true');
 for(let k=0;k<18;k++)add(flower,k<9?'lobe':'lobe inner','--angle:'+(k*40+(k>=9?20:0))+'deg');
 btn.onclick=()=>{
 const fresh=!seen.has(i);seen.add(i);btn.setAttribute('aria-pressed','true');note.textContent=words;
 count.textContent=seen.size===5?'Florecieron las cinco. Te amo, mi niña bonita. ♡':seen.size+' de 5 flores '+(seen.size===1?'abierta':'abiertas');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)note.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:460});
 if(seen.size===5&&fresh){garden.classList.add('complete');burst(field)}
 }
})
})();
