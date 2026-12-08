
/* ===== checkout: "pack a parcel" flow for India (no payment integration: orders are saved in this browser) ===== */
// [id, name, timing, price in ₹, free over (₹), max working days in transit]
const SHIP=[['std','Standard','3–7 working days',79,999,7],['exp','Express','1–3 working days',199,0,3]];
const COD_FEE=49;
const PAY={cod:'Cash on delivery',upi:'UPI',bank:'Bank transfer (NEFT / IMPS)'};
const STATES=['Andaman and Nicobar Islands','Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chandigarh','Chhattisgarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jammu and Kashmir','Jharkhand','Karnataka','Kerala','Ladakh','Lakshadweep','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Puducherry','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal'];
const UPI_ID=SITE.upi; // from assets/site.js; empty hides the UPI option
const NEXT=['Next: address','Next: delivery','Next: gift','Next: payment'];
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const addWD=(d,n)=>{d=new Date(d);while(n>0){d.setDate(d.getDate()+1);if(d.getDay())n--}return d}; // Mon–Sat are working days
const fmtD=d=>new Date(d).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
const eta=m=>addWD(new Date(),1+m[5]);
const method=()=>{const v=$('#coShip input:checked')?.value;return SHIP.find(m=>m[0]===v)||SHIP[0]};
const payWay=()=>$('#cof [name=pay]:checked')?.value||'cod';
const giftOn=()=>$('#cof [name=gift]:checked')?.value==='yes';
const gcol=()=>$('#cof [name=gc]:checked')?.value||'#F2B4BD';
const shipCost=(m,s)=>m[4]&&s>=m[4]?0:m[3];
const totals=()=>{const s=sub(),d=disc(),m=method(),sh=shipCost(m,s),cod=payWay()==='cod'?COD_FEE:0;return{s,d,sh,cod,t:s-d+sh+cod,m,sn:m[1]}};
const V=id=>($('#'+id)?.value||'').trim();
const lineHTML=(p,o,q,price)=>`<li><span class="im" style="--c:${p.bg}"><img src="${IMG[p.i]}" alt=""${p.crop?' class="cv"':''}><span class="qb" aria-label="Quantity ${q}">${q}</span></span><span><b>${esc(p.n)}</b><small>${esc(o)}</small></span><span class="lp">${money(price)}</span></li>`;
const ICO={
 van:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 9h4.5L22 12.5V16h-8z"/><circle cx="6" cy="17.5" r="2" fill="#fff"/><circle cx="17.5" cy="17.5" r="2" fill="#fff"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
 tick:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
 box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5 12 12l9-4.5M12 12v9"/></svg>',
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 11 12 4l9 7M5.5 9.5V20h13V9.5M10 20v-5h4v5"/></svg>',
 coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9 8h6M9 11h6M11 8c3 0 3 6 0 6H9l5 4"/></svg>'};
const VAN='<svg class="van" viewBox="0 0 66 42" aria-hidden="true"><path d="M3 8h37v24H3z" style="fill:var(--orange);stroke:var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 14h13l9 9v9H40z" style="fill:var(--butter);stroke:var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><path d="M45 17h7l5 6H45z" style="fill:#fff;stroke:var(--ink)" stroke-width="2"/><path d="M10 15h16M10 21h11" style="stroke:var(--ink)" stroke-width="2.5" stroke-linecap="round"/><circle cx="14" cy="33" r="5" style="fill:#fff;stroke:var(--ink)" stroke-width="2.5"/><circle cx="51" cy="33" r="5" style="fill:#fff;stroke:var(--ink)" stroke-width="2.5"/></svg>';

/* ---------- the shipping label (live while typing, and on the confirmation) ---------- */
const stampHTML=p=>`<span class="lb-stamp"><span class="in" style="--c:${p?p.bg:'var(--pink)'}">${p?`<img src="${IMG[p.i]}" alt=""${p.crop?' class="cv"':''}>`:''}<b>₹5</b></span></span>`;
function labelHTML(o,n){const gap=w=>`<i style="--w:${w}"></i>`,f=(v,w)=>v?esc(v):gap(w);
 const name=[o.fn,o.ln].filter(Boolean).join(' '),p=byId((o.items||cart)[0]?.id);
 const town=o.tw||o.st?[o.tw,o.st].filter(Boolean).map(esc).join(', '):gap('62%');
 const pin=[...(o.pz||'').padEnd(6)].map(c=>`<span>${c.trim()}</span>`).join('');
 const exp=o.ship==='exp'||/^Express/.test(o.ship||'');
 const tags=[exp?['Express','var(--orange)']:['Standard','var(--olive)'],o.gift&&['Gift inside','var(--pink)'],o.pay==='cod'?['COD','var(--butter)']:['Prepaid','#BFE3F2'],o.gift&&['No prices','#fff']].filter(Boolean);
 return `<div class="lb-top"><div class="lb-from"><small>From</small><b>Kulfi Club</b><span>${[SITE.studio.line1,studioCity+(SITE.studio.pin?' '+SITE.studio.pin:'')].filter(Boolean).map(esc).join('<br>')||'India'}</span></div>${stampHTML(p)}</div>
 <span class="lb-post"><b>${esc(SITE.studio.city||'India')}</b><span>${new Date(o.at||Date.now()).toLocaleDateString('en-IN',{day:'2-digit',month:'short'})}</span><b>${esc(SITE.studio.state||'')}</b></span>
 <div class="lb-to"><small>Ship to</small><p class="nm">${name?esc(name):gap('58%')}</p><p>${f(o.a1,'78%')}</p><p>${f(o.a2,'64%')}</p>${o.lm?`<p>Near ${esc(o.lm.replace(/^near\s+/i,''))}</p>`:''}<p>${town}</p>
  <div class="lb-pz"><span class="pin" aria-label="PIN code">${pin}</span>${o.ph?`<span class="ph">+91 ${esc(o.ph)}</span>`:''}</div></div>
 <div class="lb-foot"><div class="lb-bc"><span class="lb-bar"></span><small>${n||'KC-·····'}</small></div><span class="lb-tags">${tags.map(t=>`<span class="tg" style="--c:${t[1]}">${t[0]}</span>`).join('')}</span></div>`}
const liveOrder=()=>({fn:V('fn'),ln:V('ln'),a1:V('a1'),a2:V('a2'),lm:V('lm'),tw:V('tw'),st:V('st'),pz:V('pz'),ph:V('ph'),ship:method()[0],gift:giftOn(),pay:payWay()});
function renderLabel(){const L=$('#ckLabel');if(L)L.innerHTML=labelHTML(liveOrder())}

/* ---------- the receipt ---------- */
function rcHTML(lines,T,o){const when=new Date(o?o.at:Date.now()).toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}),left=999-T.s;
 return `<div class="rc-h"><b class="disp">Kulfi Club</b><span>${[SITE.studio.city,SITE.studio.state,'India'].filter(Boolean).map(esc).join(' · ')}</span><span>${when}${o?' · '+o.n:''}</span></div>
 <ul class="co-lines">${lines}</ul>
 ${o?'':`<button type="button" class="rc-edit" data-edit>Edit basket</button>
 <form class="co-promo" id="coPf"><label for="coPc" class="sr">Promo code</label><input id="coPc" placeholder="Promo code" value="${esc(promo)}"><button>Apply</button></form>
 <p class="co-pm" id="coPm" role="status">${promo==='GENZ15'?'<span class="ok">GENZ15 applied: 15% off</span>':''}</p>`}
 <div class="co-tots"><div><span>Subtotal</span><span>${money(T.s)}</span></div>${T.d?`<div class="ok"><span>Discount${o?'':' (GENZ15)'}</span><span>−${money(T.d)}</span></div>`:''}<div><span>Delivery · ${esc(T.sn)}</span><span>${T.sh?money(T.sh):'Free'}</span></div>${T.cod?`<div><span>Cash on delivery fee</span><span>${money(T.cod)}</span></div>`:''}
 <div class="big"><span>Total</span><span><small>incl. GST</small>${money(T.t)}</span></div></div>
 ${!o&&T.m[0]==='std'?`<div class="rc-free"><p>${left>0?`Add <b>${money(left)}</b> more for free delivery`:'<b>Free delivery unlocked!</b>'}</p><span class="bar"><span style="width:${Math.min(100,T.s/999*100).toFixed(1)}%"></span></span></div>`:''}
 <p class="rc-bye">★ Thanks for shopping small ★</p>`}

