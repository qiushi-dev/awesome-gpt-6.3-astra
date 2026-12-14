// Optional post-deployment test. Exercise GitHub's own Markdown renderer and fragment handling.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const gallery=require('./gallery.cjs')
const repo='https://github.com/qiushi-dev/awesome-gpt-6.3-astra'
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  const page=await browser.newPage({reducedMotion:'reduce'})
  await page.goto(repo,{waitUntil:'domcontentloaded',timeout:60000})
  const md=page.locator('article.markdown-body').first()
  const panel=md.locator('details[name="user-content-astra-language"][open]')
  await panel.locator('#user-content-astra-en').waitFor()
  const initial=await page.evaluateHandle(()=>document)
  for(const width of [1300,390,320]){
   await page.setViewportSize({width,height:890})
   for(const lang of ['zh','ja','en']){
    const target='#user-content-astra-'+lang
    await panel.locator('a[href="'+target+'"]').click()
    await panel.locator(target).waitFor()
    assert.equal(await panel.count(),1)
    assert.equal(page.url(),repo+target)
    assert.equal(page.context().pages().length,1)
    assert(await page.evaluate(old=>old===document,initial))
    const layout=await panel.evaluate(async section=>{
     const [cover,feature,...tiles]=section.querySelectorAll('img')
     await Promise.all([cover,feature,...tiles].map(i=>i.decode()))
     const rows=[section.querySelector('summary'),...Array.from(section.querySelectorAll('p')).slice(1,3)]
     return {
      overflow:document.documentElement.scrollWidth>innerWidth,
      navFits:rows.every(n=>n.offsetHeight<=Math.ceil(parseFloat(getComputedStyle(n).lineHeight))),
      width:cover.naturalWidth,
      motion:feature.closest('a').hash==='#remix'&&feature.clientWidth===cover.clientWidth&&feature.naturalWidth===1040,
      tiles:tiles.length,
      lines:new Set(tiles.map(n=>n.offsetTop)).size
     }
    })
    assert.deepEqual(layout,{overflow:false,navFits:true,width:width<=560?960:1920,motion:true,tiles:gallery.length,lines:4})
   }
   console.log(width,'GitHub README · English → 简体中文 → 日本語 → English in the same document')
  }
 }finally{await browser.close()}
})()
