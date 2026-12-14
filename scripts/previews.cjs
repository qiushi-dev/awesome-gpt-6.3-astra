// Social previews are static metadata. The page does not load the preview
// as a dependency, so a saved experiment still works without a connection.
const fs=require('node:fs'),assert=require('node:assert/strict')
const studies=require('./gallery.cjs')
const root='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'
const alt={
 scroll:'An orange sail crosses a green lake below steep blue mountains.',
 phase:'A row of glowing pendulums traces a wave in a dark room.',
 drift:'A manta ray traced in turquoise points against a starry current.',
 echo:'Shortening arcs on a sound graph mark successive bounces.',
 pool:'Light patterns move across a blue tiled mosaic.',
 sand:'Golden grains fall through the neck of a glass hourglass.',
 line:'A yellow tennis ball meets the white line on a clay court.',
 candy:'A tray of colourful round and star-shaped sweets.',
 compare:'Two views of the same mountain landscape divided diagonally.'
}
const guides={
 'radar.html':['X project index','X 作品库'],
 'rednote.html':['RedNote projects','小红书作品集'],
 'checks.html':['Replay notebook','复现实验簿'],
 'paths.html':['Project stories','创作手记']
}
const text=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function spec(filename){
 const s=studies.find(c=>c.id+'.html'===filename)
 if(s)return {
  title:s.name.slice(0,2).join(' · ')+' | Astra Studies',
  description:s.line.slice(0,2).join(' ')+' Play offline and read the source on GitHub.',
  image:'assets/gallery/'+s.id+'.jpg',alt:alt[s.id],width:960,height:550
 }
 const guide=guides[filename]
 if(guide)return {title:guide.join(' · ')+' | GPT-6.3 Astra',image:'assets/share.jpg',alt:'A red sail on a lake between jade mountains. Astra Studies.',width:1200,height:630}
}
function decorate(filename,html){
 const value=spec(filename)
 if(!value)return html
 const {title,alt,width,height}=value
 const image=root+value.image
 const old=html.match(/<meta name="description" content="([^"]*)">/)
 const description=value.description||old?.[1]
 assert(description&&title&&alt&&!html.includes('property="og:image"'),filename)
 const tags=[
  ...(old?[]:[['description',description]]),
  ['og:site_name','Astra Studies'],['og:type','website'],['og:title',title],['og:description',description],
  ['og:image',image],['og:image:width',width],['og:image:height',height],['og:image:alt',alt],
  ['twitter:card','summary_large_image'],['twitter:title',title],['twitter:description',description],
  ['twitter:image',image],['twitter:image:alt',alt]
 ]
 const meta=tags.map(([key,v])=>'<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+text(v)+'">').join('\n')
 return html.replace('<style>',()=>meta+'\n<style>')
}
function sitemap(){
 const files=['',...Object.keys(guides),'collection.html',...require('../src/sets.json').map(g=>g.id+'.html'),...studies.map(c=>c.page)]
 assert.equal(new Set(files).size,files.length)
 for(const file of files)assert(fs.existsSync(file||'index.html'),file)
 return ['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
   ...files.map(file=>'  <url><loc>'+root+file+'</loc></url>'),'</urlset>',''].join('\n')
}
module.exports={decorate,spec,sitemap}
