// Three flavours in each of two shapes. A plan fixes the number of each shape.
// Counts are exact integers: even all subsets of the box fit in 2^41.
const candyMath=(()=>{
 const stock=[7,9,8,7,6,4],rounds=24,stars=17,total=rounds+stars
 const choose=Array.from({length:total+1},(_,n)=>[1,...Array(n).fill(0)])
 for(let n=1;n<=total;n++)
  for(let j=1;j<=n;j++)choose[n][j]=choose[n-1][j-1]+(choose[n-1][j]||0)
 const safe=v=>(v[0]>0&&v[4]>0)||(v[1]>0&&v[3]>0)
 const count=v=>v.reduce((a,b)=>a+b,0)
 const weights=v=>v.reduce((p,n,i)=>p*choose[stock[i]][n],1)
 // A losing sample must omit at least one member of each of the two pairs.
 // Each choice excludes two bins. Filling the other four yields the boundary.
 const zones=[[0,1],[0,3],[4,1],[4,3]].map(missing=>{
  const v=stock.map((n,i)=>missing.includes(i)?0:n)
  return {v,r:count(v.slice(0,3)),s:count(v.slice(3)),n:count(v)}
 })
 function options(quantities){
  const groups=Array.from({length:count(quantities)+1},()=>[])
  for(let i=0;i<=quantities[0];i++)
   for(let j=0;j<=quantities[1];j++)
    for(let k=0;k<=quantities[2];k++)groups[i+j+k].push([i,j,k])
  return groups
 }
 const front=options(stock.slice(0,3)),back=options(stock.slice(3))
 const summary=()=>({ways:0,miss:0,variants:0,losers:0})
 const byTotal=Array.from({length:total+1},summary)
 const byShape=front.map(a=>back.map(b=>{
  const state=summary()
  for(const v of a)for(const w of b){
   const group=[...v,...w],weight=weights(group)
   state.variants++
   state.ways+=weight
   if(!safe(group)){state.miss+=weight;state.losers++}
  }
  return state
 }))
 for(let r=0;r<=rounds;r++)for(let s=0;s<=stars;s++){
  const o=byShape[r][s]
  for(const key of Object.keys(o))byTotal[r+s][key]+=o[key]
 }
 function read(r,s){
  const state=Number.isInteger(r)&&(s===undefined?byTotal[r]:Number.isInteger(s)&&byShape[r]?.[s])
  if(!state)throw new RangeError('Invalid draw')
  return state
 }
 const frontier=[]
 byShape.forEach((row,r)=>row.forEach(({miss},s)=>{
  if(!miss&&(!r||read(r-1,s).miss)&&(!s||read(r,s-1).miss))frontier.push([r,s])
 }))
 const minimum=Math.min(...frontier.map(count))
 const blind=byTotal.findIndex(a=>!a.miss)
 // Show one counterexample if there is any. Otherwise show a legal draw with
 // a pair. Vectors are enumerated in a stable order, independent of rendering.
 let cached
 function example(r,s,index=0){
  const state=read(r,s)
  if(cached?.state!==state){
   const keep=[]
   const first=s===undefined?Math.max(0,r-stars):r,last=s===undefined?Math.min(rounds,r):r
   for(let i=last;i>=first;i--){
    for(const v of front[i])for(const w of back[s===undefined?r-i:s]){
     const sample=[...v,...w]
     if(!state.miss||!safe(sample))keep.push(sample)
    }
   }
   // First show a low-multiplicity pair or an extreme counterexample.
   if(!state.miss)keep.sort((a,b)=>pairs(a)-pairs(b))
   cached={state,keep}
  }
  const size=cached.keep.length
  const current=Number.isSafeInteger(index)&&index>=0?index%size:0
  const v=cached.keep[current]
  return {v:[...v],size,current,pair:v[0]&&v[4]?[0,4]:v[1]&&v[3]?[1,3]:null}
 }
 function pairs(v){return Math.min(v[0],v[4])+Math.min(v[1],v[3])}
 return {stock,rounds,stars,total,safe,count,choose,weights,zones,read,frontier,minimum,blind,example,pairs}
})()
if(typeof module!=='undefined')module.exports=candyMath
