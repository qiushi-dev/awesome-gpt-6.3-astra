// Run this against a loopback or Pages origin. file:// deliberately falls
// back to the gallery link in browsers that restrict canvas reads.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const http=require('node:http'),{once}=require('node:events')
const {resolve}=require('node:path'),fs=require('node:fs')
const {items}=require('./collection.cjs')
const root=resolve('.')
const js=process.env.BASE_URL
const testServer=http.createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost/').pathname
 if(!(/^\/(?:collection\.html|assets\/(?:guide|gallery)\/[a-z0-9.-]+\.(?:jpg|svg))$/.test(path))||!fs.existsSync(root+path)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',path.endsWith('.html')?'text/html; charset=utf-8':path.endsWith('.svg')?'image/svg+xml':'image/jpeg')
 res.end(fs.readFileSync(root+path))
})
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  if(!js){testServer.listen(0,'127.0.0.1');await once(testServer,'listening')}
  const origin=js||'http://127.0.0.1:'+testServer.address().port+'/'
  const folder=process.env.PREVIEW_DIR
  if(folder)fs.mkdirSync(folder,{recursive:true})
  const samples=['scroll','p-remix','p-afterrain','sand','p-orbit','p-pcatlas','p-sonomika','p-letter','phase','p-lastdrop','candy','p-sectors']
  assert(samples.every(id=>items.some(c=>c.id===id)))
  for(const [width,lang] of [[1370,'en'],[390,'zh'],[320,'en']]){
   const page=await b.newPage({viewport:{width,height:860},acceptDownloads:true,hasTouch:width<500})
   const errors=[]
   page.setDefaultTimeout(js?23000:6800)
   page.on('pageerror',e=>errors.push(e.message))
   page.on('request',r=>{if(!r.url().startsWith(origin)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:image/png;'))errors.push(r.url().slice(0,96))})
   await page.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{writeText:s=>window.lastCopy=s}})
    Object.defineProperty(navigator,'share',{value:args=>window.lastShare=args})
   })
   for(const count of (js?[4,12]:[1,2,3,4,5,6,7,8,9,10,11,12])){
    const config=new URLSearchParams({t:count===12?'A long title · 十二件作品与创作笔记 · A closer look at the work':lang==='zh'?'从画卷到光环':'Light in motion',p:samples.slice(0,count).join('.')})
    const location=new URL('collection.html?lang='+lang+'#gallery?'+config,origin).href
    await page.goto(location)
    const q=selector=>page.locator(selector)
    await q('#wall article').nth(count-1).waitFor()
    assert.equal(await q('#wall article').count(),count)
    await page.click('#poster')
    await q('#sheetArt').waitFor()
    assert.equal(await q('#sheet').count(),1)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth&&Array.from(document.querySelectorAll('dialog,.heading,.actions')).every(el=>el.scrollWidth<=el.clientWidth+1)))
    assert(!await page.evaluate(()=>window.lastShare))
    assert.equal(await q('#sheetArt').evaluate(c=>c.width),1440)
    const started=page.waitForEvent('download')
    await page.click('#sheetSave')
    const file=await started
    assert.equal(file.suggestedFilename(),'astra-gallery.png')
    const data=fs.readFileSync(await file.path())
    assert.equal(data.readUInt32BE(16),1440)
    assert(data.readUInt32BE(20)>630&&data.length>20000)
    if(folder&&[1,4,9,12].includes(count)){
     fs.writeFileSync(resolve(folder,lang+count+'.png'),data)
     await page.screenshot({path:resolve(folder,width+'-'+lang+count+'.jpg'),quality:85})
    }
    await page.click('#sheetCopy')
    const link=await page.evaluate(()=>window.lastCopy)
    assert(link.startsWith('https://qiushi-dev.github.io/awesome-gpt-6.3-astra/collection.html?'))
    await page.click('#sheetSend')
    assert.equal(await page.evaluate(()=>window.lastShare.url),link)
    await page.evaluate(()=>{window.lastShare=undefined})
    await page.keyboard.press('Escape')
    await page.waitForFunction(()=>!document.querySelector('#sheetSave').hasAttribute('href'))
   }
   assert.deepEqual(errors,[])
   console.log(width,lang,'poster download and share state passed')
   await page.close()
  }
 }finally{if(!js)testServer.close();await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
