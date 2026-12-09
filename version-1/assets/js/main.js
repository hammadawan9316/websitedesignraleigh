/* WebsiteDesignRaleigh.com — Version 1 — shared site script
   Every block checks that its elements exist, so one file works on all pages.
   Elementor equivalents are noted in elementor-animation-notes.md */
(()=>{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s=>document.querySelector(s), $$ = s=>[...document.querySelectorAll(s)];

/* Image fallbacks */
$$('.logo img').forEach(img=>img.addEventListener('error',()=>{img.style.display='none';img.nextElementSibling.style.display='block';}));
$$('main img').forEach(img=>img.addEventListener('error',()=>{const box=img.parentElement;img.style.opacity=0;box.style.background='linear-gradient(135deg,#2B2520,#4A3828)';}));

/* Nav: scrolled state, services dropdown, mobile menu */
const nav=$('#nav'); const onScroll=()=>nav.classList.toggle('sc',scrollY>30); onScroll(); addEventListener('scroll',onScroll,{passive:true});
const ddBtn=$('#ddBtn'), ddLi=ddBtn&&ddBtn.closest('li');
if(ddBtn){
  const set=o=>{ddLi.classList.toggle('open',o);ddBtn.setAttribute('aria-expanded',o)};
  ddBtn.addEventListener('click',e=>{e.preventDefault();set(!ddLi.classList.contains('open'))});
  ddLi.addEventListener('mouseenter',()=>matchMedia('(hover:hover)').matches&&set(true));
  ddLi.addEventListener('mouseleave',()=>matchMedia('(hover:hover)').matches&&set(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
  document.addEventListener('click',e=>{if(!ddLi.contains(e.target))set(false)});
}
const burger=$('#burger'), mob=$('#mnav');
burger.addEventListener('click',()=>{const o=!mob.classList.contains('open');mob.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)});
mob.addEventListener('click',e=>{if(e.target.tagName==='A'){mob.classList.remove('open');burger.setAttribute('aria-expanded',false)}});

/* Hero load-in */
requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.hero,.phero').forEach(h=>h.classList.add('ready'))));

/* Orbit Card Stack (home hero) */
const cards=$$('.ocard');
if(cards.length){
  let front=0, spread=false;
  const layout=()=>{const n=cards.length;cards.forEach((c,k)=>{const pos=(k-front+n)%n; const f=spread?1.45:1;
    const rot=pos*6*f-3, tx=pos*28*f-20, ty=pos*8*f;
    c.style.zIndex=n-pos; c.style.transform=`translate(${tx}px,${ty}px) rotate(${rot}deg)`+(pos===0?' translateY(-14px) scale(1.04)':` scale(${1-pos*.03})`);
    c.style.filter=pos===0?'none':`brightness(${1-pos*.12})`; c.tabIndex=pos===0?0:-1;});};
  layout();
  const orbit=$('#orbit');
  orbit.addEventListener('mouseenter',()=>{spread=true;layout()}); orbit.addEventListener('mouseleave',()=>{spread=false;layout()});
  cards.forEach((c,k)=>c.addEventListener('mouseenter',()=>{if(front!==k){front=k;layout()}}));
  if(!reduce) setInterval(()=>{if(!spread){front=(front+1)%cards.length;layout()}},3600);
}

/* Scroll reveal (Elementor: Motion Effects > Entrance > Fade In Up) */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el=>{const grid=el.parentElement;const sib=[...grid.children].filter(c=>c.classList.contains('rv'));const i=sib.indexOf(el);el.style.transitionDelay=(sib.length>2?(i%4)*80:0)+'ms';io.observe(el)});
/* Timeline fill */
$$('.tl').forEach(tl=>new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){tl.classList.add('in');o.disconnect()}},{threshold:.35}).observe(tl));

/* Flipping word (Elementor Pro: Animated Headline > Rotating > Flip) */
const flip=$('#flip');
if(flip){
  const words=['accommodating','personable','flexible','responsive','sensible','innovative','experienced','passionate','creative','detailed'];
  const rs=$$('.reasons .rs'); let wi=3;
  const setWord=w=>{flip.innerHTML='';[...w].forEach((ch,k)=>{const s=document.createElement('span');s.className='ch in';s.textContent=ch;s.style.animationDelay=k*30+'ms';flip.append(s)})};
  setWord(words[wi]);
  if(!reduce) setInterval(()=>{const old=[...flip.children];old.forEach((s,k)=>{s.className='ch out';s.style.animationDelay=k*20+'ms'});
    setTimeout(()=>{wi=(wi+1)%words.length;setWord(words[wi]);rs.forEach((c,k)=>c.classList.toggle('on',k===wi))},360+old.length*20)},2600);
}

/* Testimonials carousel (Elementor: Testimonial Carousel) */
const qs=$$('.q'), dots=$('#qDots');
if(qs.length&&dots){
  let qi=0;
  const show=k=>{qi=(k+qs.length)%qs.length;qs.forEach((q,j)=>q.classList.toggle('act',j===qi));[...dots.children].forEach((d,j)=>d.setAttribute('aria-current',j===qi))};
  qs.forEach((_,k)=>{const b=document.createElement('button');b.setAttribute('aria-label','Show review '+(k+1));b.onclick=()=>show(k);dots.append(b)});
  show(0);$('#qPrev').onclick=()=>show(qi-1);$('#qNext').onclick=()=>show(qi+1);
  let qt=!reduce&&setInterval(()=>show(qi+1),7000);$('#qStage').addEventListener('mouseenter',()=>clearInterval(qt));
}

/* Tabs (Elementor: Tabs widget, vertical) */
$$('.tabs').forEach(t=>{
  const btns=[...t.querySelectorAll('.tabl button')], pans=[...t.querySelectorAll('.tabp')];
  const sel=i=>{btns.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});pans.forEach((p,k)=>p.hidden=k!==i)};
  btns.forEach((b,k)=>{b.onclick=()=>sel(k);b.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();sel((k+1)%btns.length);btns[(k+1)%btns.length].focus()}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();const j=(k-1+btns.length)%btns.length;sel(j);btns[j].focus()}}});
  sel(0);
});

/* Work page filters (Elementor Pro: Loop Grid + Taxonomy Filter) */
const chips=$$('.chip[data-f]'), items=$$('.wi');
if(chips.length){
  const cnt=$('#wcount');
  const apply=f=>{let n=0;items.forEach(it=>{const on=f==='all'||it.dataset.cat===f;it.hidden=!on;if(on)n++});chips.forEach(c=>c.setAttribute('aria-pressed',c.dataset.f===f));if(cnt)cnt.textContent=n+' project'+(n===1?'':'s')};
  chips.forEach(c=>c.onclick=()=>{apply(c.dataset.f);history.replaceState(null,'',c.dataset.f==='all'?location.pathname:'#'+c.dataset.f)});
  const h=location.hash.slice(1); apply(chips.some(c=>c.dataset.f===h)?h:'all');
}

/* Forms — loading dots on submit (preview only; connect to your form plugin) */
$$('form.f').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const btn=f.querySelector('button[type=submit]'),note=f.querySelector('.note');
  if(!f.name.value.trim()||!/\S+@\S+\.\S+/.test(f.email.value)){note.textContent='Please add your name and a valid email.';return}
  btn.classList.add('busy');btn.disabled=true;
  setTimeout(()=>{btn.classList.remove('busy');btn.disabled=false;f.reset();note.textContent='Thanks! Preview only — connect this form to your form plugin before launch.'},1600)}));

/* Footer year */
$$('.yr').forEach(y=>y.textContent=new Date().getFullYear());
})();
