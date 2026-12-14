// Render article covers from the same exported public frame links. No image inputs.
const {chromium}=require('playwright'),fs=require('node:fs')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  const page=await b.newPage({viewport:{width:1440,height:900}})
  await page.goto(pathToFileURL(resolve('index.html')).href)
  for(const id of ['scroll','phase','drift']){
    await page.goto(pathToFileURL(resolve('index.html')).href+'#'+id)
    await page.waitForFunction(id=>document.querySelector('.primary').href.includes(id),id)
    const links=await page.locator('#frames a').evaluateAll(list=>list.map(a=>a.href))
    const tab=await b.newPage({viewport:{width:1440,height:900}})
    for(const [i,url] of links.entries()){
      await tab.goto(url)
      const art=await tab.locator('canvas').evaluate(c=>c.toDataURL('image/jpeg',.91))
      fs.writeFileSync('assets/'+id+'-'+i+'.jpg',Buffer.from(art.split(',')[1],'base64'))
    }
    await tab.close()
  }
  await page.setViewportSize({width:870,height:770})
  await page.goto(pathToFileURL(resolve('play/echo.html')).href+'?t=0.59')
  await page.locator('canvas').screenshot({path:'assets/echo-0.jpg',quality:94})
  await page.goto(pathToFileURL(resolve('play/pool.html')).href+'?t=1.5')
  const lightwell=await page.locator('canvas').evaluate(c=>c.toDataURL('image/jpeg',.90))
  fs.writeFileSync('assets/pool-0.jpg',Buffer.from(lightwell.split(',')[1],'base64'))
  await page.goto(pathToFileURL(resolve('play/sand.html')).href+'?t=168')
  const sand=await page.locator('canvas').evaluate(c=>c.toDataURL('image/jpeg',.92))
  fs.writeFileSync('assets/sand-0.jpg',Buffer.from(sand.split(',')[1],'base64'))
  await page.goto(pathToFileURL(resolve('play/line.html')).href+'?case=1&fps=24')
  const court=await page.locator('canvas').evaluate(c=>{
    const thumb=Object.assign(document.createElement('canvas'),{width:720,height:516})
    const ctx=thumb.getContext('2d')
    ctx.imageSmoothingQuality='high'
    ctx.drawImage(c,0,0,720,516)
    return thumb.toDataURL('image/jpeg',.86)
  })
  fs.writeFileSync('assets/line-0.jpg',Buffer.from(court.split(',')[1],'base64'))
 }finally{await b.close()}
})()
