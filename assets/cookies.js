/* Aviso de cookies y Google Analytics (portada y páginas con URL propia).
   Analytics solo se carga si la persona pulsa «Aceptar». Con GA_ID vacío no hay analítica y el aviso solo informa. */
(function(){
var GA_ID='';
var K='arquera-consent',d=document,ck=d.getElementById('ck');if(!ck)return;
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function put(v){try{localStorage.setItem(K,v);localStorage.removeItem('arquera-cookies')}catch(e){}}
function ga(){if(!GA_ID)return;window['ga-disable-'+GA_ID]=false;if(window.__arqGA)return;window.__arqGA=1;
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',GA_ID);
  var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;d.head.appendChild(s)}
function off(){if(GA_ID)window['ga-disable-'+GA_ID]=true;
  d.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(!/^_ga/.test(n))return;var h=location.hostname;
    ['',h,'.'+h].forEach(function(dm){d.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+(dm?';domain='+dm:'')})})}
var p=ck.querySelector('p'),yes=d.getElementById('cka'),no=d.getElementById('ckn');
if(GA_ID){p.innerHTML='Usamos cookies técnicas y, si nos dejas, las de Google Analytics para contar las visitas y saber desde dónde llegan. <a href="/#legal-cookies">Más info</a>';if(no)no.hidden=false}
else{p.innerHTML='Solo usamos cookies técnicas necesarias. <a href="/#legal-cookies">Más info</a>';if(no)no.hidden=true}
var v=get();if(!GA_ID){try{v=v||localStorage.getItem('arquera-cookies')}catch(e){}}
ck.hidden=!!v;if(v==='si')ga();
function close(){if(RM||!ck.animate){ck.hidden=true;return}ck.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(14px)'}],{duration:180,easing:'cubic-bezier(.23,1,.32,1)'}).onfinish=function(){ck.hidden=true}}
yes.onclick=function(){put(GA_ID?'si':'1');if(GA_ID)ga();close()};
if(no)no.onclick=function(){put('no');off();close()};
var b=d.getElementById('ckb');if(b)b.onclick=function(){ck.hidden=false};
})();
