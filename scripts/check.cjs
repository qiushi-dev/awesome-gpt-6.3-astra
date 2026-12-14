const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const files=['radar.html','paths.html','checks.html','index.html','compare.html','play/echo.html','play/pool.html','play/sand.html','play/line.html',...JSON.parse(fs.readFileSync('src/studies.json','utf8')).map(m=>'play/'+m.id+'.html')]
for (const f of files){
 const html=fs.readFileSync(f,'utf8')
 assert(!/\/\*(CONFIG|CATALOG|FEATURED|SHORTLIST|THREADS|STUDY|PLAYER|ACOUSTICS|FACTORIES|OPTICS|TILES|GRAINS|BRASS|PARTICLES|VARIATIONS|PATHS|RELATED|LINEART|LINEPHYS|CHECKBOOK|WORKSHEETS)\*\//.test(html))
 for(const s of html.matchAll(/<script>([\s\S]+?)<\/script>/g))new vm.Script(s[1],{filename:f})
 if(f.startsWith('play/')){
   assert(!/<(script|link|iframe|img|video|audio)\s+[^>]*(src|href)=/i.test(html))
   assert(!/\b(fetch|eval|XMLHttpRequest|WebSocket)\s*\(/.test(html))
 }
 console.log(f,Buffer.byteLength(html),'bytes')
}
const results=JSON.parse(fs.readFileSync('src/studies.json','utf8'))
for(const c of results)for(let i=0;i<3;i++)assert(fs.statSync('assets/'+c.id+'-'+i+'.jpg').size>5000)
if(fs.existsSync('data/posts.json'))require('./check-data.cjs')
require('./test-echo.cjs')
assert(fs.statSync('assets/echo-0.jpg').size>5000)
require('./test-pool.cjs')
assert(fs.statSync('assets/pool-0.jpg').size>5000)
require('./test-sand.cjs')
assert(fs.statSync('assets/sand-0.jpg').size>5000)
require('./test-line.cjs')
assert(fs.statSync('assets/line-0.jpg').size>5000)
const gallery=require('./gallery.cjs')
assert.deepEqual(gallery.map(c=>c.page).sort(),files.filter(name=>name==='compare.html'||name.startsWith('play/')).sort())
for(const [i,lang]of ['en','zh','ja'].entries()){
 const file=['README.md','README.zh-CN.md','README.ja.md'][i]
 const md=fs.readFileSync(file,'utf8')
 const pics=[...md.matchAll(/<a href="([^"]+)"><img src="assets\/gallery\/([^"]+)" width="49%" alt="([^"]+)">/g)]
 assert.equal(pics.length,gallery.length)
 for(const [n,c]of gallery.entries()){
  const [,link,asset,description]=pics[n]
  assert.equal(link,'https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'+c.page+'?lang='+(i===1?'zh':'en'))
  assert.equal(asset,c.id+'-'+lang+'.jpg')
  assert(description.includes(c.name[i]))
  for(const a of [asset,c.id+'.jpg'])assert(fs.statSync('assets/gallery/'+a).size>7000)
  assert(fs.existsSync(c.source))
  for(const pair of [c.tag,c.prompt,c.check])assert(pair[0]&&pair[1])
 }
}
console.log('All three READMEs match the gallery and play routes')
