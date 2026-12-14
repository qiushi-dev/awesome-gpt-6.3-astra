// Keep the repository landing page and old direct links to each translation in sync.
const fs=require('node:fs')
const gallery=require('./gallery.cjs')
const tools=require('../src/showcase.json')
const featured=require('./features.cjs')
const spotlight=require('./spotlight.cjs')
const locales=[
 {id:'en',file:'README.md',label:'English',summary:'English edition',links:['Play','X','RedNote','Prompts'],alt:'Interactive collection'},
 {id:'zh',file:'README.zh-CN.md',label:'简体中文',summary:'简体中文版',links:['试玩','X','小红书','提示词'],alt:'互动作品集'},
 {id:'ja',file:'README.ja.md',label:'日本語',summary:'日本語版',links:['作品','X','小紅書','指示文'],alt:'作品集'}
]
const row=items=>items.join(' &nbsp;·&nbsp; ')
const center=(html,id='')=>'<p align="center"'+(id?' id="'+id+'"':'')+'>\n  '+html+'\n</p>'
const link=(url,content)=>'<a href="'+url+'">'+content+'</a>'
const escape=text=>text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
// GitHub keeps source[width] but removes CSS. A source with the same file gives
// phones two readable tiles per line. A hard break keeps each desktop row intact.
const tile=(url,src,alt)=>link(url,'<picture><source media="(max-width: 740px)" srcset="'+src+'" width="48%"><img src="'+src+'" width="24%" alt="'+escape(alt)+'"></picture>')
function grid(items){
 const rows=[]
 for(let n=0;n<items.length;n+=4)rows.push(items.slice(n,n+4).join(' '))
 return center(rows.join('<br>\n  '))
}
// GitHub prefixes IDs with user-content-. Native fragment navigation to the
// actual ID inside a closed details opens it and closes its named siblings.
// Spelling the final ID explicitly also works in plain HTML previews.
function panel(lang,open){
 const {id,summary,label,links,alt}=lang
 const i=locales.indexOf(lang)
 const url=(path='',q='')=>'https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'+path+'?lang='+(id==='zh'?'zh':'en')+q
 const languages=row(locales.map(x=>x===lang?'<strong>'+label+'</strong>':link('#user-content-astra-'+x.id,x.label)))
 const routes=[url(),url('radar.html'),url('rednote.html'),url('radar.html','&amp;pick=all&amp;only=reply&amp;sort=saves')]
 const items=links.map((text,n)=>link(routes[n],'<strong>'+text+'</strong>'))
 items.splice(1,0,link(url('index.html','#discover'),'<strong>'+['Picks','精选','注目'][i]+'</strong>'))
 const nav=items.join(id==='en'?'&thinsp;·&thinsp;':' · ')
 const tiles=gallery.map(c=>tile(url(c.page),'assets/gallery/'+c.id+'-'+id+'.jpg',c.name[i]+' · '+c.line[i]))
 const workshop=tools.map(c=>tile(url(c.page,c.hash),'assets/gallery/'+c.id+'-'+id+'.jpg',c.name[i]+' · '+c.line[i]))
 const community=feature=>tile(url('index.html','#case-'+feature.slug),featured.src(feature,id),feature.name[i]+' · '+(feature.post?'@':'')+feature.by)
 const {count}=featured
 const counts=[
  [count.x.toLocaleString('en-US')+' X posts',count.x.toLocaleString('en-US')+' 条 X 帖子','X '+count.x.toLocaleString('en-US')+' 件'],
  [count.notes+' RedNote posts',count.notes+' 篇小红书','小紅書 '+count.notes+' 件'],
  [count.prompts+' with prompt replies',count.prompts+' 个案例附作者提示词','指示文付き返信 '+count.prompts+' 件']
 ]
 const stats=counts.map((words,n)=>link(n===0?url('radar.html','&amp;pick=all'):routes[n+1],words[i])).join(' · ')
 const chosen=featured.cards.filter(c=>c.post),red=featured.cards.filter(c=>c.note)
 const subtitle=[
  'Open a cover to see the original post, available demos, prompts and source code. The illustrations are ours.',
  '点击本站绘制的导览封面，直达作品资料，查看原帖、试玩地址、提示词或源码。',
  '独自のイラストから、原投稿や公開されたデモ、指示文、ソースコードを開けます。'
 ][i]
 return [
  '<details name="astra-language"'+(open?' open':'')+'>\n<summary align="center" title="'+label+'">'+summary+'</summary>',
  center('<br>'+link(url(),'<picture><source media="(max-width: 560px)" srcset="assets/cover-mobile.jpg"><img src="assets/cover.jpg" width="100%" alt="Astra Studies · GPT-6.3 Astra · '+alt+'"></picture>'),'user-content-astra-'+id),
  center(languages),
  center(nav),
  center(link(url('film.html'),'<strong>'+['Four from the film','试玩片中四个实验','映像の4作品'][i]+'</strong>')+' · '+
   link('https://qiushi-dev.github.io/awesome-gpt-6.3-astra/downloads/astra-offline.zip',['Offline ZIP ↓','下载离线包 ↓','オフライン ZIP ↓'][i])),
  grid(tiles.slice(0,-1)),
  grid([tiles.at(-1),...workshop]),
  center(row([
   link(url('collection.html','#edit'),'<strong>'+['Make a gallery','自选作品集','作品集を作る'][i]+'</strong>'),
   link('https://github.com/qiushi-dev/awesome-gpt-6.3-astra/fork',['Fork on GitHub','Fork 仓库','フォーク'][i]),
   link(url('index.html','#film'),['Watch 15s','短片 15 秒','映像 15 秒'][i])
  ])),
  '## '+['Community picks','社区精选','コミュニティ作品'][i]+' · '+link(url('index.html','#find'),['Search all','全站搜索','横断検索'][i]),
  stats+'\n\n'+subtitle,
  center(link(url('prompts.html'),['8 prompts','8 条作者提示词','指示文 8 選'][i])+' · '+link(url('code.html'),['8 demos with code','8 个试玩附源码','コード付き 8 選'][i])),
  grid(chosen.map(community)),
  '### '+['From RedNote','小红书精选','小紅書から'][i]+' · '+link(url('rednote.html','&amp;filter=timeline'),['Video timecodes','合集时间轴','動画のタイムコード'][i]),
  grid(red.map(community)),
  center(link('https://github.com/qiushi-dev/awesome-gpt-6.3-astra/issues/new?template=suggest-a-case.md',['Suggest a project with a public link ↗','有好作品？贴一条公开链接推荐给我们 ↗','公開リンクで作品を推薦する ↗'][i])),
  center(link(url('paths.html','#remix'),'<img src="assets/motion-'+id+'.svg" width="100%" alt="Motion Remix · @redkendl · '+['Explore the frame map','逐帧查看源码','フレーム別のソース'][i]+'">')),
  fs.readFileSync('src/readme/'+id+'.md.in','utf8').trim(),
  '</details>'
 ].join('\n\n')
}
function readme(active){
 const order=[active,...locales.filter(lang=>lang!==active)]
 return '<!-- Generated by scripts/readme.cjs from src/readme/, src/gallery.json and src/featured.json. -->\n\n'+order.map(l=>panel(l,l===active)).join('\n\n')+'\n'
}
function build(){
 featured.build()
 for(const lang of locales){
  fs.writeFileSync('assets/motion-'+lang.id+'.svg',spotlight(lang.id))
  fs.writeFileSync(lang.file,readme(lang))
 }
}
module.exports={locales,readme,build}
