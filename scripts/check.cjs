const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const files=['collection.html','rednote.html','radar.html','paths.html','checks.html','index.html','compare.html','play/echo.html','play/pool.html','play/sand.html','play/line.html','play/candy.html',...JSON.parse(fs.readFileSync('src/studies.json','utf8')).map(m=>'play/'+m.id+'.html')]
for (const f of files){
 const html=fs.readFileSync(f,'utf8')
 assert(!/\/\*(REDNOTE|REDLINKS|CONFIG|CATALOG|CUTS|MOTION|FEATURED|SHOWCASE|SHEET|CURATE|DISPLAY_ITEMS|DIRECTORY|SHORTLIST|THREADS|STUDY|PLAYER|ACOUSTICS|FACTORIES|OPTICS|TILES|GRAINS|BRASS|PARTICLES|VARIATIONS|PATHS|RELATED|LINEART|LINEPHYS|CANDY_MATH|CANDY_ART|CANDY_APP|CHECKBOOK|WORKSHEETS)\*\//.test(html))
 for(const s of html.matchAll(/<script>([\s\S]+?)<\/script>/g))new vm.Script(s[1],{filename:f})
 if(f.startsWith('play/')){
   assert(!/<(script|link|iframe|img|video|audio)\s+[^>]*(src|href)=/i.test(html))
   assert(!/\b(fetch|eval|XMLHttpRequest|WebSocket)\s*\(/.test(html))
 }
 console.log(f,Buffer.byteLength(html),'bytes')
}
const rednote=require('./rednote.cjs')
assert.equal(fs.readFileSync('rednote.html','utf8'),rednote.html())
assert.equal(fs.readFileSync('notes/rednote.md','utf8'),rednote.markdown())
const results=JSON.parse(fs.readFileSync('src/studies.json','utf8'))
for(const c of results)for(let i=0;i<3;i++)assert(fs.statSync('assets/'+c.id+'-'+i+'.jpg').size>5000)
if(fs.existsSync('data/posts.json'))require('./check-data.cjs')
require('./test-echo.cjs')
assert(fs.statSync('assets/echo-0.jpg').size>5000)
require('./test-pool.cjs')
assert(fs.statSync('assets/pool-0.jpg').size>5000)
require('./test-sand.cjs')
assert(fs.statSync('assets/sand-0.jpg').size>5000)
require('./test-candy.cjs')
assert(fs.statSync('assets/candy-0.jpg').size>5000)
require('./test-line.cjs')
assert(fs.statSync('assets/line-0.jpg').size>5000)
const gallery=require('./gallery.cjs')
const previews=require('./previews.cjs')
assert.equal(fs.readFileSync('sitemap.xml','utf8'),previews.sitemap())
for(const file of files){
 const html=fs.readFileSync(file,'utf8')
 const expected=previews.spec(file.split('/').at(-1))
 const image=html.match(/<meta property="og:image" content="https:\/\/qiushi-dev\.github\.io\/awesome-gpt-6\.3-astra\/(assets\/[a-z./-]+)"/)?.[1]
 assert(image&&fs.existsSync(image),file+' needs an accessible preview image')
 if(expected){
  assert.equal(image,expected.image)
  assert(html.includes('name="twitter:image" content="https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'+image+'"'))
  assert(html.includes('name="twitter:image:alt"'))
 }
 assert.equal((html.match(/<meta name="description"/g)||[]).length,1)
}
const tools=require('../src/showcase.json')
const covers=[...gallery,...tools]
assert.deepEqual(gallery.map(c=>c.page).sort(),files.filter(name=>name==='compare.html'||name.startsWith('play/')).sort())
const {locales,readme}=require('./readme.cjs')
const spotlight=require('./spotlight.cjs')
const featured=require('./features.cjs')
assert.equal(fs.readFileSync('assets/catalogue.js','utf8'),require('./finder.cjs').data())
for(const asset of ['cover.jpg','cover-mobile.jpg','openai-blossom-white.svg','openai-blossom-black.svg']){
 assert(fs.statSync('assets/'+asset).size>2000)
}
for(const [i,entry]of locales.entries()){
 const {id:lang,file}=entry,document=fs.readFileSync(file,'utf8')
 assert.equal(document,readme(entry),file+' is stale. Run npm run build.')
 assert.equal(fs.readFileSync('assets/motion-'+lang+'.svg','utf8'),spotlight(lang))
 assert(!/href="README|GPT-6\.3 ASTRA|target="_blank"/.test(document))
 const panels=[...document.matchAll(/<details name="astra-language"( open)?>([\s\S]*?)<\/details>/g)]
 assert.equal(panels.length,locales.length)
 assert.deepEqual(panels.map(p=>!!p[1]),[true,false,false])
 for(const [,open,body]of panels){
  const id=body.match(/id="user-content-astra-(\w+)"/)[1]
  const locale=locales.find(l=>l.id===id)
  assert.equal(!!open,id===lang)
  assert(body.includes('title="'+locale.label+'">'+locale.summary+'</summary>'))
  assert(body.includes('#remix"><img src="assets/motion-'+id+'.svg"'))
  for(const route of ['film','prompts','code'])assert(body.includes('/'+route+'.html?lang='+(id==='zh'?'zh':'en')+'"'))
  assert(body.includes('issues/new?template=suggest-a-case.md"'))
  assert(body.includes('srcset="assets/cover-mobile.jpg"')&&body.includes('src="assets/cover.jpg"'))
  assert.deepEqual([...body.matchAll(/href="#user-content-astra-(\w+)"/g)].map(m=>m[1]),locales.map(l=>l.id).filter(x=>x!==id))
 }
 assert.deepEqual(panels.map(p=>p[2].match(/id="user-content-astra-(\w+)"/)[1]).sort(),['en','ja','zh'])
 const md=panels[0][2]
 const tiles=[...md.matchAll(/<a href="([^"]+)"><picture><source media="\(max-width: 740px\)" srcset="([^"]+)" width="48%"><img src="([^"]+)" width="24%" alt="([^"]+)"><\/picture><\/a>/g)]
 assert.equal(tiles.length,covers.length+featured.cards.length)
 for(const [,,mobile,desktop] of tiles)assert.equal(mobile,desktop)
 const pics=tiles.filter(t=>t[2].startsWith('assets/gallery/'))
 assert.equal(pics.length,covers.length)
 for(const [n,c]of covers.entries()){
  const [,link,,file,description]=pics[n],asset=file.split('/').pop()
  assert.equal(link,'https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'+c.page+'?lang='+(i===1?'zh':'en')+(c.hash||''))
  assert.equal(asset,c.id+'-'+lang+'.jpg')
  assert(description.includes(c.name[i]))
  for(const a of [asset,c.id+'.jpg'])assert(fs.statSync('assets/gallery/'+a).size>7000)
  if(c.hash){assert(fs.existsSync(c.page));continue}
  assert(fs.existsSync(c.source))
  for(const pair of [c.tag,c.prompt,c.check])assert(pair[0]&&pair[1])
 }
 const guide=tiles.filter(t=>t[2].startsWith('assets/guide/'))
 for(const c of featured.cards){
  const file=featured.src(c,lang)
  const tile=guide.find(t=>t[2]===file)
  assert(tile&&tile[4].includes(c.name[i]),file)
  assert.equal(tile[1],'https://qiushi-dev.github.io/awesome-gpt-6.3-astra/index.html?lang='+(i===1?'zh':'en')+'#case-'+c.slug)
  if(i===0)assert.equal(fs.readFileSync(featured.src(c,'art'),'utf8'),featured.draw(c,null))
  const art=fs.readFileSync(file,'utf8')
  assert.equal(art,featured.draw(c,i))
  assert(!/NaN|Infinity|<(?:script|image|foreignObject|iframe)\b|\shref=/i.test(art))
 }
}
console.log('All three READMEs switch languages in place and match the gallery and play routes')
const sets=require('./sets.cjs')
for(const group of sets.groups){
 const filename=group.id+'.html'
 const html=fs.readFileSync(filename,'utf8')
 assert.equal(html,sets.html(group),filename+' is stale')
 assert(!html.includes('%%'))
 assert.equal((html.match(/<article>/g)||[]).length,group.projects.length)
 for(const s of html.matchAll(/<script>([\s\S]+?)<\/script>/g))new vm.Script(s[1],{filename})
 assert(fs.statSync('assets/share-'+group.id+'.jpg').size>25000)
 for(const row of sets.list(group))assert(fs.existsSync(row.image))
}
console.log('Film, prompt replies and pinned demo collections match the source index')

const pack=require('./offline.cjs')
assert(fs.readFileSync(pack.target).equals(pack.archive(pack.files())),'Rebuild the offline ZIP with npm run build')
console.log('Offline pack matches every standalone experiment and the blind comparison')
