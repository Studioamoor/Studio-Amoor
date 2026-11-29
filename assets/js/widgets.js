/* Amoor floating widgets: WhatsApp (right) + scroll-to-top (right). Shared config lives here. */
(function(){
var s=document.currentScript,C=window.AMOOR_CONFIG=window.AMOOR_CONFIG||{};
/* EDIT HERE: your real WhatsApp number (country code, digits only), email and phone label */
C.whatsapp=C.whatsapp||'94752155033';
C.email=C.email||'amooradmin@gmail.com';
C.phone=C.phone||'+94 75 215 5033';
C.root=C.root||(s&&s.src?s.src.replace(/assets\/js\/[^?#]*.*$/,''):'/');
C.waLink=function(t){return 'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t)};
var d=document,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var box=d.createElement('div');box.className='am-fabs';
box.innerHTML=
'<button type="button" class="am-top" aria-label="Scroll to top"><svg viewBox="0 0 48 48" aria-hidden="true"><circle class="am-ring-bg" cx="24" cy="24" r="21"/><circle class="am-ring" cx="24" cy="24" r="21"/></svg><svg class="am-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'+
'<a class="am-wa" target="_blank" rel="noopener" aria-label="Chat with Amoor on WhatsApp"><span class="am-tip">Chat on WhatsApp</span><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>';
d.body.appendChild(box);
var wa=box.querySelector('.am-wa'),top=box.querySelector('.am-top'),ring=box.querySelector('.am-ring');
wa.href=C.waLink('Hello Amoor, I found you on your website and would like to know more.');
var L=2*Math.PI*21;ring.style.strokeDasharray=L;
function upd(){var h=d.documentElement,max=h.scrollHeight-h.clientHeight,y=h.scrollTop||window.pageYOffset;
top.classList.toggle('show',y>420);ring.style.strokeDashoffset=L*(1-(max>0?Math.min(1,y/max):0))}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd,{passive:true});upd();
top.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
})();

/* Cookie consent popup. Choice is saved in localStorage ("amoorCookies": accepted | declined).
   Gate any analytics/ads on it: listen for the "amoor:consent" event or read window.AMOOR_CONSENT. */
(function(){
var d=document,h=d.documentElement,KEY='amoorCookies',st=null;
try{st=localStorage.getItem(KEY)}catch(e){}
function emit(v){window.AMOOR_CONSENT=v;d.dispatchEvent(new CustomEvent('amoor:consent',{detail:{choice:v}}))}
if(st){emit(st);return}
var box=d.createElement('div');box.className='am-cookie';box.setAttribute('role','dialog');box.setAttribute('aria-label','Cookie consent');box.hidden=true;
box.innerHTML='<div class="am-ck-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1010 10 3 3 0 01-3-3 3 3 0 01-3-3 3 3 0 01-4-4zm-3.5 6.5a1.3 1.3 0 11-.01 0zM8 14.5a1.3 1.3 0 11-.01 0zm6 1.5a1.3 1.3 0 11-.01 0zm.5-5a1 1 0 11-.01 0z"/></svg></div>'+
'<div class="am-ck-tx"><strong>We use cookies</strong><p>We use cookies and similar storage to keep this site working, remember your chat, and understand how it is used. You can accept all or decline the optional ones.</p></div>'+
'<div class="am-ck-ac"><button type="button" class="am-ck-no">Decline</button><button type="button" class="am-ck-yes">Accept all</button></div>';
d.body.appendChild(box);
function choose(v){try{localStorage.setItem(KEY,v)}catch(e){}emit(v);box.classList.remove('show');h.classList.remove('am-cookie-open');setTimeout(function(){box.remove()},500)}
box.querySelector('.am-ck-yes').onclick=function(){choose('accepted')};
box.querySelector('.am-ck-no').onclick=function(){choose('declined')};
var tries=0;(function wait(){if(h.classList.contains('am-pre')&&tries++<40)return setTimeout(wait,150);
 setTimeout(function(){box.hidden=false;void box.offsetWidth;box.classList.add('show');h.classList.add('am-cookie-open')},700)})();
})();
