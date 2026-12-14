// Check local pages or the deployed collection without loading third-party notes.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url'),{resolve}=require('node:path')
const assert=require('node:assert/strict')
const {notes}=require('../data/rednote.json')
const url=file=>process.env.BASE_URL?new URL(file,process.env.BASE_URL).href:pathToFileURL(resolve(file)).href
const isReply=n=>['reply-text','reply-image','fragment','followup','reply-project'].includes(n.kind)
const hot=n=>n.likes>300||n.saves>300||n.comments>100
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  for(const [width,height,lang] of [[1366,850,'en'],[390,844,'zh'],[320,700,'en']]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<500,reducedMotion:'reduce'})
   page.setDefaultTimeout(15000)
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:text=>window.copied=text}}))
   const count=()=>page.locator('article').count()
   const fits=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&
    [...document.querySelectorAll('header,article,nav,#filters,.toolbar')].every(n=>n.scrollWidth<=n.clientWidth+1))
   await page.goto(url('index.html')+'?lang='+lang)
   assert.equal(await page.getAttribute('#rednote','href'),'rednote.html?lang='+lang)
   assert(await fits())
   await page.click('#rednote')
   assert.equal(await count(),notes.length)
   assert(await fits())
   const links=await page.locator('.search').evaluateAll(list=>list.map(n=>n.href))
   for(const [i,v] of links.entries()){
    const u=new URL(v)
    assert.equal(u.origin+u.pathname,'https://www.xiaohongshu.com/search_result')
    assert.deepEqual([...u.searchParams],[['keyword',notes[i].title]])
   }
   const clickFilter=key=>page.click('[data-filter="'+key+'"]')
   for(const [key,rule] of Object.entries({reply:isReply,body:n=>n.kind==='body',hot,exercise:n=>n.exercise,x:n=>n.x||n.ref})){
    await clickFilter(key)
    assert.equal(await count(),notes.filter(rule).length)
    assert(await fits(),width+' '+key)
   }
   await clickFilter('all')
   await page.selectOption('#sort','read')
   const recent=[...notes].filter(n=>n.read).sort((a,b)=>b.read.localeCompare(a.read))[0]
   if(recent)assert.equal(await page.locator('article').first().getAttribute('data-id'),recent.id)
   await page.click('#reset')
   await clickFilter('reply')
   for(const n of notes.filter(n=>n.project)){
    const project=page.locator('article[data-id="'+n.id+'"]')
    assert.equal(await project.locator('.code').getAttribute('href'),'https://github.com/'+n.project.repo+'/tree/'+n.project.sha)
    assert.equal(await project.locator('.demo').getAttribute('href'),n.project.site)
    assert(await project.locator('.where[open]').count())
   }
   const plan=notes.find(n=>n.plan).plan
   await page.locator('.plan summary').first().click()
   const cuts=page.locator('.plan').first()
   assert.equal(await cuts.locator('li').count(),plan.length)
   assert.equal(await cuts.locator('.rail span').evaluateAll(bars=>bars.reduce((s,b)=>s+Number(b.style.flexGrow),0)),plan.at(-1)[0])
   assert(await fits())
   await clickFilter('exercise')
   const first=notes.find(n=>n.exercise)
   await page.locator('button.brief').first().click()
   assert.equal(await page.evaluate(()=>window.copied),first.exercise[+(lang==='zh')])
   await clickFilter('reply')
   const guide=notes.find(n=>n.guide)
   assert.equal(new URL(await page.locator('.guide').first().getAttribute('href')).searchParams.get('keyword'),guide.guide.title)
   const initial=await page.evaluateHandle(()=>document)
   await page.click('#lang')
   assert(await page.evaluate(doc=>doc===document,initial))
   assert.equal(await count(),notes.filter(isReply).length)
   assert(await fits())
   await page.click('#reset')
   for(const field of ['likes','saves','comments']){
    await page.selectOption('#sort',field)
    const ordered=await page.locator('article').evaluateAll(nodes=>nodes.map(n=>n.dataset.id))
    assert.deepEqual(ordered,[...notes].sort((a,b)=>(b[field]??-1)-(a[field]??-1)).map(n=>n.id))
   }
   const blank=notes.find(n=>n.comments===null)
   if(blank)assert.equal(await page.locator('[data-id="'+blank.id+'"] dd').last().textContent(),'—')
   await page.fill('#q',first.author)
   assert(await count()>=1)
   await page.fill('#q','https://www.xiaohongshu.com/explore/'+first.id+'?ignored=private-example')
   assert.equal(await count(),1)
   assert.equal(await page.inputValue('#q'),first.id)
   assert(!page.url().includes('private-example'))
   await page.click('button.copy')
   assert.equal(await page.evaluate(()=>window.copied),first.title)
   await page.click('h2 a')
   assert.equal(await count(),1)
   assert.equal(new URL(page.url()).searchParams.get('note'),first.id)
   assert((await page.innerText('.note-id')).includes(first.id))
   await page.click('#reset')
   await page.fill('#q','an unmatched title for testing')
   assert(await page.isVisible('#empty'))
   await page.click('#reset')
   await clickFilter('x')
   for(const n of notes.filter(n=>n.x||n.ref)){
    const target=await page.locator('[data-id="'+n.id+'"] '+(n.x?'.cross':'.reference')).getAttribute('href')
    await page.goto(url(target.split('?')[0])+'?'+target.split('?')[1])
    const back=page.locator('.links a[href*="note='+n.id+'"]')
    await back.waitFor()
    assert.equal(await back.count(),1)
    assert((await page.getAttribute('#q','type'))==='search')
    assert.equal(await page.inputValue('#q'),n.x||n.ref.id)
    const backLink=await back.getAttribute('href')
    await page.goto(new URL(backLink,page.url()).href)
    assert.equal(await count(),1)
    assert.equal(await page.locator('article').getAttribute('data-id'),n.id)
    assert(await fits())
    await clickFilter('x')
   }
   assert.deepEqual(errors,[])
   console.log(width,'RedNote · filters, safe note lookup, prompts, platform links and in-page language switch passed')
   await page.close()
  }
 }finally{await browser.close()}
})()
