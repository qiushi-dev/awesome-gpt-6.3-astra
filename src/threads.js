// A work can have several public follow-ups. Keep the author’s chronology,
// but let each filter point straight to the matching reply.
const replyTypes={
 prompt:['Prompt in reply','看提示词回复'],
 demo:['Demo in reply','看体验回复'],
 source:['Source in reply','看源码回复'],
 process:['Process notes','看制作说明']
}
const threadScopes={
 reply:['prompt','Prompts','提示词'],
 'reply-demo':['demo','Demos','体验'],
 'reply-source':['source','Code','源码'],
 'reply-process':['process','Process','过程'],
 nested:['nested','Nested','楼中楼'],
 thread:['','All','全部']
}
const conversation=new Map(),replyOwners=new Map()
for(const row of rows){
 if(!row.authorReply)continue
 const notes=[row.authorReply,...(row.additionalReplies||[])]
 const byTime=notes.map(a=>{
  const id=a.url.split('/').pop()
  replyOwners.set(id,row.id)
  // Milliseconds in the public post ID, independent of counter / retrieval dates.
  return {...a,ms:Number(BigInt(id)>>22n)+1288834974657}
 }).sort((a,b)=>a.ms-b.ms)
 conversation.set(row.id,byTime)
}
const repliesFor=r=>conversation.get(r.id)||[]
const inThreads=()=>Object.hasOwn(threadScopes,feature)
const nested=a=>a.path?.length>1
const inScope=(a,kind)=>kind==='nested'?nested(a):!kind||a.kind===kind
const threadFeatures=Object.fromEntries(Object.entries(threadScopes).map(([key,[kind]])=>[
 key,r=>repliesFor(r).some(a=>inScope(a,kind))
]))
function shortcut(r){
 const kind=threadScopes[feature]?.[0]
 if(kind==='nested'){
  const options=repliesFor(r).filter(nested)
  // Show the most deeply nested prompt in preference to a production note.
  return options.sort((a,b)=>Number(b.kind==='prompt')-Number(a.kind==='prompt')||b.path.length-a.path.length)[0]
 }
 return kind?repliesFor(r).find(a=>a.kind===kind):r.authorReply
}
function depthLabel(a){
 if(!a.path)return ''
 return a.path.length===1?T('Direct reply','直接回复'):T('Level '+a.path.length,'第 '+a.path.length+' 层')
}
function replySummary(a){
 const p=cell('p','reply-note')
 if(nested(a))p.append(cell('span','reply-depth',depthLabel(a)),' ')
 p.append(T(...a.note))
 return p
}
function replyTime(a){return new Date(a.ms).toISOString().slice(0,19).replace('T',' ')+' UTC'}
function showScopes(candidates){
 const box=$('#reply-types')
 box.hidden=!inThreads()
 const guide=$('#nested-guide')
 guide.hidden=feature!=='nested'
 if(!guide.hidden)guide.textContent=T('Only verified chains appear here. A direct reply is level 1. Open a work to see the preceding post.','这里只列出逐层核对过的回复。直接回复原帖算第 1 层，展开作品可看上一层。')
 const main=$('.tabs [data-key=reply]')
 main.textContent=inThreads()?T('Author replies','作者回复'):T('Prompt replies','评论区提示词')
 main.setAttribute('aria-pressed',String(inThreads()))
 if(box.hidden){box.replaceChildren();return}
 box.setAttribute('aria-label',T('Type of reply','按回复内容筛选'))
 // Retain the controls on update so keyboard focus survives a selection.
 for(const [key,[,en,zh]] of Object.entries(threadScopes)){
  let b=box.querySelector('[data-scope="'+key+'"]')
  if(!b){
   b=cell('button')
   b.dataset.scope=key
   b.onclick=()=>{feature=key;update()}
   box.append(b)
  }
  b.setAttribute('aria-pressed',feature===key)
  b.replaceChildren(T(en,zh),' ',cell('span','',fmt(candidates.filter(threadFeatures[key]).length)))
 }
}
function replyTimeline(r){
 const group=cell('section','thread')
 group.append(cell('h3','',T('Replies by @','来自 @')+r.by+T('',' 的回复')))
 const list=cell('ol'),sources=cell('details','reply-dates')
 const dates=cell('summary','',T('When did we check these links?','查看核对时间'))
 sources.append(dates)
 if(r.additionalReplies)list.className='several'
 for(const a of repliesFor(r)){
  const li=cell('li'),head=cell('div','reply-heading')
  const time=cell('time','',replyTime(a))
  time.dateTime=new Date(a.ms).toISOString()
  head.append(link(T(...replyTypes[a.kind]),a.url),time)
  li.append(head,cell('p','',T(...a.note)))
  const evidence=cell('p','dates',T(...replyTypes[a.kind])+' · FxEmbed · '+T('Thread ','讨论串 ')+a.threadRead+T(' · reply ',' · 回复 ')+a.replyRead)
  if(a.path){
   head.append(cell('span','reply-depth',depthLabel(a)))
   evidence.append(T(' · Chain verified ',' · 逐层核对 ')+a.traceRead)
   if(nested(a)){
    const parent=link(T('Previous reply','看上一层'),'https://x.com/i/status/'+a.path.at(-2))
    parent.className='reply-parent'
    li.append(parent)
   }
  }
  if(a.resource){
   const target=link(a.kind==='source'?T('Repository','打开仓库'):T('Open demo','在线体验'),a.resource)
   li.append(target)
   if(a.htmlAt)evidence.append(T(' · HTML received ',' · 取得 HTML ')+a.htmlAt)
  }
  for(const extra of r.also||[]){
   if(!a.url.endsWith('/'+extra.reply))continue
   li.append(link(extra.kind==='demo'?T('Open demo','在线体验'):T('Adapted prompt template','作者改写的通用模板'),r[extra.kind]))
   evidence.append(T(' · Additional HTML checked ',' · 补充网页核对于 ')+extra.html)
  }
  sources.append(evidence);list.append(li)
 }
 group.append(list,sources)
 return group
}
function readingHint(r){
 if(r.note)return T(...r.note)
 if(!r.authorReply)return T('Discovery lead. Check who made the work and whether the original includes inputs or a build process.','待核实线索。请核对创作者归属，查看原帖是否给出输入和制作过程。')
 switch(r.authorReply.kind){
  case 'prompt':return r.demo?T('Pick one requirement from the prompt. Can you test it in the demo? The published version may have changed.','从提示词里挑一项要求，到体验页里验证。线上版本可能已经更新。'):T('Check whether the instructions require a recording, a reference image or a particular tool. Later changes may be missing.','核对提示词是否需要录音、参考图或特定工具。作者可能还做过后续修改。')
  case 'source':return T('Compare the repository’s inputs and outputs with the demonstration. A public repository can change after a post.','对照仓库列出的输入输出和原帖演示。仓库可能在发布后更新。')
  case 'demo':return T('Try one interaction visible in the original. We checked the link, not the behavior.','试试原帖中出现的一项操作。这里只核对了链接，实际交互仍待验证。')
  case 'process':return T('Which steps can you see in the output, and which are described only by the creator?','哪些步骤能从成品中看出来，哪些只有作者的说明？')
 }
}