/* ---------- delivery cards ---------- */
function shipOpts(){const prev=$('#coShip input:checked')?.value||'std',s=sub();
 $('#coShip').innerHTML=SHIP.map(m=>{const c=shipCost(m,s),x=m[0]==='exp';return `<label class="ck-card ship" style="--c:${x?'var(--orange)':'var(--olive)'}"><input type="radio" name="ship" value="${m[0]}"${prev===m[0]?' checked':''}><span class="ic" aria-hidden="true">${x?ICO.bolt:ICO.van}</span><b class="disp">${m[1]}</b><small>${m[2]}${x?'. Jumps the queue.':'. Tracked all the way.'}</small><span class="row"><span class="when"><small>Arrives by</small><strong class="serif">${fmtD(eta(m))}</strong></span><span class="prc${c?'':' free'}">${c?money(c):'Free'}</span></span><span class="pick" aria-hidden="true">✓ Picked</span></label>`}).join('');
 $('#codFee').textContent='+ '+money(COD_FEE)}

/* ---------- steps ---------- */
let step=0,maxStep=0;
function updateNext(){const b=$('#ckNext');if(!b||b.dataset.busy)return;
 if(step<4){b.innerHTML=`${NEXT[step]} <span aria-hidden="true">→</span>`;b.classList.remove('seal-btn')}
 else{b.innerHTML=`Seal it &amp; place order · ${money(totals().t)}`;b.classList.add('seal-btn')}}
