const fs=require('node:fs')
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {resolve}=require('node:path')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try {
  const page=await b.newPage({viewport:{width:1680,height:684}})
  await page.goto(pathToFileURL(resolve('index.html')).href)
  await page.setContent(`<style>
    body{margin:0;font-family:Helvetica,Arial,sans-serif;color:#f6f7e9;background:#062922;overflow:hidden}
    section{position:absolute;inset:0;background:linear-gradient(90deg,#061f1d 0 31%,#061f1ddc 35%,transparent 61%),url(data:image/jpeg;base64,${fs.readFileSync('assets/scroll-0.jpg').toString('base64')}) right center/70% auto no-repeat}
    main{position:absolute;left:76px;top:78px}h1{font:normal 139px/1 Georgia,serif;letter-spacing:-8px;margin:91px 0 32px}
    span,b,footer{font:23px ui-monospace,Menlo,monospace;letter-spacing:3px}
    span{color:#fbe6ad}b{color:#ff8753;font-size:42px}p{font-size:33px;letter-spacing:-.7px}footer{position:absolute;left:78px;bottom:70px;color:#c2dec7;font-size:19px}
  </style><section></section><main><span><b>✳</b> &nbsp; GPT-6.3 ASTRA</span><h1>Astra Studies</h1><p>Play it. Freeze a frame. Rebuild it.</p></main><footer>01 &nbsp; / &nbsp; LANDSCAPE &nbsp; + &nbsp; SOUND &nbsp; + &nbsp; PERCEPTION</footer>`)
  await page.screenshot({path:'assets/cover.jpg',quality:93})
 }finally{await b.close()}
})()
