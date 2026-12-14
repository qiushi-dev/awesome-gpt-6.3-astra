// All artwork is drawn locally. Cached layers contain only static geometry.
function sandArtist(canvas){
 const W=1120,H=960,scale=2
 const context=c=>c.getContext('2d',{willReadFrequently:true})
 const layer=(w=W,h=H)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
 const stage=layer(),cage=layer(),front=layer()
 canvas.width=W;canvas.height=H
 let seed=6306
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 const pi=Math.PI,tau=2*pi
 let p
 function begin(c){p=context(c);p.setTransform(scale,0,0,scale,W/2,H/2)}
 function circle(x,y,r,color){
   p.beginPath();p.arc(x,y,r,0,tau);p.fillStyle=color;p.fill()
 }
 function line(x,y,u,v,color,width=.6){
  p.beginPath();p.moveTo(x,y);p.lineTo(u,v);p.strokeStyle=color;p.lineWidth=width;p.stroke()
 }
 function arc(r,color,width=.5,start=0,end=tau){
  p.beginPath();p.arc(0,0,r,start,end);p.strokeStyle=color;p.lineWidth=width;p.stroke()
 }
 function rect(x,y,w,h,r,paint){
  p.beginPath();p.roundRect(x,y,w,h,r);p.fillStyle=paint;p.fill()
 }
 function gradient(x,y,X,Y,stops){
   const brush=p.createLinearGradient(x,y,X,Y)
   stops.forEach((c,i)=>brush.addColorStop(i/(stops.length-1),c));return brush
 }
 function light(x,y,r,color){
   const glow=p.createRadialGradient(x,y,0,x,y,r)
   glow.addColorStop(0,color);glow.addColorStop(1,'rgba(0,0,0,0)')
   circle(x,y,r,glow)
 }
 function star(x,y,s){
   light(x,y,4*s,'#f8c7a488')
   p.save();p.translate(x,y)
   p.fillStyle='#fff5d8';p.beginPath()
   for(let i=0;i<8;i++)p.lineTo(Math.cos(i*pi/4)*(i%2?.18:.86)*s,Math.sin(i*pi/4)*(i%2?.18:1.32)*s)
   p.fill();p.restore()
 }
 begin(stage)
 const dusk=p.createRadialGradient(-18,-8,5,-10,0,350)
 ;['#574079','#28234c','#100f27','#050715'].forEach((c,i)=>dusk.addColorStop(i/3,c))
 p.fillStyle=dusk;p.fillRect(-280,-240,560,480)
 light(-170,-80,198,'#6c78bf4f');light(146,108,207,'#be534545')
 for(let i=0;i<4100;i++){
   const x=rand()*560-280,y=i<2100?rand()*480-240:-.61*x+(rand()+rand()+rand()-1.5)*88
   circle(x,y,.16+rand()**4*.63,'rgba(255,227,201,'+(.07+rand()**4*.7)+')')
 }
 for(const [x,y,n] of [[-190,-116,3.4],[143,-149,1.8],[197,64,4.2],[-238,89,2.8],[-90,-216,2],[85,207,2.1],[252,-61,2.7],[-126,143,2],[130,157,2.3],[-69,-163,1.6]])star(x,y,n)
 arc(227,'#eab38744');arc(211,'#efbd9363');arc(191,'#cea87826')
 p.save();p.rotate(-.39);p.scale(1,.48);arc(289,'#efbd9377',.72);p.restore()
 for(let i=0;i<180;i++){
   p.save();p.rotate(i*tau/180)
   line(0,-225,0,i%15===0?-214:i%5===0?-217:-222,i%15===0?'#f3d39bba':'#cda0ac77',i%15===0?1.2:.5)
   p.restore()
 }
 for(const s of [-1,1]){
   p.save();p.translate(183*s,0);p.rotate(pi/4)
   rect(-5,-5,10,10,1,'#bd7848');rect(-3,-3,6,6,1,'#ffdda0')
   p.restore()
 }
 // Graduated crescent and full moon sit on the frame, opposite each other.
 function path(){
   p.beginPath()
   for(let y=-HEIGHT;y<=HEIGHT;y+=.5)p.lineTo(halfWidth(y),y)
   for(let y=HEIGHT;y>=-HEIGHT;y-=.5)p.lineTo(-halfWidth(y),y)
   p.closePath()
 }
 begin(cage)
 for(let side of [-1,1]){
  p.save();p.scale(side,1)
  const brass=gradient(119,0,132,0,['#562d2d','#cf824b','#fee9b6','#ae6844','#623937','#341f29'])
  rect(119,-168,13,336,5,brass)
  line(118,-166,118,166,'#ebbb7277',.55)
  for(const y of [-142,-116,116,142]){
   rect(116,y-4,19,8,2,brass);line(118,y-3,132,y-3,'#ffcf8c',.8)
  }
  for(const y of [-129,129])circle(125.5,y,9,brass)
  rect(114,-16,23,32,5,brass)
  circle(126,0,13,'#321919');circle(126,0,11.9,brass);circle(126,0,8.5,'#754032')
  circle(126,0,6.4,'#f8cf83');line(123,-2,129,2,'#683727',1.3)
  p.restore()
 }
 path();p.save();p.clip()
 p.fillStyle=gradient(-110,-80,111,74,['#6daed76b','#41356780','#19112684','#19142c66','#ae8fc777'])
 p.fillRect(-114,-170,228,340)
 light(-22,137,134,'#ff663a57');light(16,-124,120,'#ff943532')
 p.restore()
 begin(front)
 path();p.lineWidth=3.4;p.strokeStyle='#e4ac8c72';p.stroke()
 p.lineWidth=.9;p.strokeStyle='#fff3dbcb';p.stroke()
 p.save();p.clip()
 p.fillStyle=gradient(-109,0,109,0,['#a6c2f167','#ddecff20','#f8fffa00','#ffdcad00','#fff7e70d','#f8bd8a33','#ffc4906b'])
 p.fillRect(-115,-170,230,340)
 for(const s of [-1,1]){
  p.save();p.scale(1,s)
  p.beginPath();p.moveTo(-100,146);p.bezierCurveTo(-108,79,-82,60,-33,23)
  p.bezierCurveTo(-78,74,-86,106,-82,149);p.closePath()
  p.fillStyle=gradient(-69,35,-69,148,['#caeeff05','#c7dbff4a','#fff5d92a','#fffff309']);p.fill()
  p.beginPath();p.moveTo(-100,139);p.bezierCurveTo(-104,84,-86,66,-61,45)
  p.strokeStyle='#faf3e8ab';p.lineWidth=1.4;p.stroke()
  p.beginPath();p.moveTo(98,144);p.bezierCurveTo(103,85,83,59,45,33)
  p.lineWidth=1.15;p.strokeStyle='#ffd7a0ae';p.stroke()
  for(let j=1;j<6;j++)line(80,81+12*j,85+(j%3===0?7:2),81+12*j,'#fff4d675',.85)
  p.restore()
 }
 p.restore()
 for(let s of [-1,1]){
   p.save();p.scale(1,s)
   const gold=gradient(-148,0,148,0,['#64342e','#e69f5f','#ffebaf','#b96833','#7f422b','#cc7746','#ffca7d','#693033'])
   rect(-137,162,274,11,5,gold);rect(-144,171,288,13,5,gold);rect(-126,184,252,7,3,gold)
   line(-133,163,132,163,'#fff6bd',1.2);line(-139,174,139,174,'#ffdead',.6);line(-138,181,139,181,'#633527',1)
   for(let i=-32;i<=32;i++){
     if(Math.abs(i)>4)line(i*4,176,i*4,179,'#683a2e8c',1)
   }
   for(const x of [-104,104])rect(x-12,190,24,5,2,gold)
   circle(0,176,15,'#4b2927');circle(0,176,13.5,'#fac67d');circle(0,176,11.8,'#302238')
   circle(0,176,6.6,'#fff4c8')
   if(s<0)circle(3.3,174,6.2,'#302238')
   p.restore()
 }
 // Point sprites have identical collision radii. Colour stays with the grain ID.
 const colors=['#f47036','#f99734','#ffac29','#ffd053','#ffe285','#ffba48','#ffdd70','#fff0b6']
 const dots=colors.map(color=>{
   const c=layer(14,14),z=context(c)
   const gradient=z.createRadialGradient(5,3,0,7,7,6)
   gradient.addColorStop(0,'#fffbc8');gradient.addColorStop(.48,color);gradient.addColorStop(1,'#ac391e')
   z.fillStyle=gradient;z.beginPath();z.arc(7,7,5.16,0,tau);z.fill()
   return c
 })
 const swatch=Array.from({length:GRAINS},()=>Math.floor(rand()*dots.length))
 function show(sim,watch){
  begin(canvas)
  p.drawImage(stage,-280,-240,560,480)
  p.save();p.rotate(sim.angle);p.drawImage(cage,-280,-240,560,480)
  // A diffuse halo sits underneath the grains and follows the two piles.
  const count=sim.count()
  for(const [n,side] of [[count.a,-1],[count.b,1]]){
    p.globalCompositeOperation='lighter'
    p.globalAlpha=Math.min(.9,n/440)
    light(0,side*118,119,'#ff720a59');p.globalAlpha=1
  }
  if(count.neck)light(0,0,52,'#fd90265c')
  p.globalCompositeOperation='source-over'
  for(let i=0;i<sim.x.length;i++){
    p.drawImage(dots[swatch[i]],sim.x[i]-3.5,sim.y[i]-3.5,7,7)
  }
  p.drawImage(front,-280,-240,560,480)
  if(watch>=0){
   p.save();p.translate(sim.x[watch],sim.y[watch])
   light(0,0,19,'#18ffeea0')
   circle(0,0,3.9,'#042b47');circle(0,0,2.9,'#83fffc')
   arc(10,'#123360',2.4);arc(10,'#82ffff',1.3)
   for(let a=0;a<4;a++){p.rotate(pi/2);line(0,-12,0,-16,'#b8fffb',1.3)}
   p.restore()
  }
  p.restore()
  return count
 }
 return show
}
