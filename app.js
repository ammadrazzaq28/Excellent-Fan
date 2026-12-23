window.EF={
  FIN:{black:{n:'Matte Black',b:'#1c1a19',h:'#1c1a19'},white:{n:'Pearl White',b:'#ecebe7',h:'#e8e6e1'},walnut:{n:'Walnut',b:'#6b4428',h:'#3a2b22'},
       ivory:{n:'Ivory',b:'#e9dfcd',h:'#efe7da'},graphite:{n:'Graphite',b:'#4a4c4f',h:'#3c3e41'},bronze:{n:'Satin Bronze',b:'#8a6440',h:'#5b4330'}},
  P:[
    {id:'eclipse',name:'Eclipse',cat:'Decorative',sizes:['48″','56″'],col:'Black',fin:['black','walnut','ivory','white'],desc:'A modern design with a refined look.',img:'fan-eclipse',fb:'black',pop:1,added:3},
    {id:'aero',name:'Aero',cat:'Premium',sizes:['56″'],col:'White',fin:['white','black','ivory'],desc:'Sleek and minimal for contemporary spaces.',img:'fan-aero',fb:'white',pop:2,added:4},
    {id:'vivo',name:'Vivo',cat:'Decorative',sizes:['48″','56″'],col:'Wood',fin:['walnut','black','ivory'],desc:'A perfect blend of style and performance.',img:'fan-vivo',fb:'walnut',pop:3,added:5},
    {id:'orion',name:'Orion',cat:'Energy Saver',sizes:['56″'],col:'Grey',fin:['graphite','black'],desc:'Quiet, efficient and understated.',img:'fan-orion',fb:'graphite',pop:4,added:6},
    {id:'luxe',name:'Luxe',cat:'Premium',sizes:['56″'],col:'White',fin:['ivory','white'],desc:'Warm ivory with a light oak touch.',img:'fan-luxe',fb:'ivory',pop:5,added:2},
    {id:'breeze',name:'Breeze',cat:'Energy Saver',sizes:['48″'],col:'Bronze',fin:['bronze','black'],desc:'Satin bronze for classic interiors.',img:'fan-breeze',fb:'bronze',pop:6,added:1},
  ],
};
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const {FIN,P}=EF;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow='<svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6"/></svg>';
const slot=(src,fb,bg,alt,extra='')=>`<div class="ph ${extra}"><img data-src="${src}" data-fb="${fb}" data-bg="${bg}" alt="${esc(alt)}" loading="lazy"></div>`;

/* ---- product cards ---- */
const card=p=>`<a class="pc reveal in" href="#product" data-pid="${p.id}">${slot('img/'+p.img+'.webp',p.fb,'#efe9e1',p.name+' ceiling fan')}
  <span class="tg" style="position:absolute">${esc(p.cat)}</span>
  <div class="bd"><h3>${esc(p.name)}</h3><span class="go">${arrow}</span>
  <div class="dots">${p.fin.map(f=>`<i style="background:${FIN[f].b}" title="${FIN[f].n}"></i>`).join('')}</div>
  <p>${esc(p.desc)}</p><div class="meta">${p.sizes.map(s=>`<span>${s} sweep</span>`).join('')}</div></div></a>`;
let q='';
function renderGrid(){
  const c=$('#fCat').value,s=$('#fSize').value,col=$('#fCol').value,so=$('#fSort').value;
  let L=P.filter(p=>(c==='all'||p.cat===c)&&(s==='all'||p.sizes.includes(s))&&(col==='all'||p.col===col)&&(!q||(p.name+' '+p.col+' '+p.cat+' '+p.sizes.join(' ')).toLowerCase().includes(q)));
  L.sort((a,b)=>so==='az'?a.name.localeCompare(b.name):so==='new'?b.added-a.added:a.pop-b.pop);
  $('#grid').innerHTML=L.length?L.map(card).join(''):'<div class="empty">No fans match those filters. <button class="btn btn--line" id="clr" style="margin-left:10px">Clear filters</button></div>';
  hydrate($('#grid'));
}
['#fCat','#fSize','#fCol','#fSort'].forEach(id=>$(id).addEventListener('change',renderGrid));
document.addEventListener('click',e=>{ if(e.target.id==='clr'){ ['#fCat','#fSize','#fCol'].forEach(id=>$(id).value='all'); q=''; $('#q').value=''; renderGrid(); } });
$('#homeGrid').innerHTML=P.slice(0,3).map(card).join('');

