(function(){
'use strict';
const gallery=document.getElementById('portfolioGallery');
if(!gallery)return;
const tiles=[...gallery.querySelectorAll('.tile')];
const filters=[...document.querySelectorAll('.filt[data-custom-gallery] button')];
const moreBtn=document.getElementById('moreBtn'), status=document.getElementById('galleryStatus');
const mobileFilter=document.querySelector('.pg-mobile-filter'), mobileSelect=document.getElementById('mobileCategory'), mobileReset=document.getElementById('mobileFilterReset');
const pageSize=6;
let category='All',shown=pageSize,active=null,returnFocus=null;
const lb=document.getElementById('lightbox'), preview=lb.querySelector('img'), caption=lb.querySelector('.pg-caption');
const prev=lb.querySelector('.pg-prev'), next=lb.querySelector('.pg-next');
const matching=()=>tiles.filter(t=>category==='All'||t.dataset.c===category||t.dataset.group===category);
function renderGallery(){
 const items=matching(), visible=new Set(items.slice(0,shown));
 tiles.forEach(t=>{t.hidden=!visible.has(t);t.classList.remove('hide');if(!t.hidden){const img=t.querySelector('img');t.style.setProperty('--photo',`url("${img.getAttribute('src')}")`);}});
 const remaining=Math.max(0,items.length-shown);
 moreBtn.hidden=remaining===0&&shown<=pageSize;
 moreBtn.textContent=remaining>0?`View More Photos (${remaining} remaining)`:'Show Less';
 moreBtn.setAttribute('aria-expanded',String(shown>pageSize));
 status.textContent=`Showing ${Math.min(shown,items.length)} of ${items.length} photos`;
 if(mobileSelect)mobileSelect.value=category;
 if(mobileReset)mobileReset.hidden=category==='All';
 filters.forEach(b=>{const on=b.dataset.f===category;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
}
function selectCategory(c){category=c;shown=pageSize;renderGallery();}
filters.forEach(b=>b.addEventListener('click',()=>selectCategory(b.dataset.f)));
if(mobileFilter&&mobileSelect&&mobileReset){
 mobileSelect.addEventListener('change',()=>selectCategory(mobileSelect.value));
 mobileReset.addEventListener('click',()=>{selectCategory('All');mobileSelect.focus();});
 mobileFilter.hidden=false;
 document.getElementById('portfolio').classList.add('pg-mobile-ready');
}
moreBtn.addEventListener('click',()=>{if(shown>=matching().length){shown=pageSize;renderGallery();document.getElementById('portfolio').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}else{shown+=pageSize;renderGallery();}});
function showPhoto(t){
 active=t;const img=t.querySelector('img');preview.src=img.src;preview.alt=img.alt;
 const items=matching().filter(x=>!x.hidden); const pos=items.indexOf(t);
 caption.textContent=t.querySelector('figcaption span').textContent+' · '+(pos+1)+' / '+items.length;
 prev.hidden=next.hidden=items.length<2;
}
function openPhoto(t){returnFocus=t;showPhoto(t);if(!lb.open){lb.showModal();document.documentElement.classList.add('pg-preview-open');}}
function move(delta){const items=matching().filter(t=>!t.hidden);if(items.length<2)return;showPhoto(items[(items.indexOf(active)+delta+items.length)%items.length]);}
tiles.forEach(t=>{t.addEventListener('click',()=>openPhoto(t));t.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPhoto(t);}});});
lb.querySelector('.pg-close').addEventListener('click',()=>lb.close());prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
lb.addEventListener('click',e=>{if(e.target===lb||e.target===lb.querySelector('.pg-view'))lb.close();});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1);}if(e.key==='ArrowRight'){e.preventDefault();move(1);}});
lb.addEventListener('close',()=>{document.documentElement.classList.remove('pg-preview-open');if(returnFocus)returnFocus.focus({preventScroll:true});});
const requested=new URLSearchParams(location.search).get('category');
const initial=filters.find(b=>b.dataset.f.toLowerCase()===(requested||'').toLowerCase());
selectCategory(initial?initial.dataset.f:'All');
})();
