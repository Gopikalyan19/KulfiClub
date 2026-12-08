
/* ===== product page ===== */
const CATN={Prints:'Prints',Cards:'Greeting cards',Homeware:'Homeware',Stationery:'Stationery'};
const VIEWS=['Front','Close-up','Styled'];
const SPEC={
 Prints:['Printed on thick 300gsm recycled, lightly textured card','Archival inks, so the colours stay bright for years','Shipped flat with a stiff card backing','Frame not included','Sizes: A5 14.8×21cm · A4 21×29.7cm · A3 29.7×42cm · A2 42×59.4cm'],
 Cards:['A6 (10.5×14.8cm), blank inside for your message','Thick 350gsm recycled card','Comes with a kraft envelope','No cello wrap: plastic-free, start to finish'],
 Homeware:['Designed and hand-drawn in our studio','Wash cool and line dry where you can, so the print lasts','Packed plastic-free in recycled paper'],
 Stationery:['Designed and hand-drawn in our studio','FSC-certified paper','Packed plastic-free in recycled paper']
};
const WHEN=['3 days ago','1 week ago','2 weeks ago','1 month ago'];
const AVC=['#F2B4BD','#D9D8EE','#F2E2B8','#BFE3F2'];
const hash=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
const qs=new URLSearchParams(location.search),PP=byId(qs.get('id'));
let po=PP?(PP.o.includes(qs.get('o'))?qs.get('o'):PP.o[0]):null,pq=1,pv=0;
const optLabel=p=>p.o.some(x=>/^A\d/.test(x))?'Size':p.o.some(x=>/Single|Pack|cards/.test(x))?'Pack':p.o.some(x=>/Lined|Dotted|Plain/.test(x))?'Paper':p.c==='Homeware'?'Size':'Style';
const wasFor=(p,o)=>p.was?p.was*optPrice(p,o)/p.p:0;
const imgCls=p=>p.crop?' class="cv"':'';
// gallery: the product's own photos if it has them, otherwise three views of the illustration
const GAL=p=>p.photos?p.photos.map((s,i)=>({s,l:'Photo '+(i+1),cls:''})):VIEWS.map((l,i)=>({s:IMG[p.i],l:l+' view',cls:' v'+i}));
const byRv=(a,b)=>(b.t==='best')-(a.t==='best')||b.rv-a.rv;
const ICON={
 truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M2 5h11v11H2zM13 9h4.5L21 12.5V16h-8"/><circle cx="6.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>',
 ret:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"/></svg>',
 leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 21c-5-3-8-7-8-12 4 0 6 1 8 3 2-2 4-3 8-3 0 5-3 9-8 12zM12 12v9"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 5.8-8 11-8 11z"/></svg>'
};

function ppFree(){const el=$('#ppFree');if(!el)return;const s=sub(),left=999-s;
 el.innerHTML=!cart.length?`<b>Free delivery across India</b> on orders over ${money(999)}`:left>0?`You're <b>${money(left)}</b> away from free delivery<span class="bar"><i style="width:${Math.min(100,s/999*100)}%"></i></span>`:`<b>Yay!</b> Your basket ships free<span class="bar"><i style="width:100%"></i></span>`}

