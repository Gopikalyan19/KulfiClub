
/* ===== shop page ===== */
const CATN={Prints:'Prints',Cards:'Greeting cards',Homeware:'Homeware',Stationery:'Stationery'};
const HEAD={
 all:['THE WHOLE SHOP','Shop everything','Every print, card, mug and notebook we make. Hand-drawn in the studio, packed plastic-free.'],
 Prints:['WALL ART','Prints','Hand-drawn prints on thick 300gsm recycled card, from A5 all the way up to A2.'],
 Cards:['FOR YOUR PEOPLE','Greeting cards','Funny, cute and a little unhinged. Blank inside, with a kraft envelope.'],
 Homeware:['KITCHEN GLOW-UP','Homeware','Tea towels, mugs and totes that make chores feel less grim.'],
 Stationery:['DESK ERA','Stationery','Notebooks, bookmarks and calendars for your most organised era yet.'],
 new:['FRESH OFF THE PRESS','Just dropped','The newest designs from the studio. Get them before everyone else does.'],
 sale:['THE WEEKEND DROP','Sale','Marked-down cards, prints and bundles. Snap them up before Sunday midnight.'],
 best:['FAN FAVOURITES','Bestsellers','The ones people keep coming back for, again and again.']
};
const FLAGS=[['new','New in'],['sale','On sale'],['best','Bestsellers']];
const isF=(p,f)=>f==='sale'?!!p.was:p.t===f;
const PMIN=200,PMAX=Math.ceil(Math.max(...P.map(p=>p.p))/100)*100;
const RATES=[[0,'Any rating'],[4.7,'4.7 and up'],[4.8,'4.8 and up'],[4.9,'4.9 only']];
const SORTS={pop:(a,b)=>(b.t==='best')-(a.t==='best')||b.rv-a.rv,new:(a,b)=>(b.t==='new')-(a.t==='new')||b.rv-a.rv,lo:(a,b)=>a.p-b.p,hi:(a,b)=>b.p-a.p,rate:(a,b)=>b.r-a.r||b.rv-a.rv};
const fresh=()=>({cats:[],flags:[],max:PMAX,rate:0,q:''});
let SS=fresh();
function applyF(f){SS=fresh();if(CATN[f])SS.cats=[f];else if(FLAGS.some(x=>x[0]===f))SS.flags=[f]}
{const u=new URLSearchParams(location.search);applyF(u.get('f'));
 (u.get('c')||'').split(',').forEach(c=>{if(CATN[c]&&!SS.cats.includes(c))SS.cats.push(c)});
 (u.get('t')||'').split(',').forEach(t=>{if(FLAGS.some(x=>x[0]===t)&&!SS.flags.includes(t))SS.flags.push(t)});
 const m=+u.get('max');if(m>=PMIN&&m<PMAX)SS.max=m;
 const r=+u.get('r');if(RATES.some(x=>x[0]===r))SS.rate=r;
 SS.q=(u.get('q')||'').slice(0,60);
 if(SORTS[u.get('sort')])sort=u.get('sort')}
const match=(p,o)=>{const s={...SS,...o},q=s.q.trim().toLowerCase();
 return(!s.cats.length||s.cats.includes(p.c))&&(!s.flags.length||s.flags.some(f=>isF(p,f)))&&p.p<=s.max&&p.r>=s.rate&&(!q||(p.n+' '+p.c+' '+p.d).toLowerCase().includes(q))};

/* controls */
const ck=(type,name,v,label,extra='')=>`<label class="ck"><input type="${type}" name="${name}" value="${v}"><span class="bx" aria-hidden="true"></span><span class="lb">${label}</span>${extra}</label>`;
$('#fCat').innerHTML=Object.entries(CATN).map(([v,n])=>ck('checkbox','cat',v,n,`<span class="n" data-cn="${v}"></span>`)).join('');
$('#fFlag').innerHTML=FLAGS.map(([v,n])=>ck('checkbox','flag',v,n,`<span class="n" data-fn="${v}"></span>`)).join('');
$('#fRate').innerHTML=RATES.map(([v,n])=>ck('radio','rate',v,v?`<i aria-hidden="true">★</i> ${n}`:n)).join('');
if(!P.some(p=>p.rv)){$('#fRate').closest('fieldset').remove();$('#sort option[value=rate]')?.remove()}
const pr=$('#pMax');pr.min=PMIN;pr.max=PMAX;
$('#spCats').innerHTML=`<li><button type="button" data-cat="all" aria-pressed="false"><span class="c" style="--c:var(--butter)"><b class="disp">All</b></span>Everything</button></li>`
 +CATS.filter(c=>CATN[c[0]]).map(([n,c,i])=>`<li><button type="button" data-cat="${n}" aria-pressed="false"><span class="c" style="--c:${c}"><img src="${IMG[i]}" alt=""></span>${n}</button></li>`).join('');
function syncUI(){
 $$('#ff [name=cat]').forEach(i=>i.checked=SS.cats.includes(i.value));
 $$('#ff [name=flag]').forEach(i=>i.checked=SS.flags.includes(i.value));
 $$('#ff [name=rate]').forEach(i=>i.checked=+i.value===SS.rate);
 pr.value=SS.max;$('#fq').value=SS.q;$('#sort').value=sort}
function readUI(){
 SS.cats=$$('#ff [name=cat]:checked').map(i=>i.value);
 SS.flags=$$('#ff [name=flag]:checked').map(i=>i.value);
 SS.rate=+($('#ff [name=rate]:checked')?.value||0);
 SS.max=+pr.value;SS.q=$('#fq').value}