/* ---- product page ---- */
const GAL=[
  {src:'img/eclipse-main.webp',fb:'black',bg:'#ddcdb8',alt:'Eclipse ceiling fan on a warm ceiling'},
  {src:'img/eclipse-side.webp',fb:'black',bg:'#efe9e1',alt:'Eclipse seen from the side'},
  {src:'img/eclipse-top.webp',fb:'black',bg:'#efe9e1',alt:'Eclipse seen from below'},
  {src:'img/eclipse-blade.webp',fb:'black',bg:'#efe9e1',alt:'Eclipse blade detail'},
  {src:'img/eclipse-motor.webp',fb:'black',bg:'#efe9e1',alt:'Eclipse motor housing with gold ring'},
];
$('#thumbs').innerHTML=GAL.map((g,i)=>`<button aria-label="Image ${i+1}" aria-current="${i===0}" data-g="${i}">${slot(g.src,g.fb,g.bg,'')}</button>`).join('')+'<button class="v3d" data-g="3d" aria-label="Watch it spin">Spin</button>';
function showGal(i){
  $$('#thumbs button').forEach(b=>b.setAttribute('aria-current',b.dataset.g==String(i)));
  if(i==='3d'){ $('#pmain').innerHTML='<div class="spinwrap"><div class="spincircle fanview" role="img" aria-label="Eclipse spinning, seen from below"><img class="blades" src="img/eclipse-top.webp" alt=""><div class="hub"><img src="img/eclipse-top.webp" alt=""></div></div><span>Eclipse from below</span></div>'; return; }
  const g=GAL[i]; $('#pmain').innerHTML=slot(g.src,g.fb,g.bg,g.alt); hydrate($('#pmain'));
}
$('#thumbs').addEventListener('click',e=>{ const b=e.target.closest('[data-g]'); if(b) showGal(b.dataset.g==='3d'?'3d':+b.dataset.g); });
showGal(0);
let pdFin='black';
function drawFin(el,cur,cb){ el.innerHTML=['black','walnut','ivory','white'].map(f=>`<button class="sw" aria-pressed="${f===cur}" data-fin="${f}" aria-label="${FIN[f].n}" title="${FIN[f].n}"><i style="background:${FIN[f].b}"></i></button>`).join('');
  el.onclick=e=>{ const b=e.target.closest('[data-fin]'); if(!b) return; $$( '#'+el.id+' .sw').forEach(x=>x.setAttribute('aria-pressed',x===b)); cb(b.dataset.fin); }; }
drawFin($('#finPd'),'black',f=>{ pdFin=f; $('#finName').textContent='— '+FIN[f].n; });
/* finish configurator with real photos */
const CFG=[{m:'Eclipse',f:'black',img:'fan-eclipse',go:'#product'},{m:'Vivo',f:'walnut',img:'fan-vivo',go:'#collection'},{m:'Luxe',f:'ivory',img:'fan-luxe',go:'#collection'},
  {m:'Aero',f:'white',img:'fan-aero',go:'#collection'},{m:'Orion',f:'graphite',img:'fan-orion',go:'#collection'},{m:'Breeze',f:'bronze',img:'fan-breeze',go:'#collection'}];
$('#fin3d').innerHTML=CFG.map((c,i)=>`<button class="sw" aria-pressed="${i===0}" data-c="${i}" aria-label="${c.m} – ${FIN[c.f].n}" title="${FIN[c.f].n}"><i style="background:${FIN[c.f].b}"></i></button>`).join('');
$('#fin3d').addEventListener('click',e=>{ const b=e.target.closest('[data-c]'); if(!b) return; const c=CFG[+b.dataset.c];
  $$('#fin3d .sw').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const box=$('#cfgImg'), old=box.querySelector('img'), n=new Image(); n.src='img/'+c.img+'.webp'; n.alt=`${c.m} ceiling fan in ${FIN[c.f].n}`; n.className='out'; box.appendChild(n);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ n.classList.remove('out'); old.classList.add('out'); setTimeout(()=>old.remove(),800); }));
  $('#cfgTag').innerHTML=`${c.m} <span>· ${FIN[c.f].n}</span>`; $('#finLabel').innerHTML=`<b>${c.m}</b> · ${FIN[c.f].n}`;
  $('#cfgGo').href=c.go; $('#cfgGo').firstChild.textContent=c.go==='#product'?'View Eclipse details ':`View ${c.m} in the collection `; });
