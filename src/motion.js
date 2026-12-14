// An index into the published source. It never loads third-party code or video.
const motion=/*MOTION*/
const sourceRoot=posts[motion.sourcePost].source.replace('/tree/','/blob/')+'/'
const footage=$('#timing'),scrub=$('#film-frame')
function motionFrame(){
 const value=new URLSearchParams(location.search).get('frame')
 if(!/^\d{1,3}$/.test(value||'')||Number(value)>=motion.frames)return 584
 return Number(value)
}
function motionPoint(n){
 const i=motion.scenes.findLastIndex(([start])=>start<=n)
 const [first,en,cn,file,name,line]=motion.scenes[i]
 const limit=motion.scenes[i+1]?.[0]??motion.frames
 const print=file==='editions.py'?motion.prints.findLastIndex(v=>v<=n):-1
 const start=print<0?first:motion.prints[print]
 const end=(print<0?limit:(motion.prints[print+1]??limit))-1
 const label=print<0?T(en,cn):T('Print ','海报 ')+(print+1)+' / '+motion.prints.length
 return {i,print,label,start,end,file,name,line}
}
function changeFrame(frame){
 const url=new URL(location.href)
 if(frame==null)url.searchParams.delete('frame')
 else{
  url.searchParams.set('frame',String(frame))
  url.hash='remix'
 }
 if(url.href!==location.href){
  try{history.replaceState({},'',url)}catch{/* File viewers can disable URL updates. */}
 }
 clearTimeout(timer);copyLabel()
}
function drawFrame(n,share=true){
 if(!Number.isInteger(n)||n<0||n>=motion.frames)return
 const point=motionPoint(n)
 if(share)changeFrame(n)
 scrub.value=n
 const {start,end,label,print,file,line,name}=point,count=end-start+1
 $('#frame-value').textContent=String(n).padStart(3,'0')
 $('#seconds').textContent=(n/motion.fps).toFixed(2)+' s'
 $('#scene-name').textContent=label
 const span=start===end?String(start):start+'–'+end
 const duration=(count/motion.fps).toFixed(2)
 $('#scene-range').textContent=T('Frame'+(count===1?' ':'s ')+span+' · '+duration+' s','第 '+span+' 帧 · '+duration+' 秒')
 scrub.setAttribute('aria-valuetext',T('Frame '+n+' · ','第 '+n+' 帧 · ')+label)
 $('#scene-source').href=sourceRoot+file+'#L'+line
 $('#scene-source').textContent=file+' · '+name+'() ↗'
 $('#frame-prev').disabled=n===0
 $('#frame-next').disabled=n===motion.frames-1
 for(const b of footage.querySelectorAll('[data-frame]'))b.setAttribute('aria-pressed',Number(b.dataset.frame)===n)
 for(const [i,bar] of [...$('#print-bars').children].entries()){
  bar.classList.toggle('here',print===i)
 }
 const from=Math.max(0,Math.min(motion.frames-3,n-1))
 $('#frame-command').textContent='python film.py --preview '+[from,from+1,from+2].join(' ')
 text('#take-command','Copy command','复制命令')
 clearTimeout(frameTimer)
}
let frameTimer
function showTiming(id){
 footage.hidden=id!=='remix'
 $('.hero').classList.toggle('with-timing',!footage.hidden)
 $('#motion-links').replaceChildren()
 if(footage.hidden){
  if(new URLSearchParams(location.search).has('frame'))changeFrame(null)
  return
 }
 const [[original],[reply]]=stories.find(story=>story.id===id).steps
 const postUrl=k=>'https://x.com/'+posts[k].by+'/status/'+k
 $('#motion-links').append(link('',T('Video ↗','原帖视频 ↗'),postUrl(original)),
  link('',T('Code reply ↗','源码回复 ↗'),postUrl(reply)),link('','GitHub ↗',posts[reply].source))
 text('#timing-title','The one-frame print','只出现一帧的海报')
 text('#timing-credit','Source map · 25 fps','源码时间线 · 25 帧/秒')
 text('#timing-guide','Each bar shows how long a print stays on screen. Compare 584 and 585. The last print holds 25 times as long.','每根柱子代表一张海报的停留时长。对照第 584 和 585 帧，最后一张海报停留的时间是上一张的 25 倍。')
 text('#film-label','Frame','帧号')
 text('#bars-label','28 prints · frames 442–609','28 张海报 · 第 442–609 帧')
 text('#cut-sheet','All seven scenes ↗','七段分镜源码 ↗')
 $('#cut-sheet').href=sourceRoot+'film.py#L27-L43'
 text('#cut-times','Print timings ↗','海报切点 ↗')
 $('#cut-times').href=sourceRoot+'editions.py#L8-L37'
 text('#render-label','Preview three frames with the author’s code','用作者的源码导出三帧')
 text('#render-note','In a configured Motion Remix checkout, export three adjacent PNGs to preview/. Existing frames with these numbers are replaced.','在已配好环境的 Motion Remix 仓库中运行，将连续三帧导出至 preview/。同编号的旧图片会被覆盖。')
 text('#timing-caveat','The diagram follows the pinned source. Open the video above for the original edit.','图示根据固定版本的源码绘制。原视频见上方链接。')
 $('#frame-prev').setAttribute('aria-label',T('Previous frame','上一帧'))
 $('#frame-next').setAttribute('aria-label',T('Next frame','下一帧'))
 const bars=$('#print-bars')
 bars.replaceChildren()
 for(const f of motion.prints){
  const p=motionPoint(f)
  const bar=el('span')
  bar.style.height=(p.end-f+1)*4+'%'
  bars.append(bar)
 }
 const colors=['#779c94','#d5bf89','#73aca7','#cfcda5','#feae7f','#ffa16c','#adbe90']
 const stops=motion.scenes.map(([start],i)=>{
  const end=motion.scenes[i+1]?.[0]??motion.frames
  return colors[i]+' '+start/motion.frames*100+'% '+end/motion.frames*100+'%'
 })
 scrub.style.setProperty('--film','linear-gradient(90deg,'+stops.join(',')+')')
 scrub.max=motion.frames-1
 drawFrame(motionFrame(),false)
}
// Repaint while dragging but write to browser history only on release.
scrub.oninput=()=>drawFrame(scrub.valueAsNumber,false)
scrub.onchange=()=>changeFrame(scrub.valueAsNumber)
$('#frame-prev').onclick=()=>drawFrame(scrub.valueAsNumber-1)
$('#frame-next').onclick=()=>drawFrame(scrub.valueAsNumber+1)
for(const b of footage.querySelectorAll('[data-frame]'))b.onclick=()=>drawFrame(Number(b.dataset.frame))
$('#take-command').onclick=async()=>{
 const field=$('#frame-command'),command=field.textContent
 let ok=false
 try{await navigator.clipboard.writeText(command);ok=true}
 catch{getSelection().selectAllChildren(field)}
 if(field.textContent!==command)return
 if(ok)text('#take-command','Copied','已复制')
 else text('#take-command','Selected','已选中')
 clearTimeout(frameTimer)
 frameTimer=setTimeout(()=>text('#take-command','Copy command','复制命令'),1700)
}
