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
fs.writeFileSync('index.html', read('index.html').replace('/*CATALOG*/',()=>JSON.stringify(meta)))
const index = JSON.parse(fs.readFileSync('data/posts.json','utf8'))
fs.writeFileSync('radar.html', read('radar.html').replace('__DATA__',()=>JSON.stringify(index).replaceAll('<','\\u003c')))
const factories = meta.map(c=>`(canvas,control)=>{
 const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
 ${read(c.id+'.js')}
 return buildStudy(canvas.width,canvas.height,6301,0,control,true)
}`).join(',\n')
fs.writeFileSync('compare.html',read('compare.html').replace('/*FACTORIES*/',()=>factories))
