/* WebsiteDesignRaleigh.com — Version 2 "Light Luxe" — shared script (Elementor notes in elementor-notes.md) */
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

/* image fallback */
$$('main img').forEach(i=>i.addEventListener('error',()=>{i.style.opacity=0;i.parentElement.style.background='linear-gradient(140deg,#F1E2D3,#E3C9AE)'}));

/* header */
const hdr=$('#hdr');const sc=()=>hdr.classList.toggle('scrolled',scrollY>20);sc();addEventListener('scroll',sc,{passive:true});
const mb=$('#megaBtn');
if(mb){const li=mb.closest('li');const set=o=>{li.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
  mb.addEventListener('click',e=>{e.stopPropagation();set(!li.classList.contains('open'))});
  li.addEventListener('mouseenter',()=>matchMedia('(hover:hover)').matches&&set(true));
  li.addEventListener('mouseleave',()=>matchMedia('(hover:hover)').matches&&set(false));
  document.addEventListener('click',e=>{if(!li.contains(e.target))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})}
const bg=$('#burger'),mn=$('#mnav');
bg.addEventListener('click',()=>{const o=!mn.classList.contains('open');mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)});
mn.addEventListener('click',e=>{if(e.target.tagName==='A'&&e.target.getAttribute('href')!=='#')mn.classList.remove('open')});

/* fade-up reveal (Elementor: Entrance > Fade In Up) */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));const i=sib.indexOf(el);el.style.transitionDelay=(sib.length>2?(i%4)*90:0)+'ms';io.observe(el)});

/* counters (Elementor: Counter) */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const b=e.target,to=+b.dataset.to,from=+(b.dataset.from||0),suf=b.dataset.suf||'',t0=performance.now();
  const tick=n=>{const p=Math.min(1,(n-t0)/1500);b.textContent=Math.round(from+(to-from)*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(tick)};reduce?b.textContent=to+suf:requestAnimationFrame(tick)}),{threshold:.6});
$$('[data-to]').forEach(b=>cio.observe(b));

/* quote slider (Elementor: Testimonial Carousel) */
const qs=$$('.qslide blockquote'),nm=$('.qslide .nm');
if(qs.length){let qi=0,qt;const show=i=>{qi=(i+qs.length)%qs.length;qs.forEach((q,k)=>q.classList.toggle('on',k===qi));nm.innerHTML=`<b>${qs[qi].dataset.n}</b><span>${qs[qi].dataset.r}</span>`;clearTimeout(qt);if(!reduce)qt=setTimeout(()=>show(qi+1),7000)};
  $('#qPrev').onclick=()=>show(qi-1);$('#qNext').onclick=()=>show(qi+1);show(0)}

/* interactive checklist */
$$('.pl .ck').forEach(ul=>{const card=ul.closest('.pl'),bar=card.querySelector('.prog i'),cnt=card.querySelector('.prog b'),bx=[...ul.querySelectorAll('input')];
  const up=()=>{const n=bx.filter(b=>b.checked).length;bar.style.width=(n/bx.length*100)+'%';cnt.textContent=n+' / '+bx.length+' ready'};bx.forEach(b=>b.onchange=up);up()});

/* work filters (Elementor Pro: Loop Grid + Taxonomy Filter) */
const wb=$$('.wf button'),gc=$$('.ggrid .gc');
if(wb.length){const apply=f=>{gc.forEach(c=>c.hidden=!(f==='all'||c.dataset.cat===f));wb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f))};
  wb.forEach(b=>b.onclick=()=>{apply(b.dataset.f);history.replaceState(null,'',b.dataset.f==='all'?location.pathname:'#'+b.dataset.f)});
  const h=location.hash.slice(1);apply(wb.some(b=>b.dataset.f===h)?h:'all')}

/* forms: floating select label + loading dots (preview only) */
$$('.f .fl select').forEach(s=>s.closest('.fl').classList.add('sel'));
$$('form.f').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const btn=f.querySelector('button[type=submit]'),note=f.querySelector('.note');
  if(!f.name.value.trim()||!/\S+@\S+\.\S+/.test(f.email.value)){note.textContent='Please add your name and a valid email.';return}
  btn.classList.add('busy');btn.disabled=true;setTimeout(()=>{btn.classList.remove('busy');btn.disabled=false;f.reset();note.textContent='Thanks! Preview only — connect this form to your form plugin before launch.'},1600)}));
$$('.yr2').forEach(y=>y.textContent=new Date().getFullYear());
})();
