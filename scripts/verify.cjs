// Optional browser regression tests. Run after npm run build.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url'),{resolve}=require('node:path')
const assert=require('node:assert/strict')
const studies=require('../src/studies.json')
const digest=p=>p.locator('canvas').evaluate(async c=>{
  await new Promise(r=>requestAnimationFrame(()=>r()))
  const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data
  let hash=2166136261
  for(let i=0;i<data.length;i+=4)hash=Math.imul(hash^data[i]^data[i+1]<<8^data[i+2]<<16,16777619)
  return hash>>>0
})
const local=file=>pathToFileURL(resolve(file)).href
const base=process.env.BASE_URL
const url=file=>base?new URL(file,base).href:local(file)
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 const problems=[]
 try{
 for (const [width,height,lang] of [[1366,820,'en'],[390,844,'zh']]){
  const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'})
  p.setDefaultTimeout(12000)
  await p.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async txt=>{window.copiedLink=txt}}}))
  p.on('pageerror',err=>problems.push(String(err)))
  if(!base) p.on('request',q=>{if(/^https?:/.test(q.url()))problems.push(q.url())})
  await p.goto(url('index.html')+'?lang='+lang)
  const gallery=require('./gallery.cjs')
  assert.equal(await p.locator('#rail button').count(),gallery.length)
  assert.deepEqual(await p.locator('#rail .thumb').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),gallery.map(c=>c.page+'?lang='+lang))
  // Load does not wait for guide images far below the viewport. Require every
  // cover to decode, including the ones that an ordinary visit would defer.
  assert.deepEqual(await p.evaluate(async()=>{
    const missing=[]
    await Promise.all(Array.from(document.images,async img=>{
      img.loading='eager'
      try{await img.decode()}catch{missing.push(img.getAttribute('src'))}
    }))
    return missing
  }),[])
  assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth&&[...document.images].every(i=>i.naturalWidth)))
  for(const [i,c] of studies.entries()){
    await p.locator('#rail button').nth(i).click()
    await p.locator('dialog #name').filter({hasText:c.name[+(lang==='zh')]}).waitFor()
    const href=await p.locator('#frames a').first().getAttribute('href')
    await p.goto(new URL(href,p.url()).href)
    const hash=await digest(p)
    assert(await p.evaluate(()=>[...document.querySelectorAll('footer button:not([hidden]),#clock,header nav button')].every(b=>b.getBoundingClientRect().right<=innerWidth+1)))
    await p.locator('#pause').click()
    await p.waitForFunction(()=>Number(document.querySelector('#clock').value)>Number(new URLSearchParams(location.search).get('t'))+.07)
    await p.locator('#pause').click()
    const frozen=await digest(p);assert.notEqual(hash,frozen)
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
    assert.equal(await digest(p),frozen)
    await p.reload();assert.equal(await digest(p),hash)
    await p.locator('#range').press('ArrowRight');await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r())))
    assert.notEqual(await digest(p),hash)
    await p.locator('#mix').click();await p.locator('.modes button').nth(1).click()
    await p.locator('#lang').click()
    await p.locator('#share').click()
    const replay=await p.evaluate(()=>window.copiedLink);assert(replay)
    if(replay) {
      const after=await digest(p)
      await p.goto(url('play/'+c.id+'.html')+new URL(replay).search)
      assert.equal(await digest(p),after)
    }
    if(i===2){
      await p.goto(url('play/drift.html')+'?t=1&v=0')
      const control=await digest(p)
      await p.locator('.modes button').last().click()
      assert.equal(await digest(p),control)
      await p.locator('#extra').click();assert.notEqual(await digest(p),control)
    }
    if(i===1){
      await p.goto(url('play/phase.html')+'?t=0')
      const start=await digest(p)
      await p.goto(url('play/phase.html')+'?t=60')
      assert.equal(await digest(p),start)
      await p.locator('#extra').click()
      await p.waitForFunction(()=>document.querySelector('#extra').getAttribute('aria-pressed')==='true')
      await p.locator('#extra').click()
    }
    console.log(width,c.id,'ok',hash)
    await p.goto(url('index.html')+'?lang='+lang)
  }
  await p.close()
 }
 assert.deepEqual(problems,[])
 } finally{await b.close()}
})()
