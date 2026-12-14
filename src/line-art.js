// A pinhole view over a procedurally painted clay court. All artwork is local.
function clayArtist(canvas){
 const W=1200,H=860,O=585,P=524,D=1050,F=2750,pi=Math.PI,tau=2*pi
 const {sample,radius,patch,paint,decision}=linePhysics
 const buffer=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
 const surface=buffer(W,H)
 const ctx=c=>c.getContext('2d',{willReadFrequently:true})
 const c=ctx(canvas),g=ctx(surface)
 canvas.width=W;canvas.height=H
 let seed=7703
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 const sn=Math.sin(.67),cs=Math.cos(.67),st=Math.sin(.58),ct=Math.cos(.58)
 const clamp=n=>Math.max(0,Math.min(1,n))
 function project(x,y,z){
  const u=cs*x+sn*z,v=cs*z-sn*x,k=F/(D-ct*v-st*y)
  return [O+k*u,P+k*(v*st-y*ct),k]
 }
 function circle(p,x,y,r,ink){
  p.fillStyle=ink;p.beginPath();p.arc(x,y,r,0,tau);p.fill()
 }
 // Sample the court from camera rays. Noise is fixed when the frame changes.
 const img=g.createImageData(W,H),pixels=img.data
 const grid=Float32Array.from({length:512*512},()=>rng()-.5)
 function noise(x,y){
  const a=Math.floor(x),b=Math.floor(y),i=a&511,j=b&511,m=(i+1)&511,n=(j+1)&511
  const u=x-a,v=y-b
  return (1-v)*((1-u)*grid[j*512+i]+u*grid[j*512+m])+v*((1-u)*grid[n*512+i]+u*grid[n*512+m])
 }
 for(let j=0;j<H;j++){
  const v=D*(j-P)/(F*st+(j-P)*ct),scale=(D-ct*v)/F
  for(let i=0;i<W;i++){
   const u=(i-O)*scale,x=cs*u-sn*v,z=sn*u+cs*v
   const salt=rng(),dust=noise(x*.8,z*.8),grain=noise(x*2.1,z*2.1)
   const ridges=noise(x*.07,z*.1),smear=noise(x*.11,z*.015)
   const wide=noise(x*.016,z*.016),speck=rng()-.5
   const edge=x+dust*.55+noise(.4,z*.3)*.4
   const tape=edge>=-paint&&edge<=0
   const band=clamp((x+paint)*.42)*clamp(-x*.42)
   const grit=(tape?.19:.38)*speck+.32*dust+.22*grain
   const warm=.94+grit+.11*ridges+.10*smear+.16*wide
   const side=clamp(1-((i-440)**2+(j-310)**2)/1400000)
   const shade=noise(i*.004,j*.004)*100+noise(i*.012,j*.01)*38
   const sunlight=clamp(.8+(j-i*.37+shade)/124)*clamp(.92+(1230-i+shade-j*.20)/104)
   const glow=(.82+.18*side)*(.66+sunlight*.34)
   const t=tape&&salt>.023+.29*(1-band)+Math.max(0,smear*.14)
   const q=t?.985+grit*.50+.050*smear+.055*ridges:warm
   const e=(i+j*W)*4
   pixels[e]=glow*q*(t?254:220)
   pixels[e+1]=glow*q*(t?246:96+wide*13+grain*19)+(1-sunlight)*3
   pixels[e+2]=glow*q*(t?208:48+grain*17+wide*9)+(1-sunlight)*27
   pixels[e+3]=255
  }
 }
 g.putImageData(img,0,0)
 for(let i=0;i<24000;i++){
  const x=rng()*W,y=rng()*H,r=(.15+rng()**4*1.45)*(.69+.55*y/H)
  circle(g,x+r*.6,y+r,r,'#4a181643')
  circle(g,x,y,r,rng()>.48?'#ffbc7d76':'#86342076')
 }
 for(let i=0;i<550;i++){
  const x=rng()*W,y=rng()*H,w=3+rng()**3*140
  g.strokeStyle=rng()>.65?'#ffd08831':'#61160619'
  g.lineWidth=rng()*1.6;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+w*.5,y-w*.23,x+w,y-w*.52+rng()*8);g.stroke()
 }
 // Old shoe prints, a curved skid and a few stray crumbs.
 for(const [x,y,angle] of [[30,550,-.4],[940,60,.23],[210,112,.74],[1030,833,-.73]]){
  g.save();g.translate(x,y);g.rotate(angle);g.beginPath();g.ellipse(0,0,224,86,0,0,tau);g.clip()
  for(let i=-9;i<=9;i++){
   g.strokeStyle='#61201b38';g.lineWidth=4;g.beginPath()
   for(let j=-5;j<=5;j++)g.lineTo(i*25+(j%2===0?14:0),j*19)
   g.stroke()
  }
  g.restore()
 }
 // The felt is a shaded sphere. Rotate local coordinates to move the seam
 // and material noise together instead of rotating a flat ball sprite.
 const fibers=Array.from({length:1500},()=>[rng()*tau,rng(),rng()])
 const flecks=Array.from({length:225},()=>[rng()*tau,rng(),rng(),rng()])
 const ball=buffer(244,244),b=ctx(ball),felt=b.createImageData(244,244)
 const map=[]
 for(let j=0;j<244;j++)for(let i=0;i<244;i++){
  const x=(i-121.5)/119,y=(j-121.5)/119,r=x*x+y*y
  if(r>1)continue
  const z=Math.sqrt(1-r)
  const light=clamp(-.61*x-.68*y+.40*z),rim=(1-z)**3
  map.push([4*(j*244+i),x,y,z,light,rim,clamp((1-r)*65)])
 }
 function drawBall(x,y,r,theta){
  const co=Math.cos(theta),si=Math.sin(theta)
  const d=felt.data
  for(const [n,X,Y,Z,l,rim,opacity] of map){
   const u=X*co+Y*si,v=-X*si+Y*co
   const a=.77*u+.638*Z,w=.77*Z-.638*u
   const h=Math.abs(v-.68*(a*a-w*w))
   const seam=clamp((.086-h)*58),groove=clamp(1-Math.abs(.091-h)*60)
   const fuzz=noise(u*150,w*165+v*170)*.24+noise(u*48,v*60)*.11
   const brightness=.48+.49*Math.sqrt(l)+fuzz+rim*.14-.27*groove
   const sun=clamp(.3-Y)*rim*81
   const red=.25*Math.max(0,Y)
   d[n]=(196+46*seam+31*l+red*92)*brightness+sun
   d[n+1]=(246-10*seam+13*l-red*78)*brightness+sun
   d[n+2]=(8+208*seam+17*l+21*rim)*brightness+sun
   d[n+3]=255*opacity
  }
  b.putImageData(felt,0,0)
  c.drawImage(ball,x-r*122/119,y-r*122/119,244*r/119,244*r/119)
  c.save();c.translate(x,y)
  for(const [angle,dist,k] of fibers){
   const a=angle+theta,dx=Math.cos(a),dy=Math.sin(a)
   c.strokeStyle=dx+dy<0?'#fffdb5a6':'#c5db3670';c.lineWidth=.35+k*.75
   c.beginPath();c.moveTo(dx*(r-1.25),dy*(r-1.25));c.lineTo(dx*(r+dist*3)-dy*k,dy*(r+dist*3)+dx*k);c.stroke()
  }
  c.restore()
 }
 function shadow(x,y,z){
  const h=y-radius
  for(const [dx,dz,s,alpha] of [[0,0,.75,.66*Math.exp(-h/17)],[.88,.27,1.6,.51]]){
   const [a,b,k]=project(x+y*dx,0,z+y*dz)
   c.save();c.translate(a,b);c.scale(k*s*(radius+h*.15),k*st*s*(radius+h*.22))
   const q=c.createRadialGradient(0,0,0,0,0,1)
   q.addColorStop(0,'rgba(45,13,22,'+alpha+')');q.addColorStop(.59,'rgba(38,10,30,'+(alpha*.93)+')')
   q.addColorStop(1,'rgba(56,20,43,0)');circle(c,0,0,1,q);c.restore()
  }
 }
 function dust(t,x0,front){
  if(t<=0)return
  for(const [angle,r,k,v]of flecks){
   const z=(.8+Math.sin(angle)*r*1.5)*t
   if((z>t*.75)!==front)continue
   const x=x0+(.88+Math.cos(angle)*r*2.2)*t,y=Math.max(0,t*(.1+k*k*.9)-.004905*t*t)
   const [a,b,s]=project(x,y,z)
   circle(c,a+1,b+2,v*s*.82,'#4619118a')
   circle(c,a,b,v*s*.82,k>.64?'#ffb96e':'#ac451b')
  }
 }
 function render(t,x0,review){
  const {x,y,z}=sample(t,x0)
  c.drawImage(surface,0,0)
  shadow(x,y,z)
  const [px,py,k]=project(x,y,z)
  dust(t/12,x0,false)
  drawBall(px,py,k*radius,.58+t*.00185)
  dust(t/12,x0,true)
  if(review){
   // The overlay is pinned to the t=0 patch, even when comparing another frame.
   const [a,b]=project(x0,0,0)
   c.beginPath()
   for(let i=0;i<=80;i++)c.lineTo(...project(x0+patch*Math.cos(i*tau/80),0,patch*Math.sin(i*tau/80)).slice(0,2))
   c.fillStyle=!decision(x0).inside?'#852511e6':'#15393dcc';c.fill();c.strokeStyle='#ffeeb2';c.lineWidth=3;c.stroke()
   c.beginPath();c.moveTo(...project(0,0,-700).slice(0,2));c.lineTo(...project(0,0,440).slice(0,2));c.strokeStyle='#102c36';c.lineWidth=2;c.setLineDash([9,6]);c.stroke();c.setLineDash([])
   circle(c,a,b,4,'#fff9c2')
  }
 }
 return render
}
