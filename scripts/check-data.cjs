const assert=require('node:assert/strict'),fs=require('node:fs')
const db=require('../data/posts.json')
const seen=new Set()
for(const r of db.rows){
  assert(/^\d{17,20}$/.test(r.id)&&/^\w{1,15}$/.test(r.by)&&!seen.has(r.id))
  seen.add(r.id)
  assert(Date.parse(r.at)<=Date.parse(db.snapshot),r.id)
  assert.deepEqual(r.hits,['likes','saves','replies'].filter(k=>r[k]>(k==='replies'?100:300)))
  for(const k of ['demo','code'])if(r[k]){
    const u=new URL(r[k])
    assert(u.protocol==='https:'&&!u.username&&!u.password&&!u.search)
  }
  for(const [k,source] of Object.entries(r.via)){
    if(source===null){assert.equal(r[k],null);continue}
    assert.equal(r[k],r.samples[source][k])
    assert(Number.isSafeInteger(r[k])&&r[k]>=0&&Date.parse(r.samples[source].at))
  }
}
const embedded=JSON.parse(fs.readFileSync('radar.html','utf8').match(/id="db">(.+)<\/script>/)[1])
assert.deepEqual(db,embedded)
console.log(seen.size,'unique post IDs;',db.rows.filter(r=>r.hits.length).length,'match at least one threshold')
