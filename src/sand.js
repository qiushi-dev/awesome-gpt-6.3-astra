// Hourglass in local coordinates. One fixed step is 1/60 of a simulated second.
// A particle's index is its identity. Turning changes gravity, never the particle list.
const GRAINS=960,RADIUS=2.50,HEIGHT=164,THROAT=12,TURN=42,END=1440
// Round only the inputs based on transcendental functions. Tiny differences in
// sin/pow across engines otherwise spread through hundreds of particle contacts.
const rounded=n=>Math.round(n*1e7)/1e7
function halfWidth(y){
 const d=Math.abs(y)
 if(d<116)return rounded(12+96*Math.sin(d*Math.PI/232)**1.24)
 if(d<138)return 108
 return 82+Math.sqrt(Math.max(0,676-(d-138)**2))
}
const wall=Float64Array.from({length:HEIGHT*8+1},(_,i)=>halfWidth(i/8)-RADIUS-.3)
const gradient=wall.map((_,i)=>(wall[Math.min(i+1,wall.length-1)]-wall[Math.max(i-1,0)])*4)
function hourglass(){
 const x=new Float64Array(GRAINS),y=x.slice(),vx=x.slice(),vy=x.slice()
 const ox=x.slice(),oy=x.slice(),heads=new Int16Array(48*68),chain=new Int16Array(GRAINS)
 const neighbours=[-49,-48,-47,-1,0,1,47,48,49]
 let step=0,turn=0,target=0,theta=0
 let id=0
 for(let row=0;id<GRAINS;row++){
  const level=-20-row*4.53,limit=halfWidth(level)-4
  if(level<-160)throw Error('Vessel capacity exceeded')
  const cols=Math.floor(limit/5.22)
  for(let j=-cols;j<=cols&&id<GRAINS;j++){
   const a=(j+(row%2?.25:-.25))*5.22
   if(Math.abs(a)>limit)continue
   x[id]=rounded(a+.06*Math.sin(9*id));y[id]=rounded(level+.06*Math.cos(5*id))
   id++
  }
 }
 function bounds(i){
   const end=HEIGHT-RADIUS
   let py=Math.max(-end,Math.min(end,y[i])),px=x[i]
   const idx=Math.round(Math.abs(py)*8),edge=wall[idx],over=Math.abs(px)-edge
   if(over>0){
    const m=gradient[idx]*(py<0?-1:1)
    py=Math.max(-end,Math.min(end,py+m*over/(1+m*m)))
    const adjusted=wall[Math.round(Math.abs(py)*8)]
    px=Math.sign(px)*Math.min(adjusted,Math.abs(px)-over/(1+m*m))
   }
   x[i]=px;y[i]=py
 }
 function advance(reverse=false){
   if(reverse)target=TURN-target
   turn+=Math.sign(target-turn)
   const t=turn/TURN
   theta=Math.PI*t*t*(3-2*t)
   const gx=rounded(Math.sin(theta)*.13),gy=rounded(Math.cos(theta)*.13)
   for(let i=0;i<GRAINS;i++){
    const drift=(Math.abs(x[i])<26&&((turn===0&&y[i]>10)||(turn===TURN&&y[i]<-10)))?.988:.93
    ox[i]=x[i];oy[i]=y[i]
    x[i]+=vx[i]*drift+gx;y[i]+=vy[i]*drift+gy
    bounds(i)
   }
   for(let pass=0;pass<10;pass++){
    heads.fill(-1)
    for(let z=0;z<GRAINS;z++){
     const i=(pass+step)&1?GRAINS-1-z:z
     const bucket=(24+Math.floor(x[i]/5.4))+48*(34+Math.floor(y[i]/5.4))
     for(let q=0;q<9;q++)for(let j=heads[bucket+neighbours[q]];j>=0;j=chain[j]){
      const dx=x[i]-x[j],dy=y[i]-y[j],sq=dx*dx+dy*dy
      if(sq>=25||sq<1e-14)continue
      const distance=Math.sqrt(sq),push=.49*(5-distance)/distance
      const ax=push*dx,ay=push*dy
      x[i]+=ax;y[i]+=ay;x[j]-=ax;y[j]-=ay
     }
     chain[i]=heads[bucket];heads[bucket]=i
    }
    for(let i=0;i<GRAINS;i++)bounds(i)
   }
   for(let i=0;i<GRAINS;i++){
    const a=x[i]-ox[i],b=y[i]-oy[i],sq=a*a+b*b
    const drag=sq>16?4/Math.sqrt(sq):sq<.09?.76:.988
    vx[i]=a*drag;vy[i]=b*drag
   }
   step++
 }
 function count(){
   let a=0,neck=0,b=0,lost=0
   for(let i=0;i<x.length;i++){
     const h=y[i]
     if(!Number.isFinite(h)||!Number.isFinite(x[i])||Math.abs(h)>HEIGHT-RADIUS+.001||
       Math.abs(x[i])>wall[Math.round(Math.abs(h)*8)]+.001){lost++;continue}
     if(h < -THROAT)a++
     else if(h>THROAT)b++
     else neck++
   }
   return {a,neck,b,total:a+b+neck,lost}
 }
 const snapshot=()=>({x:x.slice(),y:y.slice(),vx:vx.slice(),vy:vy.slice(),step,turn,target,theta})
 function load(s){
   x.set(s.x);y.set(s.y);vx.set(s.vx);vy.set(s.vy)
   step=s.step;turn=s.turn;target=s.target;theta=s.theta
 }
 return {x,y,advance,count,snapshot,load,get step(){return step},get angle(){return theta},get turning(){return turn!==target}}
}
if(typeof module!=='undefined')module.exports={hourglass,GRAINS,HEIGHT,THROAT,RADIUS,TURN,END,halfWidth}

// A replay stores only the steps at which a turn began. Rewind uses checkpoints
// of both positions and velocities. A new input replaces the future branch.
function sandTimeline(events=[]){
 const sim=hourglass()
 let turns=[...new Set(events.filter(n=>Number.isInteger(n)&&n>=0&&n<=END-TURN))].sort((a,b)=>a-b).slice(0,48)
 const checkpoints=new Map([[0,sim.snapshot()]])
 function seek(tick){
  const end=Math.min(END,Math.max(0,Math.floor(tick)||0))
  if(end<sim.step||end-sim.step>60){
   let at=60*Math.floor(end/60)
   while(at>0&&!checkpoints.has(at))at-=60
   if(at>sim.step||end<sim.step)sim.load(checkpoints.get(at))
  }
  while(sim.step<end){
   sim.advance(turns.includes(sim.step))
   if(sim.step%60===0)checkpoints.set(sim.step,sim.snapshot())
  }
  return sim
 }
 function flip(){
  if(sim.step>END-TURN||turns.filter(n=>n<sim.step).length>=48)return false
  turns=turns.filter(n=>n<sim.step)
  turns.push(sim.step)
  for(const step of checkpoints.keys())if(step>sim.step)checkpoints.delete(step)
  return true
 }
 function nearest(x,y){
  const c=Math.cos(sim.angle),s=Math.sin(sim.angle)
  const px=x*c+y*s,py=-x*s+y*c
  let closest=Infinity,id=0
  for(let i=0;i<GRAINS;i++){
   const d=(px-sim.x[i])**2+(py-sim.y[i])**2
   if(d<closest){id=i;closest=d}
  }
  return id
 }
 return {sim,seek,flip,nearest,get turns(){return turns.slice()}}
}
if(typeof module!=='undefined')module.exports.sandTimeline=sandTimeline
