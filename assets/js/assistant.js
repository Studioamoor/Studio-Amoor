/* Amoor Assistant: on-site chat (bottom-left). Rule-based, works offline, no API key needed.
   Optional: set window.AMOOR_CONFIG.chatEndpoint to a URL of your own AI proxy (see README). */
(function(){
var d=document,C=window.AMOOR_CONFIG||{whatsapp:'94752155033',email:'amooradmin@gmail.com',phone:'+94 75 215 5033',root:'/'};
var ROOT=C.root||'/',KEY='amoorChatV1';
var PAGES=[
["Pre Shoots", "amoor-studio/pre-shoots/", "Amoor Studio", "Pre-wedding and couple photography sessions designed around your story, preferred location and personal style.", "pre shoot pre shoots pre shoot photography pre wedding shoot pre wedding photography couple photoshoot engagement shoot"],
["Surprise", "amoor-lk/surprise/", "Amoor.lk", "Personalised surprise celebration enquiries for birthdays, anniversaries and memorable occasions.", "surprise surprise party birthday surprise anniversary surprise surprise celebration surprise setup"],
["Mickey Mouse Cartoon", "amoor-lk/mickey-mouse-cartoon/", "Amoor.lk", "Mickey Mouse themed celebration and character entertainment enquiries for children’s parties and special events.", "mickey mouse cartoon mickey mouse mickey cartoon character mascot character entertainment"],
["Projector and Screen Rentals", "amoor-lk/projector-and-screen-rentals/", "Amoor.lk", "Projector and screen rental enquiries for presentations, celebrations, screenings and special events.", "projector and screen rentals projector rental projector hire screen rental projector screen projector projection screen screen hire"],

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
var WA=function(t){return WA_OK?'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(t):ROOT+'contact/'};
function W(l,t){return {l:WA_OK?l:'Contact page',u:WA(t)}}
var DIV={
 studio:{n:'Amoor Studio',u:'amoor-studio/',t:'Amoor Studio is our photography and videography house: wedding, reception, birthday, puberty ceremony, real estate, fashion and commercial photography, plus cinematic wedding films, traditional videography, short films, music videos and commercial video.'},
 prod:{n:'Amoor Productions',u:'amoor-productions/',t:'Amoor Productions handles music videos and film production: original music videos, cinematography, direction, video editing, post-production, and end-to-end film and music video production.'},
 lk:{n:'Amoor.lk',u:'amoor-lk/',t:'Amoor.lk covers event decorations (wedding, birthday, puberty ceremony, stage, balloon and custom theme) and party products such as candles, balloons, cake toppers, tags, backdrops and party supplies.'}
};
function link(l,u){return {l:l,u:ROOT+u}}
var MAIN=[link('Amoor Studio',DIV.studio.u),link('Amoor Productions',DIV.prod.u),link('Amoor.lk',DIV.lk.u)];
var CHIPS=['Our services','Wedding services','Birthday services','Get a quote','Book now','Contact details'];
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
{id:'studio',kw:['studio','photography','photographer','photos','photo','photoshoot','videography','videographer','video','videos','film','films','cinematic'],f:function(){return {t:DIV.studio.t,l:[link('Amoor Studio',DIV.studio.u),link('Wedding Photography','amoor-studio/wedding-photography/'),link('Cinematic Wedding Films','amoor-studio/cinematic-wedding-films/'),link('Pre Shoots','amoor-studio/pre-shoots/')],c:['Book now','Get a quote']}}},
{id:'prod',kw:['productions','production','music video','music videos','cinematography','direction','director','editing','post production','short film','short films'],f:function(){return {t:DIV.prod.t,l:[link('Amoor Productions',DIV.prod.u),link('Original Music Videos','amoor-productions/original-music-videos/')],c:['Book now','Get a quote']}}},
{id:'lk',kw:['decoration','decorations','decor','decorate','event styling','styling','stage','backdrop'],f:function(){return {t:DIV.lk.t,l:[link('Amoor.lk',DIV.lk.u),link('Wedding Decorations','amoor-lk/wedding-decorations/'),link('Birthday Decorations','amoor-lk/birthday-decorations/'),link('Surprise','amoor-lk/surprise/'),link('Mickey Mouse Cartoon','amoor-lk/mickey-mouse-cartoon/'),link('Projector and Screen Rentals','amoor-lk/projector-and-screen-rentals/')],c:['Book now','Get a quote']}}},
{id:'party',kw:['party products','party product','party supplies','candles','candle','balloons','balloon','toppers','topper','headbands','headband','birthday products','accessories'],f:function(){return {t:'Our party products include birthday candles (spark, smoke and fire-spark too), happy birthday balloons and headbands, cake toppers, tags, backdrops, party supplies and customised birthday accessories.',l:[link('Browse party products','amoor-lk/party-products/')],c:['Book now','Get a quote']}}},
{id:'book',kw:['book','booking','reserve','reservation','hire','availability','available','schedule','appointment','order','enquiry','inquiry','enquire','inquire','book now'],f:function(){return startBooking()}},
{id:'price',kw:['price','prices','pricing','cost','costs','how much','quote','quotation','rate','rates','package','packages','budget','charge','fee','fees','expensive','cheap','affordable','get a quote'],f:function(){return {t:'Pricing depends on the service, date, venue and how much coverage or styling you need, so we quote each project individually. Share your date and a few details and we reply with availability and a quote.',c:['Book now','Contact details'],l:[link('Booking page','book-now/')]}}},
{id:'contact',kw:['contact','contacts','phone','call','number','email','mail','whatsapp','reach','talk to','speak to','human','person','team','staff','someone','contact details'],f:function(){return {t:'You can reach Amoor on WhatsApp, by email at '+C.email+(C.phone&&C.phone.indexOf('X')<0?', or by phone on '+C.phone:'')+'. Tell me what you need and I can prepare an enquiry for you to send.',l:[W('Open WhatsApp','Hello Amoor, I would like to know more.'),{l:'Send an email',u:'mailto:'+C.email,abs:1},link('Contact page','contact/')],c:['Book now']}}},
{id:'where',kw:['where','location','located','address','city','colombo','kandy','galle','outside','island','country','travel','sri lanka','areas','area','venue'],f:function(){return {t:'Amoor is a Sri Lankan creative house and we work across Sri Lanka. Tell us your venue and date and we will confirm we can cover it.',c:['Book now','Contact details']}}},
{id:'portfolio',kw:['portfolio','work','works','samples','sample','examples','example','gallery','previous','past work','see your work','show me'],f:function(){return {t:'You can browse our latest photography, films, productions and decorations in the portfolio.',l:[link('Open portfolio','portfolio/')],c:['Our services','Book now']}}},
{id:'about',kw:['about','about you','about amoor','who is amoor','story','experience','years','team behind','company'],f:function(){return {t:'Amoor is a Sri Lankan creative house that brings photography, film production, event styling and celebration essentials together, bringing these creative services together. Visit our About page to learn more.',l:[link('About Amoor','about/')],c:['Our services','Book now']}}},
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
 if(st.flow==='service'){var p=specificPage(n);D.service=p?p[0]:raw.trim().slice(0,80);if(p)remember(p);st.flow='date';save();
  return {t:'Great, '+D.service+'. What is your event date? (A rough date is fine, for example "12 December" or "next March".)'}}
 if(st.flow==='date'){D.date=raw.trim().slice(0,60);st.flow='venue';save();return {t:'Where is your event, or where do you need the order delivered? Type skip if not decided.',c:['Skip']}}
 if(st.flow==='venue'){D.venue=has(n,'skip')?'':raw.trim().slice(0,120);st.flow='name';save();return {t:'Thanks. May I have your name?'}}
 if(st.flow==='name'){D.name=raw.trim().slice(0,60);st.flow='phone';save();return {t:'Nice to meet you, '+D.name.split(' ')[0]+'. What is the best phone or WhatsApp number to reach you on?'}}
 if(st.flow==='phone'){var digits=raw.replace(/\D/g,'');
  if(digits.length<7)return {t:'That does not look like a full phone number. Could you type it again, including the area or country code?'};
  D.phone=raw.trim().slice(0,30);st.flow='notes';save();return {t:'Last one: anything else we should know, such as venue, location or style? Type "skip" if not.',c:['Skip']}}
 if(st.flow==='notes'){D.notes=/^ skip /.test(n)?'':raw.trim().slice(0,300);st.flow=null;save();
  var msg='Hello Amoor, I would like to book.\nService: '+D.service+'\nEvent date: '+D.date+'\nName: '+D.name+'\nPhone: '+D.phone+(D.venue?'\nLocation: '+D.venue:'')+(D.notes?'\nDetails: '+D.notes:'');
  var sub='Booking enquiry: '+D.service;
  return {t:'Thank you, here is your summary:\n\nService: '+D.service+'\nDate: '+D.date+'\nName: '+D.name+'\nPhone: '+D.phone+(D.venue?'\nLocation: '+D.venue:'')+(D.notes?'\nDetails: '+D.notes:'')+'\n\nChoose how to send it. Our team replies with availability and a quote.',
   l:[W('Send on WhatsApp',msg),{l:'Send by email',u:'mailto:'+C.email+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(msg),abs:1}],c:['Start over','Our services']}}
 st.flow=null;return null}
/* ---------- brain ---------- */
/* ---------- Expanded offline knowledge base ---------- */
var ALIASES={
 "Pre Shoots":["pre shoot", "pre shoots", "pre shoot photography", "pre wedding shoot", "pre wedding photography", "couple photoshoot", "engagement shoot"],
 "Surprise":["surprise", "surprise party", "birthday surprise", "anniversary surprise", "surprise celebration", "surprise setup"],
 "Mickey Mouse Cartoon":["mickey mouse cartoon", "mickey mouse", "mickey", "cartoon character", "mascot", "character entertainment"],
 "Projector and Screen Rentals":["projector and screen rentals", "projector rental", "projector hire", "screen rental", "projector screen", "projector", "projection screen", "screen hire"],

 'Photo Frames':['picture frame','picture frames','photo frame','framing','framed prints','wall frame'],
 'Video Invitations':['video invitation','digital invitation','e invitation','animated invitation','invitation video','save the date video'],
 'Wedding Cakes':['wedding cake','bridal cake','tiered cake'],
 'Birthday Cakes':['birthday cake','bday cake','kids cake','custom birthday cake'],
 'Card Invitations':['invitation card','invitation cards','printed invitation','wedding card','birthday card','invitation printing'],
 'Balloon Decorations':['balloon decoration','balloon arch','balloon garland','balloon setup','balloon decor'],
 'Birthday Decorations':['birthday decoration','birthday decor','birthday setup','birthday party decoration','bday decor'],
 'Custom Theme Decorations':['custom theme','themed decorations','theme decoration','themed party','custom decor'],
 'Event Stage Decorations':['stage decoration','stage decor','event stage','stage setup','stage backdrop'],
 'Birthday Backdrops':['birthday backdrop','photo backdrop','party backdrop','birthday background'],
 'Birthday Cake Toppers':['cake topper','cake toppers','cake name topper'],
 'Birthday Candles':['birthday candle','number candle','cake candle'],
 'Birthday Tags':['birthday tag','gift tag','name tag','party tag'],
 'Customised Birthday Accessories':['birthday accessories','party accessories','birthday sash','birthday crown','birthday badge','personalised accessories'],
 'Fire Spark Candles':['fire spark candle','firework candle','fire spark'],
 'Happy Birthday Balloons':['birthday balloon','foil balloon','latex balloon','letter balloon','happy birthday balloon'],
 'Happy Birthday Headbands':['birthday headband','headband','headbands','birthday hairband'],
 'Birthday Party Products':['party products','birthday party products','birthday products','party items'],
 'Party Supplies':['party supply','party supplies','party plates','paper cups','party banner','tableware'],
 'Smoke Candles':['smoke candle','smoke bomb','colour smoke','colored smoke'],
 'Spark Candles':['spark candle','sparkle candle','sparkler candle'],
 'Puberty Ceremony Decorations':['puberty decoration','puberty ceremony decor','puberty ceremony decoration','coming of age decoration','big girl party decor'],
 'Wedding Decorations':['wedding decoration','wedding decor','wedding styling','poruwa decoration','poruwa','wedding entrance','bridal stage'],
 'Cinematography':['cinematography','cinematographer','director of photography','dop'],
 'Direction':['creative direction','film direction','director','music video director'],
 'Film & Music Video Production':['film production','music video production','video production','full production'],
 'Original Music Videos':['original music video','original song video','original music videos'],
 'Post-Production':['post production','colour grading','color grading','sound design','postproduction'],
 'Video Editing':['video editing','video editor','edit footage','edit video','edit my video'],
 'Birthday Event Photography':['birthday photography','birthday photographer','birthday photos','birthday photo shoot','birthday photoshoot','kids party photography'],
 'Cinematic Wedding Films':['cinematic wedding film','wedding film','wedding highlight','wedding video','wedding videography','wedding cinematography'],
 'Commercial Photography':['commercial photography','product photography','product photos','brand photography','food photography','menu photography','business photography','product shoot'],
 'Commercial Videography':['commercial videography','commercial video','promo video','promotional video','brand film','corporate video','advertisement video','social media video'],
 'Fashion Photography':['fashion photography','fashion shoot','model shoot','lookbook','model photography','fashion photographer'],
 'Music Videos':['music video','music videos','song video','music clip'],
 'Puberty Ceremony Photography':['puberty photography','puberty photographer','puberty ceremony photography','puberty photos','coming of age photography','big girl party photography'],
 'Real Estate Photography':['real estate photography','property photography','house photos','villa photography','hotel photography','property photos'],
 'Reception Photography':['reception photography','reception photographer','reception photos','wedding reception photography','homecoming photography'],
 'Short Films':['short film','short films','short movie'],
 'Traditional Videography':['traditional videography','full event video','full ceremony video','event videography','event video','traditional video'],
 'Wedding Photography':['wedding photography','wedding photographer','wedding photos','wedding photo shoot','wedding photoshoot','bridal photography']
};
var DETAILS={
 "Pre Shoots":"Share your preferred date, location, session duration, outfits and photography style.",
 "Surprise":"Share the occasion, date, venue, theme, budget and any special timing or privacy requirements.",
 "Mickey Mouse Cartoon":"Share the date, venue, age group, party theme and requested character appearance or decoration options.",
 "Projector and Screen Rentals":"Share the event date, venue, audience size, rental duration, screen requirements and device connection needs.",

 'Photo Frames':'Share the photo, print dimensions, preferred frame colour and quantity. Ask the team to confirm materials, sizes and delivery options.',
 'Video Invitations':'Share the event names, date, time, venue, preferred style and any photos or music references. Ask about format, revisions and delivery date.',
 'Wedding Cakes':'Share your wedding date, venue, guest count or servings, preferred tiers, flavours, colours and reference design. Confirm dietary requirements with the team.',
 'Birthday Cakes':'Share the birthday date, age, theme, servings, flavour and reference design. Ask about any allergens, dietary needs and collection or delivery.',
 'Card Invitations':'Share the event wording, quantity, card size, theme and required date. Ask about paper, printing, envelopes and design proofs.',
 'Balloon Decorations':'Share your venue, theme, colour palette, installation area and event date. Ask about arch, garland and backdrop options.',
 'Birthday Decorations':'Share the age, party theme, colours, venue, guest count and event date. Ask which backdrop, balloon and cake-table elements are included.',
 'Custom Theme Decorations':'Send your inspiration photos, preferred colours, venue dimensions, budget and event type so the team can discuss a concept.',
 'Event Stage Decorations':'Share the stage dimensions, event type, venue, setup window, colours and branding requirements.',
 'Birthday Backdrops':'Share the theme, name, age, dimensions and whether you need installation or just the backdrop.',
 'Birthday Cake Toppers':'Share the name, age, theme, colour, cake size and quantity. Confirm material and whether the topper is intended for food contact.',
 'Birthday Candles':'Share the age or number, colours, theme, quantity and required date.',
 'Birthday Tags':'Share the wording, names, theme, dimensions and quantity.',
 'Customised Birthday Accessories':'Tell us which accessories you need, the names, colours, theme, sizes and quantity.',
 'Fire Spark Candles':'Ask the team about product availability, venue restrictions and manufacturer safety instructions before ordering.',
 'Happy Birthday Balloons':'Share the colours, lettering or numbers, quantity and whether you need inflated or uninflated balloons.',
 'Happy Birthday Headbands':'Share the desired design, colours, quantity and date needed.',
 'Birthday Party Products':'Share your theme, required items, quantities and event date. We can guide you to the relevant product pages.',
 'Party Supplies':'List the cups, plates, banners or tableware you need, the party colours, quantities and date.',
 'Smoke Candles':'Ask about available colours and manufacturer safety instructions. Confirm venue permission before ordering.',
 'Spark Candles':'Ask about available types, quantities and manufacturer safety instructions. Confirm venue permission before ordering.',
 'Puberty Ceremony Decorations':'Share your venue, date, preferred traditional or modern style, colours and ceremonial requirements.',
 'Wedding Decorations':'Share your venue, guest count, wedding date, colour palette and requirements for the poruwa, entrance, stage or tables.',
 'Cinematography':'Share your concept, shoot dates, location, visual references and intended output. Ask about crew and equipment requirements.',
 'Direction':'Share your creative brief, intended audience, script or song, visual references and deadline.',
 'Film & Music Video Production':'Share your script or song, project scope, locations, cast requirements, budget and release date.',
 'Original Music Videos':'Share the song or demo, concept, artist details, visual references, budget and release date.',
 'Post-Production':'Share your footage format, duration, desired grade, sound requirements, delivery format and deadline.',
 'Video Editing':'Share footage length, target video duration, reference style, delivery platform, subtitles and deadline.',
 'Birthday Event Photography':'Share the date, venue, party duration, age or milestone and any key moments you want photographed.',
 'Cinematic Wedding Films':'Share your wedding schedule, venue, preferred film style, coverage hours and desired deliverables.',
 'Commercial Photography':'Share your product list, shot count, intended usage, backgrounds, brand guidelines and deadline.',
 'Commercial Videography':'Share the campaign brief, audience, desired video lengths, platforms, locations and deadline.',
 'Fashion Photography':'Share the collection, number of looks, models, location, references and intended usage.',
 'Music Videos':'Share the song, concept, artist details, shoot location, budget and preferred release date.',
 'Puberty Ceremony Photography':'Share the date, venue, ceremony schedule, family portraits and any cultural or privacy requirements.',
 'Real Estate Photography':'Share the property location, size, number of rooms, desired shoot date and intended listing platform.',
 'Reception Photography':'Share the date, hall, reception schedule, guest count and key moments such as speeches and dancing.',
 'Short Films':'Share your concept or script, approximate runtime, locations, cast requirements, budget and deadline.',
 'Traditional Videography':'Share the ceremony schedule, venue, coverage duration and desired recording and delivery format.',
 'Wedding Photography':'Share the wedding date, venue, schedule, coverage hours, portrait preferences and any album or print requirements.'
};
var FAQ=[
 ['payment',['payment method','payment methods','pay','payment','cash','card payment','bank transfer','online payment','installments','instalments','payment plan'], 'The team can confirm accepted payment methods and the payment schedule with your quotation. Please use the official contact channels before transferring money.'],
 ['deposit',['deposit','advance payment','advance','down payment','booking fee','retainer'],'The team will confirm whether a deposit is required, the amount and payment deadline in your booking terms.'],
 ['refund',['refund','refunds','money back','refundable','cancellation policy','cancel booking','cancel my booking'],'Please contact the team with your booking reference and event date. Refunds and cancellations depend on the agreed booking terms.'],
 ['reschedule',['reschedule','postpone','change date','change my date','move booking','date change'],'Send your existing booking details and proposed new date. The team will check availability and any changes to the booking terms.'],
 ['discount',['discount','discounts','offer code','promo code','special offer','offers','promotion','negotiate'],'Ask the team about current offers or a package that fits your budget. I cannot confirm a discount here.'],
 ['invoice',['invoice','receipt','quotation pdf','tax invoice','bill'],'Ask the team for a written quotation, invoice or receipt, with your name or business details and booking reference if available.'],
 ['status',['order status','booking status','track order','tracking','where is my order','is my booking confirmed','confirmation'],'I cannot access live booking or order records. Please contact the team with your reference, name and event or order date.'],
 ['hours',['opening hours','business hours','working hours','open today','open now','closing time','what time do you open','weekends','sunday','saturday'],'Please contact the team to confirm current opening hours or arrange an appointment. The assistant is available online at any time.'],
 ['visit',['visit','showroom','office','studio address','physical shop','pickup location','collection point','directions','google maps'],'Please ask the team for the current address, directions and appointment or collection arrangements before visiting.'],
 ['stock',['stock','in stock','out of stock','stock availability','ready stock','sold out'],'I cannot check live stock. Send the product name, quantity and required date to the team to confirm availability.'],
 ['bulk',['bulk','wholesale','large order','bulk order','bulk price','minimum order','minimum quantity','moq'],'Share the product, required quantity, design and date. The team can confirm minimum quantities, bulk pricing and availability.'],
 ['custom',['customise','customize','customised','customized','personalise','personalize','personalised','personalized','custom design','own design','reference image','customization','customisation','my own design'],'Send your reference images, preferred colours, names, sizes and date. The team can confirm what is possible and quote for your design.'],
 ['shipping',['shipping','courier','deliver','delivery','delivery charge','shipping cost','delivery fee','home delivery','pickup','pick up','collection'],'Share your product or service, destination and required date. The team will confirm delivery or collection options, timing and any charges.'],
 ['lead',['how far ahead','how early','in advance','advance booking','lead time','notice period','when should i book','when should i order'],'Please enquire as early as you can, especially for weddings and custom projects. The team will confirm the required lead time for your specific service.'],
 ['urgent',['urgent','rush','last minute','same day','tomorrow','today','asap','express'],'Please contact the team directly with your exact date and requirements. Short-notice work is subject to availability and cannot be guaranteed.'],
 ['timeline',['how long','turnaround','editing time','when will','ready','delivery time','completion time','how many days','how many weeks'],'Turnaround depends on the project and agreed deliverables. Ask the team to confirm the expected completion date in your quotation.'],
 ['allergy',['allergy','allergies','allergen','allergens','nut free','gluten free','eggless','vegan','vegetarian','dietary','halal'],'Please tell the cake team about any dietary or allergy requirements before ordering. Do not assume a cake is allergen-free without explicit confirmation.'],
 ['flavour',['flavour','flavours','flavor','flavors','chocolate','vanilla','red velvet','butter cake','cake filling'],'Tell the cake team your preferred flavours, fillings, design and servings. They will confirm available options and pricing.'],
 ['size',['size','sizes','dimensions','servings','how many people','how many guests','weight','cake weight','kg','kilos'],'Share the size, dimensions, number of guests or quantity you need so the team can confirm suitable options and pricing.'],
 ['album',['album','albums','photobook','photo book','prints','printed photos','enlargement'],'Ask which albums, prints and frame options are included in your photography quote, and what sizes or additional items can be arranged.'],
 ['raw',['raw photos','raw files','raw footage','unedited','original files','all photos','all pictures'],'Raw and unedited file delivery depends on the agreed package. Ask the team to confirm file formats, selection, usage rights and any additional cost before booking.'],
 ['rights',['copyright','usage rights','ownership','licence','license','commercial rights','music copyright','royalty free'],'Discuss usage rights, licensing and third-party music or imagery with the team before approving the project. These depend on the agreement.'],
 ['privacy',['privacy','private photos','confidential','permission to post','dont post','do not post','photo permission','consent'],'Tell the team if you have privacy or publication restrictions before the shoot. Ask them to confirm these in the agreement.'],
 ['revision',['revision','revisions','change design','changes','re edit','reedit','retouch','retouching','proof','proofs'],'Ask how many design or editing revisions are included, how feedback is submitted and whether additional revisions cost extra.'],
 ['digital',['digital photos','digital copy','digital files','download','online gallery','usb','drive link','file format','resolution','4k','hd','high resolution'],'Ask the team to confirm final file formats, resolution, delivery method and whether these are included in the quotation.'],
 ['coverage',['coverage hours','hours of coverage','full day','half day','how many hours','overtime','extra hours','number of photographers','second photographer','crew size'],'Share your event schedule and coverage requirements. Ask the team to confirm crew size, included hours and extra-hour charges.'],
 ['drone',['drone','aerial','aerial photography','drone footage'],'Ask whether drone coverage can be arranged at your venue. It depends on permissions, conditions, availability and the project scope.'],
 ['travel',['travel','outside colombo','islandwide','island wide','other districts','outstation','transport charge','travel fee','do you come','come to','service area'],'Amoor serves customers across Sri Lanka. Share the exact location and date so the team can confirm coverage and travel costs.'],
 ['setup',['setup','set up','installation','install','dismantle','cleanup','clean up','teardown','remove decorations'],'For decorations, confirm access times, installation, dismantling and venue restrictions with the team before booking.'],
 ['rental',['rent','rental','hire decorations','rentals','return items','return decorations'],'Ask the team which items are available for hire or purchase, and confirm return arrangements and any applicable deposits.'],
 ['weather',['rain','weather','bad weather','outdoor','outdoors','backup plan'],'Discuss weather alternatives, indoor backup options and rescheduling terms with the team before an outdoor event or shoot.'],
 ['meeting',['meeting','consultation','consult','appointment','discuss my project'],'Contact the team to arrange a discussion. Share your preferred service, date, budget and references so they can prepare.'],
 ['combo',['combo','bundle','combined package','all in one','both photography and videography','photo and video','photography and videography','full package','complete package'],'Amoor offers photography, videography, decorations, cakes, invitations and party products across its divisions. Ask for a combined quote based on your event and required services.'],
 ['complaint',['complaint','unhappy','not satisfied','damaged','wrong item','problem with','issue with','customer support'],'Please contact the team with your booking or order details and a description of the issue, so they can review it personally.'],
 ['safety',['safe','safety','indoor use','fire hazard','sparkler safety'],'For spark, smoke or fire-spark products, ask the team for manufacturer instructions and venue restrictions. Do not use them where prohibited or near flammable materials.'],
 ['jobs',['job','jobs','vacancy','vacancies','internship','career','careers','hiring','work for you'],'Please contact the team directly about current vacancies, internships or collaboration opportunities. I do not have live recruitment information.'],
 ['collab',['collaboration','collaborate','partner','partnership','vendor','supplier'],'Send the team your collaboration proposal, portfolio and contact information. They can discuss potential opportunities with you.'],
 ['social',['instagram','facebook','tiktok','youtube','social media links','social accounts'],'Visit the website contact page for official social channels and ways to reach Amoor.'],
 ['reviews',['reviews','review','ratings','testimonials','feedback','customer reviews'],'You can explore the portfolio for examples of Amoor’s work, and ask the team for recent client references or official review links.'],
 ['language',['sinhala','tamil','english','language','speak sinhala','speak tamil'],'You can contact the team and ask to continue in your preferred language. This automated assistant primarily answers in English.'],
 ['recommend',['recommend','suggest','suggestions','ideas','inspiration','what should i choose','help me choose','which is best'],'Tell me what kind of event or project you are planning, your preferred style and what you need. I can suggest relevant Amoor services.'],
 ['details',['what is included','whats included','what do i get','what comes with','includes','included','inclusions','requirements','what do you need','what information','what details','more details','tell me more','more info'],'Share the service you are interested in. I can explain what information to prepare and where to get a detailed quotation.']
];
var EVENTS=[
 ['wedding',['wedding','marriage','bridal','engagement','homecoming','reception'],['Wedding Photography','Pre Shoots','Cinematic Wedding Films','Wedding Decorations','Wedding Cakes','Card Invitations','Video Invitations']],
 ['birthday',['birthday','bday','birthday party','kids party','first birthday','surprise party'],['Birthday Event Photography','Surprise','Mickey Mouse Cartoon','Birthday Decorations','Birthday Cakes','Birthday Party Products','Video Invitations']],
 ['puberty ceremony',['puberty','coming of age','big girl party','puberty ceremony'],['Puberty Ceremony Photography','Puberty Ceremony Decorations','Traditional Videography','Card Invitations']],
 ['business or commercial project',['business','corporate','brand','product launch','commercial','advertising','business event'],['Commercial Photography','Commercial Videography','Event Stage Decorations','Projector and Screen Rentals','Video Editing']],
 ['music or film project',['music','song','film','artist','singer','band'],['Music Videos','Film & Music Video Production','Cinematography','Direction','Post-Production']],
 ['party or celebration',['party','celebration','anniversary','baby shower','gender reveal','graduation'],['Custom Theme Decorations','Balloon Decorations','Birthday Party Products','Traditional Videography']]
];
function getPage(name){return PAGES.find(function(p){return p[0]===name})||null}
function contextPage(){return getPage(st.lastService)||PAGES.find(function(p){return location.pathname.replace(/index\.html$/,'').replace(/\/$/,'')===(ROOT+p[1]).replace(/\/$/,'')})||null}
function remember(p){if(p){st.lastService=p[0];save()}return p}
function suggestions(p){return [link('View '+p[0],p[1]),W('Ask the team','Hello Amoor, I have a question about '+p[0]+'.')]}
function answerFor(p,t,chips){return {t:t,l:p?suggestions(p):[W('Ask the team','Hello Amoor, I have a question.'),link('Contact page','contact/')],c:chips||(p?['Book '+p[0].toLowerCase(),'Get a quote','Our services']:['Book now','Our services','Contact details'])}}
function phraseScore(n,words){var max=0;words.forEach(function(k){if(has(n,k)){var count=k.split(' ').length;max=Math.max(max,count*4+k.length/40)}});return max}
function specificPage(n){var best=null,bs=0;PAGES.forEach(function(p){var name=norm(p[0]).trim();var s=phraseScore(n,[name].concat(ALIASES[p[0]]||[]));if(has(n,name))s+=1;if(s>bs){bs=s;best=p}});return best}
function findFAQ(n){var best=null,bs=0;FAQ.forEach(function(f){var s=phraseScore(n,f[1]);if(s>bs){bs=s;best=f}});return best}
function eventFor(n){var best=null,bs=0;EVENTS.forEach(function(e){var s=phraseScore(n,e[1]);if(s>bs){bs=s;best=e}});return best}
function eventAnswer(e){var ps=e[2].map(getPage).filter(Boolean);return {t:'For your '+e[0]+', here are relevant Amoor services. Select one to explore, or request a combined quote with your date, venue and budget.',l:ps.map(function(p){return link(p[0],p[1])}),c:ps.slice(0,4).map(function(p){return p[0]}).concat(['Get a quote'])}}
function serviceAnswer(p){remember(p);return answerFor(p,p[0]+' ('+p[2]+')\n\n'+p[3]+'\n\n'+DETAILS[p[0]],['Get a quote','Book '+p[0].toLowerCase(),'What is included?','Our services'])}
function quoteAnswer(p){return answerFor(p,(p?'For '+p[0]+', pricing depends on your requirements.\n\n'+DETAILS[p[0]]:'Pricing depends on the service, date, venue, scope and any custom requirements. Tell me which service you need.')+'\n\nThe team will confirm the price and availability. I cannot provide a live or fixed price.',p?['Book '+p[0].toLowerCase(),'Contact details','Our services']:['Wedding photography','Birthday decorations','Wedding cakes','Book now'])}
function faqAnswer(f,p){var t=f[2];if(p){remember(p);if(f[0]==='details')t=p[3]+'\n\n'+DETAILS[p[0]]+'\n\nThe team can confirm exact package inclusions.';else if(['custom','size','bulk','coverage','recommend'].indexOf(f[0])>=0)t+='\n\nFor '+p[0]+': '+DETAILS[p[0]];else t='Regarding '+p[0]+': '+t;}return answerFor(p,t)}

function reply(raw){
 var n=norm(raw),p=specificPage(n),f=findFAQ(n),e=eventFor(n),prev=contextPage();
 // Global reset must also work during booking.
 if(/^(start over|restart|reset|clear chat|new chat)$/.test(n.trim())){reset();return {skip:1}}
 if(st.flow){var r=flow(raw);if(r)return r}
 if(p)remember(p);
 var price=phraseScore(n,['price','prices','pricing','cost','costs','how much','quote','quotation','rate','rates','package','packages','budget','charge','fees','get a quote']);
 var booking=phraseScore(n,['book','booking','book now','reserve','reservation','hire','order','place an order','enquire','enquiry','inquiry','availability','available']);
 // Specific policy questions are handled before generic price and booking words.
 if(f&&['status','refund','reschedule','deposit','payment','invoice','stock','shipping','lead','urgent','timeline','discount','bulk','rental','meeting','visit','hours','combo'].indexOf(f[0])>=0){
  if(f[0]==='combo')return faqAnswer(f,null);
  if(f[0]==='urgent'&&booking&&!p&&!prev)return faqAnswer(f,null);
  return faqAnswer(f,p||prev);
 }
 if(price)return quoteAnswer(p||prev);
 if(booking){
  if(p||prev){var chosen=p||prev;st.flow='date';st.data={service:chosen[0]};remember(chosen);save();return {t:'Great, '+chosen[0]+'. What is your event or required date? A rough date is fine.',c:['Not decided','Cancel']}}
  return startBooking();
 }
 if(f&&f[0]==='recommend'&&e)return eventAnswer(e);
 if(f)return faqAnswer(f,p||prev);
 if(p)return serviceAnswer(p);
 if(has(n,'cake')||has(n,'cakes'))return {t:'Amoor.lk offers wedding cakes and birthday cakes. Which are you looking for?',l:[link('Wedding cakes','amoor-lk/wedding-cakes/'),link('Birthday cakes','amoor-lk/birthday-cakes/')],c:['Wedding cakes','Birthday cakes']};
 if(has(n,'invitation')||has(n,'invitations'))return {t:'Explore printed invitation cards or shareable video invitations.',l:[link('Card invitations','amoor-lk/card-invitations/'),link('Video invitations','amoor-productions/video-invitations/')],c:['Card invitations','Video invitations']};
 if(e)return eventAnswer(e);
 // Exact division/category menus should not be mistaken for an individual service.
 var best=null,bs=0;INTENTS.forEach(function(it){var s=score(n,it.kw);if(s>bs){bs=s;best=it}});
 if(best&&bs>=2){if(['services','studio','prod','lk','party'].indexOf(best.id)>=0){st.lastService=null;save()}return best.f()}
 if(/^(yes|sure|okay|ok|yep|yeah|no|not yet)$/.test(n.trim()))return answerFor(prev,'Would you like to explore a service, request a quote or start a booking?');
 return null;
}
function fallback(){return {t:'I can help with photography, videography, film production, decorations, cakes, invitations and party supplies. Try a specific question such as “Wedding photography price”, “Can I customise my cake?” or “Delivery options”. For anything I cannot verify, contact our team.',l:[W('Chat on WhatsApp','Hello Amoor, I have a question.'),link('Contact page','contact/')],c:CHIPS}}
function endpointReply(raw,cb){
 if(!C.chatEndpoint)return cb(null);
 var hist=st.msgs.slice(-8).map(function(m){return {role:m.r==='u'?'user':'assistant',content:m.t}});
 var ctl=window.AbortController?new AbortController():null,to=setTimeout(function(){ctl&&ctl.abort()},9000);
 fetch(C.chatEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:raw,history:hist}),signal:ctl&&ctl.signal})
 .then(function(r){return r.json()}).then(function(j){clearTimeout(to);cb(j&&j.reply?{t:String(j.reply).slice(0,1200),c:['Book now','Contact details']}:null)}).catch(function(){clearTimeout(to);cb(null)})}
function send(raw){
 raw=String(raw||'').trim();if(!raw)return;
 push({r:'u',t:raw});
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
