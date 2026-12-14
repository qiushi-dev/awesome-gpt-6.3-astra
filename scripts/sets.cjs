// Three short, stable URLs for readers coming from social posts. Every card is
// ordinary HTML, even if the visitor has disabled JavaScript.
const fs=require('node:fs'),assert=require('node:assert/strict')
const groups=require('../src/sets.json')
const gallery=require('./gallery.cjs')
const {cards}=require('./features.cjs')
const website='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'
const repo='https://github.com/qiushi-dev/awesome-gpt-6.3-astra'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const localized=([en,zh])=>'<span lang="en">'+esc(en)+'</span><span lang="zh-CN">'+esc(zh)+'</span>'
const ext=url=>url.startsWith('https://')
const attr=url=>ext(url)?'href="'+esc(url)+'" rel="noreferrer"':'href="'+esc(url.replace('{lang}','en'))+'"'+(url.includes('{lang}')?' data-path="'+esc(url)+'"':'')
const a=(path,words,style='')=>'<a '+attr(path)+(style?' class="'+style+'"':'')+'>'+localized(words)+'</a>'
const path=(file,hash='')=>file+'.html?lang={lang}'+hash
function list(group){
 const own=group.id==='film',byPrompt=group.id==='prompts'
 assert.equal(new Set(group.projects).size,own?4:8)
 return group.projects.map(key=>{
  const item=own?gallery.find(c=>c.id===key):cards.find(c=>c.slug===key)
  assert(item,key)
  if(own)return {key,image:'assets/gallery/'+key+'.jpg',name:item.name,hook:item.line,
   go:path('play/'+key),label:['Play →','试玩 →'],more:path('index','#'+key),moreLabel:['Brief + code','提示词与源码']}
  assert(item.post&&item.url&&item.by)
  const common={key:'p-'+key,image:'assets/guide/'+key+'-art.svg',name:item.name,author:item.by,origin:item.url,hook:item.hook}
  if(byPrompt){
   assert(item.brief==='reply'&&item.prompt&&item.prompt!==item.url&&item.prompt.startsWith('https://x.com/'+item.by+'/status/'),key)
   return {...common,go:item.prompt,label:['Prompt on X ↗','提示词原文 ↗'],
    more:path('index','#case-'+key),moreLabel:['Notes','查看要点']}
  }
  assert(item.demo&&!item.about&&/^https:\/\//.test(item.demo)&&/^https:\/\/github\.com\/[^/]+\/[^/]+\/tree\/[a-f0-9]{40}$/.test(item.source),key)
  const sample=group.htmlSamples?.[key]
  if(sample)assert(sample.url===item.demo&&sample.bytes>0&&/^\d{4}-\d\d-\d\d$/.test(sample.date),key)
  return {...common,go:item.demo,label:['Demo ↗','试玩 ↗'],more:item.source,moreLabel:['Source ↗','源码 ↗'],sample}
 })
}
function card(c,i){
 const rank=String(i+1).padStart(2,'0')
 const weight=c.sample?'<span class="weight" title="'+esc(c.sample.date)+' · HTML · '+c.sample.bytes+' bytes">HTML ≈ '+Math.round(c.sample.bytes/1e6)+' MB</span>':''
 const cover='<a class="picture" '+attr(c.go)+'><img width="800" height="500" src="'+esc(c.image)+'" alt=""'+(i>3?' loading="lazy"':'')+'>'+
  '<span class="number" aria-hidden="true">'+rank+'</span>'+weight+'<span class="sr">'+localized(c.label)+' · '+localized(c.name)+'</span></a>'
 const by=c.author?'<a class="by" '+attr(c.origin)+'>'+esc('@'+c.author)+' ↗</a>':''
 return '<article>'+cover+'<h2>'+a(c.go,c.name)+'</h2>'+by+'<p>'+localized(c.hook)+'</p>'+
  '<div class="links">'+a(c.go,c.label,'first')+a(c.more,c.moreLabel)+'</div></article>'
}
function editor(group,rows,lang){
 const filter=new URLSearchParams({p:rows.map(c=>c.key).join('.')})
 if(group.id!=='film')filter.set('t',group.name[Number(lang==='zh')])
 return 'collection.html?lang='+lang+'#edit?'+filter
}
function html(group){
 const rows=list(group),isFilm=group.id==='film'
 const nav=groups.map(g=>g===group?'<a aria-current="page" '+attr(path(g.id))+'>'+localized(g.tab)+'</a>':a(path(g.id),g.tab)).join('')
 const next=isFilm?a('downloads/astra-offline.zip',['Offline ZIP ↓','下载离线包 ↓'],'extra'):
  group.id==='prompts'?a(path('radar')+'&pick=all&only=reply&sort=saves',['All prompt replies →','全部提示词回复 →'],'extra'):
  a(path('radar')+'&pick=all&only=pinned&sort=saves',['All saved revisions →','全部固定版源码 →'],'extra')
 const cover='assets/share-'+group.id+'.jpg'
 const data={
  PAGE:group.id,TITLE:esc(group.name[0]),TITLES:localized(group.name),
  LEAD:localized(group.lead),DESC:esc(group.lead[0]),NAV:nav,
  NUMBER:String(groups.indexOf(group)+1).padStart(2,'0'),
  CARDS:rows.map(card).join('\n'),MORE:next,
  URL:website+group.id+'.html',COVER:website+cover,REPO:repo,
  ALT:esc(rows.slice(0,4).map(c=>c.name[0]).join(' · ')),
  EDIT:'href="'+esc(editor(group,rows,'en'))+'" data-en="'+esc(editor(group,rows,'en'))+'" data-zh="'+esc(editor(group,rows,'zh'))+'"',
  WATCH:isFilm?'<button type="button" class="watch primary" aria-haspopup="dialog">'+localized(['▶ Watch 15s','▶ 看 15 秒短片'])+'</button>':'',
  CREDIT:isFilm?localized(['Original work by Astra Studies. The film has its own soundtrack.','本站原创。短片配乐与实验中的声音相互独立。']):localized(['Guide illustrations by Astra Studies. The names above link to the creators’ posts.','本站绘制导览插画。点击作者署名可查看原帖。']),
  OTHER:isFilm?'':a(path('index','#discover'),['Explore all picks →','浏览全部精选 →'])
 }
 return fs.readFileSync('src/set.html','utf8').replace(/%%([A-Z]+)%%/g,(_,key)=>{
  assert(Object.hasOwn(data,key),key);return data[key]
 })
}
function build(){for(const g of groups)fs.writeFileSync(g.id+'.html',html(g))}
module.exports={build,groups,html,list,editor}
