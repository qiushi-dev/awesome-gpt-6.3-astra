// A short film made from the study renderers at exact simulation times.
// Requires Playwright, Chromium and an FFmpeg build with libx264 and AAC.
const {chromium}=require('playwright')
const {spawn}=require('node:child_process')
const {once}=require('node:events')
const fs=require('node:fs'),path=require('node:path')
const {pathToFileURL}=require('node:url')
const dir=path.resolve('.cache/reel')
fs.mkdirSync(dir,{recursive:true})
const width=1320,height=880,fps=30,seconds=15
const zh=process.argv.includes('--zh'),stills=process.argv.includes('--stills')
const basename='astra-studies-'+(zh?'zh':'en')
const output=path.join(dir,basename+'.mp4')
const shots=['scroll','sand','phase','drift','scroll']
// An original, quiet pentatonic score. It is a soundtrack, not study audio.
function music(){
 const rate=48000,length=rate*seconds
 const samples=[new Float32Array(length),new Float32Array(length)]
 const note=(at,pitch,level,pan,tail)=>{
  const hz=440*2**((pitch-69)/12)
  for(let j=Math.round(at*rate);j<length;j++){
   const t=j/rate-at
   if(t>tail*5)break
   const phi=2*Math.PI*t*hz
   const tone=Math.sin(phi)+.34*Math.sin(2.001*phi)*Math.exp(-3*t)+.09*Math.sin(4.02*phi)*Math.exp(-6*t)
   const v=tone*level*(1-Math.exp(-125*t))*Math.exp(-t/tail)
   samples[0][j]+=v*Math.sqrt((1-pan)/2)
   samples[1][j]+=v*Math.sqrt((1+pan)/2)
  }
 }
 for(const [beat,pitch] of [[.02,38],[3,34],[6,41],[9,36],[12,38]]){
  note(beat,pitch,.29,0,1.74);note(beat+.10,pitch+12,.14,-.15,1.5)
  note(beat+.18,pitch+19,.12,.17,1.7)
 }
 const line=[[.06,74],[.53,81],[1.12,79],[1.78,77],[2.27,74],[2.74,72],[3.03,69],[3.52,74],[4.14,77],[4.44,81],[4.73,84],[5.14,81],[5.64,79],[6.01,77],[6.45,72],[6.84,69],[7.19,72],[7.49,77],[7.75,79],[7.98,81],[8.17,84],[8.35,86],[8.67,81],[9.03,79],[9.44,72],[10.14,79],[10.78,84],[11.41,81],[11.72,77],[12.02,74],[12.69,69],[13.15,77],[13.83,74]]
 for(const [i,[time,pitch]]of line.entries()){
  note(time,pitch,.17+Math.cos(i*1.7)*.027,.4*Math.sin(time*1.15),.58)
  note(time+.246,pitch,.04,-.6*Math.sin(time*1.15),.56)
 }
 const buf=Buffer.alloc(length*4)
 for(let i=0;i<length;i++){
  const fade=Math.min(1,(length-i)/rate/1.1)
  for(let j=0;j<2;j++)buf.writeInt16LE(Math.round(Math.tanh(samples[j][i]*1.8)*fade*29800),4*i+2*j)
 }
 fs.writeFileSync(path.join(dir,'score.pcm'),buf)
}
async function renderShot(page,shot,frames){
 const file=pathToFileURL(path.resolve('play/'+shots[shot]+'.html')).href
 await page.goto(file+'?lang=en&t=0&seed=6301&m='+(shot===4?2:0))
 await page.evaluate(({shot,zh,w,h})=>{
  const out=document.createElement('canvas')
  out.width=w;out.height=h
  const g=out.getContext('2d',{alpha:false,willReadFrequently:true})
  const lerp=(a,b,p)=>a+(b-a)*p,cl=t=>Math.max(0,Math.min(1,t))
  const smooth=t=>cl(t)*cl(t)*(3-2*cl(t))
  const pick=(a,b)=>zh?b:a
  const themes=[
   ['01','Jade Passage','青绿行舟','Drag the river','拖动画卷'],
   ['06','Starfall','星砂漏','Turn the glass mid-flow','翻转沙漏，追踪 960 粒星砂'],
   ['02','Phase Garden','相位花园','Orbit 18 pendulums','绕着 18 枚摆锤转一圈'],
   ['03','Ghost Current','潜流','Find the ray','找出蝠鲼']
  ]
  const label=(words,x,y,font,fill,align='left',spacing=0)=>{
   g.fillStyle=fill;g.font=font;g.textAlign=align;g.letterSpacing=spacing+'px'
   g.fillText(words,x,y)
  }
  const shade=(side,depth,opacity)=>{
   const f=g.createLinearGradient(0,side,0,side+depth)
   f.addColorStop(0,'rgba(1,14,22,'+opacity+')')
   f.addColorStop(1,'rgba(1,14,22,0)')
   g.fillStyle=f;g.fillRect(0,side,w,depth)
  }
  if(shot===1)line=sandTimeline([137])
  window.reelFrame=(i)=>{
   const u=i/90,t=i/30,p=smooth(u)
   g.fillStyle='#081221';g.fillRect(0,0,w,h)
   if(shot===1){
    line.seek(87+i*2)
    show(line.sim,-1)
    const size=h*canvas.width/canvas.height,x=(w-size)/2
    g.drawImage(canvas,0,0,4,canvas.height,0,0,x+1,h)
    g.drawImage(canvas,canvas.width-4,0,4,canvas.height,w-x-1,0,x+1,h)
    g.drawImage(canvas,x,0,size,h)
    for(const dir of [-1,1]){
     const a=g.createLinearGradient(dir<0?0:w,0,dir<0?x+120:w-x-120,0)
     a.addColorStop(0,'#0b1022');a.addColorStop(.45,'#0b1022cf');a.addColorStop(1,'#0b102200')
     g.fillStyle=a;g.fillRect(dir<0?0:w-x-120,0,x+120,h)
    }
   }else{
    if(shot===0)study.render(3.7+t,lerp(17,56,smooth(.08+u*.9)),false)
    if(shot===2)study.render(2.2+t,lerp(31,63,p),false)
    if(shot===3)study.render(.18+t,90,i>=29)
    if(shot===4)study.render(17+t,lerp(24,40,p),false)
    g.drawImage(canvas,0,0,w,h)
   }
   if(shot<4){
    shade(h,-244,.76);shade(0,140,.37)
    const [,en,cn,action,tip]=themes[shot]
    label('ASTRA STUDIES',49,64,'600 24px Helvetica Neue,Arial','#fffbe9','left',3)
    label('GPT-6.3 Astra',w-48,64,'500 26px Helvetica Neue,Arial','#fffbe9','right')
    g.save();const f=smooth((i+6)/15)
    g.globalAlpha=.38+.62*f
    label(pick(en,cn),47,h-79+(1-f)*15,pick('normal 67px Georgia','600 58px Songti SC,serif'),'#fffbed')
    label(String(shot+1).padStart(2,'0')+'   /   '+pick(action,tip),52,h-36,'500 24px Helvetica Neue,PingFang SC,sans-serif','#f7e8bf')
    g.restore()
   }else{
    const b=g.createLinearGradient(0,0,w,0)
    b.addColorStop(0,'#020f21de');b.addColorStop(.6,'#06153771');b.addColorStop(1,'#08183423')
    g.fillStyle=b;g.fillRect(0,0,w,h);shade(h,-240,.63)
    const a=smooth((i+6)/19)
    label('GPT-6.3 Astra',76,281,'500 34px Helvetica Neue,Arial','#ffe0a1')
    label('Astra Studies',68,429+(1-a)*24,'normal 142px Georgia','#fffbef','left',-6)
    label(pick('Play offline. Fork the code.','离线试玩  ·  源码开放  ·  随手改编'),78,515,'500 38px Helvetica Neue,PingFang SC,sans-serif','#f6f8ee')
    label('github.com/qiushi-dev/awesome-gpt-6.3-astra',78,797,'500 30px Menlo,monospace','#fffce9')
   }
   return out.toDataURL('image/jpeg',.953).split(',')[1]
  }
 },{shot,zh,w:width,h:height})
 for(let i=0;i<90;i++){
  if(stills&&i!==54)continue
  const bytes=Buffer.from(await page.evaluate(i=>window.reelFrame(i),i),'base64')
  if(i===54)fs.writeFileSync(path.join(dir,basename+'-'+shot+'.jpg'),bytes)
  await frames(bytes)
 }
 console.log('Shot',shot+1,shots[shot])
}
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined})
 let encoder
 try{
  const page=await b.newPage({viewport:{width,height},reducedMotion:'reduce'})
  if(!stills){
   music()
   encoder=spawn(process.env.FFMPEG_BIN||'ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-framerate',String(fps),'-i','pipe:0','-f','s16le','-ar','48000','-ac','2','-i',path.join(dir,'score.pcm'),'-map','0:v','-map','1:a','-c:v','libx264','-profile:v','high','-level','4.1','-threads','3','-preset','medium','-crf','16','-pix_fmt','yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-vf','scale=out_color_matrix=bt709:out_range=tv','-movflags','+faststart','-c:a','aac','-b:a','160k',output],{stdio:['pipe','ignore','inherit']})
   encoder.on('error',e=>{console.error(e.message);process.exitCode=1})
  }
  for(let shot=0;shot<shots.length;shot++)await renderShot(page,shot,async chunk=>{
   if(!encoder)return
   if(encoder.exitCode!==null||encoder.stdin.destroyed)throw new Error('Encoder unavailable')
   if(!encoder.stdin.write(chunk))await once(encoder.stdin,'drain')
  })
  if(encoder){encoder.stdin.end();const [status]=await once(encoder,'close');if(status!==0)throw Error('Encoding failed');console.log(output)}
 }finally{if(encoder&&!encoder.stdin.writableEnded)encoder.stdin.end();await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
