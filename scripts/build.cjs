const fs = require('node:fs')
const path = require('node:path')
process.chdir(path.resolve(__dirname, '..'))
const read = name => fs.readFileSync('src/' + name, 'utf8')
const meta = JSON.parse(read('studies.json'))
const wrap = read('frame.html')
fs.mkdirSync('play', {recursive:true})
for (const cfg of meta) {
  const code = read(cfg.id+'.js')
  const html = wrap.replaceAll('<!--TITLE-->', cfg.name[0])
    .replace('/*CONFIG*/',()=>JSON.stringify(cfg))
    .replace('/*STUDY*/',()=>code)
    .replace('/*PLAYER*/',()=>read('player.js'))
  fs.writeFileSync('play/'+cfg.id+'.html',html)
}
const index = JSON.parse(fs.readFileSync('data/posts.json','utf8'))
const stories=JSON.parse(read('paths.json'))
const related=Object.fromEntries(stories.flatMap(s=>s.steps.map(([id])=>[id,s.id])))
const posts=Object.fromEntries(index.rows.filter(r=>related[r.id]).map(({id,by,at,likes,saves,replies,demo,revision,authorReply,additionalReplies})=>{
  const thread=[authorReply,...(additionalReplies||[])].filter(a=>a&&related[a.url.split('/').pop()]!==related[id])
    .map(({kind,url})=>({kind,url}))
  return [id,{by,at,likes,saves,replies,demo,source:revision?.url,thread}]
}))
const embedded=data=>JSON.stringify(data).replaceAll('<','\\u003c')
const picks=['2131810927817466221','2131953259095204072','2131513729556815971'].map(id=>{
  const r=index.rows.find(x=>x.id===id)
  if(!r?.authorReply)throw Error('Missing reply for '+id)
  return {by:r.by,title:r.title,reply:r.authorReply,source:r.revision?.url,demo:r.demo,story:related[id],url:'https://x.com/'+r.by+'/status/'+id}
})
fs.writeFileSync('index.html',read('index.html').replace('/*CATALOG*/',()=>embedded(require('./gallery.cjs'))).replace('/*FEATURED*/',()=>embedded(picks)))
const timing=require('../src/motion.json')
if(!posts[timing.sourcePost].source.endsWith('/tree/'+timing.revision))throw Error('Verify the frame map against the new version first')
const cuts=read('motion.js').replace('/*MOTION*/',()=>embedded(timing))
fs.writeFileSync('paths.html',read('paths.html').replace('/*CUTS*/',()=>cuts).replace('/*PATHS*/',()=>embedded({stories,posts,snapshot:index.snapshot})))
const cards=JSON.parse(read('checks.json')).map(item=>{
  const r=index.rows.find(r=>r.id===item.id)
  if(!r?.demo||!r.revision?.readme||r.code!=='https://github.com/'+item.repo)throw Error('Missing sources for '+item.slug)
  const version=r.revision.url
  return {...item,x:'https://x.com/'+r.by+'/status/'+r.id,by:r.by,demo:r.demo,sha:r.revision.sha,
    version,readme:version.replace('/tree/','/blob/')+'/README.md'}
})
const worksheets=Object.fromEntries(cards.map(c=>[c.id,c.slug]))
fs.writeFileSync('checks.html', read('checks.html').replace('/*CHECKBOOK*/',()=>embedded({cards,snapshot:index.snapshot})))
fs.writeFileSync('radar.html', read('radar.html').replace('/*THREADS*/',()=>read('threads.js')).replace('/*WORKSHEETS*/',()=>embedded(worksheets)).replace('/*RELATED*/',()=>embedded(related)).replace('/*VARIATIONS*/',()=>JSON.stringify(JSON.parse(read('variations.json'))).replaceAll('<','\\u003c')).replace('/*SHORTLIST*/',()=>read('shortlist.js')).replace('__DATA__',()=>JSON.stringify(index).replaceAll('<','\\u003c')))
const factories = meta.map(c=>`(canvas,control)=>{
 const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
 ${read(c.id+'.js')}
 return buildStudy(canvas.width,canvas.height,6301,0,control,true)
}`).join(',\n')
fs.writeFileSync('compare.html',read('compare.html').replace('/*FACTORIES*/',()=>factories))
fs.writeFileSync('play/echo.html',read('echo.html').replace('/*ACOUSTICS*/',()=>read('echo.js')))
require('./picks.cjs')
require('./repos.cjs')
fs.writeFileSync('play/pool.html',read('pool.html').replace('/*OPTICS*/',()=>read('pool.js')).replace('/*TILES*/',()=>read('pool-art.js')))
require('./practice.cjs')
fs.writeFileSync('play/sand.html',read('sand.html')
  .replace('/*GRAINS*/',()=>read('sand.js'))
  .replace('/*BRASS*/',()=>read('sand-art.js'))
  .replace('/*PARTICLES*/',()=>JSON.stringify(JSON.parse(read('variations.json')).particles)))
fs.writeFileSync('play/line.html',read('line.html')
  .replace('/*LINEPHYS*/',()=>read('line.js'))
  .replace('/*LINEART*/',()=>read('line-art.js')))
require('./readme.cjs').build()