$('#ff').addEventListener('input',()=>{readUI();renderShop()});
$('#ff').addEventListener('submit',e=>e.preventDefault());

function renderShop(){
 const l=P.filter(p=>match(p)).sort(SORTS[sort]||SORTS.pop),n=l.length;
 $('#grid').innerHTML=n?l.map(card).join(''):`<li class="noresult"><p class="serif">Nothing matches that… yet</p><p>Try loosening a filter or two.</p><button type="button" class="btn" data-clear>Clear all filters</button></li>`;
 $('#count').innerHTML=`<b>${n}</b> ${n===1?'product':'products'}`;
 $$('[data-cn]').forEach(s=>{const k=P.filter(p=>p.c===s.dataset.cn&&match(p,{cats:[]})).length;s.textContent=k;s.closest('.ck').classList.toggle('zero',!k)});
 $$('[data-fn]').forEach(s=>{const k=P.filter(p=>isF(p,s.dataset.fn)&&match(p,{flags:[]})).length;s.textContent=k;s.closest('.ck').classList.toggle('zero',!k)});
 const pv=SS.max>=PMAX?'Any price':'Up to '+money(SS.max);
 $('#pVal').textContent=pv;pr.setAttribute('aria-valuetext',pv);
 $('#pLo').textContent=money(PMIN);$('#pHi').textContent=money(PMAX)+'+';
 pr.style.setProperty('--v',(SS.max-PMIN)/(PMAX-PMIN)*100+'%');
 /* active filter chips */
 const A=[...SS.cats.map(c=>['cat',c,CATN[c]]),...SS.flags.map(f=>['flag',f,FLAGS.find(x=>x[0]===f)[1]])];
 if(SS.max<PMAX)A.push(['max','','Up to '+money(SS.max)]);
 if(SS.rate)A.push(['rate','',(SS.rate===4.9?'4.9':SS.rate+'+')+' ★']);
 if(SS.q.trim())A.push(['q','',`“${esc(SS.q.trim())}”`]);
 $('#active').innerHTML=A.map(([k,v,t])=>`<button type="button" class="achip" data-un="${k}" data-v="${v}" aria-label="Remove filter: ${t}">${t}<span aria-hidden="true">×</span></button>`).join('')+(A.length>1?`<button type="button" class="aclear" data-clear>Clear all</button>`:'');
 $('#fN').textContent=A.length;$('#fN').hidden=!A.length;
 $('#fdone').textContent=`Show ${n} ${n===1?'result':'results'}`;
 /* page heading follows the filters */
 const key=!SS.flags.length&&SS.cats.length===1?SS.cats[0]:!SS.cats.length&&SS.flags.length===1?SS.flags[0]:!SS.cats.length&&!SS.flags.length?'all':null;
 const h=HEAD[key]||['YOUR EDIT','Your picks','A custom mix, filtered just for you.'];
 $('#spK').textContent=h[0];$('#spT').textContent=h[1];$('#spD').textContent=h[2];
 $('#crCur').hidden=key==='all';$('#crCur').textContent=h[1];
 key==='all'?$('#crShop').setAttribute('aria-current','page'):$('#crShop').removeAttribute('aria-current');
 document.title=(key==='all'?'Shop all':h[1])+' | Kulfi Club';
 const tile=key==='all'?'all':CATN[key]?key:'';
 $$('#spCats [data-cat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===tile));
 $$('nav.main>ul>li>a').forEach(a=>{const hr=a.getAttribute('href');a.classList.toggle('on',hr.startsWith('shop.html')&&(new URLSearchParams(hr.split('?')[1]||'').get('f')||'all')===key)});
 /* keep the URL shareable */
 const u=new URLSearchParams();
 if(SS.cats.length)u.set('c',SS.cats.join(','));if(SS.flags.length)u.set('t',SS.flags.join(','));
 if(SS.max<PMAX)u.set('max',SS.max);if(SS.rate)u.set('r',SS.rate);if(SS.q.trim())u.set('q',SS.q.trim());if(sort!=='pop')u.set('sort',sort);
 try{history.replaceState(null,'',location.pathname+(u.toString()?'?'+u:''))}catch(_){}
}

document.addEventListener('click',e=>{
 const t=e.target,un=t.closest('[data-un]');
 if(un){const k=un.dataset.un,v=un.dataset.v;
  if(k==='cat')SS.cats=SS.cats.filter(x=>x!==v);else if(k==='flag')SS.flags=SS.flags.filter(x=>x!==v);
  else if(k==='max')SS.max=PMAX;else if(k==='rate')SS.rate=0;else SS.q='';
  syncUI();renderShop();($('#active button')||$('#fopen')).focus();return}
 if(t.closest('[data-clear]')){SS=fresh();syncUI();renderShop();return}
 const cb=t.closest('[data-cat]');
 if(cb){SS=fresh();if(cb.dataset.cat!=='all')SS.cats=[cb.dataset.cat];syncUI();renderShop();return}
 const a=t.closest('a[href^="shop.html"]');
 if(a){e.preventDefault();applyF(new URLSearchParams(a.getAttribute('href').split('?')[1]||'').get('f'));syncUI();renderShop();scrollTo({top:0,behavior:reduce?'auto':'smooth'})}
});
$('#fopen').onclick=()=>openD('filters');
$('#fdone').onclick=()=>closeD();
const FL=$('#filters'),fmq=matchMedia('(min-width: 961px)');
const fsync=()=>{if(fmq.matches){if(FL.classList.contains('on'))closeD(true);FL.removeAttribute('aria-hidden')}else if(!FL.classList.contains('on'))FL.setAttribute('aria-hidden','true')};
fmq.addEventListener('change',fsync);fsync();
syncUI();
