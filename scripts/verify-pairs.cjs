const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {resolve}=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  for(const [width,height] of [[1366,820],[390,844]]){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
   let problems=[]
   page.on('pageerror',e=>problems.push(e.message))
   const file=process.env.BASE_URL?new URL('compare.html',process.env.BASE_URL):pathToFileURL(resolve('compare.html'))
   await page.goto(file.href+'?lang='+(width<600?'zh':'en'))
   const equal=()=>page.evaluate(()=>{const [a,b]=document.querySelectorAll('canvas');return a.toDataURL()===b.toDataURL()})
   for(let i=0;i<3;i++){
    await page.locator('nav button').nth(i).click()
    assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
    assert.equal(await equal(),true, 'Same starting pixels '+i+' size '+width)
    await page.locator('#clock').evaluate(s=>{s.value=1.39;s.dispatchEvent(new Event('input'))})
    assert.equal(await equal(),false)
    await page.locator('.pane').first().click()
    assert.equal(await page.locator('.right').count(),1)
    assert((await page.locator('#why').innerText()).length>30)
    const right=await page.locator('.right .mark').innerText()
    await page.locator('.pane').last().click()
    assert.equal(await page.locator('.right .mark').innerText(),right)
    await page.locator('#reset').click()
    assert.equal(await page.locator('.right').count(),0)
   }
   assert.deepEqual(problems,[])
   console.log(width,'all three paired experiments ok')
   await page.close()
  }
 }finally{await browser.close()}
})()
