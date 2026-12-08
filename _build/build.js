/* Builds shop.html and product.html from index.html.
   The home page is the source for the header, footer, styles, product data and shared scripts.
   Edit the home page (or the files in this folder), then run:  node _build/build.js */
const fs=require('fs'),path=require('path');
const SRC=__dirname,ROOT=path.join(__dirname,'..');
const rd=f=>fs.readFileSync(path.join(SRC,f),'utf8');
const H=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
function rep(s,a,b,label){if(!s.includes(a))throw new Error('Build step failed, text not found: '+label);return s.replace(a,()=>b)}
function repRe(s,re,fn,label){if(!re.test(s))throw new Error('Build step failed, pattern not found: '+label);return s.replace(re,fn)}
const news=H.match(/<div class="scal-u" aria-hidden="true"><\/div>\n<section class="news sec"[\s\S]*?<\/section>/)[0];

function page({file,title,name,style=name,script=name,renderFn,setFilter,extra=s=>s,newsletter=true}){
 let S=H;
 S=rep(S,'<title>Kulfi Club | Illustrated Gifts</title>',`<title>${title} | Kulfi Club</title>`,'title');
 // anchors in the shared shell that only exist on the home page (rewritten before the page's own content goes in)
 S=S.replace(/href="#(?!main"|shop"|story")([\w-]+)"/g,'href="index.html#$1"');
 S=repRe(S,/<main id="main">[\s\S]*?<\/main>/,()=>rd(name+'-main.html')+'\n'+(newsletter?news:'')+'\n</main>','main');
 S=rep(S,'v.startsWith(\'#\')?`href="${v}"`','v.startsWith(\'#\')?`href="index.html${v}"`','dropdown anchors');
 S=rep(S,'</style>',rd(style+'.css')+'</style>','css');
 // home-only scripts become no-ops; the product grid goes through this page's renderer
 S=rep(S,"$('#vibes').innerHTML=","if($('#vibes'))$('#vibes').innerHTML=",'vibes');
 S=rep(S,"$('#chips').innerHTML=","if($('#chips'))$('#chips').innerHTML=",'chips');
 S=rep(S,"$('#sort').onchange=","if($('#sort'))$('#sort').onchange=",'sort');
 S=rep(S,"$('#nf').addEventListener(","if($('#nf'))$('#nf').addEventListener(",'newsletter');
 S=rep(S,'function renderGrid(){',`function renderGrid(){return ${renderFn}();`,'renderGrid');
 S=rep(S,'function setFilter(f){filter=f;renderGrid()}',`function setFilter(f){${setFilter}}`,'setFilter');
 S=repRe(S,/\/\* hero carousel \*\/\n([\s\S]*?mark\(\);play\(\);)/,(m,b)=>'/* hero carousel (home only) */\nif($(\'#slides\')){\n'+b+'\n}','hero');
 S=repRe(S,/(\/\* countdown[^\n]*\n)([\s\S]*?tick\(\);setInterval\(tick,1000\);)/,(m,c,b)=>c+'if($(\'#cd\')){\n'+b+'\n}','countdown');
 S=extra(S);
 S=rep(S,'\nsetCur(cur);\n}',rd(script+'.js')+'\nsetCur(cur);\n}','page script');
 fs.writeFileSync(path.join(ROOT,file),S);
 console.log('built',file,(Buffer.byteLength(S)/1024|0)+'KB');
}

page({file:'shop.html',title:'Shop all',name:'shop',renderFn:'renderShop',
 setFilter:'applyF(f==="all"?null:f);syncUI();renderShop()'});
page({file:'product.html',title:'Product',name:'product',renderFn:'renderProduct',
 setFilter:'location.href="shop.html"+(f&&f!=="all"?"?f="+f:"")',
 extra:s=>rep(s,"function saveCart(){store.set('cart',cart);renderCart()}","function saveCart(){store.set('cart',cart);renderCart();ppFree()}",'saveCart hook')});
// checkout: no payment provider; orders are saved in the browser
page({file:'checkout.html',title:'Checkout',name:'checkout',renderFn:'renderCheckout',newsletter:false,
 setFilter:'location.href="shop.html"+(f&&f!=="all"?"?f="+f:"")',
 extra:s=>rep(s,"function saveCart(){store.set('cart',cart);renderCart()}","function saveCart(){store.set('cart',cart);renderCart();coSum()}",'saveCart hook')});
// content pages share pages.css and pages.js
for(const [file,title] of [['about.html','Our story'],['contact.html','Contact'],['help.html','Help centre'],['policies.html','Policies']])
 page({file,title,name:file.replace('.html',''),style:'pages',script:'pages',renderFn:'renderPage',
  setFilter:'location.href="shop.html"+(f&&f!=="all"?"?f="+f:"")'});
