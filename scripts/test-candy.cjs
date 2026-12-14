// Independent inclusion-exclusion check. One bit for each allowed flavour/shape.
const assert=require('node:assert/strict')
const math=require('../src/candy.js')
const bins=[7,9,8,7,6,4],total=41
assert.deepEqual(math.stock,bins)
const limits=[0b111100,0b110110,0b101101,0b100111]
function binom(n,k){
 if(k>n||k<0)return 0n
 let result=1n
 for(let i=1;i<=k;i++)result=result*BigInt(n+1-i)/BigInt(i)
 return result
}
function bounded(n,k,caps){
 let groups=[1n,...Array(k).fill(0n)]
 for(const cap of caps){
  groups=groups.map((_,j)=>groups.slice(Math.max(0,j-cap),j+1).reduce((a,b)=>a+b,0n))
 }
 return [binom(n,k),groups[k]]
}
const sum=a=>a.reduce((x,y)=>x+y,0)
function ways(mask,r,s){
 const stock=bins.map((cap,i)=>mask&(1<<i)?cap:0)
 if(s===undefined)return bounded(sum(stock),r,stock)
 const front=stock.slice(0,3),back=stock.slice(3)
 const a=bounded(sum(front),r,front),b=bounded(sum(back),s,back)
 return [a[0]*b[0],a[1]*b[1]]
}
function verify(r,s){
 let miss=0n,losers=0n
 for(let pick=1;pick<16;pick++){
  let sign=-1n,mask=63
  limits.forEach((allowed,i)=>{if(pick&(1<<i)){sign=-sign;mask&=allowed}})
  const [n,patterns]=ways(mask,r,s)
  miss+=sign*n;losers+=sign*patterns
 }
 const [all,variants]=ways(63,r,s)
 const p=math.read(r,s)
 assert.deepEqual(p,{ways:Number(all),miss:Number(miss),variants:Number(variants),losers:Number(losers)})
 const size=p.losers||p.variants
 for(const i of new Set([0,size-1,size,size+1])){
  const ex=math.example(r,s,i),v=ex.v
  assert.equal(ex.size,size)
  assert.equal(ex.current,i%size)
  assert.equal(sum(v),s===undefined?r:r+s)
  if(s!==undefined)assert.equal(sum(v.slice(0,3)),r)
  v.forEach((n,j)=>assert(Number.isInteger(n)&&n>=0&&n<=bins[j]))
  const success=v[0]*v[4]+v[1]*v[3]>0
  assert.equal(success,!p.miss)
  assert.equal(!!ex.pair,success)
  if(ex.pair)assert(ex.pair.every(k=>v[k]>0)&&['0,4','1,3'].includes(String(ex.pair)))
 }
 return p
}
let count=0,hands=0
for(let r=0;r<=24;r++)for(let s=0;s<=17;s++){
 const p=verify(r,s)
 count+=p.variants
 hands+=p.ways
}
assert.equal(count,201600)
assert.equal(hands,2**41)
for(let n=0;n<=total;n++)verify(n)
assert.deepEqual(math.frontier,[[9,12],[16,11],[18,5]])
assert.equal(math.minimum,21)
assert.equal(math.blind,29)
assert.equal(math.read(9,11).miss,5005)
assert.equal(math.read(28).ways,17620076360)
assert.equal(math.read(28).miss,1)
assert.deepEqual(math.example(28).v,[7,9,8,0,0,4])
for(const args of [[-1],[42],[1.1],[24,18],[25,17],[0,null],['3',1]])assert.throws(()=>math.read(...args),RangeError)
console.log('Candy · 450 splits + 42 totals verified by inclusion-exclusion with BigInt, 201600 count vectors, 2^41 hands')
