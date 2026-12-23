// hand-drawn artwork
const svg=(box,body)=>`<svg class="art" viewBox="${box}" aria-hidden="true">${body}</svg>`;
const face=`<path fill="#e89a47" d="M24 44 22 16 40 28Q50 25 60 28L78 16 76 44Q80 68 50 68T24 44Z"/><path fill="#f6b6ae" d="M27 24 28 36 36 30ZM73 24 72 36 64 30Z"/><ellipse fill="#fff3df" cx="50" cy="57" rx="16" ry="10"/><g fill="#3a2418"><ellipse cx="39" cy="46" rx="4" ry="5"/><ellipse cx="61" cy="46" rx="4" ry="5"/></g><g fill="#fff"><circle cx="40.5" cy="44" r="1.5"/><circle cx="62.5" cy="44" r="1.5"/></g><path fill="#d9636b" d="M46 53H54L50 57Z"/><path fill="none" stroke="#3a2418" stroke-width="1.4" stroke-linecap="round" d="M50 57q-3 5-7 1M50 57q3 5 7 1M32 54 14 51M32 59 16 63M68 54 86 51M68 59 84 63"/><path fill="#c8353c" d="M32 28Q44 2 70 10L80 24 66 20 66 29Q50 22 32 28Z"/><path stroke="#fff" stroke-width="7" stroke-linecap="round" d="M34 28Q50 21 66 28"/><circle fill="#fff" cx="80" cy="25" r="6"/>`;
const catSit=svg('0 0 100 112',`<path fill="none" stroke="#c97a2e" stroke-width="10" stroke-linecap="round" d="M70 100q28 2 20-30"/><path fill="#e89a47" d="M28 108Q22 62 50 60T72 108Z"/><ellipse fill="#fff3df" cx="50" cy="88" rx="12" ry="19"/><g fill="#fff3df"><ellipse cx="39" cy="106" rx="9" ry="5"/><ellipse cx="61" cy="106" rx="9" ry="5"/></g>${face}`);
const catHead=svg('6 0 88 70',face);
const catWalk=svg('0 0 170 90',`<path fill="none" stroke="#c97a2e" stroke-width="9" stroke-linecap="round" d="M140 50q28-4 20-38"/><path stroke="#c97a2e" stroke-width="10" stroke-linecap="round" d="M70 62 62 83M90 64 94 83M122 64 114 83M138 60 145 83"/><ellipse fill="#e89a47" cx="102" cy="55" rx="46" ry="21"/><g transform="translate(8 3) scale(.82)">${face}</g>`);
const paw=svg('0 0 40 40',`<g fill="#ffeabd"><ellipse cx="20" cy="28" rx="10" ry="8"/><circle cx="7" cy="18" r="4.5"/><circle cx="15" cy="9" r="4.5"/><circle cx="26" cy="9" r="4.5"/><circle cx="34" cy="18" r="4.5"/></g>`);
const keepsakes=[
svg('0 0 100 100',`<circle fill="#c98a4b" cx="50" cy="50" r="38"/><g fill="#5a321c"><circle cx="38" cy="36" r="6"/><circle cx="63" cy="43" r="7"/><circle cx="44" cy="65" r="6"/><circle cx="66" cy="68" r="4"/></g>`),
svg('0 0 100 100',`<path fill="#3d5b4a" d="M50 10 74 42H62L82 68H64L88 84H12L36 68H18L38 42H26Z"/><path fill="#7a4a2a" d="M44 84h12v12H44z"/><circle fill="#e6b94e" cx="50" cy="11" r="6"/><g fill="#c8353c"><circle cx="45" cy="38" r="4"/><circle cx="60" cy="60" r="4"/><circle cx="36" cy="72" r="4"/></g>`),
svg('0 0 100 100',`<circle fill="#fffaf0" stroke="#7a4a2a" stroke-width="6" cx="50" cy="50" r="38"/><path fill="#c8353c" d="M68 30 56 56 44 44Z"/><path fill="#3d5b4a" d="M32 70 44 44 56 56Z"/>`)];
const memories=[{photo:'photo1.jpg',title:'In sync',copy:'I start a thought and you are already there. It feels like our minds are passing little notes under the table, and I never want to get caught.',tag:'Same page',tone:'rose'},{photo:'photo2.jpg',title:'Our differences',copy:'You see some things your own way, and I love getting the tour. Understanding you feels like finding new rooms in a house I already like being in.',tag:'Still learning you',tone:'cream'},{photo:'photo3.jpg',title:'Day twenty-one',copy:'I want your good mornings, your random stories and even your sleepy replies. Tomorrow I will be here, saving you a seat beside me.',tag:'To be continued',tone:'green'}];
const surprises=[
'Your name on my screen is enough to make me smile before I even read a word.',
'If days were cookies, the ones with you are the ones I would save for last.',
'This page is smiling because of you!'];
let page=0,target=0,memory=0,turning=false,name='Telanggg',opened=false,surprise=null;
const $=s=>document.querySelector(s), pageStack=$('.page-stack'), current=$('.current-page'), incoming=$('.incoming-page');
for(let i=0;i<40;i++){const f=document.createElement('i');f.textContent=i%3?'•':'❄';f.style.left=`${(i*37)%100}%`;f.style.animationDelay=`${(i%9)*.7}s`;f.style.animationDuration=`${8+i%5}s`;$('.snow').append(f)}
function pageMarkup(n){if(n===0)return `<div class="cover"><div class="cover-stars">✦　✧　✦</div><span class="cover-kicker">a Christmas story</span><h1>For ${name},<br><em>with a smile.</em></h1><p class="full">made by nathh :&gt;</p><div class="cover-ornament">✦</div><p>swipe or tap<br>to begin</p><div class="cover-year">25 · 12 · 2026</div></div>`;if(n===1)return `<div class="page-content"><div class="page-number">01</div><span class="eyebrow">twenty days</span><h2>Twenty days,<br><em>and counting.</em></h2><div class="story-grid"><div class="paper-card"><p>Telanggg, it has not been long, yet you already feel like the warm part of my day, like cocoa that somehow talks back.</p><p>I love how our thoughts meet halfway, and how we stay patient where they do not. So I wrapped some of that into this little book.</p><div class="signature">from nathh ♥</div></div><div class="margin-note">Hi, pretty. Yes, <br><strong>you.</strong><span>— me</span></div></div></div>`;if(n===2){const m=memories[memory];return `<div class="page-content memory-page"><div class="page-number">02</div><span class="eyebrow">a few pages worth keeping</span><h2>What I like<br><em>about us.</em></h2><div class="memory-card ${m.tone}"><div class="photo">${m.photo?`<img src="${m.photo}" alt="" onerror="this.outerHTML=keepsakes[memory]">`:keepsakes[memory]}</div><div class="memory-text"><span class="memory-number">${String(memory+1).padStart(2,'0')} / 03</span><h3>${m.title}</h3><p>${m.copy}</p><span class="memory-tag">${m.tag}</span></div></div><div class="memory-controls"><button class="memory-prev">←</button><div class="mini-dots">${memories.map((_,i)=>`<button class="${i===memory?'active':''}" data-memory="${i}"></button>`).join('')}</div><button class="memory-next">→</button></div></div>`}if(n===3)return `<div class="page-content surprise-page"><div class="page-number">03</div><span class="eyebrow">something hiding in the margins</span><h2>Be a little<br><em>curious.</em></h2><p class="page-intro">Three little secrets. Tap an ornament to find one.</p><div class="surprise-board"><button class="ornament red" data-surprise="0">✦</button><button class="ornament gold" data-surprise="1">♡</button><button class="ornament green" data-surprise="2">✶</button>${surprise?`<div class="hidden-note"><span>pssst…</span><p>${surprise}</p><button class="fold">fold it back up</button></div>`:'<p class="hint">Three ornaments.<br>Three little truths.</p>'}</div></div>`;return `<div class="page-content reveal-page"><div class="page-number">04</div><span class="eyebrow">the last page</span><h2>Okay, now you can<br><em>open the gift.</em></h2><p class="page-intro">You have been patient, even with the cats. This one is for you.</p><div class="gift ${opened?'open':''}"><div class="box-lid"><span>for you</span></div><div class="box-base"><div class="box-ribbon"></div></div></div>${opened?'<div class="open-message"><span>the real gift</span><p>Wait, someone has a delivery for you.</p><button class="restart">play it all again</button></div>':'<button class="open-button">untie the ribbon</button>'}</div>`}
function paint(){current.innerHTML=pageMarkup(page);incoming.innerHTML=pageMarkup(target);$('#page-number').textContent=page+1;document.querySelector('.turn.previous').disabled=page===0||turning;document.querySelector('.turn.next').disabled=page===4||turning;$('.page-dots').innerHTML=Array.from({length:5},(_,i)=>`<button class="${i===page?'active':''}" data-page="${i}" aria-label="Go to page ${i+1}"></button>`).join('');bindPageControls()}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(to){if(turning||to===page||to<0||to>4||document.querySelector('.squat,.finale'))return;target=to;turning=true;const forward=to>page;incoming.innerHTML=pageMarkup(to);
document.querySelector('.turn.previous').disabled=document.querySelector('.turn.next').disabled=true;
const leaf=forward?current:incoming;leaf.style.zIndex=4;leaf.style.transformOrigin='left center';
const flat={transform:'translateZ(6px) rotateY(0deg) skewY(0deg)',filter:'brightness(1)',opacity:1},
lift={transform:'translateZ(30px) rotateY(-45deg) skewY(-2deg)',filter:'brightness(.93)',opacity:1,offset:forward?.5:.5},
gone={transform:'translateZ(6px) rotateY(-105deg) skewY(0deg)',filter:'brightness(.75)',opacity:0};
const anim=leaf.animate(forward?[flat,lift,gone]:[gone,lift,flat],{duration:calm?1:750,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'});
anim.onfinish=()=>{page=to;turning=false;paint();anim.cancel();leaf.style.zIndex=leaf.style.transformOrigin='';catNap()}}
function bindPageControls(){document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>go(+b.dataset.page));current.querySelector('.memory-prev')?.addEventListener('click',()=>{memory=(memory+2)%3;paint()});current.querySelector('.memory-next')?.addEventListener('click',()=>{memory=(memory+1)%3;paint()});current.querySelectorAll('[data-memory]').forEach(b=>b.onclick=()=>{memory=+b.dataset.memory;paint()});current.querySelectorAll('[data-surprise]').forEach(b=>b.onclick=()=>{surprise=surprises[+b.dataset.surprise];paint()});current.querySelector('.fold')?.addEventListener('click',()=>{surprise=null;paint()});current.querySelector('.open-button')?.addEventListener('click',()=>{opened=true;paint();finale()});current.querySelector('.restart')?.addEventListener('click',()=>location.reload())}
$('.turn.previous').onclick=()=>go(page-1);$('.turn.next').onclick=()=>go(page+1);
// dog-ear corner + swipe
const book=$('.storybook'), ear=document.createElement('button');
ear.className='ear';ear.type='button';ear.innerHTML='<span>♥</span>';ear.setAttribute('aria-label','Turn to the next page');
book.append(ear);ear.onclick=()=>go(page===4?0:page+1);
let sx=null,sy=0;
book.addEventListener('pointerdown',e=>{if(!e.target.closest('button')){sx=e.clientX;sy=e.clientY}});
book.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;
if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))go(page+(dx<0?1:-1));else if(page===0&&Math.abs(dx)<8&&Math.abs(dy)<8)go(1)});
book.addEventListener('pointercancel',()=>sx=null);
addEventListener('keydown',e=>{if(document.body.classList.contains('locked'))return;if(e.key==='ArrowRight')go(page+1);if(e.key==='ArrowLeft')go(page-1)});
// music: three public-domain carols, made in the browser
let audio,timer,playing=false;
const hz={c:262,d:294,e:330,f:349,g:392,a:440,b:494,C:523,D:587,E:659,F:698,G:784};
const songs=[
'E E E2 E E E2 E G C1.5 D.5 E4 F F F1.5 F.5 F E E E.5 E.5 E D D E D2 G2 E E E2 E E E2 E G C1.5 D.5 E4 F F F F F E E E.5 E.5 G G F D C4',
'g1.5 a.5 g e3 g1.5 a.5 g e3 D2 D b3 C2 C g3 a2 a C1.5 b.5 a g1.5 a.5 g e3 a2 a C1.5 b.5 a g1.5 a.5 g e3 D2 D F1.5 D.5 b C3 E3 C1.5 g.5 e g1.5 f.5 d c4',
'g C C.5 D.5 C.5 b.5 a a a D D.5 E.5 D.5 C.5 b g g E E.5 F.5 E.5 D.5 C a g.5 g.5 a D b C2'];
function bell(f,t,len,vol){const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+len)}
function playTune(){let t=audio.currentTime+.1;songs.forEach((song,i)=>{const beat=[.3,.46,.34][i];for(const n of song.split(' ')){const d=+n.slice(1)||1,f=hz[n[0]];bell(f,t,d*beat+.25,.07);bell(f*2,t,d*beat*.6,.012);t+=d*beat}t+=2});timer=setTimeout(playTune,(t-audio.currentTime)*1000)}
function music(on){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;playing=on;clearTimeout(timer);if(audio){audio.close();audio=null}if(on){audio=new C();playTune()}$('.sound').textContent=on?'♪ music on':'♪ music off';$('.sound').setAttribute('aria-pressed',on)}
$('.sound').onclick=()=>music(!playing);
// opening: about 5.5 seconds
$('.envelope').onclick=function(){const intro=$('.intro');if(intro.classList.contains('opening'))return;intro.classList.add('opening');this.disabled=true;music(true);
$('.tap').textContent='Something is coming…';
for(let i=0;i<50;i++){const b=document.createElement('i');b.textContent=['✦','❄','♥','★'][i%4];const a=i*2.4,r=25+(i*13)%40;b.style.setProperty('--x',`${Math.cos(a)*r}vmax`);b.style.setProperty('--y',`${Math.sin(a)*r}vmax`);b.style.animationDelay=`${2.3+(i%10)*.12}s`;$('.burst').append(b)}
setTimeout(()=>$('.tap').textContent='A story, just for you',3000);
setTimeout(()=>{intro.classList.add('leaving');document.body.classList.remove('locked')},5000);
setTimeout(()=>intro.remove(),5800)};
paint();
// 3D tilt that follows a mouse
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){const area=$('.book-area');
area.addEventListener('pointermove',e=>{const r=book.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,c=v=>Math.max(-.5,Math.min(.5,v));book.style.transform=`rotateX(${4-c(y)*5}deg) rotateY(${c(x)*8}deg)`});
area.addEventListener('pointerleave',()=>book.style.transform='')}
// cats. they are not sorry.
const napped=new Set(), naps={1:'This page is mine now.',3:'No secrets until you pet me.'};
function catNap(){if(!naps[page]||napped.has(page))return;napped.add(page);let pats=3;
const c=document.createElement('button');c.type='button';c.className='squat';
const draw=()=>c.innerHTML=`<b>${catSit}</b><span>${naps[page]}<br>Pet me ${pats} more ${pats>1?'times':'time'}.</span>`;
draw();c.onclick=()=>{if(--pats<1)return c.remove();draw();c.querySelector('b').style.translate=`${pats%2?40:-40}px 0`};book.append(c);c.focus()}
const excuses=['nope','too slow!','okay, last one'];let dodges=0;
document.addEventListener('click',e=>{const b=e.target.closest('.open-button');if(!b||!e.detail||dodges>2)return;e.stopPropagation();b.textContent=excuses[dodges];b.style.translate=`${[-80,80,0][dodges]}px ${[-30,10,0][dodges]}px`;dodges++;if(dodges>2)setTimeout(()=>b.textContent='fine, untie the ribbon',900)},true);
// the cat brings a flower
const flower=svg('0 0 60 100',`<path fill="none" stroke="#5e9c6a" stroke-width="5" stroke-linecap="round" d="M30 45Q34 70 28 98"/><path fill="#5e9c6a" d="M31 72Q52 54 55 68Q45 82 31 72Z"/><g fill="#ff8fa3"><circle cx="30" cy="14" r="12"/><circle cx="45" cy="26" r="12"/><circle cx="39" cy="43" r="12"/><circle cx="21" cy="43" r="12"/><circle cx="15" cy="26" r="12"/></g><circle fill="#ffd166" cx="30" cy="30" r="10"/>`);
const heart=svg('0 0 32 30',`<path fill="#ff8fa3" d="M16 29C-8 14 4-6 16 7 28-6 40 14 16 29Z"/>`);
function finale(){setTimeout(()=>{const f=document.createElement('div');f.className='finale';f.setAttribute('role','dialog');f.setAttribute('aria-label','A flower for you');
f.innerHTML=`<div class="stage"><div class="arrive">${catWalk}</div><div class="giver">${catSit}<div class="bloom">${flower}</div></div>${Array.from({length:8},(_,i)=>`<i style="left:${8+i*12}%;animation-delay:${3.6+(i%4)*.35}s">${heart}</i>`).join('')}</div><p class="say one">Meow. Special delivery.</p><p class="say two">A flower for you, telanggg.</p><p class="say three">Of all the things this December brought, you are my favorite surprise. I want to keep learning your laugh, your quirks and your stories. I love you, telanggg. Merry Christmas.</p><button type="button" class="again">Play it again</button>`;
document.body.append(f);const b=f.querySelector('.again');b.onclick=()=>location.reload();b.addEventListener('animationend',()=>b.focus())},900)}