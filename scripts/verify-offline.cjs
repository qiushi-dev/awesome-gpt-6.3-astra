// Read the finished ZIP with an independent standard-library decoder, then
// visit the extracted pages with networking disabled in the browser.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
const fs=require('node:fs'),{tmpdir}=require('node:os'),{join}=require('node:path')
const {pathToFileURL,fileURLToPath}=require('node:url')
const {execFileSync}=require('node:child_process')
const {target,files}=require('./offline.cjs'),studies=require('./gallery.cjs')
const python=process.env.PYTHON||'python3'
const extract=`
from pathlib import PurePosixPath
from zipfile import ZipFile
import sys
with ZipFile(sys.argv[1]) as z:
    names=z.namelist()
    assert z.testzip() is None and len(set(names))==len(names)==int(sys.argv[3])
    assert all(n.startswith("Astra-Studies/") and ".." not in PurePosixPath(n).parts for n in names)
    z.extractall(sys.argv[2])
`
;(async()=>{
 const dir=fs.mkdtempSync(join(tmpdir(),'astra-offline-'))
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  const bytes=fs.readFileSync(target)
  if(process.env.BASE_URL){
   const page=await browser.newPage()
   await page.goto(new URL('index.html?lang=zh',process.env.BASE_URL).href,{timeout:60000})
   const downloading=page.waitForEvent('download',{timeout:60000})
   await page.click('#offline')
   const file=await downloading
   assert.equal(file.suggestedFilename(),'astra-offline.zip')
   assert(bytes.equals(fs.readFileSync(await file.path())),'Published ZIP differs from the current build')
   await page.close()
  }
  const entries=files()
  execFileSync(python,['-c',extract,target,dir,String(entries.length)])
  const base=join(dir,'Astra-Studies')
  for(const [file,content] of entries)assert(fs.readFileSync(join(base,file)).equals(content),file)
  for(const [width,height,lang] of [[1350,920,'en'],[390,844,'zh'],[320,670,'en']]){
   const context=await browser.newContext({viewport:{width,height},offline:true,hasTouch:width<700,reducedMotion:'reduce'})
   const page=await context.newPage(),errors=[]
   page.on('request',request=>{if(/^https?:/.test(request.url()))errors.push(request.url())})
   page.on('pageerror',error=>errors.push(error.message))
   page.setDefaultTimeout(9000)
   const root=pathToFileURL(join(base,'index.html')).href
   const fits=()=>page.evaluate(()=>document.body.scrollWidth<=innerWidth)
   await page.goto(root+'?lang='+lang)
   assert.equal(await page.locator('article').count(),studies.length-1)
   assert(await page.evaluate(()=>[...document.images].every(i=>i.complete&&i.naturalWidth)))
   assert(await fits())
   const doc=await page.evaluateHandle(()=>document)
   await page.click('#lang');assert(await page.evaluate(old=>old===document,doc))
   assert(await fits())
   await page.click('#lang')
   assert(fs.existsSync(fileURLToPath(await page.locator('#read').evaluate(a=>a.href))))
   for(const c of studies){
    const card=page.locator('article,#compare').filter({has:page.locator('a[href^="'+c.page+'?"]')})
    await card.locator('button').click()
    assert.equal(await page.locator('#brief').textContent(),c.prompt[Number(lang==='zh')])
    assert.equal(await page.locator('#test').textContent(),c.check[Number(lang==='zh')])
    await page.click('#close')
    await card.locator('a').first().click()
    await page.waitForURL(u=>u.pathname.endsWith('/'+c.page),{timeout:8000})
    assert(await page.locator('canvas').count()>=1,c.id)
    assert(await fits(),c.id+' '+width)
    const bad=await page.locator('a[href]').evaluateAll(links=>links.filter(l=>l.protocol==='file:'&&!l.download).map(a=>a.href))
    for(const link of bad)assert(fs.existsSync(fileURLToPath(link)),c.id+' missing '+link)
    const back=page.locator('a#home,a#back,a#gallery').first()
    await back.click()
    await page.waitForURL(u=>u.href.startsWith(root))
    assert.equal(new URL(page.url()).searchParams.get('lang'),lang)
   }
   assert.deepEqual(errors,[])
   await context.close()
   console.log(width,lang,'offline · all',studies.length,'pages, links, briefs and language roundtrips passed')
  }
 }finally{await browser.close();fs.rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1})
