(function(){
var b=document.querySelector('.burger'),n=document.querySelector('.nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);document.documentElement.classList.toggle('menu-open',o)});
n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded',false);document.documentElement.classList.remove('menu-open')})});
document.querySelectorAll('.tg').forEach(function(t){t.addEventListener('click',function(){t.parentNode.classList.toggle('open')})});
var k=document.querySelector('main').dataset.nav;
if(k)document.querySelectorAll('.menu [data-k],.menu>li.has-dd').forEach(function(x){var key=x.dataset.k;if(key===k){(x.classList.contains('has-dd')?x.firstElementChild:x).classList.add('on')}});
document.querySelectorAll('.filt:not([data-custom-gallery])').forEach(function(f){f.addEventListener('click',function(e){var c=e.target.dataset.f;if(!c)return;f.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===e.target)});document.querySelectorAll('.gal figure').forEach(function(g){g.classList.toggle('hide',c!=='All'&&g.dataset.c!==c)})})});
document.querySelectorAll('.enq').forEach(function(f){
function msg(){var d=new FormData(f);return 'Hello Amoor, I would like to book: '+d.get('service')+'\nName: '+d.get('name')+'\nPhone: '+d.get('phone')+'\nEmail: '+d.get('email')+'\nDate: '+d.get('date')+'\n'+d.get('msg')}
f.addEventListener('submit',function(e){e.preventDefault();location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('Enquiry: '+f.service.value)+'&body='+encodeURIComponent(msg())});
f.querySelector('[data-wa-send]').addEventListener('click',function(){window.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(msg()),'_blank','noopener')});
});
})();

/* Theme toggle: light by default, choice remembered */
(function(){
var h=document.documentElement,b=document.querySelector('.tt');if(!b)return;
var mt=document.querySelector('meta[name=theme-color]');
function logos(t){document.querySelectorAll('.logo img,.am-pre-logo img').forEach(function(i){var s=i.getAttribute('src');i.setAttribute('src',t==='dark'?s.replace('logo-black','logo-white'):s.replace('logo-white','logo-black'))})}
function apply(t){h.setAttribute('data-theme',t);var d=t==='dark',l=d?'Switch to light theme':'Switch to dark theme';b.setAttribute('aria-label',l);b.setAttribute('title',l);b.setAttribute('aria-pressed',d);if(mt)mt.setAttribute('content',d?'#13110f':'#f6f1e9');logos(t)}
apply(h.getAttribute('data-theme')==='dark'?'dark':'light');
b.addEventListener('click',function(){var t=h.getAttribute('data-theme')==='dark'?'light':'dark';h.classList.add('tx');apply(t);try{localStorage.setItem('amoorTheme',t)}catch(e){}setTimeout(function(){h.classList.remove('tx')},450)});
})();
