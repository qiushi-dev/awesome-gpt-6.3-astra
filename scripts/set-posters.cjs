// Capture the three link previews from the same locally drawn covers as the site.
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict')
const {groups,list}=require('./sets.cjs')
const uri=file=>'data:image/'+(file.endsWith('.svg')?'svg+xml':'jpeg')+';base64,'+fs.readFileSync(file).toString('base64')
const copy={
 film:['Four offline','experiments','片中四作，单文件离线体验','#062f28','#28594d'],
 prompts:['Eight creator','prompts','在作者回复里，找到八条提示词','#192543','#304970'],
 code:['Eight demos','with code','八个项目，试玩与源码对照看','#112e39','#254f53']
}
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 try{
  const page=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1})
  for(const group of groups){
   const {id}=group,[l1,l2,caption,dark,light]=copy[id],pics=list(group).slice(0,4)
   const panel=pics.map(c=>'<img src="'+uri(c.image)+'">').join('')
   const css=[
    '*{box-sizing:border-box}body{min-height:100vh;overflow:hidden;margin:0;background:'+dark+' radial-gradient(ellipse 72% 150% at 87% 55%,'+light+','+dark+');color:#fff9ea;font:500 28px "Helvetica Neue",Arial,sans-serif}',
    'header,footer{position:absolute;display:flex;align-items:center;left:54px;gap:12px}header{top:59px;color:#ffce9e;letter-spacing:.5px}',
    'header img{width:77px;height:77px;margin:-18px -11px -18px -19px}',
    'section{position:absolute;left:53px;top:167px;width:495px}',
    'h1{font:normal 89px/.99 Georgia,serif;letter-spacing:-.055em;margin:0 0 37px;width:max-content}',
    'aside{font:500 29px "PingFang SC",sans-serif;letter-spacing:1px;color:#cee7db}',
    'footer{bottom:54px;font:normal 31px Georgia,serif;letter-spacing:-.9px}footer span{font:400 20px Menlo,monospace;letter-spacing:0;color:#c6d8d2;margin-left:8px}',
    'main{position:absolute;width:584px;height:475px;top:81px;right:34px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:12px;transform:rotate(-4deg)}',
    'main img{min-width:0;min-height:0;display:block;width:100%;height:100%;object-fit:cover;border-radius:22px;border:1px solid #fffbdf7a;box-shadow:0 14px 27px #0003}',
    'main img:first-of-type{object-position:70% center}'
   ].join('')
   await page.setContent('<!doctype html><meta charset="utf-8"><style>'+css+'</style><header><img src="'+uri('assets/openai-blossom-white.svg')+'"> GPT-6.3 Astra</header><section><h1>'+l1+'<br>'+l2+'</h1><aside lang="zh-CN">'+caption+'</aside></section><footer>Astra Studies <span>github.com/qiushi-dev</span></footer><main>'+panel+'</main>')
   await page.evaluate(()=>Promise.all([...document.images].map(im=>im.decode())))
   const ok=await page.evaluate(()=>{const rect=s=>document.querySelector(s).getBoundingClientRect(),wall=rect('main');return Math.max(...['aside','h1','footer'].map(s=>rect(s).right))<=wall.left-5&&wall.right<innerWidth})
   assert(ok,id+' layout')
   assert(await page.evaluate(()=>document.body.offsetHeight===630&&getComputedStyle(document.body).backgroundImage.startsWith('radial-gradient(')),id+' background')
   await page.screenshot({path:'assets/share-'+id+'.jpg',quality:92})
   console.log(id,'preview ready')
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
