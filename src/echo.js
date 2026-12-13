// Echo Height. The estimator only receives samples and sample rate.
// Impact times from the generator are held back for the optional reference layer.
function impactTrack(preset=0,rate=24000){
  const flight=[1.02,.92,.81][preset], restitution=[.80,.68,.89][preset]
  const n=[8,6,10][preset], truth=[.18]
  for(let i=0;i<n-1;i++) truth.push(truth[i]+flight*restitution**i)
  const samples=new Float32Array(Math.ceil((truth[n-1]+.25)*rate))
  let state=17
  const noise=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/2147483648-1
  for(let j=0;j<samples.length;j++)samples[j]=noise()*.0025
  for(const [i,t] of truth.entries()){
    const start=Math.round(rate*t),power=.84*.88**i,base=[171,115,318][preset]
    for(let j=0;j<rate*.12;j++){
      const a=j/rate
      const sound=.42*noise()*Math.exp(-320*a)+
        .5*Math.sin(2*Math.PI*base*a*(1.35-2*a))*Math.exp(-77*a)+
        .25*Math.sin(2*Math.PI*base*3.7*a)*Math.exp(-153*a)
      samples[start+j]+=power*sound
    }
  }
  return {samples,rate,truth}
}
function impacts(samples,rate,threshold){
  const step=Math.max(1,Math.round(rate*.002))
  const envelope=[]
  let peak=0
  for(let i=0;i<samples.length;i+=step){
    let sum=0
    for(let j=i;j<Math.min(i+step,samples.length);j++)sum+=samples[j]**2
    const v=Math.sqrt(sum/step);peak=Math.max(peak,v);envelope.push(v)
  }
  if(peak<1e-5)return []
  let quiet=true,last=-1,found=[]
  for(let i=0;i<envelope.length;i++){
    const v=envelope[i]/peak,t=i*step/rate
    if(v<threshold*.45)quiet=true
    if(quiet&&v>=threshold){
      if(t-last>.08){found.push(t);last=t}
      quiet=false
    }
  }
  return found
}
function flights(times){
  return times.slice(1).map((end,i)=>{
    const start=times[i],seconds=end-start
    return {start,end,seconds,meters:9.81*seconds**2/8}
  })
}
function encodeWav(samples,rate){
  const buffer=new ArrayBuffer(44+samples.length*2),d=new DataView(buffer)
  const put=(i,s)=>{for(let j=0;j<s.length;j++)d.setUint8(i+j,s.charCodeAt(j))}
  const word=(i,n)=>d.setUint16(i,n,true),long=(i,n)=>d.setUint32(i,n,true)
  put(0,'RIFF');long(4,buffer.byteLength-8);put(8,'WAVEfmt ');long(16,16)
  word(20,1);word(22,1);long(24,rate);long(28,rate*2);word(32,2);word(34,16)
  put(36,'data');long(40,samples.length*2)
  for(let i=0;i<samples.length;i++)d.setInt16(44+2*i,Math.round(Math.min(1,Math.max(-1,samples[i]))*32767),true)
  return buffer
}
if(typeof module!=='undefined')module.exports={impactTrack,impacts,flights,encodeWav}
