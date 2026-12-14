// Exercise the complete gallery, including independent studies and the blind test.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url'),{resolve}=require('node:path')
const assert=require('node:assert/strict'),cards=require('./gallery.cjs')
const {cards:features}=require('./features.cjs')
const root=process.env.BASE_URL?new URL('index.html',process.env.BASE_URL).href:pathToFileURL(resolve('index.html')).href
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  for(const [width,height,language] of [[1366,840,'en'],[390,844,'zh'],[320,700,'en']]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<500,reducedMotion:'reduce'})
   page.setDefaultTimeout(6500)
   if(process.env.BASE_URL)page.setDefaultNavigationTimeout(60000)
   const errors=[],zh=+(language==='zh')
   page.on('pageerror',e=>errors.push(e.message))
   await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:v=>window.clipped=v}}))
   await page.goto(root+'?lang='+language)
   assert.equal(await page.innerText('.eyebrow'),'GPT-6.3 Astra')
   assert(await page.locator('.eyebrow img').evaluate(img=>img.naturalWidth>0&&img.src.endsWith('/openai-blossom-white.svg')))
   const fits=()=>page.evaluate(()=>document.body.scrollWidth<=innerWidth&&
    [...document.querySelectorAll('dialog[open],.project,#filters')].every(n=>n.scrollWidth<=n.clientWidth+1))
   assert(await fits())
   assert.equal(await page.locator('.thumb').count(),cards.length)
   assert(await page.evaluate(()=>{
    const art=[...document.querySelectorAll('.thumb img')]
    return art.every(i=>i.naturalWidth===960&&i.naturalHeight===550&&i.offsetHeight===art[0].offsetHeight)
   }))
   const reply=await page.getAttribute('#replies','href')
   assert(reply.includes('only=reply')&&reply.includes('pick=all'))
   await page.click('#showcase')
   assert.equal(await page.locator('#links .project').count(),features.length)
   const tileRows=await page.locator('#links h3 a').evaluateAll(list=>list.map(a=>[a.hash,a.getBoundingClientRect().top]))
   assert.deepEqual(tileRows.map(r=>r[0]),features.map(f=>'#case-'+f.slug))
   assert.equal(tileRows.filter(r=>r[1]===tileRows[0][1]).length,width>980?4:2)
   await page.locator('#links h3 a').first().click()
   const sources=await page.locator('#caseDialog[open] #caseActions a').evaluateAll(list=>list.map(x=>x.href))
   assert(sources.includes('https://x.com/redkendl/status/2132097856182132875'))
   assert(sources.some(url=>url.startsWith('https://github.com/MaksZeD/motion-remix/tree/')))
   assert.equal(await page.getAttribute('#caseActions [data-action=frames]','href'),'paths.html?lang='+language+'#remix')
   for(const c of features){
    const values=await page.evaluate(()=>({
     id:document.querySelector('#caseDialog[open]')?.dataset.slug,
     name:document.querySelector('#caseName').textContent,
     links:[...document.querySelectorAll('#caseActions a')].map(a=>a.getAttribute('href'))
    }))
    assert.equal(values.id,c.slug)
    assert.equal(values.name,c.name[zh])
    for(const link of [c.url,c.demo,c.prompt,c.source,c.codeReply].filter(Boolean))assert(values.links.includes(link),c.slug+' '+link)
    assert.equal(values.links.length,new Set(values.links).size)
    assert(await fits())
    await page.click('#caseNext')
   }
   await page.click('#caseCopy')
   assert((await page.evaluate(()=>window.clipped)).endsWith('index.html?lang='+language+'#case-remix'))
   await page.click('#casePrev')
   assert.equal(await page.locator('#caseDialog').getAttribute('data-slug'),features.at(-1).slug)
   await page.keyboard.press('Escape')
   await page.waitForFunction(()=>location.hash==='#discover')
   for(const [key,test] of Object.entries({demo:f=>f.demo&&!f.about,prompts:f=>f.brief,code:f=>f.source,stories:f=>f.story||f.test,red:f=>f.note,all:()=>true})){
    await page.click('#filters button[value="'+key+'"]')
    assert.deepEqual(await page.locator('.project').evaluateAll(list=>list.map(a=>a.dataset.slug)),features.filter(test).map(f=>f.slug))
    assert(await fits())
   }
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
   console.log(width,'gallery ·',features.length,'community cards and',cards.length,'original tiles, prompts, sources, filters and navigation passed')
  }
 }finally{await browser.close()}
})()
