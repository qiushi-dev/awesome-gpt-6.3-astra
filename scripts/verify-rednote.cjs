// Check local pages or the deployed collection without loading third-party notes.
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url'),{resolve}=require('node:path')
const assert=require('node:assert/strict')
const {notes}=require('../data/rednote.json')
const url=file=>process.env.BASE_URL?new URL(file,process.env.BASE_URL).href:pathToFileURL(resolve(file)).href
const isReply=n=>['reply-text','reply-image','fragment','followup','body-reply','reply-project','reply-method','reply-followup'].includes(n.kind)
const posts=new Map(require('../data/posts.json').rows.map(row=>[row.id,row]))
const hasProject=n=>n.project||n.study||posts.get(n.x)?.demo
const value=(n,k)=>n[k]??(n.rounded?.[k]?Number(n.rounded[k].slice(0,-1))*1e4:-1)
const hot=n=>value(n,'likes')>300||value(n,'saves')>300||value(n,'comments')>100
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  for(const [width,height,lang] of [[1366,850,'en'],[390,844,'zh'],[320,700,'en']]){
   const page=await browser.newPage({viewport:{width,height},hasTouch:width<500,reducedMotion:'reduce'})
   page.setDefaultTimeout(15000)
   if(process.env.BASE_URL)page.setDefaultNavigationTimeout(45000)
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
   await page.locator('article').first().waitFor()
   assert.equal(await count(),notes.length)
   assert(await fits())
   const links=await page.locator('.search').evaluateAll(list=>list.map(n=>n.href))
   for(const [i,v] of links.entries()){
    const u=new URL(v)
    assert.equal(u.origin+u.pathname,'https://www.xiaohongshu.com/search_result')
    assert.deepEqual([...u.searchParams],[['keyword',notes[i].title]])
   }
   const clickFilter=key=>page.click('[data-filter="'+key+'"]')
   for(const [key,rule] of Object.entries({projects:hasProject,reply:isReply,body:n=>n.kind==='body'||n.kind==='body-reply',cards:n=>['on-screen','card','reply-image'].includes(n.kind),hot,exercise:n=>n.exercise,x:n=>n.x||n.refs,timeline:n=>n.duration})){
    await clickFilter(key)
    assert.equal(await count(),notes.filter(rule).length)
    assert(await fits(),width+' '+key)
   }
   for(const n of notes.filter(n=>n.duration)){
    const block=page.locator('article[data-id="'+n.id+'"] .cue[open]')
    assert.equal(await block.locator('li').count(),n.refs.length)
    const items=await block.locator('li').evaluateAll(rows=>rows.map(row=>[
     row.querySelector('.stamp').textContent,row.querySelector('.byline').href,
     new URL(row.querySelector('.reference').href).searchParams.get('q'),
     row.querySelector('.more')?.href.split('/').at(-1)??null
    ]))
    assert.deepEqual(items,n.refs.map(r=>[Math.floor(r.seconds/60)+':'+String(r.seconds%60).padStart(2,'0'),'https://x.com/'+posts.get(r.id).by+'/status/'+r.id,r.id,r.more?.id??null]))
   }
   const sample=notes.find(n=>n.duration)
   if(sample){
    const handle='@'+posts.get(sample.refs[0].id).by
    await page.fill('#q',handle)
    assert(await page.locator('[data-id="'+sample.id+'"] .cue[open]').isVisible())
    const cue=page.locator('[data-id="'+sample.id+'"] .cue')
    await cue.locator('summary').click()
    await page.click('#lang')
    assert.equal(await cue.getAttribute('open'),null)
    await page.click('#lang')
    await page.fill('#q','')
   }
   await clickFilter('all')
   await page.selectOption('#sort','read')
   const recent=[...notes].filter(n=>n.read).sort((a,b)=>b.read.localeCompare(a.read))[0]
   if(recent)assert.equal(await page.locator('article').first().getAttribute('data-id'),recent.id)
   await page.click('#reset')
   for(const n of notes.filter(n=>n.pair)){
    const link=page.locator('article[data-id="'+n.id+'"] .companion')
    assert.equal(await link.getAttribute('href'),'rednote.html?lang='+lang+'&note='+n.pair.id)
    assert((await link.innerText()).includes(n.pair.label[+(lang==='zh')]))
   }
   await clickFilter('projects')
   for(const n of notes.filter(n=>n.project)){
    const project=page.locator('article[data-id="'+n.id+'"]')
    const {repo,sha,site,file}=n.project
    assert.equal(await project.locator('.code').count(),+!!repo)
    if(repo)assert.equal(await project.locator('.code').getAttribute('href'),'https://github.com/'+repo+'/tree/'+sha)
    assert.equal(await project.locator('.doc').count(),+!!file)
    if(file)assert.equal(await project.locator('.doc').getAttribute('href'),'https://github.com/'+repo+'/blob/'+sha+'/'+file)
    const destinations=await project.locator('.demo').evaluateAll(list=>list.map(a=>a.href.replace(/\/$/,'')))
    assert.deepEqual(destinations,[...new Set([site,posts.get(n.x)?.demo].filter(Boolean).map(s=>s.replace(/\/$/,'')))])
    assert(await project.locator('.where[open]').count())
   }
   await clickFilter('reply')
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
    assert.deepEqual(ordered,[...notes].sort((a,b)=>value(b,field)-value(a,field)).map(n=>n.id))
   }
   for(const note of notes.filter(n=>n.rounded)){
    for(const [i,k] of ['likes','saves','comments'].entries()){
     if(!note.rounded[k])continue
     const fig=await page.locator('[data-id="'+note.id+'"] dd').nth(i).textContent()
     assert.equal(fig,lang==='zh'?'≈'+value(note,k)/1000+'k':note.rounded[k])
    }
   }
   const blank=notes.find(n=>n.comments===null&&!n.rounded?.comments)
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
   await page.locator('article[data-id="'+first.id+'"] .note-id').first().waitFor()
   assert.equal(await count(),1)
   assert.equal(new URL(page.url()).searchParams.get('note'),first.id)
   assert((await page.innerText('.note-id')).includes(first.id))
   await page.click('#reset')
   await page.fill('#q','an unmatched title for testing')
   assert(await page.isVisible('#empty'))
   await page.click('#reset')
   await clickFilter('x')
   // Reuse the X index. Re-fetching the entire dataset for each credit can
   // hide broken links behind network timeouts and wastes bandwidth on Pages.
   const radar=await browser.newPage({viewport:{width,height},hasTouch:width<500,reducedMotion:'reduce'})
   radar.on('pageerror',e=>errors.push(e.message))
   radar.setDefaultTimeout(15000)
   radar.setDefaultNavigationTimeout(45000)
   let firstTarget=true
   for(const n of notes.filter(n=>n.x||n.refs)){
    const refs=n.x?[{id:n.x}]:n.refs
    const card=page.locator('article[data-id="'+n.id+'"]')
    const outbound=card.locator(n.x?'.cross':'.reference')
    assert.equal(await outbound.count(),refs.length)
    const correction=refs.find(r=>r.type==='correction')
    if(correction){
     assert((await card.locator('.correction').getAttribute('href')).endsWith('/'+correction.reply))
     assert(await card.locator('.where').getAttribute('open')!==null)
    }
    for(const [index,ref] of refs.entries()){
     const target=await outbound.nth(index).getAttribute('href')
     const active=lang==='en'?'zh':'en'
     assert.equal(target,'radar.html?lang='+active+'&pick=all&q='+ref.id)
     if(firstTarget){
      await radar.goto(new URL(target,page.url()).href)
      firstTarget=false
     }else await radar.fill('#q',ref.id)
     const back=radar.locator('.links a[href*="note='+n.id+'"]')
     await back.waitFor()
     assert.equal(await back.count(),1)
     assert.equal(await radar.inputValue('#q'),ref.id)
     const backLink=await back.getAttribute('href')
     assert.equal(backLink,'rednote.html?lang='+active+'&note='+n.id)
     if(index+1!==refs.length)continue
     await page.goto(new URL(backLink,page.url()).href)
     await page.locator('article').first().waitFor()
     assert.equal(await count(),1)
     assert.equal(await page.locator('article').getAttribute('data-id'),n.id)
     if(n.duration)assert(await page.locator('.cue[open]').isVisible())
     assert(await fits())
     await page.click('#reset')
     await clickFilter('x')
    }
   }
   await radar.close()
   assert.deepEqual(errors,[])
   console.log(width,'RedNote · filters, safe note lookup, prompts, platform links and in-page language switch passed')
   await page.close()
  }
 }finally{await browser.close()}
})()
