const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const files=['radar.html','paths.html','checks.html','index.html','compare.html','play/echo.html','play/pool.html','play/sand.html','play/line.html',...JSON.parse(fs.readFileSync('src/studies.json','utf8')).map(m=>'play/'+m.id+'.html')]
for (const f of files){
 const html=fs.readFileSync(f,'utf8')
 assert(!/\/\*(CONFIG|CATALOG|SHORTLIST|STUDY|PLAYER|ACOUSTICS|FACTORIES|OPTICS|TILES|GRAINS|BRASS|PARTICLES|VARIATIONS|PATHS|RELATED|LINEART|LINEPHYS|CHECKBOOK|WORKSHEETS)\*\//.test(html))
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
