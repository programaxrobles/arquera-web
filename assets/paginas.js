/* Páginas con URL propia: menú, apariciones, portadas perezosas, vídeos al pulsar y mira del cursor. Todo el texto ya está en el HTML. */
(function(){
var d=document,$=function(s){return d.querySelector(s)},RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
d.documentElement.classList.add('js');
var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
// Menú
var mn=$('#menu'),last;
function om(o){mn.classList.toggle('on',o);mn.setAttribute('aria-hidden',!o);d.body.style.overflow=o?'hidden':'';if(o){last=d.activeElement;$('#mx').focus()}else if(last)last.focus()}
$('#mb').onclick=function(){om(true)};$('#mx').onclick=function(){om(false)};
addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on'))om(false)});
// Apariciones y portadas
var bg=function(el){el.style.backgroundImage='url("'+el.getAttribute('data-bg')+'")';el.removeAttribute('data-bg')};
if(!('IntersectionObserver' in window)){d.querySelectorAll('.up').forEach(function(e){e.classList.add('in')});d.querySelectorAll('[data-bg]').forEach(bg);}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);if(e.target.hasAttribute('data-bg'))bg(e.target);else e.target.classList.add('in')}})},{rootMargin:'0px 0px -8% 0px'});
d.querySelectorAll('.up').forEach(function(e){io.observe(e)});
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io2.unobserve(e.target);bg(e.target)}})},{rootMargin:'300px'});
d.querySelectorAll('[data-bg]').forEach(function(e){io2.observe(e)});}
// Vídeos: solo se carga YouTube al pulsar
d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.vid .play');if(!b)return;var f=d.createElement('iframe');f.src=b.getAttribute('data-src');f.title='Vídeo';f.allow='autoplay; fullscreen; picture-in-picture; encrypted-media';f.allowFullscreen=true;f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';var x=b.parentNode.querySelector('.ext');if(x)x.remove();b.replaceWith(f)});
// Mira que sigue al cursor sobre los proyectos, como en la portada
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;d.documentElement.classList.add('aim');
var L=d.createElement('div');L.className='pcur';L.setAttribute('aria-hidden','true');
L.innerHTML='<div class="rt"><svg viewBox="0 0 76 76" fill="none" stroke="#fff" stroke-width="1.6"><circle cx="38" cy="38" r="30"/><path d="M38 0v14M38 62v14M0 38h14M62 38h14"/><circle cx="38" cy="38" r="3" fill="#3F7BFF" stroke="none"/></svg></div><div class="tx"><b></b><small></small></div>';
d.body.appendChild(L);L.style.display='block';var B=L.querySelector('b'),S=L.querySelector('small'),tx=0,ty=0,x=0,yy=0,cur=null,lt=0,k=RM?60:18;
function loop(t){requestAnimationFrame(loop);var dt=Math.min(.05,(t-lt)/1000);lt=t;if(!cur&&!L.classList.contains('on'))return;x+=(tx-x)*(1-Math.exp(-dt*k));yy+=(ty-yy)*(1-Math.exp(-dt*k));L.style.transform='translate3d('+x.toFixed(1)+'px,'+yy.toFixed(1)+'px,0)'}
requestAnimationFrame(function(t){lt=t;loop(t)});
d.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var c=e.target.closest&&e.target.closest('.pc');
if(c){if(c!==cur){if(!L.classList.contains('on')){x=e.clientX;yy=e.clientY}if(cur&&cur.parentNode)cur.parentNode.classList.remove('has');cur=c;B.textContent=c.getAttribute('data-b');S.textContent=c.getAttribute('data-t');L.classList.add('on');c.parentNode.classList.add('has')}tx=e.clientX;ty=e.clientY;L.classList.toggle('fl',e.clientX>innerWidth-260)}
else if(cur){cur.parentNode.classList.remove('has');cur=null;L.classList.remove('on')}});
d.addEventListener('pointerdown',function(){L.classList.add('dn')});d.addEventListener('pointerup',function(){L.classList.remove('dn')});
})();