function renderBuy(){const p=PP,w=wish.includes(p.id),price=optPrice(p,po),was=wasFor(p,po);
 $('#pp').innerHTML=`<div class="pp-gal">
  ${GAL(p).length>1?`<div class="pp-thumbs" role="group" aria-label="Product views">${GAL(p).map((g,i)=>`<button type="button" class="pp-th${g.cls}" data-view="${i}" aria-pressed="${i===pv}" aria-label="${g.l}" style="--c:${p.bg}"><img src="${g.s}" alt=""${imgCls(p)}></button>`).join('')}</div>`:''}
  <div class="pp-stage${p.photos?'':' v'+pv}${GAL(p).length>1?'':' solo'}" id="ppStage" style="--c:${p.bg}">${p.t?`<span class="tag ${p.t}">${p.t==='sale'?'-'+Math.round((1-p.p/p.was)*100)+'%':p.t==='new'?'New':'Bestseller'}</span>`:''}<img src="${GAL(p)[pv]?.s||IMG[p.i]}" alt="${esc(p.n)}${pv?', '+GAL(p)[pv].l.toLowerCase():''}"${imgCls(p)}><span class="pp-hint" aria-hidden="true">Hover to zoom</span></div>
 </div>
 <div class="pp-buy">
  <a class="pp-cat" href="shop.html?f=${p.c}">${CATN[p.c]}</a>
  <h1 id="ppT" class="serif">${esc(p.n)}</h1>
  ${p.rv?`<a class="pp-stars" href="#reviews"><i aria-hidden="true">${stars(p.r)}</i><span>${p.r} · ${p.rv} review${p.rv>1?'s':''}</span></a>`:'<a class="pp-stars none" href="#reviews">No reviews yet · be the first</a>'}
  <div class="pp-price"><span class="price ${p.was?'red':''}">${money(price)}</span>${was?`<s><span class="sr">Was </span>${money(was)}</s><span class="pill">Save ${Math.round((1-p.p/p.was)*100)}%</span>`:''}</div>
  <p class="pp-d">${esc(p.d)}</p>
  <div class="pp-opt"><p class="pp-l">${optLabel(p)}: <b>${esc(po)}</b></p>${p.o.length>1?`<div class="opts" role="group" aria-label="${optLabel(p)}">${p.o.map(x=>`<button type="button" class="opt" data-o="${esc(x)}" aria-pressed="${x===po}">${esc(x)}${new Set(p.o.map(y=>optPrice(p,y))).size>1?`<small>${money(optPrice(p,x))}</small>`:""}</button>`).join('')}</div>`:''}</div>
  <div class="pp-row"><div class="qty"><button type="button" data-pq="-1" aria-label="Decrease quantity">−</button><span aria-live="polite"><span class="sr">Quantity </span>${pq}</span><button type="button" data-pq="1" aria-label="Increase quantity">+</button></div>
   <button type="button" class="btn pp-add" id="ppAdd" data-ppadd>Add to basket · ${money(price*pq)}</button>
   <button type="button" class="heart pp-heart" data-wish="${p.id}" aria-pressed="${w}" aria-label="Save ${esc(p.n)} to wishlist">${ICON.heart}</button></div>
  <p class="pp-stock"><span class="dot" aria-hidden="true"></span>In stock · packed and shipped in 1–2 working days</p>
  <form class="pp-pin" id="ppPin" novalidate><label for="ppPz">${ICON.truck}Check delivery to your PIN code</label><div class="r"><input id="ppPz" inputmode="numeric" maxlength="6" autocomplete="postal-code" placeholder="e.g. 403001" value="${esc(store.get('pin','')+'')}"><button>Check</button></div><p id="ppPinR" role="status"></p></form>
  <div class="pp-free" id="ppFree"></div>
  <ul class="pp-perks"><li>${ICON.truck}<span><b>Cash on delivery</b><br>available across India</span></li><li>${ICON.ret}<span><b>30-day returns</b><br>zero drama</span></li><li>${ICON.leaf}<span><b>Plastic-free</b><br>recycled packaging</span></li></ul>
  <div class="pp-acc">
   <details open><summary>Description</summary><div class="in"><p>${esc(p.d)}</p><p>Hand-drawn in our tiny studio, then made in small batches so every piece feels special.</p></div></details>
   <details><summary>Details &amp; sizing</summary><div class="in"><ul>${SPEC[p.c].map(x=>`<li>${x}</li>`).join('')}</ul></div></details>
   <details><summary>Delivery &amp; returns</summary><div class="in"><p>Free delivery across India on orders over ${money(999)}, otherwise ${money(79)}. Usually arrives in 3–7 working days, or 1–3 with Express.</p><p>Cash on delivery, UPI and bank transfer accepted.</p><p>Changed your mind? We'll pick unused items up within 30 days and refund you in full.</p></div></details>
  </div>
 </div>`;
 $('#ppBar').innerHTML=`<div class="wrap"><span class="im" style="--c:${p.bg}"><img src="${IMG[p.i]}" alt=""${imgCls(p)}></span><span class="n">${esc(p.n)}<b>${money(price)}${p.o.length>1?' · '+esc(po):''}</b></span><button type="button" class="btn" data-ppadd>Add to basket</button></div>`;
 ppFree();zoom();watchAdd();checkPin(false)}

function renderRest(){const p=PP;
 const rel=p?[...P.filter(x=>x.c===p.c&&x.id!==p.id).sort(byRv),...P.filter(x=>x.c!==p.c).sort(byRv)].slice(0,4):[...P].sort(byRv).slice(0,4);
 $('#ppRel').innerHTML=rel.map(card).join('');
 if(!p)return;
 const R=p.reviews||[];
 if(!R.length){$('#ppRev').innerHTML=`<div class="sh"><div><h2 id="rvT" class="serif">Reviews</h2><p>No reviews yet for this one.</p></div></div><div class="rv-empty"><p><b>Bought the ${esc(p.n)}?</b> We'd love to hear what you think. Send us a few words and we'll add your review here.</p><a class="btn" href="contact.html?topic=review">Write a review</a></div>`;return}
 const n=[5,4,3,2,1].map(st=>R.filter(r=>Math.round(+r.stars)===st).length);
 const when=r=>{const t=r.date&&new Date(r.date);return t&&!isNaN(t)?t.toLocaleDateString('en-IN',{month:'short',year:'numeric'}):''};
 const list=[...R].sort((x,y)=>String(y.date||'').localeCompare(String(x.date||'')));
 $('#ppRev').innerHTML=`<div class="sh"><div><h2 id="rvT" class="serif">What people are saying</h2><p>${R.length} review${R.length>1?'s':''} from customers.</p></div><a class="more" href="contact.html?topic=review">Write a review →</a></div>
 <div class="rv-grid"><div class="rv-sum"><b class="disp">${p.r}</b><i aria-hidden="true">${stars(p.r)}</i><span>Average of ${R.length} review${R.length>1?'s':''}</span>
  <ul class="rv-bars">${n.map((c,i)=>`<li><span>${5-i}★</span><span class="bar"><i style="width:${c/R.length*100}%"></i></span><span>${c}</span></li>`).join('')}</ul></div>
  <ul class="rv-list">${list.map((r,k)=>`<li class="rv"><div class="rv-h"><span class="av" style="--c:${AVC[k%4]}" aria-hidden="true">${esc(String(r.name).trim()[0]||'?')}</span><div><b>${esc(r.name)}</b><small>${[r.city,when(r)].filter(Boolean).map(esc).join(' · ')}</small></div><i class="st" aria-label="${+r.stars} out of 5 stars">${stars(+r.stars)}</i></div>${r.title?`<h3>${esc(r.title)}</h3>`:''}<p>${esc(r.text||'')}</p></li>`).join('')}</ul></div>`}

