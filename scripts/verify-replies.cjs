// Public links are inspected without navigating to third-party sites.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url'),{resolve}=require('node:path')
const {rows}=require('../data/posts.json')
const root=process.env.BASE_URL?new URL('radar.html',process.env.BASE_URL).href:pathToFileURL(resolve('radar.html')).href
const all=r=>[r.authorReply,...(r.additionalReplies||[])].filter(Boolean)
const scopeNames={reply:'prompt','reply-demo':'demo','reply-source':'source','reply-process':'process',thread:''}
const works=rows.filter(r=>r.authorReply)
const sample=works.find(r=>r.id==='2131953259095204072')
const ordered=all(sample).sort((a,b)=>a.url.localeCompare(b.url))
const original='https://x.com/'+sample.by+'/status/'+sample.id
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  for(const [width,height,lang] of [[1366,820,'en'],[390,844,'zh'],[320,740,'en']]){
   const p=await browser.newPage({viewport:{width,height},acceptDownloads:true,hasTouch:width<600})
   p.setDefaultTimeout(8000)
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.on('request',r=>{if(/^https?:/.test(r.url())&&(!process.env.BASE_URL||!r.url().startsWith(process.env.BASE_URL)))errors.push(r.url())})
   const fits=()=>p.evaluate(()=>document.body.scrollWidth<=innerWidth)
   const count=async()=>parseInt((await p.textContent('#matches')).replaceAll(',',''))
   await p.goto(root+'?lang='+lang+'&pick=all&sort=saves&only=thread')
   for(const [key,type] of Object.entries(scopeNames)){
    const filter=p.locator('[data-scope="'+key+'"]')
    const matches=works.filter(r=>all(r).some(a=>!type||a.kind===type))
    assert.equal(Number(await filter.locator('span').textContent()),matches.length)
    await filter.click()
    assert.equal(await count(),matches.length)
    assert.equal(new URL(p.url()).searchParams.get('only'),key)
    assert.equal(await filter.getAttribute('aria-pressed'),'true')
    const visible=await p.locator('.descr').evaluateAll(items=>items.map(x=>[x.querySelector('.name a').href,...Array.from(x.querySelectorAll('.links a'),a=>a.href)]))
    assert.equal(visible.length,Math.min(24,matches.length))
    for(const [url,...links] of visible){
     const r=matches.find(r=>url.endsWith('/'+r.id))
     const expected=type?all(r).find(a=>a.kind===type):r.authorReply
     assert(links.includes(expected.url))
    }
    assert(await fits(),width+' / '+key)
   }
   await p.fill('#q','SuguruKun_ai')
   await p.click('[data-scope="reply-process"]')
   await p.reload()
   assert.equal(await p.getAttribute('[data-scope="reply-process"]','aria-pressed'),'true')
   const row=p.locator('.item').filter({has:p.locator('.name a[href="'+original+'"]')})
   await row.locator('.more-replies').click()
   const timeline=row.locator('.thread')
   assert.deepEqual(await timeline.locator('li .reply-heading a').evaluateAll(links=>links.map(a=>a.href)),ordered.map(a=>a.url))
   assert.equal(await timeline.locator('li time').count(),ordered.length)
   assert.equal(await timeline.locator('li a[href="'+sample.demo+'"]').count(),1)
   assert(await timeline.locator('.reply-dates .dates').first().isHidden())
   await timeline.locator('summary').click()
   const evidence=await timeline.locator('.reply-dates').innerText()
   for(const a of ordered)assert(evidence.includes(a.threadRead)&&evidence.includes(a.replyRead))
   assert(await fits())
   await p.click('#lang')
   await p.fill('#q',ordered.at(-1).url+'?s=46')
   assert.equal(await p.inputValue('#q'),sample.id)
   assert.equal(await count(),1)
   assert(await p.isVisible('.thread'))
   await p.click('#paste-title')
   await p.fill('#paste-links',[...ordered.map(a=>a.url),original,ordered[0].url].join('\n'))
   await p.click('#match')
   assert.equal(await p.inputValue('#paste-links'),'')
   assert.equal(await count(),1)
   const [download]=await Promise.all([p.waitForEvent('download'),p.click('#save-list')])
   const text=fs.readFileSync(await download.path(),'utf8')
   let last=-1
   for(const a of ordered){
    const pos=text.indexOf(a.url)
    assert(pos>last&&text.includes(a.replyRead)&&text.includes(a.threadRead))
    last=pos
   }
   await p.fill('#q','https://x.com/Dimillian/status/2131676822584844724')
   assert.equal(await p.inputValue('#q'),'2131676822584844724')
   assert.equal(await count(),1)
   assert.deepEqual(errors,[])
   console.log(width,'replies · groups, chronology, direct links, lookup, deduplication and export passed')
   await p.close()
  }
 }finally{await browser.close()}
})()
