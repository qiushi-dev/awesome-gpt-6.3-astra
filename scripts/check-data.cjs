const assert=require('node:assert/strict'),fs=require('node:fs')
const db=require('../data/posts.json')
const seen=new Set()
for(const r of db.rows){
  assert(/^\d{17,20}$/.test(r.id)&&/^\w{1,15}$/.test(r.by)&&!seen.has(r.id))
  assert.notEqual(r.by.toLowerCase(),'i',r.id)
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
const revisions=require('../data/revisions.json')
const landingPages=require('../data/landings.json')
for(const r of db.rows){
 if(r.revision){
  const rev=revisions[r.code]
  assert.match(rev.sha,/^[0-9a-f]{40}(?:[0-9a-f]{24})?$/)
  assert.equal(r.revision.sha,rev.sha)
  assert(Date.parse(rev.checked)&&rev.checked===r.revision.checked)
  const [repo,sub]=r.code.replace(/\/$/,'').split(/\/tree\/(?:main|master)\//)
  assert.equal(r.revision.url,repo+'/tree/'+rev.sha+(sub?'/'+sub:''))
  assert.equal(r.revision.readme,rev.readme)
  if(sub)assert(rev.readme)
 }
 if(r.htmlAt){
  const rec=landingPages[r.code]
  assert(r.revision.readme&&Date.parse(r.htmlAt))
  assert.equal(rec.sha,r.revision.sha)
  assert.equal(rec.checked,r.htmlAt)
  assert.equal(rec.url,r.demo.replace(/\/?$/,'/'))
 }
}
console.log(db.rows.filter(r=>r.revision).length,'posts with pinned repositories,',db.rows.filter(r=>r.htmlAt).length,'matched Pages responses')

const directory=fs.readFileSync('notes/repositories.md','utf8')
for(const r of db.rows.filter(row=>row.revision)){
 assert(directory.includes('('+r.revision.url+')'))
 assert(directory.includes('https://x.com/'+r.by+'/status/'+r.id))
 if(r.htmlAt)assert(directory.includes(r.demo.replace(/\/$/,'')))
}
const sourceFile=name=>fs.readFileSync('data/'+name,'utf8').trim().split('\n').filter(Boolean).map(row=>row.split('\t'))
const firstReads=new Map(sourceFile('baselines.tsv').slice(1).map(([id,at,...metrics])=>[id,[at,...metrics.map(Number)]]))
const projectFiles=new Map(sourceFile('project-prompts.tsv').slice(1).map(([id,sha,file])=>[id,{sha,file}]))
assert.equal(projectFiles.size,sourceFile('project-prompts.tsv').length-1)
const paths=new Map(sourceFile('prompt-paths.tsv').map(([id,...rest])=>[id,rest]))
assert.equal(paths.size,sourceFile('prompt-paths.tsv').length)
assert.equal(firstReads.size,sourceFile('baselines.tsv').length-1)
const qualified=(x,k)=>x[k]>(k==='replies'?100:300)
const keys=['likes','saves','replies']
for(const r of db.rows){
 if(r.baseline){
  const a=r.baseline,b=r.samples.M
  assert(Date.parse(a.at)<Date.parse(b.at))
  assert.deepEqual([a.at,...keys.map(k=>a[k])],firstReads.get(r.id))
  assert(keys.every(k=>[a[k],b[k]].every(v=>Number.isSafeInteger(v)&&v>=0)))
 }
 const crossed=!!r.baseline&&keys.every(k=>!qualified(r.baseline,k))&&keys.some(k=>r.via[k]==='M'&&qualified(r.samples.M,k))
 assert.equal(!!r.crossed,crossed,r.id)
 if(projectFiles.has(r.id)){
  const {sha,file}=projectFiles.get(r.id)
  assert(r.projectPrompt&&!paths.has(r.id)&&!r.motion.length)
  assert.equal(r.revision.sha,sha)
  assert.match(file,/^(?:[\w-]+\/)*[\w-]+\.(?:md|txt)$/)
  assert.equal(r.promptLink,r.revision.url.replace('/tree/','/blob/')+'/'+file)
  projectFiles.delete(r.id)
  continue
 }
 assert(!r.projectPrompt)
 if(!paths.has(r.id)){assert(!r.promptLink);continue}
 const [sha,slug,terms]=paths.get(r.id)
 assert.match(sha,/^[0-9a-f]{40}$/)
 assert.match(slug,/^[A-Za-z0-9_-]{1,100}$/)
 assert.equal(r.promptLink,'https://github.com/motionvideohq/awesome-gpt-6-3-astra-motion-design/blob/'+sha+'/prompts/'+slug+'.md')
 assert.deepEqual(r.motion,terms.split(','))
}
assert.equal(projectFiles.size,0)
console.log(db.rows.filter(r=>r.promptLink).length,'prompt files;',db.rows.filter(r=>r.baseline).length,'rechecks;',db.rows.filter(r=>r.crossed).length,'new qualifiers')

const reviewedLinks=sourceFile('pages-sources.tsv').slice(1)
const matches=new Map(reviewedLinks.map(([id,repo,evidence])=>[id,{repo,evidence}]))
assert.equal(matches.size,reviewedLinks.length)
for(const r of db.rows.filter(r=>r.repoMatch)){
 const {repo,evidence}=matches.get(r.id)
 const [owner,name]=repo.split('/')
 assert.equal(r.demo.replace(/\/$/,''),'https://'+owner.toLowerCase()+'.github.io/'+name)
 assert.equal(r.code,'https://github.com/'+repo)
 assert.equal(evidence,r.repoMatch)
 assert(r.revision&&['readme','home','title'].includes(evidence))
 if(evidence==='readme')assert(r.revision.readme)
}
const practice=require('../src/variations.json')
for(const [k,task] of Object.entries(practice)){
 assert(/^[a-z-]+$/.test(k))
 for(const pair of [task.name,task.brief,task.check]){
  assert.equal(pair.length,2)
  assert(pair.every(value=>typeof value==='string'&&value.trim()))
 }
 const matches=db.rows.filter(r=>r.promptLink&&r.motion.includes(k))
 for(const [index,file]of ['notes/practice.md','notes/practice.zh-CN.md'].entries()){
  const s=fs.readFileSync(file,'utf8')
  assert(s.includes('topic=motion-'+k+') | '+task.check[index]+' | '+matches.length+' |'))
 }
}
const contexts=new Map(sourceFile('context.tsv').slice(1).map(([id,by,topic,basis,url])=>[id,{basis,url}]))
for(const r of db.rows){
 if(r.context){
  assert.deepEqual(r.context,contexts.get(r.id))
  const u=new URL(r.context.url)
  assert(['quote','thread','body','coverage','report'].includes(r.context.basis))
  assert(u.protocol==='https:'&&!u.username&&!u.password&&!u.search)
  if(r.context.basis==='coverage')assert.equal(u.hostname,'www.woshipm.com')
  else{
   assert.equal(u.hostname,'x.com')
   assert(/^\/\w+\/status\/\d{19}$/.test(u.pathname))
   if(r.context.basis==='thread')assert(u.pathname.startsWith('/'+r.by+'/status/'))
   if(r.context.basis==='body')assert(u.pathname.endsWith('/'+r.id))
  }
  assert(r.note?.length===2&&r.samples.M)
 }
}

const directRows=sourceFile('direct.tsv').slice(1)
const directKeys=new Set()
const byId=new Map(db.rows.map(r=>[r.id,r]))
const demoSets=require('../data/demo-sets.json')
assert.deepEqual(Object.keys(demoSets).sort(),db.rows.filter(r=>r.demoSet).map(r=>r.id).sort())
for(const [id,bundle] of Object.entries(demoSets)){
 const r=byId.get(id)
 assert.deepEqual(r.demoSet,bundle)
 assert.equal(r.by,bundle.by)
 assert.equal(r.demo,bundle.items[0].url)
 assert(Date.parse(r.at)<=Date.parse(bundle.read)&&bundle.items.length>=2)
 assert.equal(new Set(bundle.items.map(item=>item.url)).size,bundle.items.length)
 for(const item of bundle.items){
  const u=new URL(item.url)
  assert(u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.port)
  assert(Date.parse(item.html)>=Date.parse(bundle.read))
  assert(Date.parse(bundle.opened)>=Date.parse(item.html.slice(0,10)))
  for(const a of [item.name,item.hint])assert(a.length===2&&a.every(t=>typeof t==='string'&&t.trim()))
 }
}
for(const [id,kind,url,read,html,topic] of directRows){
 const record=byId.get(id),key=id+'-'+kind
 assert(!directKeys.has(key)&&['demo','code'].includes(kind))
 directKeys.add(key)
 assert.equal(record[kind].replace(/\/$/,''),url.replace(/\/$/,''))
 assert.equal(record.direct[kind].read,read)
 assert(Date.parse(read)>=Date.parse(record.at))
 assert.equal(topic,record.topic)
 assert.match(topic,/^(games|3d|ui|education|av|engineering|compare|visuals|dataviz|agents)$/)
 if(kind==='demo'){
  assert.equal(html,record.direct.demo.html)
  assert(Date.parse(html)>=Date.parse(read))
 }else{
  assert.equal(html,'-')
  assert(record.revision)
 }
}
for(const r of db.rows)for(const kind of Object.keys(r.direct||{}))assert(directKeys.has(r.id+'-'+kind))
console.log(directRows.length,'post links with dated readings')
const stories=require('../src/paths.json')
const subjects=new Set(),members=new Set()
for(const s of stories){
 assert(/^[a-z]+$/.test(s.id)&&!subjects.has(s.id))
 assert(['same','curator','remix','comment'].includes(s.kind))
 subjects.add(s.id)
 const authors=new Set()
 assert(s.steps.length>=2)
 let last=''
 for(const [id,en,zh] of s.steps){
  const r=byId.get(id)
  assert(!members.has(id)&&r&&r.at>=last&&en&&zh,id)
  last=r.at
  authors.add(r.by.toLowerCase())
  members.add(id)
 }
 for(const field of [s.title,s.intro,s.check])assert(field.length===2&&field.every(t=>t.trim().length>0))
 assert.equal(authors.size===1,['same','curator'].includes(s.kind))
}
const doc=fs.readFileSync('paths.html','utf8')
const packed=JSON.parse(doc.match(/const \{stories,posts,snapshot\}=(.+)/)[1])
assert.equal(packed.snapshot,db.snapshot)
assert.deepEqual(packed.stories,stories)
assert.deepEqual(new Set(Object.keys(packed.posts)),members)
for(const id of members){
 const {by,at,likes,saves,replies,demo,revision,authorReply,additionalReplies=[]}=byId.get(id)
 const story=stories.find(s=>s.steps.some(([post])=>post===id))
 const thread=[authorReply,...additionalReplies].filter(a=>a&&!story.steps.some(([k])=>a.url.endsWith('/'+k))).map(({kind,url})=>({kind,url}))
 assert.deepEqual(packed.posts[id],{by,at,likes,saves,replies,thread,...(demo?{demo}:{}),...(revision?{source:revision.url}:{})})
}
console.log(stories.length,'stories linking',members.size,'posts in chronological order')
const readingLog=sourceFile('readings.tsv').slice(1)
assert.equal(new Set(readingLog.map(r=>r[0])).size,readingLog.length)
for(const [id,by,topic,kind,source,at,en,zh] of readingLog){
 const r=byId.get(id),u=new URL(source)
 assert.equal(r.by.toLowerCase(),by.toLowerCase())
 assert.deepEqual(r.reading,{source,at})
 assert(u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.port)
 assert(Date.parse(r.at)<=Date.parse(at)&&Date.parse(at)<=Date.parse(r.samples.M.at))
 assert(['case','discussion'].includes(kind)&&r.kind===kind&&topic===r.topic)
 assert.deepEqual(r.title,[en,zh])
}
assert.equal(readingLog.length,db.rows.filter(r=>r.reading).length)

const assignments=require('../src/checks.json')
const notebook=fs.readFileSync('checks.html','utf8')
const book=JSON.parse(notebook.match(/const \{cards,snapshot\}=(.+)/)[1])
assert.equal(book.snapshot,db.snapshot)
assert.equal(book.cards.length,assignments.length)
const idsInBook=new Set(),routesInBook=new Set()
for(const [n,c] of book.cards.entries()){
 const r=byId.get(c.id)
 const {x,by,demo,sha,version,readme,...spec}=c
 assert.deepEqual(spec,assignments[n])
 for(const value of [spec.name,spec.title,spec.steps,spec.goal]){
  assert.equal(value.length,2)
  assert(value.every(x=>typeof x==='string'&&x.trim().length>0))
 }
 assert(/^[a-z-]+$/.test(c.slug)&&!idsInBook.has(c.id)&&!routesInBook.has(c.slug))
 idsInBook.add(c.id);routesInBook.add(c.slug)
 assert.equal(r.code,'https://github.com/'+spec.repo)
 assert(r.demo&&r.revision?.readme)
 assert.equal(x,'https://x.com/'+r.by+'/status/'+r.id)
 assert.equal(by,r.by);assert.equal(demo,r.demo)
 assert.equal(sha,r.revision.sha);assert.equal(version,r.revision.url)
 assert.equal(readme,version.replace('/tree/','/blob/')+'/README.md')
 for(const lang of ['en','zh'])assert(directory.includes('checks.html?lang='+lang+'#'+c.slug+')'))
}
assert(!/\b(fetch|XMLHttpRequest|WebSocket|sendBeacon)\s*\(/.test(notebook))
console.log(assignments.length,'bilingual checks tied to demos, README files and specific commits')

const replyRows=sourceFile('replies.tsv').slice(1),replyIDs=new Set()
const traces=new Map()
for(const [post,reply,path,checked] of sourceFile('reply-traces.tsv').slice(1)){
 const chain=path.split(',')
 assert.equal(chain.at(-1),reply)
 let prev=post
 for(const id of chain){
  assert(/^\d{19}$/.test(id)&&id>prev)
  prev=id
 }
 assert(!traces.has(reply)&&Number.isFinite(Date.parse(checked)))
 traces.set(reply,{post,path:chain,traceRead:checked})
}
const materialTypes=['prompt','source','demo','process']
const byWork=new Map()
for(const [id,by,reply,kind,threadRead,replyRead,en,zh,topic,resource,html] of replyRows){
 const r=byId.get(id)
 assert.equal(by,r.by)
 assert.equal(topic,r.topic)
 assert(r.title&&materialTypes.includes(kind)&&en&&zh)
 assert(!replyIDs.has(reply)&&BigInt(id)<BigInt(reply))
 replyIDs.add(reply)
 const when=Number((BigInt(reply)>>22n)+1288834974657n)
 assert(when<=Date.parse(threadRead)&&when<=Date.parse(replyRead))
 const expected={url:'https://x.com/'+by+'/status/'+reply,kind,threadRead,replyRead,note:[en,zh]}
 if(traces.has(reply)){
  const {post,path,traceRead}=traces.get(reply)
  assert.equal(id,post)
  assert(Date.parse(traceRead)>=Math.max(Date.parse(threadRead),Date.parse(replyRead)))
  Object.assign(expected,{path,traceRead})
  traces.delete(reply)
 }
 if(kind==='source'||kind==='demo'){
  expected.resource=resource
  assert.equal(new URL(resource).protocol,'https:')
  assert.equal(r[kind==='source'?'code':'demo'].replace(/\/$/,''),resource.replace(/\/$/,''))
  if(html!=='-'){
   assert.equal(kind,'demo')
   assert(Date.parse(html)>=when)
   expected.htmlAt=html
  }
 }else assert(resource==='-'&&html==='-')
 if(kind==='source'){
  assert(r.revision)
  const followup=byId.get(reply)
  if(followup){
   assert.equal(followup.context.url,'https://x.com/'+by+'/status/'+id)
   assert.equal(followup.code,r.code)
   assert.equal(followup.revision.sha,r.revision.sha)
  }
 }
 if(!byWork.has(id))byWork.set(id,[])
 byWork.get(id).push(expected)
}
for(const r of db.rows){
 const expected=(byWork.get(r.id)||[]).sort((a,b)=>materialTypes.indexOf(a.kind)-materialTypes.indexOf(b.kind)||a.url.localeCompare(b.url))
 assert.deepEqual(r.authorReply,expected[0])
 assert.deepEqual(r.additionalReplies,expected.length>1?expected.slice(1):undefined)
}
assert.equal(traces.size,0)
console.log(replyRows.length,'creator replies matched to',byWork.size,'works')

const extraLinks=sourceFile('reply-links.tsv').slice(1)
assert.equal(db.rows.flatMap(r=>r.also||[]).length,extraLinks.length)
for(const [id,reply,kind,url,html] of extraLinks){
 const post=byId.get(id)
 const record=byWork.get(id).find(a=>a.url.endsWith('/'+reply))
 assert(record&&record.kind!==kind&&Date.parse(record.replyRead)<=Date.parse(html))
 assert(['template','demo'].includes(kind)&&(!new URL(url).search))
 assert.equal(post[kind],url)
 assert.deepEqual(post.also.find(a=>a.kind===kind),{reply,kind,html})
}
