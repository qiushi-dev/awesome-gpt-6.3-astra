// Compose the three workshop cards and the social preview from our renderers.
const {chromium}=require('playwright'),fs=require('node:fs')
const {pathToFileURL}=require('node:url'),{resolve}=require('node:path')
const studies=require('../src/showcase.json')
const src=name=>pathToFileURL(resolve('assets/'+name)).href
const art=name=>src('gallery/'+name+'.jpg')
function poster(id){
 if(id==='frames'){
  const cards=['garden','remix','shibuya'].map((name,i)=>'<img class="shot" style="transform:translate('+(i-1)*292+'px,'+(i===1?0:13)+'px) rotate('+(i-1)*8+'deg)" src="'+src('guide/'+name+'-en.svg')+'">').join('')
  return '<div class="storyboard">'+cards+'<div class="ticker"></div><div class="needle"></div></div>'
 }
 if(id==='curate'){
  return '<div class="desk">'+['scroll','sand','drift','phase','pool','line','candy','compare','scroll'].map(n=>'<img src="'+art(n)+'">').join('')+'</div>'
 }
 if(id==='reel'){
  return '<div class="reel">'+['scroll','sand','phase','drift'].map(n=>'<img src="'+art(n)+'">').join('')+'<div class="movie"><span></span></div></div>'
 }
}
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  const page=await browser.newPage({viewport:{width:960,height:550}})
  await page.goto(pathToFileURL(resolve('index.html')).href)
  for(const study of studies){
   await page.setContent(`<html><meta charset="utf-8"><style>
    *{box-sizing:border-box}
    body{margin:0;background:#103135;overflow:hidden;font-family:Helvetica Neue,Arial,sans-serif;color:#fffdf3}
    .reel{display:grid;grid-template-columns:1fr 1fr;position:relative}
    .reel img{width:480px;height:275px;object-fit:cover}
    .movie{position:absolute;left:418px;top:213px;display:grid;place-items:center;border:4px solid #fff9e9;width:124px;height:124px;border-radius:100%;background:#061721ac;box-shadow:0 5px 20px #0004}
    .movie span{width:0;height:0;margin-left:13px;border:27px solid transparent;border-left:44px solid white;border-right:none}
    .storyboard{width:100%;height:100%;background:radial-gradient(at 50% 35%,#934734,#411f28 70%);display:grid;place-items:center}
    .shot{position:absolute;object-fit:cover;object-position:center top;height:300px;width:328px;top:56px;border:6px solid #fffcf0;border-radius:13px;box-shadow:0 14px 26px #0005}
    .shot:nth-child(2){z-index:1}
    .ticker{position:absolute;top:390px;height:26px;background:repeating-linear-gradient(90deg,#f8e1b4 0,#f8e1b4 2px,transparent 2px,transparent 20px);width:100%}
    .needle{position:absolute;top:363px;width:6px;height:100px;background:#ff9d5a;box-shadow:0 0 10px #ff952a66}
    .needle:before{content:'';position:absolute;top:0;left:-16px;border:19px solid transparent;border-top:28px solid #ff9d5a}
    .desk{position:absolute;width:1150px;left:-100px;top:-82px;border-radius:12px;display:grid;grid-template-columns:repeat(3,1fr);transform:rotate(-12deg);gap:16px;background:#f6e7cb;padding:14px}
    .desk img{width:100%;aspect-ratio:96/55;border-radius:9px}
    .shade{position:absolute;z-index:2;inset:0;background:linear-gradient(0deg,#01141cf5 0%,#041a23a8 21%,transparent 48%)}
    h1{position:absolute;margin:0;bottom:43px;left:47px;font-size:56px;font-weight:600;line-height:1.15;letter-spacing:-1.7px}
    b{font:25px/1.2 Menlo,monospace;letter-spacing:2px;position:absolute;left:40px;top:34px;background:#061318aa;padding:10px 16px;border:1px solid #ffffff55;border-radius:90px}
    svg{position:absolute;bottom:43px;right:44px}
    </style>${poster(study.id)}<aside class="shade" hidden><b>${study.number}</b><h1></h1><svg width="68" height="68" viewBox="0 0 68 68"><circle cx="34" cy="34" r="33" fill="#fffdf4"/><path d="M21 47L47 21M22 21H47V46" fill="none" stroke="#112a27" stroke-width="5"/></svg></aside></html>`)
   await page.evaluate(()=>Promise.all([...document.images].map(im=>im.decode())))
   const snap=postfix=>page.screenshot({path:'assets/gallery/'+study.id+postfix+'.jpg',quality:88})
   await snap('')
   for(const [i,lang] of ['en','zh','ja'].entries()){
    await page.evaluate(([n,lang])=>{document.querySelector('aside').hidden=false;document.documentElement.lang=lang;document.querySelector('h1').textContent=n},[study.name[i],lang])
    await snap('-'+lang)
   }
  }
  await page.setViewportSize({width:1200,height:630})
  await page.setContent(`<meta charset=utf-8><style>
   *{box-sizing:border-box}body{margin:0;color:#fffcec;background:#082c29;font:500 29px Helvetica Neue,Arial,sans-serif;overflow:hidden}
   .jade{position:absolute;left:220px;height:630px;width:1100px;object-fit:cover}
   .ink{position:absolute;inset:0;background:linear-gradient(90deg,#082c29 0% 21%,#082c29eb 27%,#082c2933 54%,transparent 77%),linear-gradient(0deg,#082324cb,transparent 26%)}
   article{position:absolute;inset:98px 62px 54px}
   .credit{display:flex;align-items:center;gap:2px}
   .credit img{width:85px;height:85px;margin:-22px -3px -22px -21px}
   h1{font:normal 126px/.89 Georgia,serif;letter-spacing:-6px;margin:38px 0 34px}
   small{font-size:24px;color:#ffe6bc}
   footer{position:absolute;left:0;right:0;display:flex;bottom:0;justify-content:space-between;font-size:21px}
   </style><img class="jade" src="${src('scroll-0.jpg')}"><div class="ink"></div><article><div class="credit"><img src="${src('openai-blossom-white.svg')}">GPT-6.3 Astra</div>
   <h1>Astra<br>Studies</h1><small>Play · Inspect · Remix</small>
   <footer><span>github.com/qiushi-dev</span><span>Interactive gallery</span></footer></article>`)
  await page.evaluate(()=>Promise.all([...document.images].map(im=>im.decode())))
  await page.screenshot({path:'assets/share.jpg',quality:92})
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
