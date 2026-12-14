// Format a locally composed cover sheet. The browser only draws artwork
// already in this collection. No request is made with the visitor's title.
function coverSheet(canvas,entries,title,zh){
 const w=1440,count=entries.length
 const cols=count===1?1:count<=4?2:count<=6||count===9?3:4
 const rows=Math.ceil(count/cols)
 const gap=22,pad=60,tw=(w-2*pad-(cols-1)*gap)/cols
 const th=Math.round(tw*5/8),rowH=th+107
 const font='-apple-system,BlinkMacSystemFont,"Helvetica Neue","PingFang SC",Arial,sans-serif'
 const serif='Georgia,"Songti SC",serif'
 const paper='#fbf7ec',ink='#0a2e29',muted='#b6d1c6',warm='#ffbe85'
 const ctx=canvas.getContext('2d',{alpha:false})
 const headline=(size)=>ctx.font=(zh?'600 ':'400 ')+size+'px '+serif
 const measured=s=>ctx.measureText(s).width
 const text=(s,x,y,color,face,align='left')=>{
  if(face)ctx.font=face
  ctx.textAlign=align
  ctx.fillStyle=color
  ctx.fillText(s,x,y)
 }
 const crop=(s,limit)=>{
  if(measured(s)<=limit)return s
  const chars=Array.from(s)
  while(chars.length&&measured(chars.join('')+'…')>limit)chars.pop()
  return chars.join('')+'…'
 }
 const lines=size=>{
  headline(size)
  const rows=[]
  let current=''
  for(const segment of title.split(/(\s+|[\u3040-\u30ff\u3400-\u9fff])/u)){
   if(!segment)continue
   if(current&&measured(current+segment)>w-2*pad){
    rows.push(current.trimEnd());current=''
   }
   if(!current&&!segment.trim())continue
   for(const c of Array.from(segment)){
    if(measured(current+c)>w-2*pad){rows.push(current);current=''}
    current+=c
   }
  }
  if(current)rows.push(current)
  return rows
 }
 let size=88,parts=lines(size)
 while(parts.length>2&&size>42){size-=2;parts=lines(size)}
 const top=117+parts.length*(size+13),h=top+rowH*rows+113
 canvas.width=w;canvas.height=h
 ctx.fillStyle=ink
 ctx.fillRect(0,0,w,h)
 const wash=ctx.createRadialGradient(1220,10,20,1220,10,1240)
 wash.addColorStop(0,'#285951');wash.addColorStop(1,'#143c3600')
 ctx.fillStyle=wash;ctx.fillRect(0,0,w,h)
 const small='500 28px '+font
 text('Astra Studies     /     GPT-6.3 Astra',pad,70,warm,small)
 text(zh?count+' 件作品':count+(count===1?' selection':' selections'),w-pad,70,muted,small,'right')
 parts.forEach((s,j)=>{headline(size);text(s,pad,81+(j+1)*(size+13),paper)})
 entries.forEach(({img,name,by,local},i)=>{
  const row=Math.floor(i/cols),remaining=Math.min(count-row*cols,cols)
  const x=Math.round(pad+(cols-remaining)*(tw+gap)*.5+(i%cols)*(tw+gap)),y=top+row*rowH
  ctx.save()
  ctx.beginPath();ctx.roundRect(x,y,tw,th,16);ctx.clip()
  const scale=Math.max(tw/img.naturalWidth,th/img.naturalHeight)
  const dw=img.naturalWidth*scale,dh=img.naturalHeight*scale
  ctx.drawImage(img,x+(tw-dw)/2,y+(th-dh)/2,dw,dh)
  ctx.restore()
  ctx.strokeStyle='#ffffff3a';ctx.lineWidth=1.5
  ctx.beginPath();ctx.roundRect(x+1,y+1,tw-2,th-2,16);ctx.stroke()
  ctx.font='600 '+(cols===4?25:30)+'px '+font
  text(crop(name,tw-1),x+1,y+th+39,paper)
  ctx.font='400 22px '+font
  text(crop(local?(zh?'本站原创':'Astra Studies'):by,tw-2),x+1,y+th+72,muted)
 })
 ctx.fillStyle='#709488';ctx.fillRect(pad,h-112,w-2*pad,1)
 text('github.com/qiushi-dev/awesome-gpt-6.3-astra',pad,h-48,paper,'500 28px Menlo,monospace')
 text(zh?'精选作品集':'Selected works',w-pad,h-48,warm,small,'right')
}
