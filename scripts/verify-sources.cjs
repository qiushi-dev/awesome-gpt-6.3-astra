// Visit shared links directly, without the gallery or any third-party requests.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
const fs=require('node:fs'),{pathToFileURL}=require('node:url'),{resolve}=require('node:path')
const collection=require('./gallery.cjs')
const root=process.env.BASE_URL||pathToFileURL(resolve('.')+'/').href
const live='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'
const repo='https://github.com/qiushi-dev/awesome-gpt-6.3-astra/blob/main/'
const folder=process.env.PREVIEW_DIR
if(folder)fs.mkdirSync(folder,{recursive:true})
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  for(const [width,height,lang] of [[1330,820,'en'],[390,844,'zh'],[320,624,'en']]){
   const page=await b.newPage({viewport:{width,height},hasTouch:width<500,acceptDownloads:true,reducedMotion:'reduce'})
   const errors=[]
   const q=s=>page.locator(s)
   const n=Number(lang==='zh')
   page.setDefaultTimeout(process.env.BASE_URL?23000:8000)
   page.setDefaultNavigationTimeout(60000)
   page.on('pageerror',e=>errors.push(e.message))
   page.on('request',r=>{
    if(/^https?:/.test(r.url())&&(!r.url().startsWith(root)||/\.(jpg|svg|png)(?:\?|$)/.test(r.url())))errors.push('Unexpected dependency '+r.url())
   })
   await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:s=>{
     if(window.denyCopy)throw Error('Clipboard unavailable')
     window.saved=s
   }}}))
   const fits=()=>page.evaluate(()=>[document.documentElement,...document.querySelectorAll('header,footer,.notes,dialog[open],#materials')].every(e=>e.scrollWidth<=e.clientWidth+1))
   const shot=async label=>{if(folder)await page.screenshot({path:resolve(folder,width+'-'+label+'.jpg'),quality:88})}
   for(const card of collection){
    const entry=new URL(card.page,root)
    entry.search='?lang='+lang+(card.frames.length?'&t=3.35':'')
    await page.goto(entry.href)
    assert.equal(await q('meta[property="og:image"]').getAttribute('content'),live+'assets/gallery/'+card.id+'.jpg')
    assert.equal(await q('meta[name="twitter:image"]').getAttribute('content'),live+'assets/gallery/'+card.id+'.jpg')
    assert.equal(await q('a[href="'+repo+card.source+'"]').count()>0,true,card.id+' code')
    assert(await fits(),card.id+' '+width)
    if(!card.frames.length)continue
    await shot(card.id)
    const stamp=()=>q('#clock').inputValue()
    assert.equal(Number(await stamp()),3.35)
    await q('#guide').click()
    assert.equal(await q('dialog #brief').innerText(),card.prompt[n])
    assert.equal(await q('#inspect').innerText(),card.check[n])
    assert(await q('#source').isVisible())
    assert(await fits())
    await q('#copyPrompt').click()
    assert.equal(await page.evaluate(()=>window.saved),card.prompt[n])
    await shot(card.id+'-guide')
    await q('#done').click()
    await q('#guide').click()
    assert.equal(await q('#copyPrompt').innerText(),lang==='zh'?'复制提示词':'Copy brief')
    assert.equal(await q('.note-body').evaluate(el=>el.scrollTop),0)
    await page.evaluate(()=>window.denyCopy=true)
    await q('#copyPrompt').click()
    assert(await q('#copyManual').isVisible())
    assert.equal(await q('#copyManual').inputValue(),card.prompt[n])
    assert(await fits())
    assert.equal(await q('#htmlFile').evaluate(a=>a.href),entry.href.split('?')[0])
    if(process.env.BASE_URL){
     const [download]=await Promise.all([page.waitForEvent('download'),q('#htmlFile').click()])
     assert.equal(download.suggestedFilename(),card.id+'.html')
     assert(fs.readFileSync(await download.path()).equals(fs.readFileSync(card.page)))
    }
    await page.keyboard.press('Escape')
    await q('dialog').waitFor({state:'hidden'})
    assert.equal(Number(await stamp()),3.35)
    await q('#lang').click()
    await q('#pause').click()
    await page.waitForFunction(()=>Number(document.querySelector('#clock').value)>3.4)
    await q('#guide').click()
    const paused=await stamp()
    assert.equal(await q('#brief').innerText(),card.prompt[1-n])
    assert(await q('#copyManual').isHidden())
    assert.equal(await stamp(),paused)
    assert(await fits())
    await q('#done').click()
    await page.waitForFunction(t=>document.querySelector('#clock').value!==t,paused)
    await q('#pause').click()
    await q('#share').click()
    assert(await q('dialog input').isVisible())
    assert(await q('#materials').isHidden())
    await q('#done').click()
   }
   assert.deepEqual(errors,[])
   console.log(width,lang,'· nine preview images, GitHub sources, brief dialogs, clipboard, files and playback state passed')
   await page.close()
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
