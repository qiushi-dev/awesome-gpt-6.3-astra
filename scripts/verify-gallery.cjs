// Exercise the complete gallery, including independent studies and the blind test.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url'),{resolve}=require('node:path')
const assert=require('node:assert/strict'),cards=require('./gallery.cjs')
const root=process.env.BASE_URL?new URL('index.html',process.env.BASE_URL).href:pathToFileURL(resolve('index.html')).href
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  for(const [width,height,language] of [[1366,840,'en'],[390,844,'zh'],[320,700,'en']]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<500,reducedMotion:'reduce'})
   page.setDefaultTimeout(6500)
   const errors=[],zh=+(language==='zh')
   page.on('pageerror',e=>errors.push(e.message))
   await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:v=>window.clipped=v}}))
   await page.goto(root+'?lang='+language)
   assert.equal(await page.innerText('.eyebrow'),'GPT-6.3 Astra')
   assert(await page.locator('.eyebrow img').evaluate(img=>img.naturalWidth>0&&img.src.endsWith('/openai-blossom-white.svg')))
   const fits=()=>page.evaluate(()=>document.body.scrollWidth<=innerWidth&&document.querySelector('dialog').scrollWidth<=innerWidth)
   assert(await fits())
   assert.equal(await page.locator('.thumb').count(),cards.length)
   assert(await page.evaluate(()=>{
    const art=[...document.querySelectorAll('.thumb img')]
    return art.every(i=>i.naturalWidth===960&&i.naturalHeight===550&&i.offsetHeight===art[0].offsetHeight)
   }))
   const reply=await page.getAttribute('#replies','href')
   assert(reply.includes('only=reply')&&reply.includes('pick=all'))
   const sources=await page.locator('#links a').evaluateAll(list=>list.map(x=>x.href))
   assert(sources.includes('https://x.com/redkendl/status/2132097856182132875'))
   assert(sources.some(url=>url.startsWith('https://github.com/MaksZeD/motion-remix/tree/')))
   assert.equal(await page.getAttribute('#links .project h3 a','href'),'paths.html?lang='+language+'#remix')
   for(const [n,c] of cards.entries()){
    const slot=page.locator('.card').nth(n)
    assert.equal(await slot.locator('.thumb').getAttribute('href'),c.page+'?lang='+language)
    await slot.locator('button').click()
    await page.waitForSelector('dialog[open]')
    assert.equal(await page.textContent('#name'),c.name[zh])
    assert.equal(await page.getAttribute('#file','href'),c.page)
    assert.equal(await page.getAttribute('.primary','href'),c.page+'?lang='+language)
    assert((await page.getAttribute('#source','href')).endsWith('/'+c.source))
    await page.click('#copy')
    assert.equal(await page.evaluate(()=>window.clipped),c.prompt[zh])
    assert(await fits())
    if(n%2)await page.keyboard.press('Escape')
    else await page.click('#close')
    await page.waitForSelector('dialog',{state:'hidden'})
   }
   const doc=await page.evaluateHandle(()=>document)
   await page.click('#lang')
   assert(await page.evaluate(old=>old===document,doc))
   assert.equal(await page.locator('.brand').getAttribute('href'),'./?lang='+(zh?'en':'zh'))
   assert.equal(await page.locator('.desc h3').first().textContent(),cards[0].name[1-zh])
   assert(await fits())
   assert.deepEqual(errors,[])
   await page.close()
   console.log(width,'gallery · eight uniform previews, briefs, copy, source, download and navigation passed')
  }
 }finally{await browser.close()}
})()
