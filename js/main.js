/* 12THWAY animations (GSAP + ScrollTrigger). Assets are set in config.js */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const CR=['Design','Studio','Production','Branding','Motion','Media','Marketing','Commerce'],TC=['AI','Tech','Data','IoT','Security','Labs','Consulting','Ventures'];
const COLS=['#83101b','#3a0a10','#2a2a28','#5a0d15','#1c1c1b'];
const ph=(k,i)=>{const a=COLS[(i+k.length)%5],b=COLS[(i+k.length+2)%5];return 'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/></svg>`)};
const im=(k,i)=>(IMGS[k]&&IMGS[k][i])||ph(k,i);
const vid=(k,i)=>(VIDS[k]||[])[i];
const media=(k,i)=>vid(k,i)?`<video src="${vid(k,i)}" poster="${im(k,i)}" autoplay muted loop playsinline></video>`:`<img src="${im(k,i)}" alt="">`;
$$('img[data-k]').forEach(e=>e.outerHTML=media(e.dataset.k,+e.dataset.i));
if(LOGO){const g=new Image();g.alt='12THWAY';g.onload=()=>{g.style.cssText='height:28px;width:auto';$('#lg').replaceChildren(g)};g.src=LOGO}
const all=[...CR,...TC];
$('#ml').innerHTML=all.map((n,i)=>`<a href="#wh"><span>12THWAY ${n}</span><span>${String(i+1).padStart(2,'0')}</span></a>`).join('');
$('#fc').innerHTML=CR.map(n=>`<li><a href="#wh">${n}</a></li>`).join('');$('#ftc').innerHTML=TC.map(n=>`<li><a href="#wh">${n}</a></li>`).join('');
const menu=$('#menu'),mt=o=>{menu.classList.toggle('open',o);menu.setAttribute('aria-hidden',!o)};
$('#mb').onclick=()=>mt(true);$('#mx').onclick=()=>mt(false);$('#ml').onclick=e=>{if(e.target.closest('a'))mt(false)};addEventListener('keydown',e=>{if(e.key==='Escape')mt(false)});
$('#cg').innerHTML=Array.from({length:8},(_,i)=>`<div>CLIENT ${i+1}</div>`).join('');
$('#rng').innerHTML=Array.from({length:14},(_,i)=>`<div style="transform:rotateY(${(i-7)*19}deg) translateZ(-1000px)">${media('gal',i)}</div>`).join('');
$('#rr').innerHTML=Array.from({length:14},(_,i)=>`<div style="transform:rotate(${i*360/14}deg) translateY(-min(24vw,260px)) rotate(${(i%3-1)*8}deg)">${media('ring',i)}</div>`).join('');
$('#pg').innerHTML=['Project one','Project two','Project three'].map((t,i)=>`<a class="pc" href="#"><div class="im">${media('work',i)}</div><h3>${t} ↗</h3><small>${i?'Tech, Data':'Branding, Design'}</small><p class="mut" style="font-size:14px">One line about the result.</p></a>`).join('');
const hs=[260,180,320,220,300,200,240,280,190,310,230,260];
$('#wc4').innerHTML=[0,1,2,3].map(c=>`<div class="wc">${[0,1,2].map(r=>`<div style="height:${hs[c*3+r]}px">${media('wall',c*3+r)}</div>`).join('')}</div>`).join('');
$$('.lst').forEach(l=>{l.innerHTML=l.dataset.w.split(',').map(w=>`<h3>${w}</h3>`).join('')+`<a class="btn k" href="#cta">${l.dataset.b} →</a>`});
$$('[data-rv]').forEach(e=>{e.innerHTML=e.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ')});
/* testimonials */
const T=[['The results were unique.','It was specific. It was special. It had something different.','Client Name','Role, Company'],['I highly recommend them.','Great communication and a team that cares about getting it right.','Client Name','Role, Company'],['They made it easy.','One team, one brief, and everything delivered on time.','Client Name','Role, Company']];
let ti=0,tl,tw;const sg=$$('#sg i u');
function show(n){ti=(n+3)%3;const t=T[ti];gsap.fromTo(['#tq','#tp','#tn','#tr'],{opacity:0,y:20},{opacity:1,y:0,stagger:.06,duration:.6});
 $('#tq').textContent=t[0];$('#tp').textContent=t[1];$('#tn').textContent=t[2];$('#tr').textContent=t[3];$('#tcap').textContent=t[2]+' · '+t[3];$('#tmed').innerHTML=media('tm',ti);$('#tcnt').textContent='0'+(ti+1)+' / 03';
 sg.forEach((u,i)=>gsap.set(u,{scaleX:i<ti?1:0}));if(tl)tl.kill();tl=gsap.to(sg[ti],{scaleX:1,duration:7,ease:'none',onComplete:()=>show(ti+1)})}
$('#tpv').onclick=()=>show(ti-1);$('#tnx').onclick=()=>show(ti+1);show(0);
/* scroll animation */
gsap.registerPlugin(ScrollTrigger);
gsap.to('.hov',{opacity:.9,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.hp h1',{y:-60,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
$$('[data-rv]').forEach(el=>gsap.fromTo(el.querySelectorAll('.w'),{opacity:.12,filter:'blur(9px)'},{opacity:1,filter:'blur(0px)',stagger:.12,ease:'none',scrollTrigger:{trigger:el,start:'top 82%',end:'bottom 50%',scrub:true}}));
$$('.ex').forEach(ex=>{gsap.fromTo(ex.querySelector('.exi'),{clipPath:innerWidth<761?'inset(12% 5% 12% 5% round 20px)':'inset(18% 10% 18% 10% round 28px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:ex,start:'top top',end:'+=90%',pin:true,scrub:true}});
 gsap.from(ex.querySelector('.exo h2'),{y:80,ease:'none',scrollTrigger:{trigger:ex,start:'top top',end:'+=90%',scrub:true}})});
$$('.lst').forEach(l=>gsap.fromTo(l.querySelectorAll('h3'),{opacity:.15,filter:'blur(8px)'},{opacity:1,filter:'blur(0px)',stagger:.25,ease:'none',scrollTrigger:{trigger:l,start:'top 78%',end:'bottom 60%',scrub:true}}));
ScrollTrigger.create({trigger:'.nm',start:'top 70%',once:true,onEnter:()=>{const o={v:0},c=$('#cnt');gsap.to(o,{v:+c.dataset.to,duration:1.8,ease:'power2.out',onUpdate:()=>c.textContent=Math.round(o.v)});$$('.bar u').forEach(u=>gsap.to(u,{scaleX:+u.dataset.s,duration:1.8,ease:'power2.out'}))}});
gsap.from('.cg div',{opacity:0,y:20,stagger:.06,duration:.7,scrollTrigger:{trigger:'.cg',start:'top 85%'}});
gsap.fromTo('#rng',{rotateY:70},{rotateY:-70,ease:'none',scrollTrigger:{trigger:'#ga',start:'top top',end:'+=220%',pin:true,scrub:true}});
gsap.to('#ln',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#wy',start:'top 40%',end:'bottom 70%',scrub:true}});
$$('.gc').forEach(c=>gsap.from(c,{opacity:0,y:60,filter:'blur(10px)',duration:.9,scrollTrigger:{trigger:c,start:'top 85%',toggleActions:'play none none reverse'}}));
$$('.fi').forEach((f,i)=>{gsap.to(f,{y:i%2?-24:24,x:i%2?14:-14,rotate:i%2?8:-8,duration:3+i*.4,yoyo:true,repeat:-1,ease:'sine.inOut'});gsap.to(f,{yPercent:i%2?-60:60,ease:'none',scrollTrigger:{trigger:'#ol',scrub:true}})});
gsap.from('.f4>div',{opacity:0,y:50,stagger:.1,duration:.8,scrollTrigger:{trigger:'.f4',start:'top 85%'}});
gsap.from('.pc',{opacity:0,y:60,stagger:.12,duration:.9,scrollTrigger:{trigger:'#pg',start:'top 85%'}});
gsap.fromTo('#rr',{rotate:-30,scale:.7},{rotate:150,scale:1.1,ease:'none',scrollTrigger:{trigger:'#rg',start:'top top',end:'+=160%',pin:true,scrub:true}});
$$('.wc').forEach((c,i)=>gsap.to(c,{y:i%2?-90:70,ease:'none',scrollTrigger:{trigger:'.wl',start:'top bottom',end:'bottom top',scrub:true}}));
gsap.from('.ch a',{opacity:0,y:50,stagger:.15,duration:.8,scrollTrigger:{trigger:'.ch',start:'top 80%'}});
gsap.from('.wm',{yPercent:30,ease:'none',scrollTrigger:{trigger:'.ft',start:'top bottom',end:'bottom bottom',scrub:true}});
