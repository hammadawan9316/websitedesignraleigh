/* WebsiteDesignRaleigh.com — Version 3 interactions (vanilla JS, Elementor custom-code friendly) */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header */
const hdr=$('#hdr');const onS=()=>hdr&&hdr.classList.toggle('scrolled',scrollY>30);onS();addEventListener('scroll',onS,{passive:true});
const mb=$('#megaBtn');if(mb){const li=mb.closest('li');mb.addEventListener('click',e=>{e.stopPropagation();const o=li.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  document.addEventListener('click',e=>{if(!li.contains(e.target)){li.classList.remove('open');mb.setAttribute('aria-expanded',false)}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){li.classList.remove('open');mb.setAttribute('aria-expanded',false)}})}
const bg=$('#burger'),mn=$('#mnav');if(bg&&mn){bg.addEventListener('click',()=>{const o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''})}

/* kinetic text reveal (split into words and letters) */
$$('.kt').forEach(el=>{
  const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{
      if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(' '));return}
      const wd=document.createElement('span');wd.className='wd';[...w].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.textContent=ch;wd.appendChild(s)});f.appendChild(wd)});
      c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};
  walk(el);$$('.ch',el).forEach((c,i)=>c.style.transitionDelay=(0.55+i*0.028)+'s');
  requestAnimationFrame(()=>setTimeout(()=>el.classList.add('go'),60));
});

/* reveal + counters */
const count=el=>{const to=+el.dataset.to,from=+(el.dataset.from||0),suf=el.dataset.suf||'',d=1600,t0=performance.now();
  const step=t=>{const p=Math.min((t-t0)/d,1),v=Math.round(from+(to-from)*(1-Math.pow(1-p,3)));el.textContent=v+suf;if(p<1)requestAnimationFrame(step)};
  if(reduce){el.textContent=to+suf}else requestAnimationFrame(step)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');$$('[data-to]',e.target).forEach(count);if(e.target.matches('[data-to]'))count(e.target);io.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -40px'});
$$('.rv').forEach(el=>io.observe(el));

/* HUD timecode */
const tc=$('.hud .tc');if(tc){const t0=performance.now();const tick=()=>{const s=(performance.now()-t0)/1000,f=Math.floor((s%1)*24),p=n=>String(n).padStart(2,'0');
  tc.textContent=`${p(Math.floor(s/3600))}:${p(Math.floor(s/60)%60)}:${p(Math.floor(s)%60)}:${p(f)}`;requestAnimationFrame(tick)};tick()}

/* spotlight cards */
$$('.spot').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));

/* posters carousel */
$$('[data-reel]').forEach(w=>{const r=$('.reel',w),pv=$('.prev',w),nx=$('.next',w),bar=$('.rprog i',w);
  const by=()=>{const p=$('.poster',r);return p?p.getBoundingClientRect().width+20:300};
  pv&&pv.addEventListener('click',()=>r.scrollBy({left:-by(),behavior:'smooth'}));nx&&nx.addEventListener('click',()=>r.scrollBy({left:by(),behavior:'smooth'}));
  const upd=()=>{if(!bar)return;const vis=r.clientWidth/r.scrollWidth,p=r.scrollLeft/(r.scrollWidth-r.clientWidth||1);bar.style.width=(vis+(1-vis)*p)*100+'%'};
  r.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
  let down=false,sx=0,sl=0;r.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;sx=e.clientX;sl=r.scrollLeft;r.style.scrollSnapType='none'});
  addEventListener('pointerup',()=>{if(down){down=false;r.style.scrollSnapType=''}});r.addEventListener('pointermove',e=>{if(down){r.scrollLeft=sl-(e.clientX-sx)}});
  r.addEventListener('click',e=>{if(Math.abs(r.scrollLeft-sl)>6&&sx)e.preventDefault()},true);
});

