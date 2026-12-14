const assert=require('node:assert/strict')
const {trials,levels,limit,ms,frames,closest,sample,decision,radius,patch}=require('../src/line')
assert.equal(patch,11)
assert.equal(trials.length,10)
assert.deepEqual(decision(11),{inside:true,clearance:0})
assert.deepEqual(decision(12),{inside:false,clearance:1})
assert.equal(closest([-5,5]),-5)
assert.throws(()=>frames(25,5),RangeError)
assert.throws(()=>frames(24,41),RangeError)
assert(closest(frames(24,12))===144)
assert.equal(ms(closest(frames(120,12))).toFixed(1),'3.7')
assert.equal(ms(closest(frames(240,12))),-.5)
assert.equal(sample(144,8).x.toFixed(1),'24.8')
for(let x=-24;x<=30;x++){
 assert.deepEqual(sample(0,x),{x,y:radius,z:0})
 assert.equal(decision(x).inside,x<=11)
 for(let t=-limit;t<=limit;t++){
  const shot=sample(t,x)
  assert(t===0?shot.y===radius:shot.y>radius)
  assert(Number.isFinite(shot.x)&&Number.isFinite(shot.z))
 }
}
for(let phase=0;phase<=40;phase++){
 let prev=[]
 for(const rate of levels){
  const list=frames(rate,phase)
  assert(prev.every(t=>list.includes(t)))
  for(let i=0;i<list.length;i++){
   assert(Number.isInteger(list[i])&&Math.abs(list[i])<=limit)
   if(i>0)assert.equal(list[i]-list[i-1],12000/rate)
   assert.equal(closest(list,list[i]),list[i])
  }
  assert(Math.abs(closest(list))<=6000/rate)
  prev=list
 }
}
for(const [offset,delay]of trials)for(const rate of levels){
 assert(offset>=-24&&offset<=30)
 for(const x of [-24,30]){
  const n=220+sample(closest(frames(rate,delay)),x).x*3.6
  assert(n>9&&n<431)
 }
}
console.log('Chalk · all 41 camera phases, tangent, ball height and 55 impact positions passed')
