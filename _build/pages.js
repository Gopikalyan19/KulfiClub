
/* ===== content pages (about, contact, help, policies) ===== */
function renderPage(){$$('[data-gbp]').forEach(e=>e.textContent=money(+e.dataset.gbp))}
{const pg=location.pathname.split('/').pop();$$('nav.main>ul>li>a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')===pg))}

/* about */
if($('#abDesigns')){$('#abDesigns').textContent=P.length;const all=P.flatMap(p=>p.reviews||[]);
 if(all.length){$('#abRating').textContent=(all.reduce((s,r)=>s+Math.min(5,+r.stars),0)/all.length).toFixed(1)+'★';$('#abRating').nextElementSibling.textContent='Average from '+all.length+' customer review'+(all.length>1?'s':'')}
 else $('#abRating').closest('li').remove()}
if($('#abStock')){if(SITE.stockists.length)$('#abStock').innerHTML=SITE.stockists.map(x=>`<li><b>${esc(x.name)}</b><span>${esc(x.city||'')}</span></li>`).join('');else $('#stockists').remove()}

/* demo forms: check fields, then confirm without sending anything */
function demoForm(id,status,ok){const f=$('#'+id);if(!f)return;const fields=()=>[...f.elements].filter(x=>x.willValidate);
 f.addEventListener('submit',e=>{e.preventDefault();const s=$('#'+status),bad=fields().filter(x=>!x.checkValidity());
  fields().forEach(x=>x.setAttribute('aria-invalid',!x.checkValidity()));
  if(bad.length){s.className='note err';s.textContent=bad.length===1?'Please check the highlighted field.':'Please check the highlighted fields.';bad[0].focus();return}
  const r=ok();s.className=r.err?'note err':'note ok';s.textContent=r.err||r;if(r.err)return;f.reset();fields().forEach(x=>x.removeAttribute('aria-invalid'))});
 f.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true'&&e.target.checkValidity())e.target.setAttribute('aria-invalid','false')})}
demoForm('ctf','cts',()=>`Thanks, ${$('#cn').value.trim().split(/\s+/)[0]}! This is a demo store, so your message wasn't actually sent.`);
/* track: looks up orders placed through the demo checkout (saved in this browser) */
demoForm('trf','trs',()=>{const n=$('#tro').value.trim().toUpperCase(),em=$('#tre').value.trim().toLowerCase(),o=store.get('orders',[]).find(x=>x.n===n&&x.em.toLowerCase()===em);
 if(!o)return{err:"We couldn't find an order with that number and email. Demo orders are only saved in the browser they were placed in."};
 const d=x=>new Date(x).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
 return `Order ${o.n}: placed ${d(o.at)}, ${o.pay==='cod'?'being packed (pay on delivery)':o.pay==='upi'?'waiting for your UPI payment':'waiting for your bank transfer'}. Estimated delivery by ${d(o.eta)} to ${o.tw} ${o.pz}.`});
{const n=new URLSearchParams(location.search).get('order');if(n&&$('#tro'))$('#tro').value=n}
{const t=new URLSearchParams(location.search).get('topic'),o=t&&$('#ctp')&&[...$('#ctp').options].find(o=>o.value===t);if(o){o.defaultSelected=true;$('#ctp').value=t}}

/* help: FAQs with search */
const FAQ=[
 ['Orders','Can I change or cancel my order?','Yes, as long as it hasn’t shipped yet. Email us your order number as soon as you can and we’ll do our best.'],
 ['Orders','Which payment methods do you accept?','Cash on delivery, UPI and bank transfer (NEFT or IMPS). We don’t take card payments online.'],
 ['Orders','Is there a fee for cash on delivery?','Yes, a small ₹49 handling fee. Paying by UPI or bank transfer is free.'],
 ['Orders','Do you have discount codes?','New newsletter subscribers get 15% off their first order. Sign up at the bottom of any page.'],
 ['Products','Do prints come framed?','No, prints arrive unframed so you can pick a frame you love. They fit standard A-size frames.'],
 ['Products','What paper do you use?','Prints are on 300gsm recycled card and greeting cards on 350gsm recycled card. Notebooks use FSC-certified paper.'],
 ['Products','Will my print look like the photo?','Very close. Screens vary a little, but we photograph everything in natural light so the colours are as true as possible.'],
 ['Gifts','Can I send an order as a gift?','Yes. Add the recipient’s address as the delivery address and we’ll leave the receipt out of the parcel.'],
 ['Gifts','Do you offer gift wrap?','Every order is wrapped in paper as standard. Fancier gift wrap is coming soon.'],
 ['Delivery','Do you deliver to my PIN code?','We deliver to almost every PIN code in India. A few remote areas may take a couple of extra days.'],
 ['Delivery','Do you ship internationally?','Not yet: we only deliver within India for now. International shipping is on our wish list.'],
 ['Delivery','My parcel arrived damaged. What now?','Sorry about that! Send us a photo within 14 days and we’ll send a free replacement.']
];
if($('#faqList')){
 $('#faqList').innerHTML=[...new Set(FAQ.map(x=>x[0]))].map(g=>`<div class="faq-g"><h3>${g}</h3>${FAQ.filter(x=>x[0]===g).map(([,q,a])=>`<details class="faq"><summary>${q}</summary><div class="in"><p>${a}</p></div></details>`).join('')}</div>`).join('');
 const inp=$('#faqq');
 inp.addEventListener('input',()=>{const v=inp.value.trim().toLowerCase();let n=0;
  $$('.faq').forEach(d=>{const hit=!v||d.textContent.toLowerCase().includes(v);d.hidden=!hit;d.open=!!v&&hit;if(hit)n++});
  $$('.faq-g').forEach(g=>g.hidden=!$$('.faq:not([hidden])',g).length);
  $('#faqNone').hidden=n>0;
  $('#faqCount').innerHTML=!v?'':n?`<a href="#faq">${n} matching ${n===1?'answer':'answers'} below ↓</a>`:'No matches yet. Try “delivery”, “frame” or “gift”.'});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#faq').scrollIntoView({behavior:reduce?'auto':'smooth'})}});
}

/* policies: highlight the section in view, cookie preferences */
if($('.pl-nav')&&window.IntersectionObserver){const L=$$('.pl-nav a');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)L.forEach(a=>a.setAttribute('aria-current',a.hash==='#'+e.target.id))}),{rootMargin:'-35% 0px -60% 0px'});
 $$('.pl-body article').forEach(a=>io.observe(a))}
if($('#ckf')){const f=$('#ckf'),c=store.get('cookies',{analytics:false,marketing:false});
 f.elements.analytics.checked=!!c.analytics;f.elements.marketing.checked=!!c.marketing;
 f.addEventListener('submit',e=>{e.preventDefault();store.set('cookies',{analytics:f.elements.analytics.checked,marketing:f.elements.marketing.checked});$('#cks').className='note ok';$('#cks').textContent='Saved. You can change this any time.'})}
