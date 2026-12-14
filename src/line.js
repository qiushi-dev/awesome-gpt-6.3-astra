// Lengths are millimetres. One tick is 1/12000 s, so all three camera clocks
// have an integer period. The ground is y=0. The outer edge of the line is x=0.
const linePhysics=(()=>{
 const radius=33.5,patch=11,paint=50,limit=74*12
 const levels=[24,120,240]
 const trials=[[8,12],[13,6],[11,17],[-5,10],[26,26],[2,38],[12,18],[-14,14],[17,22],[6,28]]
 const ms=t=>t/12
 function sample(t,x){
  const dt=ms(t)
  // A low toss with two ballistic arcs. Contact is instantaneous. The patch
  // below is prescribed separately, not inferred from ball deformation.
  return {x:x+dt*1.4,y:radius+Math.abs(dt)*(dt<0?2.2:1.45)-.004905*dt*dt,z:dt*1.45}
 }
 function decision(x){
  const clearance=x-patch
  return {inside:clearance<=0,clearance}
 }
 function frames(fps,delay){
  if(!levels.includes(fps)||!Number.isInteger(delay)||delay<0||delay>40)throw RangeError('camera')
  const result=[],period=12000/fps,phase=delay*12
  for(let t=phase-Math.floor((phase+limit)/period)*period;t<=limit;t+=period)result.push(t)
  return result
 }
 function closest(list,t=0){
  // If two samples are equally far away, choose the earlier sample.
  return list.reduce((a,b)=>Math.abs(b-t)<Math.abs(a-t)?b:a)
 }
 return {radius,patch,paint,limit,ms,levels,trials,sample,decision,frames,closest}
})()
if(typeof module!=='undefined')module.exports=linePhysics