(function(){ const cfg=$('#cfg'), sp=$('#spinImg'), red=matchMedia('(prefers-reduced-motion: reduce)').matches; let speed=3,ang=0,last=performance.now(),vis=false,raf=0;
  if(matchMedia('(pointer:fine)').matches){ cfg.addEventListener('pointermove',e=>{ const b=cfg.getBoundingClientRect(), x=(e.clientX-b.left)/b.width, y=(e.clientY-b.top)/b.height;
    cfg.style.transform=`perspective(1100px) rotateY(${(x-.5)*7}deg) rotateX(${(.5-y)*6}deg)`; cfg.style.setProperty('--gx',x*100+'%'); cfg.style.setProperty('--gy',y*100+'%'); });
    cfg.addEventListener('pointerleave',()=>cfg.style.transform=''); }
  $('#spd').addEventListener('input',e=>{ speed=+e.target.value; $('#spdV').textContent=speed; });
  new IntersectionObserver(([e])=>{ vis=e.isIntersecting; if(vis&&!raf){ last=performance.now(); raf=requestAnimationFrame(tick); } }).observe(cfg);
  function tick(t){ raf=0; const dt=Math.min(.05,(t-last)/1000); last=t; ang+=dt*speed*(red?20:140); sp.style.transform=`rotate(${ang}deg)`; sp.style.filter=`blur(${red?0:Math.max(0,speed-2)*.6}px)`; if(vis) raf=requestAnimationFrame(tick); }
})();
$$('.tabs button').forEach(b=>b.addEventListener('click',()=>{ $$('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b)); $$('.tpanel').forEach(p=>p.hidden=p.dataset.panel!==b.dataset.tab); }));


/* ---- inspiration ---- */
const ROOMS=[{t:'Living Room',src:'img/room-living.webp',fb:'black',bg:'#e2d3bf'},{t:'Bedroom',src:'img/room-bedroom.webp',fb:'white',bg:'#ddd0c0'},{t:'Dining Room',src:'img/room-dining.webp',fb:'walnut',bg:'#e4d5c0'},{t:'Home Office',src:'img/room-office.webp',fb:'black',bg:'#d9cdbd'}];
$('#rooms').innerHTML=ROOMS.map((r,i)=>`<button class="room reveal" data-room="${i}">${slot(r.src,r.fb,r.bg,r.t+' with an Excellent Fans ceiling fan')}<span>${r.t}${arrow}</span></button>`).join('');
$('#rooms').addEventListener('click',e=>{ const b=e.target.closest('[data-room]'); if(!b) return; const r=ROOMS[+b.dataset.room];
  $('#lbImg').outerHTML=`<div class="ph" id="lbImg" style="aspect-ratio:16/10">${''}<img data-src="${r.src}" data-fb="${r.fb}" data-bg="${r.bg}" alt="${r.t}"></div>`; hydrate($('#lb')); $('#lbT').textContent=r.t; $('#lb').classList.add('on'); $('#lbClose').focus(); });
const closeLb=()=>$('#lb').classList.remove('on');
$('#lbClose').addEventListener('click',closeLb); $('#lbGo').addEventListener('click',closeLb); $('#lb').addEventListener('click',e=>{ if(e.target.id==='lb') closeLb(); });

/* ---- support ---- */
const SUP={
  warranty:{t:'Warranty Information',h:'<ul><li>Keep your purchase receipt and the warranty card supplied with your fan.</li><li>Warranty covers manufacturing defects under normal household use.</li><li>Contact your dealer or our support team to start a claim.</li></ul><p class="note">Add the official warranty period and terms here.</p>'},
  install:{t:'Installation Guide',h:'<ol><li>Switch off the power at the main breaker before you start.</li><li>Fix the ceiling hook or bracket securely to a load-bearing surface.</li><li>Assemble the downrod and canopy, then hang the motor.</li><li>Connect the wiring as shown in the manual and attach the blades.</li><li>Restore power and test each speed on the regulator.</li></ol><p class="note">For safety, we recommend installation by a qualified electrician.</p>'},
  care:{t:'Care & Maintenance',h:'<ul><li>Switch the fan off before cleaning.</li><li>Wipe the blades with a soft, slightly damp cloth every few weeks.</li><li>Avoid harsh chemicals on the finish and the gold ring.</li><li>If you notice a wobble, check that blade screws are tight.</li></ul>'},
  faq:{t:'FAQs',h:'<details class="q" open><summary>Which sweep size do I need?</summary><p>48″ suits most bedrooms and small rooms; 56″ suits living rooms and larger spaces.</p></details><details class="q"><summary>Where can I see the fans in person?</summary><p>Use Find a Dealer to locate an authorised showroom near you.</p></details><details class="q"><summary>Do you install the fan?</summary><p>Ask your dealer about installation; we recommend a qualified electrician.</p></details><details class="q"><summary>How do I become a dealer?</summary><p>Send us a message from the Contact page and choose "Become a dealer".</p></details>'},
};
function showSup(k){ $$('.scard').forEach(c=>c.setAttribute('aria-expanded',c.dataset.s===k)); $('#sbody').innerHTML=`<h3>${SUP[k].t}</h3>${SUP[k].h}`; }
$('#sgrid').addEventListener('click',e=>{ const b=e.target.closest('[data-s]'); if(b) showSup(b.dataset.s); }); showSup('warranty');

/* ---- dealers ---- */
const D=[
  {n:'Excellent Fans – Head Office',c:'Eid Gah Road, Faizabad, Gujrat 50700',tel:'0314 4557551',q:'Eid Gah Road, Faizabad, Gujrat 50700, Pakistan'},
];
let dSel=0;
function drawDealers(){
  const term=$('#dq').value.trim().toLowerCase();
  const L=D.map((d,i)=>({...d,i})).filter(d=>!term||(d.n+' '+d.c).toLowerCase().includes(term));
  $('#dCount').textContent=L.length?`${L.length} dealer${L.length>1?'s':''}${term?` matching “${$('#dq').value.trim()}”`:''}`:`No dealers found for “${$('#dq').value.trim()}” yet — call us on 0314 4557551.`;
  $('#dItems').innerHTML=L.map(d=>`<div class="dcard ${d.i===dSel?'on':''}" data-d="${d.i}"><div><b>${esc(d.n)}</b><small>${esc(d.c)}</small></div>
    <a class="tel" href="tel:${d.tel.replace(/\s/g,'')}"><svg viewBox="0 0 20 20" fill="none"><path d="M5 2h3l1.5 4-2 1.5a10 10 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15 15 0 0 1 3 4a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.6"/></svg>${d.tel}</a>
    <a class="vm" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.q||d.c)}" target="_blank" rel="noopener">View on Map →</a></div>`).join('');
  const d0=D[dSel]; if(d0){ const f=$('#map iframe'), u=`https://maps.google.com/maps?q=${encodeURIComponent(d0.q||d0.c)}&z=16&output=embed`; if(f&&f.getAttribute('src')!==u) f.setAttribute('src',u); }
}
document.addEventListener('click',e=>{ const t=e.target.closest('[data-d]'); if(t&&!e.target.closest('a')){ dSel=+t.dataset.d; drawDealers(); } });
$('#dForm').addEventListener('submit',e=>{ e.preventDefault(); drawDealers(); });
$('#dq').addEventListener('input',drawDealers); drawDealers();

/* ---- contact ---- */
$('#cForm').addEventListener('submit',e=>{ e.preventDefault(); const ok=$('#cOk'), n=$('#cn').value.trim(), em=$('#ce').value.trim(), m=$('#cm').value.trim();
  if(!n){ ok.className='ok err'; ok.textContent='Please enter your name.'; $('#cn').focus(); return; }
  if(!/^\S+@\S+\.\S+$/.test(em)){ ok.className='ok err'; ok.textContent='Please enter a valid email address.'; $('#ce').focus(); return; }
  if(!m){ ok.className='ok err'; ok.textContent='Please write a short message.'; $('#cm').focus(); return; }
  ok.className='ok'; ok.textContent=`Thank you, ${n.split(' ')[0]} — our team will get back to you shortly.`; e.target.reset(); });

/* ---- search ---- */
$('#sBtn').addEventListener('click',()=>{ const o=$('#sbar').classList.toggle('open'); $('#sBtn').setAttribute('aria-expanded',o); if(o) $('#q').focus(); });
$('#q').addEventListener('input',e=>{ q=e.target.value.trim().toLowerCase(); if(location.hash!=='#collection') location.hash='collection'; renderGrid(); });

/* ---- mobile nav ---- */
$('#burger').addEventListener('click',()=>{ $('#mnav').classList.add('open'); $('#burger').setAttribute('aria-expanded',true); });
const closeM=()=>{ $('#mnav').classList.remove('open'); $('#burger').setAttribute('aria-expanded',false); };
$('#mClose').addEventListener('click',closeM); $('#mnav').addEventListener('click',e=>{ if(e.target.tagName==='A') closeM(); });
addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeM(); closeLb(); } });

/* ---- images: real file if present, rendered 3D fan otherwise ---- */
function hydrate(root=document){
  root.querySelectorAll('img[data-src]:not([data-done])').forEach(img=>{
    img.dataset.done=1;
    img.onerror=()=>{ img.onerror=null; img.style.visibility='hidden'; };
    img.src=img.dataset.src;
  });
}
window.EF.hydrate=hydrate;
/* hero: real photo with 3D depth — mouse tilt, scroll push-in, floating dust in the light */
(function(){
  const box=$('#hero3d'), lay=$('#hlayer'), cv=$('#dust'), ctx=cv.getContext('2d');
  const red=matchMedia('(prefers-reduced-motion: reduce)').matches, fine=matchMedia('(pointer:fine)').matches;
  let tx=0,ty=0,x=0,y=0,raf=0,vis=true,W=0,H=0,P=[];
  const size=()=>{ const r=devicePixelRatio>1?2:1; W=cv.clientWidth; H=cv.clientHeight; cv.width=W*r; cv.height=H*r; ctx.setTransform(r,0,0,r,0,0);
    P=Array.from({length:Math.round(W*H/26000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.4,v:Math.random()*.18+.05,a:Math.random()*.5+.15,p:Math.random()*6.28})); };
  new ResizeObserver(size).observe(cv); size();
  if(fine) box.addEventListener('pointermove',e=>{ const b=box.getBoundingClientRect(); tx=(e.clientX-b.left)/b.width-.5; ty=(e.clientY-b.top)/b.height-.5; });
  box.addEventListener('pointerleave',()=>{ tx=0; ty=0; });
  new IntersectionObserver(([e])=>{ vis=e.isIntersecting; if(vis&&!raf) raf=requestAnimationFrame(tick); }).observe(box);
  function tick(t){ raf=0;
    x+=(tx-x)*.06; y+=(ty-y)*.06;
    const b=box.getBoundingClientRect(), p=Math.max(0,Math.min(1,-b.top/b.height));
    if(!red) lay.style.transform=`translate3d(${-x*22}px,${-y*14+p*60}px,0) rotateY(${x*2.2}deg) rotateX(${-y*1.6}deg) scale(${1.04+p*.08})`;
    ctx.clearRect(0,0,W,H);
    if(!red) for(const d of P){ d.y-=d.v; d.x+=Math.sin(t/2400+d.p)*.12; if(d.y<-4){ d.y=H+4; d.x=Math.random()*W; }
      const g=Math.max(0,1-Math.hypot(d.x/W-.7,d.y/H-.3)*1.8);
      ctx.globalAlpha=d.a*(.25+g); ctx.fillStyle='#ffe3b8'; ctx.beginPath(); ctx.arc(d.x+x*-30,d.y+y*-18,d.r,0,6.28); ctx.fill(); }
    if(vis) raf=requestAnimationFrame(tick); }
  raf=requestAnimationFrame(tick);
})();

/* ---- reveals ---- */
const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }),{rootMargin:'0px 0px -8% 0px'});
const watch=()=>$$('.page.on .reveal:not(.in)').forEach(el=>io.observe(el));

