/* ---------- Section: Brands We've Worked With (digital LED wall). Content comes from SHOWCASE.brands ---------- */
(function(){
const root=document.getElementById('brands');if(!root)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
/* unique, usable entries only (by id and by logo file), original order kept */
const seenB=new Set(),BR=SHOWCASE.brands.filter(b=>b&&b.logo&&!seenB.has(b.id)&&!seenB.has('l:'+b.logo)&&seenB.add(b.id)&&seenB.add('l:'+b.logo));
const real=BR.length>0;
const items=real?BR:Array.from({length:15},(_,i)=>({id:'ph-'+i,ph:1,name:'Brand name',category:'Category'}));
const stage=root.querySelector('.bw-stage'),wall=root.querySelector('#bwWall');
const logo=it=>it.ph?`<div class="bw-ph"><i></i>Logo to be added</div>`:(it.logo?`<img src="${esc(it.logo)}" alt="${esc(it.name)} logo" draggable="false" decoding="async">`:`<div class="bw-ph"><i></i>Logo to be added</div>`);
const tile=it=>it.empty?'<div class="bw-tile empty" aria-hidden="true"></div>':`<div class="bw-tile${it.ph?' ph':''}" data-id="${esc(it.id)}">${logo(it)}<div class="bw-info"><b>${esc(it.name)}</b><span>${esc(it.category)}</span></div></div>`;
const STEP=2.6,STAG=.42,EASE=.42;let cols=[],pitch=0,gap=14,clock=0,rate=1,target=1,last=0,vis=false,raf=0,rows=3,holdT=0;
const sm=x=>x*x*(3-2*x);
function build(){
 const base0=innerWidth>=980?5:innerWidth>=620?4:3,n=items.length,nC=real?Math.max(1,Math.min(base0,n)):base0;wall.innerHTML='';cols=[];
 /* Dynamic sequence: cycle 1 = every logo exactly once (in collection order, dealt across the columns); later cycles re-use the same logos in a rotated order so scrolling stays continuous. Nothing is hand-placed, so any number of brands just works. */
 const mid=Math.floor(nC/2);let lists;
 if(real){
  let sft=Math.max(1,Math.floor(n/2));while(n>1&&sft%nC===0)sft++;
  const K=Math.max(2,Math.ceil(4*nC/n)),G=[];
  for(let k=0;k<K;k++)for(let j=0;j<n;j++)G.push(items[(j+k*sft)%n]);
  lists=Array.from({length:nC},(_,c)=>G.filter((_,g)=>g%nC===c));
 }else{lists=Array.from({length:nC},(_,c)=>{const a=items.filter((_,i)=>i%nC===c);return a.length>=6?a:a.concat(a,a).slice(0,Math.max(6,a.length))})}
 for(let c=0;c<nC;c++){
  const base=lists[c];
  const col=document.createElement('div');col.className='bw-col';const strip=document.createElement('div');strip.className='bw-strip';strip.innerHTML=base.map(tile).join('')+base.map(tile).join('');col.appendChild(strip);wall.appendChild(col);
  const k=c-(nC-1)/2;col.style.transform=`translate3d(0,0,${(Math.abs(k)*34).toFixed(0)}px) rotateY(${(-k*11).toFixed(1)}deg)`;
  cols.push({col,strip,L:base.length,c});
 }
 const midc=cols[mid];const lit=document.createElement('div');lit.className='bw-lit';midc.col.appendChild(lit);midc.lit=lit;
 requestAnimationFrame(measure);
}
function measure(){const t=cols[0].strip.firstElementChild;if(!t)return;gap=parseFloat(getComputedStyle(cols[0].strip).rowGap)||14;pitch=t.offsetHeight+gap;
 cols.forEach(o=>{o.col.style.height=(rows*pitch-gap)+'px';if(o.lit){o.lit.style.top=pitch+'px';o.lit.style.height=(pitch-gap)+'px'}});paint()}
function paint(){if(!pitch)return;cols.forEach(o=>{const u=(clock-o.c*STAG)/STEP,k=Math.floor(u),f=u-k,e=sm(Math.min(1,Math.max(0,f/EASE)));let y=((k+e)*pitch)%(o.L*pitch);if(y<0)y+=o.L*pitch;o.strip.style.transform=`translate3d(0,${(-y).toFixed(2)}px,0)`})}
function loop(now){raf=0;if(!vis||document.hidden)return;const dt=Math.min(.1,(now-last)/1000||0);last=now;rate+=(target-rate)*Math.min(1,dt*5);if(Math.abs(target-rate)<.002)rate=target;clock+=dt*rate;paint();raf=requestAnimationFrame(loop)}
function kick(){if(!raf&&vis&&!reduce){last=performance.now();raf=requestAnimationFrame(loop)}}
const reduce=typeof R!=='undefined'&&R;
if('IntersectionObserver' in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()},{threshold:.05}).observe(stage);else{vis=true}
document.addEventListener('visibilitychange',kick);
/* hover pauses only the wall (smooth ease to a stop); leaving resumes from the same position */
const pause=()=>{clearTimeout(holdT);target=0},go=()=>{target=1;stage.classList.remove('hold');stage.querySelectorAll('.sel').forEach(t=>t.classList.remove('sel'))};
stage.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){pause();stage.classList.add('hold')}});
stage.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')go()});
stage.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){pause();stage.classList.add('hold')}});
const later=()=>{clearTimeout(holdT);holdT=setTimeout(go,3000)};stage.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')later()});stage.addEventListener('pointercancel',later);
stage.addEventListener('click',e=>{const t=e.target.closest('.bw-tile');if(!t||t.classList.contains('empty'))return;stage.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));void t.offsetWidth;t.classList.add('sel')});
/* View all brands: expanded gallery, same visual identity */
const modal=root.querySelector('#bwModal'),grid=modal.querySelector('.bw-grid'),openB=root.querySelector('#bwAll');let opener=null;
grid.innerHTML=items.map(it=>`<div class="bw-tile big${it.ph?' ph':''}">${logo(it)}<div class="bw-cap"><b>${esc(it.name)}</b><span>${esc(it.category)}</span></div></div>`).join('');
grid.querySelectorAll('img').forEach(im=>im.addEventListener('error',()=>{const d=document.createElement('div');d.className='bw-ph';d.innerHTML='<i></i>Logo unavailable';im.replaceWith(d)}));
wall.querySelectorAll('img').forEach(im=>im.addEventListener('error',()=>{const d=document.createElement('div');d.className='bw-ph';d.innerHTML='<i></i>Logo unavailable';im.replaceWith(d)}));
function open(){opener=document.activeElement;modal.hidden=false;requestAnimationFrame(()=>modal.classList.add('open'));document.body.style.overflow='hidden';modal.querySelector('.bw-x').focus()}
function close(){modal.classList.remove('open');document.body.style.overflow='';setTimeout(()=>{modal.hidden=true},300);if(opener)opener.focus()}
openB.onclick=open;modal.querySelector('.bw-x').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close()});
build();let rw=innerWidth;addEventListener('resize',()=>{if(Math.abs(innerWidth-rw)>40){rw=innerWidth;build()}else measure()});
})();
