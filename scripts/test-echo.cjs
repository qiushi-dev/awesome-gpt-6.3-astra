const {impactTrack,impacts,flights,encodeWav}=require('../src/echo.js')
const assert=require('node:assert/strict')
let worst=0
for(const rate of [16000,24000,44100,48000])for(const preset of [0,1,2]){
 const {samples,truth}=impactTrack(preset,rate)
 const times=impacts(samples,rate,.16)
 assert.equal(times.length,truth.length)
 times.forEach((t,i)=>{worst=Math.max(worst,Math.abs(t-truth[i]))})
 const wave=Buffer.from(encodeWav(samples,rate))
 assert.equal(wave.toString('ascii',0,4),'RIFF')
 assert.equal(wave.toString('ascii',8,12),'WAVE')
 assert.equal(wave.readUInt32LE(4)+8,wave.length)
 assert.equal(wave.readUInt32LE(24),rate)
 assert.equal(wave.readUInt32LE(40),samples.length*2)
}
assert(worst<.003)
const test=new Float32Array(32000)
assert.deepEqual(impacts(test,16000,.16),[])
test[8000]=1;test[8200]=.75;test[24000]=.6
assert.deepEqual(impacts(test,16000,.16),[.5,1.5])
assert.equal(flights([.5,1.5])[0].meters,9.81/8)
console.log('Echo Height · 12 synthetic trials, worst onset error', (worst*1000).toFixed(2),'ms')
