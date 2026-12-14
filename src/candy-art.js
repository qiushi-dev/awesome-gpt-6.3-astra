// A tiny height-field renderer. One glossy mould for each shape and flavour,
// lit by a long window, a warm edge light and a cool fill. No external texture.
function candyTray(canvas){
 const ctx=canvas.getContext('2d',{alpha:false})
 const W=canvas.width=1440,H=canvas.height=1032
 const pi=Math.PI,turn=2*pi
 let seed=3819
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const layer=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
 const plate=layer(W,H),bg=plate.getContext('2d')
 const gradient=(c,x,y,u,v,stops)=>{
  const g=c.createLinearGradient(x,y,u,v)
  for(let i=0;i<stops.length;i++)g.addColorStop(i/(stops.length-1),stops[i])
  return g
 }
 const gold=gradient(bg,0,0,W*.45,H,['#8d4c20','#ffda90','#f8c77c','#81441a','#ffd998','#aa622e','#fce2b3'])
 const rect=(c,margin,rad,fill)=>{
  c.fillStyle=fill;c.beginPath();c.roundRect(margin,margin,W-margin*2,H-margin*2,rad);c.fill()
 }
 const circle=(c,x,y,r,fill)=>{
  c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,turn);c.fill()
 }
 const shine=(c,x,y,r,s=1)=>{
  c.save();c.translate(x,y);c.scale(s,1)
  c.beginPath()
  for(let i=0;i<4;i++){
   c.rotate(pi/2);c.moveTo(0,-r);c.quadraticCurveTo(0,0,r,0);c.lineTo(0,0)
  }
  c.fillStyle='#fff7da';c.fill();c.restore()
 }
 function flavourMark(c,f){
  const mark=[
   'M0 -16 C-14 -24 -27 -14 -23 3 C-20 19 -12 26 -6 24 Q0 21 6 24 C14 27 23 13 24 0 Q24 -23 0 -16 M1 -15 Q3 -25 0 -31 M3 -23 Q9 -36 22 -32 Q19 -21 3 -23',
   'M-2 -19 C-20 -28 -31 -6 -20 10 C-13 20 -6 21 0 27 C7 20 20 19 24 4 C29 -12 15 -25 -2 -19 M-2 -19 Q13 -8 5 10 M-1 -20 Q-7 -34 -21 -32 Q-18 -21 -1 -20 M0 -19 Q5 -28 15 -29',
   'M-27 -10 A27 27 0 0 0 27 -10 Z M-21 -10 A21 21 0 0 0 21 -10 M-12 -3 l1 2 M0 3 v3 M12 -3 l-1 2'
  ][f]
  const path=new Path2D(mark)
  c.save()
  c.translate(120,120);c.scale(1.63,1.63)
  if(f===2){c.rotate(-.25);c.translate(0,-4)}
  c.lineCap='round';c.lineJoin='round';c.lineWidth=3.2
  c.translate(-.5,-1.2);c.strokeStyle='rgba(73,12,12,.52)';c.stroke(path)
  c.translate(1,2);c.strokeStyle='rgba(255,255,218,.6)';c.stroke(path)
  c.translate(-.5,-1);c.strokeStyle='rgba(255,239,179,.75)';c.stroke(path)
  c.restore()
 }
 function sweet(star,f){
  const size=240,surface=layer(size,size),c=surface.getContext('2d')
  const image=c.createImageData(size,size),out=image.data
  const mask=new Float32Array(size*size),height=new Float32Array(mask.length)
  const palette=[
   [[91,0,23],[224,26,54],[255,122,85]],
   [[142,37,8],[249,136,39],[255,226,121]],
   [[0,49,56],[1,157,120],[155,244,134]]
  ][f]
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
   const k=j*size+i,x=(i-119.5)/113,y=(j-119.5)/113
   const a=5*(Math.atan2(y,x)+pi/2)
   const r=Math.sqrt(x*x+y*y)
   const edge=star?.777+.183*Math.cos(a)+.039*Math.cos(2*a):.97
   const u=r/edge
   mask[k]=u
   if(u>=1)continue
   // A soft bevel, recessed rim, and small casting ripples.
   height[k]=Math.sqrt(1-u**4)*(.52-.053*r*r)
     -.017*Math.exp(-((u-.73)**2)/.00074)+.002*Math.sin(y*18+x*8)+.0018*Math.sin(x*21-y*26)
  }
  for(let k=0;k<mask.length;k++){
   const u=mask[k]
   if(u>=1)continue
   const x=(k%size-119.5)/113,y=(Math.floor(k/size)-119.5)/113
   const dx=(height[k-1]-height[k+1])*56.5,dy=(height[k-size]-height[k+size])*56.5
   const nz=1/Math.sqrt(1+dx*dx+dy*dy),nx=dx*nz,ny=dy*nz
   const light=Math.max(0,.63*nz-.38*nx-.678*ny)
   const spec=Math.max(0,.862*nz-.32*nx-.392*ny)
   const fill=Math.max(0,.707*nz+.66*nx+.255*ny)
   const rim=Math.exp(-((u-.94)**2)/.0009)
   const glow=Math.max(0,(x+y)*.67+.02)*(1-u**8)*u**1.6
   const noise=(rand()+rand()-1)*7
   const v=.29+.50*light+.29*(1-u)+.17*(x+y)+.17*Math.sin(3*x-4*y)
   const shine=172*spec**68+42*spec**18+110*fill**60+58*rim+80*(1-nz)**5
   const gold=1.62*glow+.28*rim+.10*Math.sin(y*8)*light
   for(let ch=0;ch<3;ch++){
    let b=palette[0][ch]+(palette[1][ch]-palette[0][ch])*Math.min(1,v)
    b+=(palette[2][ch]-palette[1][ch])*Math.max(0,gold)
    out[4*k+ch]=b+noise+shine*(ch===2?.9:1)
   }
   out[4*k+3]=Math.min(255,Math.max(0,(1-u)*10000))
  }
  c.putImageData(image,0,0)
  for(let i=0;i<850;i++){
   const x=rand()*228+6,y=rand()*228+6
   if(mask[(y|0)*size+(x|0)]>.94)continue
   c.globalAlpha=.07+rand()**4*.54
   const r=(.35+rand()**4*1.5)
   circle(c,x,y,r,'#fff6bb')
   if(r>1.3)circle(c,x+.6,y+.8,.7,'#90312a')
  }
  c.globalAlpha=1
  flavourMark(c,f)
  return surface
 }
 const moulds=Array.from({length:6},(_,k)=>sweet(k>2,k%3))
 // Alternate colours so a monochrome fruit stamp can serve as a second cue.
 const packing=[
  [0,1,2,1,0,2,1,2],
  [2,1,0,2,1,0,2,1],
  [1,0,2,0,1,2,0,1],
  [4,3,5,3,4,5,4,3,5],
  [3,4,3,5,3,4,3,4]
 ]
 const seen=Array(6).fill(0),slots=[]
 packing.forEach((row,j)=>row.forEach((bin,i)=>{
  const r=j<3?78:72,step=j<3?158:144
  const x=W/2+(i-(row.length-1)*.5)*step
  const y=[151,323,495,716,881][j]
  const angle=(rand()-.5)*(j<3?.58:.39)
  slots.push({x,y,bin,index:seen[bin]++,angle,r})
 }))
 if(seen.some((n,j)=>n!==candyMath.stock[j]))throw new Error('Candy tray inventory mismatch')
 // Lay out permanently indented cups in a velvet lining.
 function buildPlate(){
  bg.fillStyle='#0b1b21';bg.fillRect(0,0,W,H)
  rect(bg,0,62,gold)
  rect(bg,9,56,'#623515')
  rect(bg,12,55,gradient(bg,0,0,0,H,['#40232a','#b38556','#9c5f32','#995a24','#fdd499']))
  const textile=bg.createRadialGradient(440,230,40,620,340,1020)
  textile.addColorStop(0,'#1b5050');textile.addColorStop(.6,'#143337');textile.addColorStop(1,'#06161e')
  rect(bg,26,43,textile)
  bg.save();bg.globalAlpha=.09
  for(let i=0;i<90000;i++)bg.fillRect(33+rand()*(W-66),33+rand()*(H-66),1.4,2.6)
  bg.restore()
  bg.lineWidth=1.8;bg.strokeStyle='#f8ce895f'
  bg.beginPath();bg.roundRect(43,43,W-86,H-86,33);bg.stroke()
  for(const a of [0,1])for(const b of [0,1]){
   bg.save()
   bg.translate(a?W:0,b?H:0);bg.scale(a?-1:1,b?-1:1)
   bg.strokeStyle='#eac284ab';bg.lineWidth=2.3
   bg.stroke(new Path2D('M52 167V86Q52 52 86 52H167 M52 128 Q109 120 80 80 Q120 109 128 52 M53 74Q83 84 74 53'))
   shine(bg,67,67,9)
   bg.restore()
  }
  for(const {x,y,r} of slots){
   const a=r-5
   const grad=gradient(bg,x-a/2,y-a,x+a,y+a,['#06151a','#06181b','#35555a','#68827d','#0a282c'])
   circle(bg,x,y,a,grad)
   const cup=bg.createRadialGradient(x,y+20,20,x,y,a)
   cup.addColorStop(0,'#192d32');cup.addColorStop(.81,'#050e14');cup.addColorStop(1,'#030d12')
   circle(bg,x,y,a-3,cup)
   bg.strokeStyle='#a39e704a';bg.lineWidth=1
   bg.beginPath();bg.arc(x,y,a+3,0,turn);bg.stroke()
   // Pleats of the small paper liners sit behind the sweets.
   for(let i=0;i<44;i++){
    const angle=turn*i/44
    bg.beginPath();bg.moveTo(x+Math.cos(angle)*(a-16),y+Math.sin(angle)*(a-16))
    bg.lineTo(x+Math.cos(angle)*(a-3),y+Math.sin(angle)*(a-3))
    bg.strokeStyle=i%2?'#e9b47832':'#0000007d';bg.lineWidth=i%2?2.9:3.5;bg.stroke()
   }
  }
  bg.save();bg.translate(W/2,606)
  for(const flip of [1,-1]){
   bg.save();bg.scale(flip,1);bg.lineWidth=2;bg.strokeStyle='#eac281a6'
   bg.stroke(new Path2D('M-620 0 H-57 C-20 0 -44 22 -59 11 C-70 3 -42 -16 -7 0 M-27 1 C-60 -20 -81 -8 -79 2 Q-75 14 -66 9 M-38 -2 Q-12 -7 -8 -21'))
   shine(bg,-630,0,10);bg.restore()
  }
  shine(bg,0,0,22,.8);bg.restore()
 }
 buildPlate()
 function place(target,slot,bright,ring){
  const {x,y,r,bin,angle}=slot
  target.save();target.translate(x,y);target.rotate(angle)
  if(ring){
   target.beginPath();target.arc(0,0,r+.5,0,turn);target.strokeStyle='#fff6c0';target.lineWidth=4.5;target.stroke()
   target.shadowColor='#ffd06c';target.shadowBlur=13
  }else{
   target.shadowColor='rgba(0,0,0,.75)';target.shadowBlur=5+bright*5;target.shadowOffsetY=3+bright*6
  }
  const w=(r-2)*(.79+bright*.21)*(bin>2?1.09:1)
  target.globalAlpha=.24+.76*bright
  target.drawImage(moulds[bin],-w,-w-3*bright,2*w,2*w)
  target.restore()
  if(ring)shine(target,x+r*.72,y-r*.72,15,.85)
 }
 let previous=null,raf=0
 function render(v,pair,mask,animate){
  const on=slots.map((s,i)=>Number(mask?mask[i]:s.index<v[s.bin]))
  const rings=(pair||[]).map(bin=>slots.findIndex((slot,i)=>slot.bin===bin&&on[i]))
  const start=performance.now(),from=previous||on
  const tick=time=>{
   ctx.drawImage(plate,0,0)
   const t=animate?Math.min(1,Math.max(0,(time-start)/240)):1
   const ease=1-(1-t)**3
   previous=on.map((to,i)=>from[i]+(to-from[i])*ease)
   slots.forEach((s,i)=>place(ctx,s,previous[i],rings.includes(i)))
   if(t<1)raf=requestAnimationFrame(tick)
  }
  cancelAnimationFrame(raf)
  tick(start)
 }
 return {render,slots}
}