/* acts progress line */
const acts=$$('.acts');const actUp=()=>acts.forEach(a=>{const r=a.getBoundingClientRect(),vh=innerHeight;const p=Math.min(Math.max((vh*.85-r.top)/(r.height+vh*.35),0),1);
  const l=$('.line i',a);if(l)l.style.width=p*100+'%';const items=$$('.act',a);items.forEach((it,i)=>it.classList.toggle('lit',p>=(i/items.length)+.02))});
if(acts.length){addEventListener('scroll',actUp,{passive:true});actUp()}

/* word-by-word statement */
$$('.stmt p').forEach(p=>{p.innerHTML=p.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');const ws=$$('.w',p);
  const up=()=>{const r=p.getBoundingClientRect(),vh=innerHeight;const pr=Math.min(Math.max((vh*.82-r.top)/(r.height+vh*.25),0),1);const n=Math.round(pr*ws.length);ws.forEach((w,i)=>w.classList.toggle('on',i<n||reduce))};
  addEventListener('scroll',up,{passive:true});up()});

/* glider tabs */
$$('.tabs').forEach(t=>{const bs=$$('.tl button',t),ps=$$('.tp',t),g=$('.glider',t);
  const sel=i=>{bs.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});ps.forEach((p,k)=>p.classList.toggle('on',k===i));
    if(g){g.style.height=bs[i].offsetHeight+'px';g.style.transform=`translateY(${bs[i].offsetTop-10}px)`}};
  bs.forEach((b,i)=>{b.addEventListener('click',()=>sel(i));b.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();const n=(i+1)%bs.length;sel(n);bs[n].focus()}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();const n=(i-1+bs.length)%bs.length;sel(n);bs[n].focus()}})});
  sel(0);addEventListener('resize',()=>sel(bs.findIndex(b=>b.getAttribute('aria-selected')==='true')))});

/* flip cards: tap to flip */
$$('.flip button').forEach(b=>b.addEventListener('click',()=>{const f=b.closest('.flip');const o=f.classList.toggle('on');b.setAttribute('aria-pressed',o)}));

/* checklist ring */
$$('.pl-ck').forEach(c=>{const ins=$$('.ck input',c),fg=$('.fgc',c),lb=$('.ring b',c),C=226;
  const up=()=>{const n=ins.filter(i=>i.checked).length;fg.style.strokeDashoffset=C-(C*n/ins.length);lb.textContent=n+'/'+ins.length};ins.forEach(i=>i.addEventListener('change',up));up()});

/* work filter with glider */
const wf=$('.wf');if(wf){const bs=$$('button',wf),g=$('.gl2',wf),cards=$$('.ggrid .gc');
  const set=f=>{bs.forEach(b=>{const on=b.dataset.f===f;b.setAttribute('aria-pressed',on);if(on&&g){g.style.width=b.offsetWidth+'px';g.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop-6}px)`}});
    cards.forEach(c=>c.classList.toggle('hide',f!=='all'&&c.dataset.cat!==f))};
  bs.forEach(b=>b.addEventListener('click',()=>{set(b.dataset.f);history.replaceState(null,'','#'+b.dataset.f)}));
  const h=location.hash.slice(1);set(bs.some(b=>b.dataset.f===h)?h:'all');addEventListener('resize',()=>{const a=bs.find(b=>b.getAttribute('aria-pressed')==='true');if(a)set(a.dataset.f)})}

/* forms */
$$('form.f').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const n=$('.note',f),b=$('button[type=submit]',f);
  const req=$$('[required]',f).filter(i=>!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value)));
  if(req.length){n.textContent='Please add your name and a valid email.';n.classList.remove('ok');req[0].focus();return}
  b.classList.add('busy');setTimeout(()=>{b.classList.remove('busy');n.textContent="Thanks! Your project details are on their way. We'll reply within one business day.";n.classList.add('ok');f.reset()},1400)}));

$$('.yr').forEach(y=>y.textContent=new Date().getFullYear());
$$('main img').forEach(i=>i.addEventListener('error',()=>{i.style.opacity=0},{once:true}));
})();
