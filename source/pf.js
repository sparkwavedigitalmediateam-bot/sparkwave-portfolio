
/* ===== PORTFOLIO GRID: filters, cards, Load more, video modal. Data: SHOWCASE.portfolio (sc-data.js) ===== */
(()=>{
const grid=$('#pgrid'),fil=$('#filters'),more=$('#pmore'),mbtn=$('#pmorebtn'),modal=$('#modal'),box=$('#mbox');
if(!grid||!fil||typeof SHOWCASE==='undefined'||!SHOWCASE.portfolio)return;
const ALL=SHOWCASE.portfolio.filter(p=>p&&p.title&&(p.video||p.website)),CATS=SHOWCASE.portfolioCategories||[],PAGE=12;
let cat='All',shown=PAGE;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ytId=u=>{const m=/(?:youtu\.be\/|\/shorts\/|[?&]v=|\/embed\/)([\w-]{6,})/.exec(u||'');return m?m[1]:''};
const isShort=u=>/\/shorts\//.test(u||'');
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}};
fil.innerHTML=['All',...CATS].map((c,i)=>`<button class="chip${i?'':' on'}" data-c="${esc(c)}" type="button">${esc(c)}</button>`).join('');
const list=()=>cat==='All'?ALL:ALL.filter(p=>p.category===cat);
const card=p=>{
 if(p.website){const h=host(p.website);return `<button class="pcard" type="button" data-c="${esc(p.category)}" data-site="${esc(p.website)}" aria-label="${esc(p.title)}: open ${esc(h)} in a new tab"><div class="pth web"><div class="pweb"><i></i><i></i><i></i><b>${esc(h)}<em>Visit website</em></b></div></div><div class="tx"><small>${esc(p.category)}</small><h3>${esc(p.title)}</h3></div></button>`}
 const sv=isShort(p.video);
 return `<button class="pcard" type="button" data-c="${esc(p.category)}" data-v="${esc(ytId(p.video))}" data-s="${sv?1:0}" aria-label="Play ${esc(p.title)}"><div class="pth${sv?' sv':''}"><img src="${esc(p.thumb||'')}" alt="" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"></div><div class="tx"><small>${esc(p.category)}</small><h3>${esc(p.title)}</h3></div></button>`};
const render=()=>{const l=list(),n=Math.min(shown,l.length);grid.innerHTML=l.slice(0,n).map(card).join('');more.hidden=n>=l.length;mbtn.textContent=`Load more (${l.length-n} remaining)`};
fil.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#filters .chip').forEach(x=>x.classList.toggle('on',x===b));cat=b.dataset.c;shown=PAGE;render()};
mbtn.onclick=()=>{shown+=PAGE;const l=list(),from=grid.children.length,n=Math.min(shown,l.length);grid.insertAdjacentHTML('beforeend',l.slice(from,n).map(card).join(''));more.hidden=n>=l.length;mbtn.textContent=`Load more (${l.length-n} remaining)`};
let last=null;
const close=()=>{modal.hidden=true;box.innerHTML='';box.classList.remove('v');if(last&&last.focus)last.focus()};
grid.onclick=e=>{const c=e.target.closest('.pcard');if(!c)return;
 if(c.dataset.site){window.open(c.dataset.site,'_blank','noopener,noreferrer');return}
 if(!c.dataset.v)return;last=c;box.classList.toggle('v',c.dataset.s==='1');
 box.innerHTML=`<iframe src="https://www.youtube.com/embed/${encodeURIComponent(c.dataset.v)}?autoplay=1&rel=0&playsinline=1" title="${esc(c.getAttribute('aria-label')||'Video')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
 modal.hidden=false;const x=$('#mx');x&&x.focus()};
$('#mx').onclick=close;
modal.addEventListener('click',e=>{if(e.target===modal)close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close()});
render();
})();
