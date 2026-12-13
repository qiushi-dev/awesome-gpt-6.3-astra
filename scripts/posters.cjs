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
 }finally{await b.close()}
})()
