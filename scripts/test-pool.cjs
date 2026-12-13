const assert=require('node:assert/strict')
const {surfaceField,bend}=require('../src/pool')
for(const s of [.01,.05,.32,.65,1,2]){
 const alpha=Math.atan(s)
 const refracted=alpha-Math.atan(s*bend(s,0))
 assert(Math.abs(Math.sin(alpha)-1.333*Math.sin(refracted))<1e-12)
 assert.equal(bend(-s,0),bend(0,s))
}
const {solve,w,h}=surfaceField()
assert.equal(w*h*4,442368)
assert(solve(3,0,1).every(n=>n===1))
assert(solve(3,1.7,0).every(n=>n===1))
assert(solve(3,1.7,1,[],1).every(n=>n===1))
const max=arr=>arr.reduce((a,b)=>Math.max(a,b),0)
const initial=solve(1.5,1.7,1).slice()
assert(max(initial)>5)
const drops=[{x:0,y:1,time:0}]
const border=solve(.2,1.7,0,drops).slice()
assert.deepEqual(border,solve(.2,1.7,0,[{x:1,y:0,time:0}]))
assert(max(border)>1)
assert(solve(3,1.7,0,drops).every(n=>n===1))
let worst=0
for(const time of [0,.12,.5,1.5,2.99,3.01])for(const d of [.18,1.7,2.6]){
 const rays=solve(time,d,1.6,Array(6).fill(drops[0]))
 assert(rays.every(q=>Number.isFinite(q)&&q>=0))
 const average=rays.reduce((a,b)=>a+b,0)/rays.length
 worst=Math.max(worst,Math.abs(average-1))
}
assert(worst<1e-5)
assert.deepEqual(initial,solve(1.5,1.7,1))
console.log('Lightwell · 18 conservation checks, worst fractional error',worst.toExponential(2))