function show(i,focus=true){step=i;maxStep=Math.max(maxStep,i);
 $$('.ck-step').forEach(s=>s.hidden=+s.dataset.step!==i);
 $$('#ckTrail button').forEach((b,j)=>{b.parentNode.className=j===i?'now':j<i||j<maxStep?'done':'';b.disabled=j>maxStep;
  if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 $('#ckBack').hidden=!i;$('#co').dataset.step=i;updateNext();
 if(focus){$('#s'+i+'h').focus({preventScroll:true});const r=$('#ckTrail').getBoundingClientRect();if(r.top<70)scrollTo({top:scrollY+r.top-110,behavior:calm()?'auto':'smooth'})}}
const stepOk=i=>$$(`.ck-step[data-step="${i}"] [required]`).every(x=>x.checkValidity());
function check(i){const bad=[];
 $$(`.ck-step[data-step="${i}"] [required]`).forEach(x=>{if(x.tagName==='INPUT')x.value=x.value.trim();
  const ok=x.checkValidity(),e=$('#'+x.id+'-e');x.setAttribute('aria-invalid',!ok);
  if(e)e.textContent=ok?'':x.value?x.dataset.err||x.dataset.empty:x.dataset.empty;if(!ok)bad.push(x)});
 if(bad.length){bad[0].focus();const m=$('.ck-main');m.classList.remove('shake');void m.offsetWidth;m.classList.add('shake')}
 return !bad.length}

/* ---------- sidebar ---------- */
function coSum(){if(!$('#coSum'))return;
 if(!cart.length&&!$('#co').hidden){$('#co').hidden=true;$('#coDone').hidden=false;
  $('#coDone').innerHTML=`<div class="co-empty"><div class="ck-ebox" aria-hidden="true"><span class="fl l"></span><span class="fl r"></span><span class="bx"></span><span class="q">?</span></div><h2 class="disp">This box is empty</h2><p>Fill it with a few things you love, then come back and we'll pack it up.</p><a class="btn dark" href="shop.html">Browse the shop</a></div>`;return}
 const T=totals();
 $('#coSum').innerHTML=rcHTML(cart.map(l=>{const p=byId(l.id);return lineHTML(p,l.o,l.q,optPrice(p,l.o)*l.q)}).join(''),T);
 $('#ckPeekT').textContent=money(T.t);
 renderLabel();updateNext()}

function renderCheckout(){const q=new URLSearchParams(location.search).get('order');
 if(q){const o=store.get('orders',[]).find(x=>x.n===q);$('#co').hidden=true;$('#coDone').hidden=false;
  $('#coDone').innerHTML=o?doneHTML(o):`<div class="co-empty"><div class="ck-ebox" aria-hidden="true"><span class="fl l"></span><span class="fl r"></span><span class="bx"></span><span class="q">?</span></div><h1 class="disp">We can't find that parcel</h1><p>Orders are saved in the browser they were placed in.</p><a class="btn dark" href="shop.html">Back to the shop</a></div>`;
  document.title=(o?'Order confirmed':'Order not found')+' | Kulfi Club';
  if(o){const seen=store.get('boom',[]);if(!seen.includes(o.n)){store.set('boom',[o.n,...seen].slice(0,20));boom()}}
  return}
 document.title='Checkout | Kulfi Club';
 shipOpts();coSum();if(!$('#co').hidden)show(step,false)}

/* ---------- confirmation ---------- */
function doneHTML(o){const cod=o.pay==='cod',first=o.fn.split(' ')[0];
 const lines=o.items.map(l=>{const p=byId(l.id)||{n:l.n,bg:'#eee',i:0};return lineHTML(p,l.o,l.q,l.price*l.q)}).join('');
 const stops=[[ICO.tick,'Order placed',fmtD(o.at),'done'],
  cod?[ICO.box,'Packed by hand','In our Goa studio, within 1–2 working days','now']:[ICO.coin,'Waiting for payment',o.pay==='upi'?'Pay by UPI (details below)':'Transfer by NEFT or IMPS','now'],
  [ICO.van,'With the courier',o.ship.split(' (')[0]+' delivery',''],
  [ICO.home,'At your door','By '+fmtD(o.eta),'']];
 const pay=cod?`<p>Keep <b>${money(o.t)}</b> ready when the courier arrives. Pay in cash, or by UPI on their phone.</p>`
  :o.pay==='upi'?`<p>Pay <b>${money(o.t)}</b> from any UPI app, with <b>${o.n}</b> in the note. We'll start packing as soon as it lands.</p><div class="cf-upi"><code>${UPI_ID}</code><button type="button" class="cf-copy" data-copy="${UPI_ID}">Copy UPI ID</button></div><p class="cf-fine">This is a preview store, so please don't send money yet.</p>`
  :`<p>Transfer <b>${money(o.t)}</b> by NEFT or IMPS using the reference <b>${o.n}</b>. On a real shop, our bank details would be in your confirmation email.</p><div class="cf-upi"><code>${o.n}</code><button type="button" class="cf-copy" data-copy="${o.n}">Copy reference</button></div>`;
 return `<div class="cf-hero">
  <div class="cf-l"><span class="cf-stamp"><span class="in"><small>Order</small><b class="disp">${o.n}</b><small>${fmtD(o.at)}</small></span></span>
   <p class="ck-eb">It's official</p><h1 class="disp">Thank you, ${esc(first)}!</h1>
   <p class="cf-lede">Your parcel is on our packing table. On a real shop, a confirmation would now be on its way to <b>${esc(o.em)}</b> and an SMS to <b>+91 ${esc(o.ph)}</b>. This is a demo, so nothing has been charged or sent.</p></div>
  <div class="cf-r"><div class="ck-label cf-label" aria-hidden="true">${labelHTML(o,o.n)}</div>${o.gift&&o.gm?`<div class="ck-note cf-note" style="--nc:${o.gc||'#F2B4BD'}" aria-hidden="true"><p>${esc(o.gm)}</p><span>with love, via Kulfi Club</span></div>`:''}</div>
 </div>
 <section class="cf-trip" aria-labelledby="cfT"><h2 id="cfT" class="disp">From our studio to your door</h2>
  <ol style="--p:${1/3}">${stops.map(s=>`<li class="${s[3]}"${s[3]==='now'?' aria-current="step"':''}><span class="dot" aria-hidden="true">${s[0]}</span>${s[3]==='now'?VAN:''}<b>${s[1]}</b><span>${s[2]}</span></li>`).join('')}</ol></section>
 <div class="cf-grid">
  <section class="cf-pay" style="--c:${cod?'var(--olive)':o.pay==='upi'?'#BFE3F2':'var(--butter)'}" aria-labelledby="cfP"><div class="stub"><small>Payment</small><h2 id="cfP" class="disp">${PAY[o.pay]}</h2></div><div class="tb">${pay}</div></section>
  <section class="cf-rc" aria-label="Receipt"><div class="ck-rcw"><div class="ck-receipt">${rcHTML(lines,{...o,sn:o.ship.split(' (')[0]},o)}</div></div></section>
  <section class="cf-next" aria-labelledby="cfN"><h2 id="cfN">What happens next</h2><ol>
   <li><b>We check your order</b><span>and drop you a WhatsApp if anything's unclear.</span></li>
   <li><b>${cod?'We wrap it by hand':'You pay, we wrap'}</b><span>${o.gift?'Gift-wrapped, no prices inside, with your note card.':'In plastic-free, recyclable packaging.'}</span></li>
   <li><b>It's on its way</b><span>Arriving by ${fmtD(o.eta)} at ${esc(o.tw)}.</span></li></ol>
   <p class="cf-to"><small>Delivering to</small>${esc(o.fn)} ${esc(o.ln)}, ${esc(o.a1)}, ${esc(o.a2)}${o.lm?', near '+esc(o.lm.replace(/^near\s+/i,'')):''}, ${esc(o.tw)}, ${esc(o.st)} ${esc(o.pz)}</p></section>
 </div>
 <div class="cf-btns"><a class="btn dark" href="shop.html">Keep shopping</a><a class="btn" href="help.html?order=${o.n}#track">Track this parcel</a></div>`}

function boom(){if(calm())return;
 const C=['var(--pink)','var(--butter)','var(--orange)','var(--olive)','var(--lilac)','#BFE3F2'],d=document.createElement('div');
 d.className='cf-boom';d.setAttribute('aria-hidden','true');
 d.innerHTML=Array.from({length:48},(_,i)=>`<span class="s${i%4}" style="--x:${(Math.random()*100).toFixed(1)}vw;--c:${C[i%6]};--r:${Math.random()*900-450|0}deg;--dx:${Math.random()*160-80|0}px;--d:${(2.4+Math.random()*1.8).toFixed(2)}s;--dl:${(Math.random()*.7).toFixed(2)}s"></span>`).join('');
 document.body.append(d);setTimeout(()=>d.remove(),5200)}

/* ---------- placing the order ---------- */
function place(){if(!cart.length)return;
 for(let k=0;k<5;k++)if(!stepOk(k)){show(k);check(k);return}
 const T=totals(),n='KC-'+(10000+Math.random()*90000|0),g=giftOn();
 const o={n,at:Date.now(),eta:+eta(T.m),em:V('em'),fn:V('fn'),ln:V('ln'),ph:V('ph'),a1:V('a1'),a2:V('a2'),lm:V('lm'),pz:V('pz'),tw:V('tw'),st:V('st'),
  ship:`${T.m[1]} (${T.m[2]})`,pay:payWay(),gift:g,gm:g?V('gm'):'',gc:g?gcol():'',nl:$('#nl').checked,
  items:cart.map(l=>{const p=byId(l.id);return{id:l.id,n:p.n,o:l.o,q:l.q,price:optPrice(p,l.o)}}),s:T.s,d:T.d,sh:T.sh,cod:T.cod,t:T.t};
 const b=$('#ckNext');b.dataset.busy=1;b.disabled=true;b.textContent='Sealing your parcel…';
 const save=()=>{store.set('orders',[o,...store.get('orders',[])].slice(0,20));cart=[];store.set('cart',cart);promo='';store.set('promo','');location.href='checkout.html?order='+n};
 if(calm()){setTimeout(save,300);return}
 const S=$('#seal'),p=byId(cart[0].id);$('.bx',S).innerHTML=`<span class="in" style="--c:${p.bg}"><img src="${IMG[p.i]}" alt=""${p.crop?' class="cv"':''}></span>`;
 S.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>S.classList.add('go')));setTimeout(save,2100)}