/* ---- router ---- */
const PAGES=$$('.page').map(p=>p.dataset.page);
function route(){
  let h=(location.hash||'#home').slice(1); if(h==='journey'){ h='about'; }
  if(!PAGES.includes(h)) h='home';
  $$('.page').forEach(p=>p.classList.toggle('on',p.dataset.page===h));
  $$('.nav a').forEach(a=>{ const t=a.getAttribute('href').slice(1); a.toggleAttribute('aria-current',t===h||(h==='product'&&t==='collection')||(h==='manufacturing'&&t==='about')||(h==='dealers'&&false)); if(a.hasAttribute('aria-current')) a.setAttribute('aria-current','page'); });
  document.title=({home:'Excellent Fans — Ceiling Fans for Modern Homes',collection:'Our Collection — Excellent Fans',product:'Eclipse Ceiling Fan — Excellent Fans',inspiration:'Inspiration — Excellent Fans',about:'About Us — Excellent Fans',manufacturing:'Manufacturing & Quality — Excellent Fans',support:'Support — Excellent Fans',dealers:'Find a Dealer — Excellent Fans',contact:'Contact Us — Excellent Fans'})[h];
  if(location.hash==='#journey'){ setTimeout(()=>document.getElementById('journey').scrollIntoView({behavior:'smooth'}),60); } else scrollTo({top:0,behavior:'instant'});
  if(h==='collection') renderGrid();
  hydrate($('.page.on')); watch();
}
$('#jBtn').addEventListener('click',e=>{ e.preventDefault(); document.getElementById('journey').scrollIntoView({behavior:'smooth'}); });
addEventListener('hashchange',route); route();
/* reviews slider: auto-advance, pauses on hover/focus/touch, stops with reduced motion */
(function(){ const tr=$('#rvTrack'); if(!tr) return; const cards=[...tr.children], dots=$('#rvDots'), red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const per=()=>{ const w=cards[0].getBoundingClientRect().width; return w>0?Math.max(1,Math.round(tr.clientWidth/w)):1; }, pages=()=>Math.max(1,cards.length-per()+1);
  let i=0,timer=0,paused=false;
  function drawDots(){ dots.innerHTML=Array.from({length:pages()},(_,k)=>`<button aria-label="Show review ${k+1}" aria-current="${k===i}" data-k="${k}"></button>`).join(''); }
  function go(k){ if(!tr.offsetParent) return; const n=pages(); i=(k+n)%n; tr.scrollTo({left:cards[i].offsetLeft-tr.offsetLeft-12}); $$('#rvDots button').forEach((d,j)=>d.setAttribute('aria-current',j===i)); }
  function play(){ clearInterval(timer); if(!red) timer=setInterval(()=>{ if(!paused&&!document.hidden&&tr.offsetParent) go(i+1); },4500); }
  $('#rvNext').onclick=()=>{go(i+1);play();}; $('#rvPrev').onclick=()=>{go(i-1);play();};
  dots.onclick=e=>{ const b=e.target.closest('[data-k]'); if(b){go(+b.dataset.k);play();} };
  ['mouseenter','focusin','touchstart'].forEach(ev=>tr.addEventListener(ev,()=>paused=true,{passive:true}));
  ['mouseleave','focusout','touchend'].forEach(ev=>tr.addEventListener(ev,()=>paused=false,{passive:true}));
  let st; tr.addEventListener('scroll',()=>{ clearTimeout(st); st=setTimeout(()=>{ const x=tr.scrollLeft; let best=0; cards.forEach((c,j)=>{ if(Math.abs(c.offsetLeft-tr.offsetLeft-x)<Math.abs(cards[best].offsetLeft-tr.offsetLeft-x)) best=j; }); i=Math.min(best,pages()-1); $$('#rvDots button').forEach((d,j)=>d.setAttribute('aria-current',j===i)); },120); },{passive:true});
  addEventListener('resize',()=>{ drawDots(); go(Math.min(i,pages()-1)); }); drawDots(); play();
})();

