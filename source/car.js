/* ---------- Shared 3D carousel: one component, three sections (content comes from SHOWCASE) ---------- */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const media=(src,alt)=>src?`<img src="${esc(src)}" alt="${esc(alt)}" draggable="false" loading="lazy">`:`<div class="car-miss">Image to be added</div>`;
const KINDS={
 brands:{ph:['Brand name','Industry / category'],
  card:it=>`<div class="car-face"><div class="bl">${media(it.logo,it.name+' logo')}</div><div class="bt"><h3>${esc(it.name)}</h3><p>${esc(it.category)}</p></div></div>`,
  label:it=>it.name},
 people:{ph:['Full name','Designation'],
  card:it=>`<div class="car-face">${media(it.photograph,it.name||'Voice we have helped amplify')}${it.name||it.designation?`<div class="cap"><h3>${esc(it.name)}</h3><p>${esc(it.designation)}</p></div>`:''}</div>`,
  label:it=>it.name},
 highlightedWorks:{ph:['Campaign title','Category'],
  card:it=>`<div class="car-face">${media(it.artwork,it.title)}<div class="cap"><p style="margin:0 0 .3rem">${esc(it.category)}</p><h3>${esc(it.title)}</h3>${it.associatedName?`<small>${esc(it.associatedName)}</small>`:''}</div></div>`,
  label:it=>it.title}
};
function ph(kind,i){const k=KINDS[kind];return{id:'ph-'+i,placeholder:true,_card:`<div class="car-face"><div class="car-miss" style="position:absolute;inset:0">${kind==='brands'?'Logo':kind==='people'?'Photograph':'Artwork'}<br>to be added</div><div class="cap"><h3>${k.ph[0]}</h3><p>${k.ph[1]}</p></div></div>`}}
function build(root){
 const kind=root.dataset.car,K=KINDS[kind];let list=(window.SHOWCASE_DATA||{})[kind]||[];
 const isPh=!list.length;if(isPh)list=[0,1,2,3,4].map(i=>ph(kind,i));
 const n=list.length,loop=n>=3;let act=0,busy=0;
 root.innerHTML=`<div class="car-stage" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${esc(kind)}"><div class="car-floor"></div><div class="car-track"></div></div><button class="car-btn p" aria-label="Previous">&#8249;</button><button class="car-btn n" aria-label="Next">&#8250;</button><div class="car-dots" role="tablist"></div>`;
 const stage=root.querySelector('.car-stage'),track=root.querySelector('.car-track'),dotsEl=root.querySelector('.car-dots');
 track.innerHTML=list.map((it,i)=>`<div class="car-card" data-i="${i}" role="group" aria-label="${i+1} of ${n}">${it._card||K.card(it)}</div>`).join('');
 const cards=[...track.children];
 cards.forEach(c=>c.querySelectorAll('img').forEach(im=>im.addEventListener('error',()=>{const d=document.createElement('div');d.className='car-miss';d.textContent='Image unavailable';im.replaceWith(d)})));
 const off=i=>{let d=i-act;if(loop)d=((d+n/2)%n+n)%n-n/2;return d};
 function layout(){const W=cards[0].offsetWidth;cards.forEach((c,i)=>{const d=off(i),a=Math.abs(d),sg=Math.sign(d)||0;
  const x=sg*(a?W*(.34+.74*a+.12):0)+0,z=-a*W*.36,rot=-sg*(Math.min(a,1)*20+Math.max(0,Math.min(a-1,2))*7),s=a<.5?1.16:Math.max(.68,1-a*.1);
  c.style.transform=`translate3d(${x.toFixed(1)}px,${a<.5?0:a*5}px,${z.toFixed(1)}px) rotateY(${rot.toFixed(1)}deg) scale(${s.toFixed(3)})`;
  c.style.opacity=a<=2.01?1:a<=3.01?.5:0;c.style.zIndex=String(100-Math.round(a*10));c.style.pointerEvents=a>3.01?'none':'auto';
  c.classList.toggle('on',a<.5);c.setAttribute('aria-hidden',a>3.01?'true':'false')});
  dots()}
 function dots(){let idx=[...Array(n).keys()],max=9;if(n>max){const s=Math.max(0,Math.min(n-max,act-4));idx=idx.slice(s,s+max)}
  dotsEl.innerHTML=idx.map(i=>`<button role="tab" aria-label="Go to ${i+1} of ${n}" aria-selected="${i===act}" data-i="${i}" class="${i===act?'on':(n>max&&(i===idx[0]||i===idx[idx.length-1])?'sm':'')}"></button>`).join('')}
 function go(i){if(n<2)return;act=loop?((i%n)+n)%n:Math.max(0,Math.min(n-1,i));layout()}
 root.querySelector('.p').onclick=()=>go(act-1);root.querySelector('.n').onclick=()=>go(act+1);
 dotsEl.onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};
 stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){go(act-1);e.preventDefault()}else if(e.key==='ArrowRight'){go(act+1);e.preventDefault()}});
 /* pointer: mouse drag and touch swipe; vertical gestures stay with the page (touch-action:pan-y) */
 let sx=0,sy=0,down=false,moved=false;
 stage.addEventListener('pointerdown',e=>{if(e.button>0)return;down=true;moved=false;sx=e.clientX;sy=e.clientY});
 stage.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){moved=true;stage.classList.add('drag');if(e.pointerType==='mouse')try{stage.setPointerCapture(e.pointerId)}catch(_){}}});
 const end=e=>{if(!down)return;down=false;stage.classList.remove('drag');const dx=e.clientX-sx;if(moved&&Math.abs(dx)>40)go(act+(dx<0?1:-1))};
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',()=>{down=false;stage.classList.remove('drag')});
 track.addEventListener('click',e=>{if(moved){moved=false;return}const c=e.target.closest('.car-card');if(c&&+c.dataset.i!==act)go(+c.dataset.i)});
 if(n<2){root.querySelectorAll('.car-btn').forEach(b=>b.hidden=true)}
 layout();if('ResizeObserver' in window)new ResizeObserver(layout).observe(stage);else addEventListener('resize',layout);

 /* auto-advance (People only): runs while visible, pauses on hover/touch, resumes from the current card */
 if(root.hasAttribute('data-auto')&&loop){let hold=false,vis=false,rt=0;const reduce=typeof R!=='undefined'&&R;
  const pause=()=>{clearTimeout(rt);hold=true;root.classList.add('hold')},resume=()=>{hold=false;root.classList.remove('hold')};
  root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pause()});root.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')resume()});
  root.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')pause()});const later=e=>{if(e.pointerType!=='mouse'){clearTimeout(rt);rt=setTimeout(resume,2200)}};root.addEventListener('pointerup',later);root.addEventListener('pointercancel',later);
  if('IntersectionObserver' in window)new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(root);else vis=true;
  if(!reduce)setInterval(()=>{if(!hold&&vis&&!document.hidden&&!busy)go(act+1)},3200)}
 root._go=go;
}
window.SHOWCASE_DATA=SHOWCASE;
document.querySelectorAll('.car[data-car]').forEach(build);
})();