/* ---------- events ---------- */
if($('#cof')){
 const F=$('#cof'),LIVE=['fn','ln','a1','a2','lm','pz','tw','ph'];
if(!UPI_ID)$('#cof [name=pay][value=upi]')?.closest('label').remove();
 $('#st').insertAdjacentHTML('beforeend',STATES.map(s=>`<option>${s}</option>`).join(''));
 const PIN_TIP="Start with your PIN code and we'll fill in the town and state for you.";
 const pinHint=(h,c='')=>{const e=$('#pzI');e.className='ck-pin'+(c?' '+c:'');e.innerHTML=h};
 const nrm=s=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z]/g,'');
 const matchState=s=>!s?'':/dadra|daman/i.test(s)?'Dadra and Nagar Haveli and Daman and Diu':STATES.find(x=>nrm(x)===nrm(s))||'';
 const clearErr=x=>{x.setAttribute('aria-invalid','false');$('#'+x.id+'-e').textContent=''};
 const lookupPin=()=>{const p=V('pz');if(p.length<6){pinHint(PIN_TIP);return}if(!pinOk(p))return;
  pinHint('Looking up '+p+'…','wait');
  pinInfo(p).then(r=>{if(!r||V('pz')!==p)return;
   if(r.bad){pinHint(`We couldn't find <b>${p}</b>. Double-check it, or fill in the town and state yourself.`,'warn');return}
   const tw=$('#tw'),st=$('#st'),sv=matchState(r.state);
   if(r.town&&(!tw.value.trim()||tw.dataset.auto)){tw.value=r.town;tw.dataset.auto=1;clearErr(tw)}
   if(sv&&(!st.value||st.dataset.auto)){st.value=sv;st.dataset.auto=1;clearErr(st)}
   $('#areaList').innerHTML=(r.areas||[]).map(a=>`<option value="${esc(a)}">`).join('');
   store.set('pin',p);renderLabel();
   pinHint(r.offline?(sv?`📍 Looks like <b>${esc(sv)}</b>. We couldn't reach the PIN lookup, so please add your town.`:"We couldn't reach the PIN lookup. Please fill in the town and state."):`📍 <b>${esc(r.town)}, ${esc(sv||r.state)}</b> · filled in for you${r.areas&&r.areas.length?'. Your area field now has suggestions.':''}`,r.offline?'':'ok')})};
 F.addEventListener('input',e=>{const t=e.target;
  if(t.id==='ph'||t.id==='pz')t.value=t.value.replace(/\D/g,'');
  if(t.id==='pz')lookupPin();
  if(t.id==='tw')delete t.dataset.auto;
  if(t.getAttribute('aria-invalid')==='true'&&t.checkValidity()){t.setAttribute('aria-invalid','false');$('#'+t.id+'-e').textContent=''}
  if(t.id==='gm'){$('#ckNoteT').textContent=t.value.trim()||'Your message will appear here';$('#gmN').textContent=t.value.length+' / 200'}
  if(LIVE.includes(t.id))renderLabel()});
 F.addEventListener('change',e=>{const t=e.target;
  if(t.name==='ship'||t.name==='pay')coSum();
  if(t.name==='gift'){$('#giftW').hidden=!giftOn();renderLabel()}
  if(t.name==='gc')$('#ckNote').style.setProperty('--nc',t.value);
  if(t.id==='st'){delete t.dataset.auto;if(t.checkValidity()){t.setAttribute('aria-invalid','false');$('#st-e').textContent=''}renderLabel()}});
 F.addEventListener('submit',e=>{e.preventDefault();if(!cart.length)return;
  if(step<4){if(check(step))show(step+1)}else place()});
 $('#ckBack').onclick=()=>show(step-1);
 if(!$('#pz').value&&pinOk(store.get('pin','')+'')){$('#pz').value=store.get('pin');lookupPin()}
 $('#ckTrail').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&!b.disabled&&+b.dataset.go!==step)show(+b.dataset.go)});
 $('#coSum').addEventListener('submit',e=>{e.preventDefault();const val=$('#coPc').value.trim().toUpperCase();
  if(val==='GENZ15'){promo=val;store.set('promo',val);coSum();renderCart()}else{$('#coPm').innerHTML='<span class="err">That code didn\'t work. Try GENZ15.</span>'}});
 $('#coSum').addEventListener('click',e=>{if(e.target.closest('[data-edit]'))openD('cart')});
 const mq=matchMedia('(max-width:1060px)');$('#ckPeek').open=!mq.matches;mq.addEventListener('change',()=>$('#ckPeek').open=!mq.matches);
 $('.ck-main').addEventListener('animationend',e=>e.target.classList.remove('shake'));
}
$('#coDone')?.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;
 const ok=()=>{b.textContent='Copied!';setTimeout(()=>b.textContent=b.dataset.copy===UPI_ID?'Copy UPI ID':'Copy reference',1800)};
 navigator.clipboard?.writeText(b.dataset.copy).then(ok,()=>{b.textContent='Select & copy it above'})});