document.addEventListener('click',e=>{ const a=e.target.closest('[data-sup]'); if(a) setTimeout(()=>showSup(a.dataset.sup),0); });
}

/* ---- WhatsApp demo chatbot ---- */
(function(){
  const NUM='923144557551', WAP='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';
  const box=document.getElementById('waBox'), fab=document.getElementById('waFab'), body=document.getElementById('waBody'), tip=document.getElementById('waTip');
  const waLink=t=>'https://wa.me/'+NUM+'?text='+encodeURIComponent(t||'Hi Excellent Fans, I would like to know more about your ceiling fans.');
  const now=()=>new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
  const CHIPS=['View fans','Find a dealer','Prices','Warranty','Contact us'];
  let started=false;
  const R={
    hi:{t:'Assalam o Alaikum! 👋 Welcome to Excellent Fans.\nHow can we help you today?',c:CHIPS},
    fans:{t:'Here are our ceiling fans:\n\n• Classic range: Ivory · Gold Trim, Ivory · Silver Ring, Ivory · Wood Grille\n• Designer range: Eclipse, Aero, Vivo, Orion, Luxe, Breeze\n\n<a href="#collection" data-close>See the full collection →</a>',c:['Prices','Find a dealer']},
    dealer:{t:'Our head office:\n📍 Eid Gah Road, Faizabad, Gujrat 50700\n📞 0314 4557551\n\n<a href="#dealers" data-close>Open the dealer map →</a>',c:['Contact us','View fans']},
    price:{t:'Prices depend on the model, size and finish. Send us the fan you like on WhatsApp and our team will share the latest price.',wa:'Hi Excellent Fans, please share the latest prices of your ceiling fans.',c:['View fans']},
    warranty:{t:'Warranty, installation and care details are on our Support page.\n\n<a href="#support" data-close>Open Support →</a>',c:['Contact us']},
    contact:{t:'You can reach us any time:\n📞 0314 4557551\n📍 Eid Gah Road, Faizabad, Gujrat 50700\n\nTap below to chat with our team on WhatsApp.',wa:'',c:['Find a dealer']},
    thanks:{t:'You are welcome! 😊 Anything else we can help with?',c:CHIPS},
    other:{t:'Thanks for your message! Our team will answer this on WhatsApp.',wa:null,c:CHIPS}
  };
  function pick(q){ q=q.toLowerCase();
    if(/(^|\b)(hi|hello|hey|salam|aoa|assalam)/.test(q)) return 'hi';
    if(/price|rate|cost|kitn|qeemat|qimat|rs\b|pkr/.test(q)) return 'price';
    if(/dealer|shop|store|address|location|kahan|where|map/.test(q)) return 'dealer';
    if(/warrant|guarantee|install|repair|service|care/.test(q)) return 'warranty';
    if(/contact|phone|number|call|whatsapp|talk/.test(q)) return 'contact';
    if(/fan|pankh|model|collection|eclipse|aero|vivo|orion|luxe|breeze|ivory|classic|view/.test(q)) return 'fans';
    if(/thank|shukri|thx/.test(q)) return 'thanks';
    return 'other'; }
  function add(html,who){ const m=document.createElement('div'); m.className='wa-m '+who; m.innerHTML=html+'<time>'+now()+'</time>'; body.appendChild(m); body.scrollTop=body.scrollHeight; }
  function chips(list){ const w=document.createElement('div'); w.className='wa-chips'; list.forEach(c=>{ const b=document.createElement('button'); b.type='button'; b.textContent=c; b.onclick=()=>{ w.remove(); send(c); }; w.appendChild(b); }); body.appendChild(w); body.scrollTop=body.scrollHeight; }
  function cta(text){ const a=document.createElement('a'); a.className='wa-cta'; a.href=waLink(text); a.target='_blank'; a.rel='noopener'; a.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><path d="'+WAP+'"/></svg>Continue on WhatsApp'; body.appendChild(a); body.scrollTop=body.scrollHeight; }
  function reply(key,q){ const r=R[key]; const t=document.createElement('div'); t.className='wa-typing'; t.innerHTML='<i></i><i></i><i></i>'; body.appendChild(t); body.scrollTop=body.scrollHeight;
    document.getElementById('waStatus').textContent='typing…';
    setTimeout(()=>{ t.remove(); document.getElementById('waStatus').textContent='online · usually replies instantly'; add(r.t,'bot');
      if('wa' in r) cta(r.wa===null?'Hi Excellent Fans, '+q:r.wa); if(r.c) chips(r.c); }, matchMedia('(prefers-reduced-motion: reduce)').matches?200:900); }
  function esc(s){ return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function send(q){ q=q.trim(); if(!q) return; body.querySelectorAll('.wa-chips').forEach(c=>c.remove()); add(esc(q),'me'); reply(pick(q),q); }
  function open(o){ box.hidden=!o; fab.setAttribute('aria-expanded',o); tip.classList.add('hide'); document.getElementById('waBadge').style.display='none';
    if(o&&!started){ started=true; reply('hi',''); } if(o) setTimeout(()=>document.getElementById('waText').focus({preventScroll:true}),300); }
  fab.onclick=()=>open(box.hidden); document.getElementById('waClose').onclick=()=>open(false);
  document.getElementById('waForm').onsubmit=e=>{ e.preventDefault(); const i=document.getElementById('waText'); send(i.value); i.value=''; };
  body.addEventListener('click',e=>{ if(e.target.closest('[data-close]')) open(false); });
  addEventListener('keydown',e=>{ if(e.key==='Escape'&&!box.hidden) open(false); });
  setTimeout(()=>tip.classList.add('hide'),9000);
})();
