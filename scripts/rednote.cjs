// Keep the two indexes independent. A match identifies a work, never a combined score.
const fs=require('node:fs'),assert=require('node:assert/strict')
const data=require('../data/rednote.json')
const labels={
 'reply-project':['Creator reply · project link','作者回复 · 项目链接'],
 'reply-followup':['Creator reply · companion post','作者回复 · 配套作品'],
 correction:['Curator’s card · creator correction','整理者样卡 · 原作者已更正'],
 'on-screen':['On-screen instruction','画面里的指令'],
 'reply-method':['Creator reply · method','作者回复 · 制作方法'],
 card:['Prompt cards','图文模板'],
 repost:['Repost · source traced','转载 · 已追溯原帖'],
 'reply-text':['Creator reply · text','作者回复 · 文字'],
 'reply-image':['Creator reply · images','作者回复 · 配图'],
 fragment:['Partial instructions in reply','作者回复 · 片段'],
 followup:['Guide via reply','作者回复 · 另文详解'],
 body:['Prompt in post','正文提示词'],
 pointer:['External lead','外部线索'],
 work:['Showcase','作品展示'],
 guide:['Tutorial','制作教程']
}
const search=title=>'https://www.xiaohongshu.com/search_result?keyword='+encodeURIComponent(title)
const lookup=/^[0-9a-f]{24}$/
const matched={}
const cited={}
const ids=new Set()
const byNote=new Map(data.notes.map(n=>[n.id,n]))
const codeUrl=project=>'https://github.com/'+project.repo+'/tree/'+project.sha
const fileUrl=project=>'https://github.com/'+project.repo+'/blob/'+project.sha+'/'+project.file
assert(Date.parse(data.sampled.start)<Date.parse(data.sampled.end))
const xposts=new Map(require('../data/posts.json').rows.map(row=>[row.id,row]))
const notes=data.notes.map(n=>{
 assert(lookup.test(n.id)&&!ids.has(n.id),n.id)
 ids.add(n.id)
 assert(n.author&&n.title&&Object.hasOwn(labels,n.kind))
 for(const key of ['likes','saves','comments'])assert(n[key]===null||Number.isSafeInteger(n[key])&&n[key]>=0)
 for(const pair of [n.topic,n.description,...(n.exercise?[n.exercise]:[])])
  assert(pair.length===2&&pair.every(v=>typeof v==='string'&&v.trim().length>0),n.id)
 if(n.plan){
  let start=0
  for(const [end,image,en,cn] of n.plan){
   assert(Number.isInteger(end)&&end>start&&Number.isInteger(image)&&image>0&&en&&cn,n.id)
   start=end
  }
 }
 if(n.read)assert(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(n.read)&&Number.isFinite(Date.parse(n.read)))
 if(n.where)assert(n.where.length===2&&n.where.every(s=>typeof s==='string'&&s.trim()))
 if(n.paper)assert(/^\d{4}\.\d{5}$/.test(n.paper))
 if(n.study)assert(fs.existsSync('play/'+n.study+'.html')&&/^[a-z]+$/.test(n.study))
 if(n.project){
  const {site,repo,sha,checked,file,preview}=n.project
  assert((site||repo)&&n.where,n.id)
  if(site)assert(/^https:\/\/[a-zA-Z0-9.-]+\/[a-zA-Z0-9_./~-]*$/.test(site))
  assert.equal(!!repo,!!sha)
  if(repo)assert(/^[\w.-]+\/[\w.-]+$/.test(repo)&&/^[a-f0-9]{40}$/.test(sha))
  if(file)assert(repo&&/^(?:[\w-]+\/)*[\w-]+\.md$/.test(file))
  if(preview)assert(site&&preview===true)
  assert(Number.isFinite(Date.parse(checked)))
 }
 if(n.pair){
  const other=byNote.get(n.pair.id)
  assert(other&&other!==n&&other.author===n.author&&other.pair?.id===n.id,n.id)
  assert(n.pair.label?.length===2&&n.pair.label.every(t=>t.trim()))
 }
 if(n.kind==='reply-followup')assert(n.pair&&n.where)
 if(n.refs){
  assert(!n.x&&Array.isArray(n.refs)&&n.refs.length)
  for(const ref of n.refs){
   const post=xposts.get(ref.id)
   assert(post&&['source','correction'].includes(ref.type),n.id)
   assert(!ref.label||(ref.label.length===2&&ref.label.every(s=>s.trim())))
   assert(n.refs.length===1||ref.label,n.id)
   const links=cited[ref.id]??=[]
   assert(!links.includes(n.id),n.id)
   links.push(n.id)
   if(ref.type==='correction'){
    const all=[post.authorReply,...post.additionalReplies]
    const reply=all.find(r=>r.url.endsWith('/'+ref.reply))
    assert(n.kind==='correction'&&reply?.kind==='process'&&reply.path.length>1)
    assert(all.some(r=>r.url.endsWith('/'+reply.path.at(-2))&&r.kind==='process'))
   }
  }
 }
 assert.equal(n.kind==='correction',!!n.refs?.some(r=>r.type==='correction'))
 if(n.x){
  assert(xposts.has(n.x)&&!matched[n.x],n.x)
  matched[n.x]=n.id
 }
 assert.equal(!!n.guide,n.kind==='followup')
 if(n.guide)assert(lookup.test(n.guide.id)&&n.guide.title&&n.guide.pages.every(p=>Number.isInteger(p)&&p>0))
 const correction=n.refs?.find(r=>r.type==='correction')
 const demo=n.x&&xposts.get(n.x).demo
 return {...n,search:search(n.title),guideSearch:n.guide&&search(n.guide.title),demo:demo&&demo.replace(/\/$/,'')!==n.project?.site?.replace(/\/$/,'')?demo:undefined,
  code:n.project?.repo&&codeUrl(n.project),file:n.project?.file&&fileUrl(n.project),
  correction:correction&&'https://x.com/'+xposts.get(correction.id).by+'/status/'+correction.reply}
})
const payload={notes,labels,sampled:data.sampled}
const dates=notes.map(n=>n.read||data.sampled.end).sort()
const xLink=id=>'https://x.com/'+xposts.get(id).by+'/status/'+id
assert(!/xsec_|access_token|auth_token|share_id|share_from_user_hidden|appuid=|cookie=|sessionid=/i.test(JSON.stringify(payload)))
function markdown(){
 const page='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/rednote.html?lang=zh'
 const md=text=>text.replace(/[\\|[\]]/g,'\\$&')
 const stamp=v=>v.slice(0,16).replace('T',' ')
 return [
  '# 小红书作品索引 · RedNote',
  '',
  '[浏览作品]('+page+') · [体验与源码]('+page+'&filter=projects) · [作者回复]('+page+'&filter=reply) · [正文提示词]('+page+'&filter=body) · [复现练习]('+page+'&filter=exercise) · [原始记录](../data/rednote.json)',
  '',
  '共 '+notes.length+' 篇，最近采样于 '+stamp(dates.at(-1))+' UTC。首批仅记录采样区间 '+stamp(data.sampled.start)+' 至 '+stamp(data.sampled.end)+' UTC，其余按篇记录采样时刻。所有互动数均为笔记详情页的可见整数。每篇笔记只计一次，另发的补充材料随原作列出。缺失数字以 — 表示。互动数仅反映当时的小红书页面。热度筛选采用点赞超过 300、收藏超过 300 或评论超过 100，任一达标即可。',
  '',
  '点击原题在小红书搜索，再对照署名。部分笔记直链在其他浏览器中无法打开，搜索顺序也可能变化。点材料栏进入单篇，查看编号、采样时间和寻找材料的方法。只有在作者署名和作者标记都吻合时，才将回复列为作者提供的材料。正文、评论图片、指令片段与另文分别标注。耗时和制作方式来自作者自述。本站另写的练习可单独复制。',
  '',
  'Search links use public titles. Check the creator name and note ID. Counters are visible integers sampled from individual notes. Missing values are unknown. Matching X posts are linked separately and their counts stay separate. Timing, tools and model attribution come from the creators. Practice prompts are original to this project.',
  '',
  '| 笔记原题 ↗ | 作者 | 材料与观察 | 赞 | 藏 | 评 |',
  '| --- | --- | --- | ---: | ---: | ---: |',
  ...notes.map(n=>'| ['+md(n.title)+']('+n.search+') | '+md(n.author)+' | ['+labels[n.kind][1]+']('+page+'&note='+n.id+')'+
   (n.guide?' · [第 '+n.guide.pages.join('、')+' 页]('+n.guideSearch+')':'')+
   (n.x?' · [X 同作](https://x.com/'+xposts.get(n.x).by+'/status/'+n.x+')':'')+
   (n.refs||[]).map(r=>' · ['+md(r.label?.[1]||'X 原文')+']('+xLink(r.id)+')').join('')+
   (n.correction?' · [作者更正]('+n.correction+')':'')+
   (n.pair?' · ['+md(n.pair.label[1])+']('+page+'&note='+n.pair.id+')':'')+
   (n.project?.site?' · ['+(n.project.preview?'在线体验':'项目页')+']('+n.project.site+')':'')+
   (n.code?' · [固定版源码]('+n.code+')':'')+
   (n.file?' · [查看文档]('+n.file+')':'')+
   (n.study?' · [相关实验](../play/'+n.study+'.html)':'')+
   (n.paper?' · [论文](https://arxiv.org/abs/'+n.paper+')':'')+
   ' | '+[n.likes,n.saves,n.comments].map(v=>v??'—').join(' | ')+' |'),
  ''
 ].join('\n')
}
function html(){
 return fs.readFileSync('src/rednote.html','utf8').replace('/*REDNOTE*/',()=>JSON.stringify(payload).replaceAll('<','\\u003c'))
}
function build(){
 fs.writeFileSync('rednote.html',html())
 fs.writeFileSync('notes/rednote.md',markdown())
}
module.exports={matched,cited,html,markdown,build}
