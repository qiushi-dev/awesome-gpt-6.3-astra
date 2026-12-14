// The banner and gallery use frames from the studies. The model credit uses OpenAI's unmodified SVG.
const fs=require('node:fs'),{chromium}=require('playwright')
const {resolve}=require('node:path'),{pathToFileURL}=require('node:url')
const cards=require('./gallery.cjs')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  const page=await b.newPage({viewport:{width:1920,height:548}})
  const jpg=(name,quality=90)=>page.screenshot({path:'assets/'+name+'.jpg',quality})
  const src=name=>pathToFileURL(resolve('assets/'+name+'.jpg')).href
  const paint=async body=>{
   await page.goto(pathToFileURL(resolve('index.html')).href)
   await page.setContent('<meta charset=utf-8><style>*{box-sizing:border-box}body{padding:0;margin:0;background:#081d21;color:#fffaf0;font-family:Helvetica Neue,Arial,sans-serif;overflow:hidden}</style>'+body)
   await page.evaluate(()=>document.fonts.ready)
  }
  const target=process.argv.find(x=>x.startsWith('--only='))?.slice(7)
  if(target&&!cards.some(c=>c.id===target))throw new Error('Unknown study '+target)
  if(!target){
  await paint(`<style>
  body{background:linear-gradient(90deg,#072421 0%,#072421 29%,#072421ec 35%,#07242166 50%,transparent 65%),url("${src('scroll-0')}") right 48%/72% auto no-repeat}
  main{position:absolute;top:143px;left:108px}h1{font:normal 177px/1 Georgia,serif;letter-spacing:-9px;margin:32px 0}
  small{display:flex;align-items:center;font:500 44px/1.2 "Helvetica Neue",Arial,sans-serif;letter-spacing:-1px;color:white}
  small img{width:118px;height:118px;margin:-29px 0 -29px -29px}
  @media(max-width:960px){
   main{top:89px;left:48px}h1{font-size:96px;letter-spacing:-5px;margin:24px 0}
   small{font-size:36px;letter-spacing:-.7px}small img{width:96px;height:96px;margin:-24px 0 -24px -24px}
  }
  </style><main><small><img src="${pathToFileURL(resolve('assets/openai-blossom-white.svg')).href}" alt="">GPT-6.3 Astra</small><h1>Astra Studies</h1></main>`)
  await page.locator('small img').evaluate(img=>img.decode())
  await jpg('cover',92)
  await page.setViewportSize({width:960,height:344})
  await jpg('cover-mobile',92)
  if(process.argv.includes('--banner-only'))return
  }
  await page.setViewportSize({width:960,height:550})
  fs.mkdirSync('assets/gallery',{recursive:true})
  for(const c of cards){
   if(target&&c.id!==target)continue
   // The two halves of the blind-test tile are independent stills of our landscape.
   const compare=c.id==='compare'
   const image=src(compare?'scroll-1':c.id+'-0')
   const fit=c.id==='echo'?'auto 72%':c.id==='sand'?'87% auto':'cover'
   await paint(`<style>
   .image,.clip,.shade,.art{position:absolute;inset:0}
   .image{background:center/cover url("${image}");filter:blur(14px) brightness(.65);transform:scale(1.1)}
   .art{background:center ${c.id==='drift'?'43%':'center'}/${fit} no-repeat url("${image}")}
   .echo{mask-image:linear-gradient(0deg,transparent 12%,black 24%,black 75%,transparent 87%)}
   .sand{mask-image:linear-gradient(90deg,transparent 6%,black 22%,black 78%,transparent 94%);background-size:auto 98%}
   .candy{background-position:center 26%;background-size:auto 125%}
   .clip{clip-path:polygon(57% 0,100% 0,100% 100%,43% 100%);background:center/cover url("${src('scroll-2')}")}
   .shade{background:linear-gradient(0deg,rgba(1,13,20,.85),rgba(1,13,20,.38) 24%,transparent 48%)}
   h1{position:absolute;margin:0;bottom:43px;left:47px;font-size:56px;font-weight:600;line-height:1.15;letter-spacing:-1.7px}
   b{font:25px/1.2 Menlo,monospace;letter-spacing:2px;position:absolute;left:40px;top:34px;background:#061318aa;padding:10px 16px;border:1px solid #ffffff55;border-radius:90px}
   svg{position:absolute;bottom:43px;right:44px}
   </style><div class="image"></div><div class="art ${c.id}"></div>${compare?'<div class="clip"></div>':''}<aside><div class="shade"></div><b>${c.number}</b><h1></h1><svg width="68" height="68" viewBox="0 0 68 68"><circle cx="34" cy="34" r="33" fill="#fffdf4"/><path d="M27 20L49 34L27 48Z" fill="#112a27"/></svg></aside>`)
   await page.evaluate(()=>{document.querySelector('aside').hidden=true})
   await jpg('gallery/'+c.id,86)
   for(const [i,lang] of ['en','zh','ja'].entries()){
    await page.evaluate(([t,l])=>{document.documentElement.lang=l;document.querySelector('aside').hidden=false;document.querySelector('h1').textContent=t},[c.name[i],lang])
    await jpg('gallery/'+c.id+'-'+lang,87)
   }
  }
 }finally{await b.close()}
})()
