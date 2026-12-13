// Procedural pool floor. The optical solver does not read any floor pixels.
function layer(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h
 return c
}
function mosaic(){
 const floor=layer(1152,864),p=floor.getContext('2d',{willReadFrequently:true})
 let seed=8134
 function rand(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
 const ink='#052843',teal='#188b99',foam='#b0edd6',gold='#ffbf60',red='#f06c3b',ivory='#fff3ca'
 const tau=Math.PI*2
 function disc(r,col){
  p.fillStyle=col;p.beginPath();p.arc(0,0,r,0,tau);p.fill()
 }
 function rule(r,col,w){
  p.strokeStyle=col;p.lineWidth=w;p.beginPath();p.arc(0,0,r,0,tau);p.stroke()
 }
 function rim(outer,inner,count,colors){
  const da=tau/count
  for(let i=0;i<count;i++){
    const a=da*i,b=a+da
    p.fillStyle=colors[i%colors.length];p.beginPath()
    p.arc(0,0,outer,a+.003,b-.003)
    p.arc(0,0,inner,b-.003,a+.003,true)
    p.fill()
  }
 }
 function radial(n,cb){
   p.save()
   for(let i=0;i<n;i++){cb(i);p.rotate(tau/n)}
   p.restore()
 }
 p.translate(576,432)
 const g=p.createLinearGradient(-328,-435,380,431)
 g.addColorStop(0,'#339f9d');g.addColorStop(.52,'#07758a');g.addColorStop(1,'#075071')
 p.fillStyle=g;p.fillRect(-576,-432,1152,864)
 for(let y=-12;y<12;y++)for(let x=-16;x<16;x++){
   p.fillStyle='rgba('+(rand()<.55?'0,30,60':'116,255,210')+','+rand()*.19+')'
   p.fillRect(x*36,y*36,36,36)
   p.fillStyle='#0528408a';p.fillRect(x*36,y*36,36,1.7);p.fillRect(x*36,y*36,1.7,36)
   p.fillStyle='#cdfbe427';p.fillRect(x*36+2,y*36+2,33,1);p.fillRect(x*36+2,y*36+2,1,33)
 }
 for(let q=0;q<4;q++){
  const signX=q&1?-1:1,signY=q&2?-1:1
  p.save();p.scale(signX,signY)
  p.strokeStyle=ink;p.lineWidth=28;p.beginPath();p.moveTo(0,374);p.lineTo(484,374);p.lineTo(518,340);p.lineTo(518,0);p.stroke()
  p.strokeStyle=foam;p.lineWidth=4;p.setLineDash([9,4]);p.stroke();p.setLineDash([])
  p.save();p.translate(518,374);disc(38,ink);rule(29,teal,6)
  radial(4,()=>{p.fillStyle=gold;p.beginPath();p.ellipse(0,12,4,10,0,0,tau);p.fill()});disc(4,ivory);p.restore()
  for(let i=0;i<3;i++){
    p.save();p.translate(337+i*46,130+i*50);p.rotate(Math.PI/4);p.fillStyle=ink;p.fillRect(-12,-12,24,24)
    p.fillStyle=i===1?gold:foam;p.fillRect(-5,-5,10,10);p.restore()
  }
  p.restore()
 }
 for(const x of [-395,395]){
  p.save();p.translate(x,0)
  disc(50,ink);rim(47,41,36,[teal,foam]);disc(36,teal)
  radial(8,i=>{p.fillStyle=i%2?foam:ivory;p.beginPath();p.moveTo(0,34);p.lineTo(-7,0);p.lineTo(7,0);p.fill()})
  disc(13,ink);disc(8,red);p.restore()
 }
 // Dark enamel, hand-set rings, alternating warm and cool compass points.
 disc(295,ink);rim(290,281,184,[foam,teal,teal,teal])
 rim(276,271,168,[gold,gold,ivory])
 rim(266,242,112,[teal,'#245578','#194167','#245578'])
 rule(237,foam,3);rule(230,teal,4)
 radial(32,i=>{
  p.fillStyle=i%2?teal:'#126577'
  p.beginPath();p.moveTo(-17,132);p.quadraticCurveTo(-14,202,0,224)
  p.quadraticCurveTo(14,202,17,132);p.fill()
  if(i%2){p.fillStyle=foam;p.beginPath();p.arc(0,204,4,0,tau);p.fill()}
 })
 disc(149,'#073555');rule(148,foam,4)
 radial(16,i=>{
  const top=i%4===0?225:i%2===0?193:161
  p.beginPath();p.moveTo(0,top);p.lineTo(-18,83);p.lineTo(0,58);p.lineTo(18,83);p.closePath()
  p.fillStyle=i%2?foam:gold;p.fill();p.lineWidth=5;p.strokeStyle=ink;p.stroke()
  p.beginPath();p.moveTo(0,top-10);p.lineTo(15,84);p.lineTo(0,65);p.closePath()
  p.fillStyle=i%2?teal:red;p.fill()
 })
 disc(95,ink);rim(90,82,60,[foam,teal,teal])
 disc(76,gold);disc(66,red);disc(54,'#ffad40')
 p.save();p.translate(-8,-7);disc(43,ivory);p.restore()
 // Fine joints over the medallion, following its circular contours.
 for(let r=14;r<294;r+=12){
  rule(r,'#08173561',1.75)
  const n=Math.round(tau*r/13)
  p.save();p.rotate(rand()*.6)
  radial(n,()=>{p.fillStyle='#09163052';p.fillRect(-.8,r-12,1.7,12)})
  p.restore()
 }
 for(let i=0;i<86000;i++){
  p.fillStyle=rand()<.5?'#fff4ca20':'#00182730'
  p.fillRect(rand()*1152-576,rand()*864-432,rand()*2+1,1+rand())
 }
 const v=p.createRadialGradient(-45,-25,140,0,0,720)
 v.addColorStop(0,'#06254100');v.addColorStop(.7,'#04294740');v.addColorStop(1,'#02132ea8')
 p.fillStyle=v;p.fillRect(-576,-432,1152,864)
 return floor
}

// Keep replay and export on the same raster path as the first drawing.
function poolArtist(canvas){
 const p=canvas.getContext('2d',{alpha:false,willReadFrequently:true}),model=surfaceField(),tile=mosaic()
 const light=layer(model.w,model.h),l=light.getContext('2d',{willReadFrequently:true}),im=l.createImageData(model.w,model.h)
 const glow=layer(96,72),haze=glow.getContext('2d',{willReadFrequently:true})
 canvas.width=tile.width;canvas.height=tile.height
 const W=canvas.width,H=canvas.height
 p.imageSmoothingQuality='medium'
 function show(t,depth,strength,drops,plain){
  const map=model.solve(t,depth,strength,drops),d=im.data
  let peak=0,sum=0
  for(let i=0,j=0;i<map.length;i++,j+=4){
   const f=map[i]
   if(f>peak)peak=f
   sum+=f
   const a=Math.max(0,f-.4)
   d[j]=a*54;d[j+1]=a*101;d[j+2]=a*95;d[j+3]=255
  }
  l.putImageData(im,0,0)
  p.globalCompositeOperation='source-over';p.globalAlpha=1
  if(plain){
   p.fillStyle='#041a33';p.fillRect(0,0,W,H)
  }else{
   p.drawImage(tile,0,0)
   p.fillStyle='#000f2b58';p.fillRect(0,0,W,H)
  }
  p.globalCompositeOperation='screen';p.globalAlpha=plain?.98:.74
  p.drawImage(light,0,0,W,H)
  haze.clearRect(0,0,glow.width,glow.height)
  haze.drawImage(light,0,0,glow.width,glow.height)
  p.globalAlpha=.28;p.drawImage(glow,0,0,W,H)
  for(let i=0,j=0;i<map.length;i++,j+=4){
    const a=Math.max(0,map[i]-2.25)
    d[j]=a*76;d[j+1]=a*82;d[j+2]=a*98
  }
  l.putImageData(im,0,0);p.globalAlpha=.82;p.drawImage(light,0,0,W,H)
  p.globalAlpha=1;p.globalCompositeOperation='source-over'
  return {peak,mean:sum/map.length}
 }
 return show
}
