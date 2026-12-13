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
const ids=new Set()
for(const line of fs.readFileSync('data/labels.tsv','utf8').trim().split('\n')){
 const [id,kind,en,zh,...rest]=line.split('\t')
 assert(!ids.has(id)&&/^\d{19}$/.test(id)&&en&&zh&&!rest.length&&['case','discussion'].includes(kind),id)
 ids.add(id)
}
for(const line of fs.readFileSync('data/review.tsv','utf8').trim().split('\n').slice(1)){
 const [id,skip,reason]=line.split('\t')
 const row=db.rows.find(r=>r.id===id)
 assert(reason&&['post','code','demo'].includes(skip))
 assert(skip==='post'?!row:!row?.[skip])
}
for(const file of ['notes/picks.md','notes/picks.zh-CN.md']){
 const doc=fs.readFileSync(file,'utf8')
 assert(doc.includes(db.snapshot.slice(0,16).replace('T',' ')))
 for(const [,id] of doc.matchAll(/x\.com\/\w+\/status\/(\d{19})/g))assert(seen.has(id),id)
}