function renderProduct(){
 if(!PP){$('#pp').innerHTML=`<div class="pp-nf"><p class="serif" style="font-size:36px;margin:0 0 8px">We can't find that one</p><p style="color:var(--mute);margin:0 0 22px">It may have sold out or moved. Have a look around the shop instead.</p><a class="btn" href="shop.html">Browse the shop</a></div>`;
  $('#ppCrumbs').innerHTML=`<li><a href="index.html">Home</a></li><li><a href="shop.html">Shop</a></li>`;$('#reviews').hidden=true;$('#rlT').textContent='Popular right now';renderRest();return}
 $('#ppCrumbs').innerHTML=`<li><a href="index.html">Home</a></li><li><a href="shop.html">Shop</a></li><li><a href="shop.html?f=${PP.c}">${CATN[PP.c]}</a></li><li aria-current="page">${esc(PP.n)}</li>`;
 document.title=PP.n+' | Kulfi Club';
 renderBuy();renderRest()}

function zoom(){const st=$('#ppStage');if(!st||!matchMedia('(hover: hover)').matches)return;const im=$('img',st);
 st.onmousemove=e=>{const r=st.getBoundingClientRect();im.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;st.classList.add('zoom')};
 st.onmouseleave=()=>{st.classList.remove('zoom');im.style.transformOrigin=''}}
let ppIO;
function watchAdd(){ppIO?.disconnect();const b=$('#ppAdd'),bar=$('#ppBar');if(!b||!window.IntersectionObserver)return;
 ppIO=new IntersectionObserver(([en])=>{const on=!en.isIntersecting&&en.boundingClientRect.top<0;bar.classList.toggle('on',on);bar.inert=!on});ppIO.observe(b)}

$('#pp').addEventListener('click',e=>{const t=e.target.closest('button');if(!t||!PP)return;let f;
 if(t.dataset.o){po=t.dataset.o;f=`[data-o="${CSS.escape(po)}"]`}
 else if(t.dataset.pq){pq=Math.max(1,Math.min(99,pq+ +t.dataset.pq));f=`[data-pq="${t.dataset.pq}"]`}
 else if(t.dataset.view){pv=+t.dataset.view;f=`[data-view="${pv}"]`}
 else if(t.hasAttribute('data-ppadd')){addToCart(PP.id,po,pq);return}
 else return;
 renderBuy();$(f,$('#pp'))?.focus()});
$('#ppBar').addEventListener('click',e=>{if(PP&&e.target.closest('[data-ppadd]'))addToCart(PP.id,po,pq)});

function checkPin(asked){const I=$('#ppPz'),R=$('#ppPinR');if(!I||!R)return;const p=I.value.trim();
 if(!pinOk(p)){R.innerHTML=asked?'<span class="err">Enter a 6-digit PIN code</span>':'';return}
 R.innerHTML='<span class="wait">Checking '+p+'…</span>';
 pinInfo(p).then(r=>{if(!$('#ppPz')||$('#ppPz').value.trim()!==p)return;
  if(r.bad){R.innerHTML='<span class="err">We couldn\'t find '+p+'. Double-check it?</span>';return}
  store.set('pin',p);const where=r.town?esc(r.town)+', '+esc(r.state):r.state?esc(r.state):p;
  R.innerHTML='<b>Delivers to '+where+'</b><span>Standard by <b>'+fmtDay(wdAdd(8))+'</b> · Express by <b>'+fmtDay(wdAdd(4))+'</b></span><span class="ok">✓ Cash on delivery available</span>'})}
if($('#pp')){
 $('#pp').addEventListener('submit',e=>{if(e.target.id==='ppPin'){e.preventDefault();checkPin(true)}});
 $('#pp').addEventListener('input',e=>{if(e.target.id!=='ppPz')return;const t=e.target;t.value=t.value.replace(/\D/g,'');if(t.value.length===6)checkPin(true);else $('#ppPinR').innerHTML=''});
}
