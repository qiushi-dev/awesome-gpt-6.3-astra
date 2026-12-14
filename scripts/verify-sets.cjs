// Test the permanent links without visiting the third-party pages or submitting anything.
const {chromium}=require('playwright')
const assert=require('node:assert/strict'),{resolve}=require('node:path'),{pathToFileURL}=require('node:url')
const {groups,list,editor}=require('./sets.cjs')
const site='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'
const project='https://github.com/qiushi-dev/awesome-gpt-6.3-astra'
const base=process.env.BASE_URL||pathToFileURL(resolve('.')+'/').href
const abs=p=>new URL(p,base).href
const errors=[]
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  for(const [width,lang,js] of [[1366,'en',true],[390,'zh',true],[320,'en',true],[375,'en',false]]){
   const page=await browser.newPage({viewport:{width,height:860},hasTouch:width<500,javaScriptEnabled:js,reducedMotion:'reduce',locale:'en-US'})
   page.setDefaultTimeout(process.env.BASE_URL?32000:9000)
   page.setDefaultNavigationTimeout(65000)
   page.on('pageerror',e=>errors.push(e.message))
   const films=[]
   page.on('request',r=>{
    if(r.url().includes('mp4'))films.push(r.url())
    if(/^https?:/.test(r.url())&&!r.url().startsWith(base))errors.push('Unexpected request '+r.url().slice(0,80))
   })
   if(js)await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{window.copied=t}}}))
   const q=css=>page.locator(css)
   const fits=async()=>{
    const bad=await page.evaluate(()=>[document.documentElement,...document.querySelectorAll('.heading,header,main,nav,.links,article,footer,.group,.bar')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>[el.tagName,el.className]))
    assert.deepEqual(bad,[])
   }
   for(const g of groups){
    const rows=list(g),publicLink=site+g.id+'.html'
    films.length=0
    await page.goto(abs(g.id+'.html?lang='+lang+'&irrelevant=remove'))
    assert.equal(films.length,0)
    const doc=await page.evaluateHandle(()=>document)
    assert.equal(await q('.picture').count(),rows.length)
    assert.deepEqual(await q('.weight').allTextContents(),rows.filter(c=>c.sample).map(c=>'HTML ≈ '+Math.round(c.sample.bytes/1e6)+' MB'))
    const meta=await page.evaluate(()=>Object.fromEntries([...document.querySelectorAll('meta[content]')].map(el=>[el.name||el.getAttribute('property'),el.content])))
    assert.equal(meta['og:url'],publicLink)
    assert.equal(meta['og:image'],site+'assets/share-'+g.id+'.jpg')
    assert.equal(meta['twitter:image'],meta['og:image'])
    assert.equal(meta['twitter:card'],'summary_large_image')
    assert.equal(await q('#github').getAttribute('href'),project)
    assert.equal(await q('.bar .group a').first().getAttribute('href'),project+'/fork')
    assert(await page.evaluate(async url=>{
     const img=new Image();img.src=url;await img.decode()
     return img.naturalWidth===1200&&img.naturalHeight===630
    },abs('assets/share-'+g.id+'.jpg')))
    assert(await page.evaluate(async()=>{
     const pics=[...document.images]
     await Promise.all(pics.map(i=>{i.loading='eager';return i.decode()}))
     return pics.every(im=>im.naturalWidth>0)
    }))
    if(!js)assert(!await q('#lang').isVisible())
    for(const l of js?[lang,lang==='zh'?'en':'zh']:['en']){
     if(l!==lang&&js)await q('#lang').click()
     assert(await page.evaluate(old=>old===document,doc))
     await fits()
     const i=Number(l==='zh')
     assert.equal(await q('h1').innerText(),g.name[i])
     assert.equal(await q('nav [aria-current]').innerText(),g.tab[i])
     const links=await q('nav a').evaluateAll(ns=>ns.map(a=>a.href))
     assert.deepEqual(links,groups.map(g=>abs(g.id+'.html?lang='+l)))
     const projectLinks=await q('article').evaluateAll(elements=>elements.map(node=>{
      const href=sel=>node.querySelector(sel)?.href
      return [node.querySelector('h2').innerText,href('.picture'),href('.first'),href('.links a:last-child'),href('.by')||'',node.offsetTop]
     }))
     assert.equal(projectLinks.filter(x=>x[5]===projectLinks[0][5]).length,width>820?4:2)
     const dest=t=>abs(t.replace('{lang}',l))
     for(const [n,c]of rows.entries())assert.deepEqual(projectLinks[n].slice(0,5),[c.name[i],dest(c.go),dest(c.go),dest(c.more),c.origin||''])
     assert.equal(await q('#edit').evaluate(a=>a.href),abs(editor(g,rows,l)))
     if(js){
      await page.click('#copy')
      assert.equal(await page.evaluate(()=>window.copied),publicLink+'?lang='+l)
      if(g.id==='film'){
       await page.click('.watch')
       await page.waitForFunction(()=>document.querySelector('video').readyState>=2)
       assert((await q('video').evaluate(v=>v.currentSrc)).endsWith('reel-'+l+'.mp4'))
       assert(Math.abs((await q('video').evaluate(v=>v.duration))-15)<.08)
       await page.click('#close')
       await page.waitForFunction(()=>!document.querySelector('video').hasAttribute('src'))
      }
     }
    }
    if(js){
     await page.click('#edit')
     await q('#wall article').first().waitFor()
     assert.deepEqual(await q('#wall article').evaluateAll(ns=>ns.map(n=>n.dataset.id)),rows.map(c=>c.key))
     await page.click('#mode')
     assert.equal(await q('#name').innerText(),g.name[Number(lang!=='zh')])
     await fits()
    }
   }
   assert.deepEqual(errors,[])
   console.log(width,lang,js?'interactive':'no script','· film, creator replies, revisions, previews, languages and layouts passed')
   await page.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
