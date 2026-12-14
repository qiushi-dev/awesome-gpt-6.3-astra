// Capture original, self-contained canvases from the built studies.
const {chromium}=require('playwright')
const {resolve}=require('node:path'),{pathToFileURL}=require('node:url')
const fs=require('node:fs'),assert=require('node:assert/strict')
const studies={
 candy:async page=>{
  await page.click('#all')
  assert.equal(await page.locator('.spot[aria-pressed="true"]').count(),41)
  return '#candies'
 }
}
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  const ids=process.argv.length>2?process.argv.slice(2):Object.keys(studies)
  for(const id of ids){
   assert(Object.hasOwn(studies,id))
   const p=await browser.newPage({viewport:{width:1420,height:960},reducedMotion:'reduce'})
   await p.goto(pathToFileURL(resolve('play/'+id+'.html')).href+'?lang=en')
   const canvas=await studies[id](p)
   const image=await p.locator(canvas).evaluate(c=>c.toDataURL('image/jpeg',.91))
   fs.writeFileSync('assets/'+id+'-0.jpg',Buffer.from(image.split(',')[1],'base64'))
   console.log(id,'poster ready')
   await p.close()
  }
 }finally{await browser.close()}
})()
