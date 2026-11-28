/* Amoor motion: scroll reveals, stat counters, header shadow, hero parallax */
(function(){
var d=document,h=d.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var hdr=d.querySelector('.hdr'),hero=d.querySelector('.hero'),ticking=false;
function frame(){ticking=false;var y=h.scrollTop||window.pageYOffset,max=h.scrollHeight-h.clientHeight;
if(hdr)hdr.classList.toggle('scrolled',y>8);
if(hero&&!reduce&&y<900)hero.style.setProperty('--py',Math.min(12,y*.06).toFixed(1)+'px')}
function onS(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS,{passive:true});frame();
if(reduce||!('IntersectionObserver' in window))return;
h.classList.add('js-motion');
/* mark elements */
var n=0;
function rv(el,delay,kind){if(!el||el.classList.contains('rv'))return;el.classList.add('rv');if(kind)el.classList.add(kind);el.style.setProperty('--d',delay+'ms');n++}
function stagger(list,step,kind){Array.prototype.forEach.call(list,function(c,i){rv(c,Math.min(i,8)*step,kind)})}
var grids='.cards,.three,.steps,.gal,.tick,.faq,.cl';
d.querySelectorAll('main section:not(.hero), section.cta').forEach(function(sec){
var host=sec;
if(!sec.classList.contains('wrap')&&sec.children.length===1&&sec.firstElementChild.classList.contains('wrap'))host=sec.firstElementChild;
if(host.matches('.two,.divs,.stats')){
 var kids=host.children;
 if(host.matches('.two')&&kids.length===2){rv(kids[0],0,'rv-left');rv(kids[1],140,'rv-right')}else stagger(kids,110);
 return}
Array.prototype.forEach.call(host.children,function(c){
 if(c.matches(grids))stagger(c.children,80);
 else if(c.matches('.pic'))rv(c,0,'rv-zoom');
 else rv(c,0)})});
stagger(d.querySelectorAll('.ftr .fg>div'),90);
d.querySelectorAll('.two .pic').forEach(function(p){p.classList.add('rv-zoom')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){
 if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);el.classList.add('in');
 el.addEventListener('animationend',function done(ev){if(ev.target!==el)return;el.classList.remove('rv','in','rv-left','rv-right','rv-zoom');el.style.removeProperty('--d');el.removeEventListener('animationend',done)});
 el.querySelectorAll&&el.matches('.stats>div')&&count(el.querySelector('strong'))
})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
/* stat counters (500+, 10+ ...) */
function count(el){if(!el||el.dataset.done)return;el.dataset.done=1;var m=/^(\D*)(\d+)(.*)$/.exec(el.textContent.trim());if(!m)return;
var to=+(el.dataset.to||m[2]),t0=null,dur=1400;(function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);
el.textContent=m[1]+Math.round(to*e)+m[3];if(p<1)requestAnimationFrame(step)})(performance.now())}
d.querySelectorAll('.stats strong').forEach(function(s){var m=/^(\D*)(\d+)(.*)$/.exec(s.textContent.trim());if(m){s.dataset.to=m[2];s.textContent=m[1]+'0'+m[3]}});
/* safety: reveal anything still hidden after load, in case an observer never fires */
addEventListener('load',function(){setTimeout(function(){d.querySelectorAll('.rv:not(.in)').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight)io.observe(el)})},1200)});
})();
