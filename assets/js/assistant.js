/* Amoor Assistant: on-site chat (bottom-left). Rule-based, works offline, no API key needed.
   Optional: set window.AMOOR_CONFIG.chatEndpoint to a URL of your own AI proxy (see README). */
(function(){
var d=document,C=window.AMOOR_CONFIG||{whatsapp:'94752155033',email:'amooradmin@gmail.com',phone:'',root:'/'};
var ROOT=C.root||'/',KEY='amoorChatV1';
var PAGES=[
[
"Photo Frames",
"amoor-studio/photo-frames/",
"Amoor Studio",
"Handcrafted frames for your favourite photographs, made to fit your walls and your story.",
"photo frame frames framed picture print wall gift"
],
[
"Video Invitations",
"amoor-productions/video-invitations/",
"Amoor Productions",
"Short, shareable video invitations for weddings, birthdays and celebrations, made to be sent on WhatsApp and social media.",
"video invitation invitations animated save the date wedding birthday whatsapp"
],
[
"Wedding Cakes",
"amoor-lk/wedding-cakes/",
"Amoor.lk",
"Custom wedding cakes designed to match your theme, your decor and your day.",
"wedding cake cakes tier tiered bake"
],
[
"Birthday Cakes",
"amoor-lk/birthday-cakes/",
"Amoor.lk",
"Themed birthday cakes for kids and adults, made to your design.",
"birthday cake cakes bake theme"
],
[
"Card Invitations",
"amoor-lk/card-invitations/",
"Amoor.lk",
"Printed invitation cards for weddings, birthdays and ceremonies, designed around your event.",
"card cards invitation invitations printed wedding birthday puberty"
],
[
"Balloon Decorations",
"amoor-lk/balloon-decorations/",
"Amoor.lk",
"Balloon arches, garlands, columns and install pieces for any celebration.",
"balloon arch garland column decoration"
],
[
"Birthday Decorations",
"amoor-lk/birthday-decorations/",
"Amoor.lk",
"Themed birthday set-ups for kids and adults, installed and cleared for you.",
"birthday decoration decor theme party setup"
],
[
"Custom Theme Decorations",
"amoor-lk/custom-theme-decorations/",
"Amoor.lk",
"A design made around your story, colours and theme, from the first sketch.",
"custom theme design decoration decor concept"
],
[
"Event Stage Decorations",
"amoor-lk/event-stage-decorations/",
"Amoor.lk",
"Stages and backdrops for parties, launches, receptions and stage shows.",
"event stage backdrop launch decoration decor"
],
[
"Birthday Backdrops",
"amoor-lk/party-products/birthday-backdrops/",
"Amoor.lk",
"Photo-ready backdrops that set the mood for the whole party.",
"backdrop backdrops background birthday photo"
],
[
"Birthday Cake Toppers",
"amoor-lk/party-products/birthday-cake-toppers/",
"Amoor.lk",
"Custom and ready-made toppers that finish the cake.",
"cake topper toppers birthday"
],
[
"Birthday Candles",
"amoor-lk/party-products/birthday-candles/",
"Amoor.lk",
"Number, themed and classic candles for cakes of every size.",
"birthday candle candles number cake"
],
[
"Birthday Tags",
"amoor-lk/party-products/birthday-tags/",
"Amoor.lk",
"Name tags, gift tags and table tags to match the party.",
"tag tags name gift table birthday"
],
[
"Customised Birthday Accessories",
"amoor-lk/party-products/customised-birthday-accessories/",
"Amoor.lk",
"Personalised sashes, crowns, badges and party accessories.",
"customised custom personalised accessories sash crown badge birthday"
],
[
"Fire Spark Candles",
"amoor-lk/party-products/fire-spark-candles/",
"Amoor.lk",
"Bright fire-spark candles for entrances and cake cutting.",
"fire spark candle candles entrance"
],
[
"Happy Birthday Balloons",
"amoor-lk/party-products/happy-birthday-balloons/",
"Amoor.lk",
"Foil, latex and printed balloons for every birthday theme.",
"balloon balloons birthday foil latex"
],
[
"Happy Birthday Headbands",
"amoor-lk/party-products/happy-birthday-headbands/",
"Amoor.lk",
"Fun headbands for the birthday star and guests.",
"headband headbands birthday"
],
[
"Birthday Party Products",
"amoor-lk/party-products/",
"Amoor.lk",
"Birthday candles, balloons, cake toppers, tags, backdrops and customised accessories from Amoor.lk in Sri Lanka.",
"birthday party products"
],
[
"Party Supplies",
"amoor-lk/party-products/party-supplies/",
"Amoor.lk",
"Cups, plates, banners and table items for easy party planning.",
"party supplies cups plates banners table tableware"
],
[
"Smoke Candles",
"amoor-lk/party-products/smoke-candles/",
"Amoor.lk",
"Coloured smoke candles for dramatic photos and reveals.",
"smoke colour color candle candles"
],
[
"Spark Candles",
"amoor-lk/party-products/spark-candles/",
"Amoor.lk",
"Sparkle candles that light up cake moments and photos.",
"spark sparkle candle candles"
],
[
"Puberty Ceremony Decorations",
"amoor-lk/puberty-ceremony-decorations/",
"Amoor.lk",
"Traditional and modern set-ups for puberty ceremonies, with care for the ritual details.",
"puberty ceremony decoration decor setup"
],
[
"Wedding Decorations",
"amoor-lk/wedding-decorations/",
"Amoor.lk",
"Full wedding styling: stages, entrances, tables and floral designs.",
"wedding decoration decor stage floral flowers entrance poruwa"
],
[
"Cinematography",
"amoor-productions/cinematography/",
"Amoor Productions",
"Cinema cameras, lenses and lighting used to give every frame a look.",
"cinematography camera lens lighting cinema dop"
],
[
"Direction",
"amoor-productions/direction/",
"Amoor Productions",
"Creative direction from first idea to final frame, for films, songs and campaigns.",
"direction director creative direction film"
],
[
"Film & Music Video Production",
"amoor-productions/film-and-music-video-production/",
"Amoor Productions",
"End-to-end production for films and music videos, handled under one roof.",
"film music video production full production"
],
[
"Original Music Videos",
"amoor-productions/original-music-videos/",
"Amoor Productions",
"Original songs and their music videos, made together by one creative team.",
"original music video song production artist"
],
[
"Post-Production",
"amoor-productions/post-production/",
"Amoor Productions",
"Colour grading, sound design and finishing that bring footage up to cinema standard.",
"post production colour grading color sound design finishing"
],
[
"Video Editing",
"amoor-productions/video-editing/",
"Amoor Productions",
"Clean, rhythmic editing that keeps the story moving and the footage honest.",
"video editing edit editor footage cut"
],
[
"Birthday Event Photography",
"amoor-studio/birthday-event-photography/",
"Amoor Studio",
"Candid and styled photos for kids’ parties, milestone birthdays and surprise celebrations.",
"birthday kids party photographer photos event"
],
[
"Cinematic Wedding Films",
"amoor-studio/cinematic-wedding-films/",
"Amoor Studio",
"Your wedding told as a short film, with music, motion and the sound of your vows.",
"wedding film cinematic video highlight movie"
],
[
"Commercial Photography",
"amoor-studio/commercial-photography/",
"Amoor Studio",
"Product, brand and business photography for websites, menus, catalogues and social media.",
"commercial product brand business catalog menu photoshoot"
],
[
"Commercial Videography",
"amoor-studio/commercial-videography/",
"Amoor Studio",
"Promo videos, ads and brand films for businesses that want to be seen.",
"commercial video ad advert promo brand corporate videography"
],
[
"Fashion Photography",
"amoor-studio/fashion-photography/",
"Amoor Studio",
"Editorial and lookbook photography for designers, boutiques, models and brands.",
"fashion lookbook model boutique designer editorial photoshoot"
],
[
"Music Videos",
"amoor-studio/music-videos/",
"Amoor Studio",
"Music videos for artists and bands, planned around the song and shot to be shared.",
"music video song artist band singer clip"
],
[
"Puberty Ceremony Photography",
"amoor-studio/puberty-ceremony-photography/",
"Amoor Studio",
"Respectful, beautifully lit coverage of the ceremony, rituals and family gathering.",
"puberty ceremony coming of age ritual photographer photos"
],
[
"Real Estate Photography",
"amoor-studio/real-estate-photography/",
"Amoor Studio",
"Bright, accurate photos of homes, villas and commercial spaces that help listings stand out.",
"real estate property house villa apartment home listing photographer photos"
],
[
"Reception Photography",
"amoor-studio/reception-photography/",
"Amoor Studio",
"Dinner, speeches, dance floor and decor, photographed without interrupting the party.",
"reception dinner dance party hall wedding photographer photos"
],
[
"Short Films",
"amoor-studio/short-films/",
"Amoor Studio",
"Original short films, from script and casting to the final cut.",
"short film movie script cinema"
],
[
"Traditional Videography",
"amoor-studio/traditional-videography/",
"Amoor Studio",
"Complete, chronological coverage of ceremonies and events from start to finish.",
"traditional videography video coverage ceremony full event camera"
],
[
"Wedding Photography",
"amoor-studio/wedding-photography/",
"Amoor Studio",
"Natural, emotional wedding photography that keeps every glance, ring and laugh.",
"wedding bride groom marriage couple photographer photos"
]
];
var WA_OK=!/0{7,}/.test(String(C.whatsapp||''))&&String(C.whatsapp).length>=9;
var WA=function(t){return WA_OK?'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t):ROOT+'contact/index.html'};
function W(l,t){return {l:WA_OK?l:'Contact page',u:WA(t)}}
var DIV={
 studio:{n:'Amoor Studio',u:'amoor-studio/',t:'Amoor Studio is our photography and videography house: wedding, reception, birthday, puberty ceremony, real estate, fashion and commercial photography, plus cinematic wedding films, traditional videography, short films, music videos and commercial video.'},
 prod:{n:'Amoor Productions',u:'amoor-productions/',t:'Amoor Productions handles music videos and film production: original music videos, cinematography, direction, video editing, post-production, and end-to-end film and music video production.'},
 lk:{n:'Amoor.lk',u:'amoor-lk/',t:'Amoor.lk covers event decorations (wedding, birthday, puberty ceremony, stage, balloon and custom theme) and party products such as candles, balloons, cake toppers, tags, backdrops and party supplies.'}
};
function link(l,u){return {l:l,u:ROOT+u+'index.html'}}
var MAIN=[link('Amoor Studio',DIV.studio.u),link('Amoor Productions',DIV.prod.u),link('Amoor.lk',DIV.lk.u)];
var CHIPS=['Our services','Book now','Get a quote','Contact details'];
/* ---------- text helpers ---------- */
function norm(s){return ' '+s.toLowerCase().replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim()+' '}
function has(n,k){if(k.slice(-1)==='*')return n.indexOf(' '+k.slice(0,-1))>-1;return n.indexOf(' '+k+' ')>-1}
function score(n,kws){var s=0;kws.forEach(function(k){if(has(n,k))s+=k.indexOf(' ')>-1?3:2});return s}
var STOP=' a an the and or of for in on to is are do you your we i me my can with at it be what how about please '.split(' ');
function pageScore(n,p){var toks=n.trim().split(' ').filter(function(t){return t.length>2&&STOP.indexOf(t)<0});if(!toks.length)return 0;
 var name=norm(p[0]),kw=norm(p[4]),s=0;
 toks.forEach(function(t){var stem=t.length>4?t.replace(/(es|s)$/,''):t;if(name.indexOf(' '+stem)>-1)s+=3;else if(kw.indexOf(' '+stem)>-1)s+=1.5});
 if(name.trim()&&n.indexOf(name)>-1)s+=6;return s}
function bestPage(n){var b=null,bs=0;PAGES.forEach(function(p){var s=pageScore(n,p);if(s>bs){bs=s;b=p}});return bs>=3?b:null}
/* ---------- intents ---------- */
var INTENTS=[
{id:'greet',kw:['hi','hello','hey','hola','good morning','good evening','good afternoon','ayubowan','vanakkam'],f:function(){return {t:'Hello, and welcome to Amoor. I can tell you about our photography, films, event decorations and party products, or help you start a booking.',c:CHIPS}}},
{id:'thanks',kw:['thanks','thank you','thx','cheers','appreciate'],f:function(){return {t:'You are welcome. Anything else I can help with?',c:['Our services','Book now']}}},
{id:'bye',kw:['bye','goodbye','see you','cya'],f:function(){return {t:'Thanks for stopping by. We would love to be part of your event.',c:['Book now']}}},
{id:'bot',kw:['who are you','are you a bot','are you human','are you real','your name','robot','ai'],f:function(){return {t:'I am the Amoor website assistant, an automated helper. I can answer common questions and collect your booking details. For a firm quote, our team replies personally on WhatsApp or email.',l:[W('Chat with our team on WhatsApp','Hello Amoor, I would like to speak to someone from the team.')],c:['Book now','Our services']}}},
{id:'services',kw:['services','service','what do you do','what do you offer','offer','offerings','everything','catalog','catalogue','menu','products'],f:function(){return {t:'Amoor has three divisions:\n\n1. Amoor Studio: photography and videography\n2. Amoor Productions: music videos and film production\n3. Amoor.lk: event decorations and party products\n\nWhich one would you like to explore?',l:MAIN,c:['Photography','Videography','Decorations','Party products']}}},
{id:'studio',kw:['studio','photography','photographer','photos','photo','photoshoot','videography','videographer','video','videos','film','films','cinematic'],f:function(){return {t:DIV.studio.t,l:[link('Amoor Studio',DIV.studio.u),link('Wedding Photography','amoor-studio/wedding-photography/'),link('Cinematic Wedding Films','amoor-studio/cinematic-wedding-films/')],c:['Book now','Get a quote']}}},
{id:'prod',kw:['productions','production','music video','music videos','cinematography','direction','director','editing','post production','short film','short films'],f:function(){return {t:DIV.prod.t,l:[link('Amoor Productions',DIV.prod.u),link('Original Music Videos','amoor-productions/original-music-videos/')],c:['Book now','Get a quote']}}},
{id:'lk',kw:['decoration','decorations','decor','decorate','event styling','styling','stage','backdrop'],f:function(){return {t:DIV.lk.t,l:[link('Amoor.lk',DIV.lk.u),link('Wedding Decorations','amoor-lk/wedding-decorations/'),link('Birthday Decorations','amoor-lk/birthday-decorations/')],c:['Book now','Get a quote']}}},
{id:'party',kw:['party products','party product','party supplies','candles','candle','balloons','balloon','toppers','topper','headbands','headband','birthday products','accessories'],f:function(){return {t:'Our party products include birthday candles (spark, smoke and fire-spark too), happy birthday balloons and headbands, cake toppers, tags, backdrops, party supplies and customised birthday accessories.',l:[link('Browse party products','amoor-lk/party-products/')],c:['Book now','Get a quote']}}},
{id:'book',kw:['book','booking','reserve','reservation','hire','availability','available','schedule','appointment','order','enquiry','inquiry','enquire','inquire','book now'],f:function(){return startBooking()}},
{id:'price',kw:['price','prices','pricing','cost','costs','how much','quote','quotation','rate','rates','package','packages','budget','charge','fee','fees','expensive','cheap','affordable','get a quote'],f:function(){return {t:'Pricing depends on the service, date, venue and how much coverage or styling you need, so we quote each project individually. Share your date and a few details and we reply with availability and a quote.',c:['Book now','Contact details'],l:[link('Booking page','book-now/')]}}},
{id:'contact',kw:['contact','contacts','phone','call','number','email','mail','whatsapp','reach','talk to','speak to','human','person','team','staff','someone','contact details'],f:function(){return {t:'You can reach Amoor on WhatsApp, by email at '+C.email+(C.phone&&C.phone.indexOf('X')<0?', or by phone on '+C.phone:'')+'. Tell me what you need and I will pass the details along.',l:[W('Open WhatsApp','Hello Amoor, I would like to know more.'),{l:'Send an email',u:'mailto:'+C.email,abs:1},link('Contact page','contact/')],c:['Book now']}}},
{id:'where',kw:['where','location','located','address','city','colombo','kandy','galle','outside','island','country','travel','sri lanka','areas','area','venue'],f:function(){return {t:'Amoor is a Sri Lankan creative house and we work across Sri Lanka. Tell us your venue and date and we will confirm we can cover it.',c:['Book now','Contact details']}}},
{id:'portfolio',kw:['portfolio','work','works','samples','sample','examples','example','gallery','previous','past work','see your work','show me'],f:function(){return {t:'You can browse our latest photography, films, productions and decorations in the portfolio.',l:[link('Open portfolio','portfolio/')],c:['Our services','Book now']}}},
{id:'about',kw:['about','about you','about amoor','who is amoor','story','experience','years','team behind','company'],f:function(){return {t:'Amoor is a Sri Lankan creative house that brings photography, film production, event styling and celebration essentials together, with 10+ years of experience, 500+ projects and 300+ happy clients. One team means one vision.',l:[link('About Amoor','about/')],c:['Our services','Book now']}}},
{id:'time',kw:['how long','turnaround','delivery','deliver','delivered','when will','editing time','ready','rush','urgent','last minute'],f:function(){return {t:'Timelines depend on the service and how busy the calendar is. Send your event date and what you need, and the team will confirm availability and delivery time with your quote.',c:['Book now','Contact details']}}},
{id:'reset',kw:['start over','restart','reset','clear chat'],f:function(){reset();return {skip:1}}}
];
/* ---------- state ---------- */
var st={msgs:[],flow:null,data:{}};
try{var sv=JSON.parse(sessionStorage.getItem(KEY)||'null');if(sv&&sv.msgs)st=sv}catch(e){}
function save(){try{sessionStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
/* ---------- UI ---------- */
var I={chat:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" d="M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v8a2.5 2.5 0 01-2.5 2.5H11l-4.5 4v-4H6.5A2.5 2.5 0 014 13.5z"/><circle cx="9" cy="9.5" r="1" fill="currentColor"/><circle cx="12" cy="9.5" r="1" fill="currentColor"/><circle cx="15" cy="9.5" r="1" fill="currentColor"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
 rs:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 108-8H8m0 0l3-3M8 4l3 3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
 send:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-3-7z" fill="currentColor"/></svg>'};
var root=d.createElement('div');root.className='am-chat';
root.innerHTML='<button type="button" class="am-launch" aria-expanded="false" aria-controls="amPanel" aria-label="Open Amoor chat assistant">'+I.chat+'<span>Ask Amoor</span><i class="am-dot" hidden></i></button>'+
'<div class="am-teaser" hidden><button type="button" class="am-teaser-x" aria-label="Dismiss">'+I.x+'</button><b>Hi, I am the Amoor assistant.</b><span>Planning an event? Ask me anything.</span></div>'+
'<section class="am-panel" id="amPanel" role="dialog" aria-label="Amoor chat assistant" hidden>'+
'<header><div class="am-av" aria-hidden="true">A</div><div class="am-ti"><strong>Amoor Assistant</strong><small>Automated helper, replies instantly</small></div><button type="button" class="am-ic am-rs" aria-label="Start a new chat" title="New chat">'+I.rs+'</button><button type="button" class="am-ic am-cl" aria-label="Close chat">'+I.x+'</button></header>'+
'<div class="am-log" role="log" aria-live="polite"></div>'+
'<form class="am-form" autocomplete="off"><input type="text" name="q" placeholder="Type your question..." aria-label="Your message" maxlength="400"><button type="submit" aria-label="Send">'+I.send+'</button></form>'+
'<p class="am-note">Automated assistant. For a firm quote our team replies on WhatsApp or email.</p></section>';
d.body.appendChild(root);
var $=function(s){return root.querySelector(s)};
var launch=$('.am-launch'),panel=$('.am-panel'),log=$('.am-log'),form=$('.am-form'),inp=form.q,tease=$('.am-teaser'),dot=$('.am-dot');
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function clearChips(){log.querySelectorAll('.am-chips').forEach(function(c){c.remove()})}
function scroll(){log.scrollTop=log.scrollHeight}
function render(m,quick){
 clearChips();
 var row=el('div','am-row '+(m.r==='u'?'am-u':'am-b'));if(quick)row.classList.add('am-in');
 var b=el('div','am-bub');
 String(m.t).split('\n').forEach(function(line,i){if(i)b.appendChild(d.createElement('br'));b.appendChild(d.createTextNode(line))});
 if(m.l&&m.l.length){var ls=el('div','am-links');m.l.forEach(function(x){var a=el('a','am-link',x.l);a.href=x.u;if(/^https:\/\/wa\.me\//.test(x.u)){a.target='_blank';a.rel='noopener'}ls.appendChild(a)});b.appendChild(ls)}
 row.appendChild(b);log.appendChild(row);
 if(m.c&&m.c.length){var cs=el('div','am-chips');m.c.forEach(function(c){var x=el('button','am-chip',c);x.type='button';x.onclick=function(){send(c)};cs.appendChild(x)});log.appendChild(cs)}
 scroll()}
function push(m,quick){st.msgs.push(m);if(st.msgs.length>60)st.msgs.shift();save();render(m,quick)}
var typing=null;
function bot(m,delay){
 if(!m)return;
 var tEl=el('div','am-row am-b');tEl.innerHTML='<div class="am-bub am-typing"><i></i><i></i><i></i></div>';clearChips();log.appendChild(tEl);scroll();
 var ms=delay==null?Math.min(1100,350+String(m.t).length*5):delay;
 setTimeout(function(){tEl.remove();push(m,true);if(panel.hidden)dot.hidden=false},ms)}
/* ---------- booking flow ---------- */
function startBooking(){st.flow='service';st.data={};save();
 return {t:'Happy to help you book. A few quick questions, and you can type "cancel" at any time.\n\nWhat do you need? For example: wedding photography, a music video, birthday decorations or party products.',c:['Wedding photography','Cinematic wedding film','Birthday decorations','Cancel']}}
function flow(raw){
 var n=norm(raw);
 if(/^ (cancel|stop|exit|quit|never mind|nevermind)/.test(n)){st.flow=null;st.data={};save();return {t:'No problem, I have cancelled that. What else can I help with?',c:CHIPS}}
 var D=st.data;
 if(st.flow==='service'){var p=bestPage(n);D.service=p?p[0]:raw.trim().slice(0,80);st.flow='date';save();
  return {t:'Great, '+D.service+'. What is your event date? (A rough date is fine, for example "12 December" or "next March".)'}}
 if(st.flow==='date'){D.date=raw.trim().slice(0,60);st.flow='name';save();return {t:'Thanks. May I have your name?'}}
 if(st.flow==='name'){D.name=raw.trim().slice(0,60);st.flow='phone';save();return {t:'Nice to meet you, '+D.name.split(' ')[0]+'. What is the best phone or WhatsApp number to reach you on?'}}
 if(st.flow==='phone'){var digits=raw.replace(/\D/g,'');
  if(digits.length<7)return {t:'That does not look like a full phone number. Could you type it again, including the area or country code?'};
  D.phone=raw.trim().slice(0,30);st.flow='notes';save();return {t:'Last one: anything else we should know, such as venue, location or style? Type "skip" if not.',c:['Skip']}}
 if(st.flow==='notes'){D.notes=/^ skip /.test(n)?'':raw.trim().slice(0,300);st.flow=null;save();
  var msg='Hello Amoor, I would like to book.\nService: '+D.service+'\nEvent date: '+D.date+'\nName: '+D.name+'\nPhone: '+D.phone+(D.notes?'\nDetails: '+D.notes:'');
  var sub='Booking enquiry: '+D.service;
  return {t:'Thank you, here is your summary:\n\nService: '+D.service+'\nDate: '+D.date+'\nName: '+D.name+'\nPhone: '+D.phone+(D.notes?'\nDetails: '+D.notes:'')+'\n\nChoose how to send it. Our team replies with availability and a quote.',
   l:[W('Send on WhatsApp',msg),{l:'Send by email',u:'mailto:'+C.email+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(msg),abs:1}],c:['Start over','Our services']}}
 st.flow=null;return null}
/* ---------- brain ---------- */
function reply(raw){
 var n=norm(raw);
 if(st.flow){var r=flow(raw);if(r)return r}
 if(has(n,'start over')||has(n,'restart')||has(n,'reset')){reset();return {skip:1}}
 var best=null,bs=0;INTENTS.forEach(function(it){var s=score(n,it.kw);if(s>bs){bs=s;best=it}});
 var pg=bestPage(n);
 /* a specific service named beats a broad intent, unless the person clearly wants to book/price */
 if(pg&&best&&best.id==='book'&&bs>=2){st.flow='date';st.data={service:pg[0]};save();return {t:'Great, '+pg[0]+'. What is your event date? (A rough date is fine, for example "12 December".)'}}
 if(pg&&!(best&&best.id==='price'&&bs>=3)){
    return {t:pg[0]+' ('+pg[2]+'): '+pg[3]+(/[.!?]$/.test(pg[3])?'':'.')+'\n\nWould you like to book it or get a quote?',l:[link('View '+pg[0],pg[1])],c:['Book '+pg[0].toLowerCase(),'Get a quote','Our services']}}
 if(best&&bs>=2)return best.f();
 return null}
function fallback(){return {t:'I am not sure I understood that one. I can help with our services, booking, quotes and contact details, or you can talk to the team directly.',l:[W('Chat on WhatsApp','Hello Amoor, I have a question.'),link('Contact page','contact/')],c:CHIPS}}
function endpointReply(raw,cb){
 if(!C.chatEndpoint)return cb(null);
 var hist=st.msgs.slice(-8).map(function(m){return {role:m.r==='u'?'user':'assistant',content:m.t}});
 var ctl=window.AbortController?new AbortController():null,to=setTimeout(function(){ctl&&ctl.abort()},9000);
 fetch(C.chatEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:raw,history:hist}),signal:ctl&&ctl.signal})
 .then(function(r){return r.json()}).then(function(j){clearTimeout(to);cb(j&&j.reply?{t:String(j.reply).slice(0,1200),c:['Book now','Contact details']}:null)}).catch(function(){clearTimeout(to);cb(null)})}
function send(raw){
 raw=String(raw||'').trim();if(!raw)return;
 push({r:'u',t:raw});
 if(!st.flow&&/^book\s+\S/i.test(raw)){var pgn=bestPage(norm(raw.replace(/^book/i,'')));if(pgn){st.flow='date';st.data={service:pgn[0]};save();return bot({t:'Great, '+pgn[0]+'. What is your event date? (A rough date is fine, for example "12 December".)'})}}
 var r=reply(raw);
 if(r&&r.skip)return;
 if(r===null&&!st.flow&&C.chatEndpoint)return endpointReply(raw,function(x){bot(x||fallback())});
 bot(r===null?fallback():r)}
function reset(){st={msgs:[],flow:null,data:{}};save();log.innerHTML='';greet()}
function greet(){bot({t:'Hello, and welcome to Amoor. I can tell you about our photography, films, event decorations and party products, answer common questions, or take your booking details. What would you like to know?',c:CHIPS},500)}
/* ---------- open / close ---------- */
function open(){tease.hidden=true;panel.hidden=false;void panel.offsetWidth;root.classList.add('open');launch.setAttribute('aria-expanded','true');launch.setAttribute('aria-label','Close Amoor chat assistant');dot.hidden=true;
 try{sessionStorage.setItem('amoorTease','1')}catch(e){}
 if(!st.msgs.length&&!log.children.length)greet();setTimeout(function(){inp.focus({preventScroll:true});scroll()},260)}
function close(){root.classList.remove('open');launch.setAttribute('aria-expanded','false');launch.setAttribute('aria-label','Open Amoor chat assistant');setTimeout(function(){if(!root.classList.contains('open'))panel.hidden=true},260)}
launch.onclick=function(){root.classList.contains('open')?close():open()};
$('.am-cl').onclick=function(){close();launch.focus()};
$('.am-rs').onclick=reset;
$('.am-teaser-x').onclick=function(){tease.hidden=true;try{sessionStorage.setItem('amoorTease','1')}catch(e){}};
tease.onclick=function(e){if(e.target.closest('.am-teaser-x'))return;open()};
addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('open'))close()});
form.onsubmit=function(e){e.preventDefault();var v=inp.value;inp.value='';send(v)};
/* restore */
st.msgs.forEach(function(m,i){render(m,false)});
var seen=false;try{seen=sessionStorage.getItem('amoorTease')}catch(e){}
if(!seen){setTimeout(function(){if(!root.classList.contains('open')){tease.hidden=false}},6500)}
})();
