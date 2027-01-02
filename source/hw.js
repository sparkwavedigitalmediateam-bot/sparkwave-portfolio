/* ---------- Section: Our Highlighted Works (front-facing rotating film-reel installation, CSS 3D). Content comes from SHOWCASE.highlightedWorks ----------
   Entry fields: id, title (or name), poster (or image / artwork), category, associatedName (optional), description (optional).
   Every poster appears exactly once. The track keeps a fixed number of slots and feeds posters through them, so any number of projects works. */
(function(){
const root=document.getElementById('highlights');if(!root)return;
const stage=root.querySelector('.hw-stage');if(!stage)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const seen=new Set(),seenId=new Set();
const items=(SHOWCASE.highlightedWorks||[]).map((w,i)=>({id:w.id||('w'+i),name:w.title||w.name||'',img:w.poster||w.image||w.artwork||'',cat:w.category||'',who:w.associatedName||'',desc:w.description||''})).filter(it=>{if(!it.img||seen.has(it.img)||seenId.has(it.id))return false;seen.add(it.img);seenId.add(it.id);return true});
const n=items.length,reduce=typeof R!=='undefined'&&R,D=Math.PI/180,SPD=.16,TAU=2*Math.PI;
let PW,M,step,cells=[],phi=0,kick=0,rate=1,target=1,last=0,vis=false,raf=0,hov=-1,t0=0,drag=null,moved=0,holdT=0,SH=0,curCap=-2,lastW=0;
let track,logo,cap,beam,AR=16/9;
const lerp=(a,b,t)=>a+(b-a)*t;
/* scale / vertical lift by distance from the centre, interpolated from a table (degrees from centre) */
const TB=[[0,1],[30,.66],[60,.44],[90,.3],[180,.2]];
function sOf(a){a=Math.abs(a);for(let i=1;i<TB.length;i++)if(a<=TB[i][0]){const k=(a-TB[i-1][0])/(TB[i][0]-TB[i-1][0]);return lerp(TB[i-1][1],TB[i][1],k)}return TB[TB.length-1][1]}
const logoLayer=(i,k)=>`<svg viewBox="400 430 280 460" aria-hidden="true" style="transform:translateZ(${(i-(k-1)/2)*2.2}px);filter:${i===k-1?'drop-shadow(0 0 10px rgba(0,228,237,.8)) drop-shadow(0 0 28px rgba(0,124,232,.55))':'brightness('+(.28+.5*i/(k-1)).toFixed(2)+')'}"><use href="#swlogo" x="400" y="430" width="280" height="460"/></svg>`;
function build(){
 const W=stage.clientWidth||innerWidth;lastW=W;
 AR=n>0?.8:16/9;PW=Math.round(AR<1?(W<700?Math.min(280,W*.7):Math.min(380,W*.36)):(W<700?Math.min(330,W*.72):Math.min(520,W*.37)));
 M=n===0?12:(n>=12?12:Math.max(1,n));step=n>=12||n===0?30:(n<=1?120:Math.max(30,Math.min(120,360/n)));
 const bh=Math.round(PW*.07),PH=Math.round(PW/AR),CH=PH+2*bh;SH=Math.round(PW*.62+CH+PW*.4);
 stage.style.height=SH+'px';
 stage.innerHTML=`<div class="fr-beam"></div><div class="fr-floor"></div><div class="fr-view" style="perspective:${PW*3}px;perspective-origin:50% ${Math.round(PW*.97)}px"><div class="fr-logo"></div><div class="fr-track"></div></div><button class="fr-arr fr-p" type="button" aria-label="Previous project">&lsaquo;</button><button class="fr-arr fr-n" type="button" aria-label="Next project">&rsaquo;</button><div class="fr-cap" aria-live="polite"></div>`;
 track=stage.querySelector('.fr-track');logo=stage.querySelector('.fr-logo');cap=stage.querySelector('.fr-cap');beam=stage.querySelector('.fr-beam');
 const cy=Math.round(PW*.62+CH/2);
 track.style.cssText=`left:50%;top:${cy}px`;
 const lh=Math.round(PW*.36),lw=Math.round(lh*280/460),K=11;logo.style.cssText=`left:50%;top:${Math.round(PW*.3)}px`;
 logo.innerHTML=`<div class="fr-lg" style="width:${lw}px;height:${lh}px;margin:${-lh/2}px 0 0 ${-lw/2}px">${Array.from({length:K},(_,i)=>logoLayer(i,K)).join('')}</div>`;
 beam.style.cssText=`left:50%;width:${PW*1.5}px;margin-left:${-PW*.75}px;height:${SH*.9}px`;
 const sp=stage.querySelector('.fr-floor');sp.style.cssText=`height:${Math.round(PW*.45)}px`;
 let h='';
 for(let i=0;i<M;i++)h+=`<div class="fr-cell" data-i="${i}" style="width:${PW}px;height:${CH}px;margin:${-CH/2}px 0 0 ${-PW/2}px;--bh:${bh}px;--pp:${(PW/22).toFixed(2)}px"><div class="fr-base"></div><div class="fr-pic" style="left:0;top:${bh}px;width:${PW}px;height:${PH}px"><img alt="" draggable="false" decoding="async"><div class="fr-ph"><svg viewBox="400 430 280 460" aria-hidden="true"><use href="#swlogo" x="400" y="430" width="280" height="460"/></svg></div><div class="fr-shade"></div></div></div>`;
 track.innerHTML=h;
 cells=[...track.children].map(el=>{const img=el.querySelector('img');const c={el,pic:el.querySelector('.fr-pic'),img,shade:el.querySelector('.fr-shade'),idx:-2,hv:0};
  img.addEventListener('load',()=>{img.style.opacity=1});img.addEventListener('error',()=>{c.pic.classList.add('empty');img.removeAttribute('src');img.style.opacity=0});return c});
 stage.querySelector('.fr-p').onclick=()=>{kick-=1;pause();later()};stage.querySelector('.fr-n').onclick=()=>{kick+=1;pause();later()};
 if(n<2)stage.querySelectorAll('.fr-arr').forEach(b=>b.hidden=true);
 curCap=-2;paint(0);
}
function setCell(c,idx){if(idx===c.idx)return;c.idx=idx;if(idx<0){c.pic.classList.add('empty');c.img.style.opacity=0;c.img.removeAttribute('src');c.el.removeAttribute('role');c.el.removeAttribute('aria-label');c.el.tabIndex=-1;return}
 const it=items[idx];c.pic.classList.remove('empty');c.img.style.opacity=0;c.img.alt=it.name||'Project poster';c.img.src=it.img;c.el.setAttribute('role','button');c.el.setAttribute('aria-label',(it.name||'Open poster')+(it.cat?', '+it.cat:''));c.el.tabIndex=0}
function paint(dt){
 let best=-1,bestA=1e9;
 const pf=Math.floor(phi),pq=phi-pf,pe=reduce||n<2?phi:pf+(pq<.5?4*pq*pq*pq:1-Math.pow(-2*pq+2,3)/2); /* ease: each poster settles in the centre */
 for(let i=0;i<M;i++){const c=cells[i];if(!c)continue;
  const t=i-pe+M/2,cw=Math.floor(t/M),pos=t-cw*M-M/2;
  /* ang: degrees from the centre, positive = right of centre; posters travel left to right */
  const ang=n===1?0:-pos*step;
  const idx=n===0?-1:(n>M?(((i-cw*M)%n)+n)%n:i);setCell(c,idx);
  const a=Math.abs(ang);if(a<bestA){bestA=a;best=i}
  const s0=sOf(ang),ca=Math.cos(ang*D),sa=Math.sin(ang*D);
  const z=-(1-ca)*PW*.3+c.hv*PW*.1,fz=(PW*3-z)/(PW*3);
  const x=PW*1.52*sa*fz,y=-(1-ca)*PW*.05;
  const sc=s0*fz*(1+c.hv*.05);
  c.hv+=((hov===i&&idx>=0&&a<85?1:0)-c.hv)*Math.min(1,dt*9);
  c.shade.style.opacity=(Math.min(1,a/90)*.6*(1-c.hv)).toFixed(3);
  const op=a<80?1:Math.max(0,1-(a-80)/20);
  c.el.style.opacity=op.toFixed(3);c.el.style.visibility=op<=0.01?'hidden':'visible';
  c.el.style.pointerEvents=a>82?'none':'auto';
  c.el.style.zIndex=String(100-Math.round(a));
  c.el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) scale(${sc.toFixed(4)}) rotateY(${(-ang*.1).toFixed(2)}deg)`;
  {let g=idx>=0?Math.max(0,1-a/(step*.85)):0;g=g*g*(3-2*g);c.el.style.setProperty('--g',g.toFixed(3))}
  c.el.classList.toggle('on',a<step/2+.01&&idx>=0);c.el.classList.toggle('hov',c.hv>.5)}
 /* caption = centre poster */
 const cc=best>=0?cells[best]:null,ci=cc&&cc.idx>=0&&bestA<step/2+.01?cc.idx:-1;
 if(ci!==curCap){curCap=ci;if(ci<0)cap.classList.remove('on');else{const it=items[ci];cap.innerHTML=(it.name||it.cat)?`<b>${esc(it.name)}</b><span>${esc(it.cat)}${it.who?(it.cat?' · ':'')+esc(it.who):''}</span>`:'';cap.classList.toggle('on',!!(it.name||it.cat))}}
 logo.firstChild.style.transform=`translateY(${(Math.sin(t0*.9)*PW*.02).toFixed(2)}px) rotateY(${(Math.sin(t0*.5)*(reduce?0:24)).toFixed(2)}deg)`}
function loop(now){raf=0;if(!vis||document.hidden)return;const dt=Math.min(.1,(now-last)/1000||0);last=now;rate+=(target-rate)*Math.min(1,dt*4);if(Math.abs(target-rate)<.002)rate=target;
 if(kick){const d=kick*Math.min(1,dt*4.5);phi+=d;kick-=d;if(Math.abs(kick)<.002){phi+=kick;kick=0}}
 if(!drag&&!reduce&&n>1)phi+=dt*SPD*rate;t0+=dt;paint(dt);raf=requestAnimationFrame(loop)}
function start(){if(!raf&&vis){last=(typeof performance!=="undefined"?performance.now():0);raf=requestAnimationFrame(loop)}}
const pause=()=>{clearTimeout(holdT);target=0},go=()=>{target=1;hov=-1},later=()=>{clearTimeout(holdT);holdT=setTimeout(go,2200)};
stage.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pause()});
stage.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')go()});
stage.addEventListener('pointerover',e=>{const c=e.target.closest&&e.target.closest('.fr-cell');if(c)hov=+c.dataset.i});
stage.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.fr-cell');if(c&&!(e.relatedTarget&&c.contains(e.relatedTarget)))hov=-1});
stage.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.fr-arr'))return;drag={x:e.clientX,p:phi,id:e.pointerId};moved=0;pause()});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;moved=Math.max(moved,Math.abs(dx));if(moved>6)phi=drag.p-dx/(PW*.55)});
const endDrag=e=>{if(!drag)return;drag=null;if(e.pointerType!=='mouse')later()};
addEventListener('pointerup',endDrag);addEventListener('pointercancel',endDrag);
/* lightbox: original poster, title and category, previous/next */
const lb=root.querySelector('.hw-lb'),lbi=lb.querySelector('img'),lbt=lb.querySelector('.hw-lt');let cur=0,opener=null;
const show=i=>{cur=((i%n)+n)%n;const it=items[cur];lbi.classList.remove('in');lbi.src=it.img;lbi.alt=it.name||'Project poster';lbt.innerHTML=(it.name||it.cat||it.desc)?`${it.name?`<b>${esc(it.name)}</b>`:''}<span>${esc(it.cat)}${it.who?(it.cat?' · ':'')+esc(it.who):''}</span>${it.desc?`<p>${esc(it.desc)}</p>`:''}`:'';lbi.onload=()=>lbi.classList.add('in');if(lbi.complete)lbi.classList.add('in')};
function open(i){if(i<0||!items[i])return;opener=document.activeElement;show(i);lb.hidden=false;requestAnimationFrame(()=>lb.classList.add('open'));document.body.style.overflow='hidden';lb.querySelector('.hw-x').focus();lb.querySelectorAll('.hw-lp,.hw-ln').forEach(b=>b.hidden=n<2)}
function close(){lb.classList.remove('open');document.body.style.overflow='';setTimeout(()=>{lb.hidden=true;lbi.removeAttribute('src')},320);if(opener&&opener.focus)opener.focus()}
stage.addEventListener('click',e=>{if(moved>6){moved=0;return}const c=e.target.closest&&e.target.closest('.fr-cell');if(!c)return;const cell=cells[+c.dataset.i];if(cell&&cell.idx>=0)open(cell.idx)});
stage.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const c=e.target.closest&&e.target.closest('.fr-cell');if(!c)return;e.preventDefault();const cell=cells[+c.dataset.i];if(cell&&cell.idx>=0)open(cell.idx)});
lb.querySelector('.hw-x').onclick=close;lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('hw-box'))close()});
lb.querySelector('.hw-lp').onclick=()=>show(cur-1);lb.querySelector('.hw-ln').onclick=()=>show(cur+1);
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1)});
build();
if('IntersectionObserver' in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)start()},{threshold:.02}).observe(stage);else{vis=true;start()}
document.addEventListener('visibilitychange',start);
const rs=()=>{const W=stage.clientWidth||innerWidth;if(Math.abs(W-lastW)>2){const k=phi;build();phi=k}};
/* build() resizes the observed stage (its height), so rebuild after the observer callback returns (next frame): this removes the ResizeObserver feedback loop without dropping the observer */
if('ResizeObserver' in window){let raf=0;new ResizeObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;rs()})}).observe(stage)}else addEventListener('resize',rs);
})();
