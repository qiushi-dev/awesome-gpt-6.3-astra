// Only IDs present in this build are retained. Never transmit pasted input.
const available=new Map(rows.map(r=>[r.id,r]))
const resolvePost=id=>available.has(id)?id:replyOwners.get(id)
const keyName='astra-studies:shortlist:v1'
let pinned=new Set(),temporary=false
try{
 const cached=JSON.parse(localStorage.getItem(keyName)||'[]')
 if(Array.isArray(cached))pinned=new Set(cached.filter(id=>available.has(id)))
}catch{temporary=true}
function pinLabel(button,r){
 button.setAttribute('aria-pressed',pinned.has(r.id))
 button.textContent=pinned.has(r.id)?T('✓ Listed','✓ 已加入'):T('＋ List','＋ 加入清单')
 button.setAttribute('aria-label',button.textContent+' · '+title(r))
}
function pinButton(r){
 const button=cell('button','pin')
 pinLabel(button,r)
 button.onclick=()=>{
  if(pinned.has(r.id))pinned.delete(r.id)
  else pinned.add(r.id)
  storeList()
  if(feature==='shelf')update(page)
  else pinLabel(button,r)
 }
 return button
}
function storeList(){
 try{
  localStorage.setItem(keyName,JSON.stringify([...pinned]))
  temporary=false
 }catch{temporary=true}
 listLabels()
}
function listLabels(){
 const list=$('#shelf')
 list.textContent=T('My list','我的清单')+' · '+fmt(pinned.size)
 list.setAttribute('aria-pressed',feature==='shelf')
 $('#save-list').disabled=!pinned.size
 $('#save-list').textContent=T('List as Markdown ↓','导出清单 ↓')
 $('#paste-title').textContent=T('Match X links','批量匹配 X 链接')
 $('#paste-guide').textContent=T('Paste public X links here. Unlisted reply IDs can match a linked work. Only matched IDs stay on this device. No uploads.','粘贴公开 X 链接，只在本机保留匹配到的帖子 ID，粘贴的文字不会上传。')
 $('#paste-links').placeholder=T('One or more X post links','一条或多条 X 帖子链接')
 $('#match').textContent=T('Add matches','加入匹配结果')
 $('#memory').hidden=!temporary&&!pinned.size
 $('#memory').textContent=temporary?T('Session only. Export before closing.','当前只能临时保存，关闭前请导出。'):T('Stored in this browser','保存在本机浏览器')
}
function openList(){
 feature='shelf';selected='all'
 $('#topic').value='all';$('#language').value='all';$('#q').value=''
 update()
}
$('#shelf').onclick=()=>{if(feature==='shelf'){feature='';update()}else openList()}
$('#match').onclick=()=>{
 const input=$('#paste-links')
 const ids=new Set(Array.from(input.value.matchAll(/(?:^|[^a-zA-Z0-9_.-])(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:\w{1,15}|i\/web)\/status\/(\d{17,20})(?!\d)/gi),x=>resolvePost(x[1])||x[1]))
 input.value=''
 let added=0,existing=0
 for(const id of ids){
  if(!available.has(id))continue
  if(pinned.has(id))existing++
  else {pinned.add(id);added++}
 }
 storeList()
 $('#result').textContent=ids.size?T(added+' added · '+existing+' already listed · '+(ids.size-added-existing)+' outside this snapshot',added+' 条已加入 · '+existing+' 条已在清单 · '+(ids.size-added-existing)+' 条本版未收录'):T('No X post link found.','未找到 X 帖子链接。')
 if(added+existing)openList()
}
function md(text){
 return String(text).replace(/[\r\n]+/g,' ').replace(/([\\`*_{}\[\]()<>#+!|~])/g,'\\$1')
}
$('#save-list').onclick=()=>{
 const lines=['# Astra Studies · '+T('My reading list','我的复现清单'),'',T('Snapshot','快照')+' '+db.snapshot,'']
 for(const id of pinned){
  const r=available.get(id)
  lines.push('## '+md(title(r)),'','[@'+md(r.by)+']('+xurl(r)+') · '+r.at,'')
  if(r.demoSet)for(const it of r.demoSet.items)lines.push('- ['+md(T(...it.name))+']('+it.url+') · '+md(T(...it.hint)))
  for(const k of ['demo','code'])if(r[k]&&!(k==='demo'&&r.demoSet))lines.push('- ['+(k==='demo'?T('Demo','体验'):T('Code','代码'))+']('+r[k]+')')
  if(routes[r.id])lines.push('- ['+T('Project story','创作手记')+'](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'+storyLink(r)+')')
  for(const [field,d] of Object.entries(r.direct||{})){
   lines.push('- '+(field==='demo'?T('Demo link','体验链接'):T('Code link','源码链接'))+T(' in post via FxEmbed','取自 FxEmbed 返回的帖子正文')+' · '+d.read)
   if(d.html)lines.push('- '+T('HTML response only','仅确认 HTML 响应')+' · '+d.html)
  }
  if(r.reading)lines.push('- ['+T('Discovery source','发现来源')+']('+r.reading.source+') · FxEmbed · '+r.reading.at)
  if(r.context)lines.push('- ['+T(...evidence[r.context.basis])+']('+r.context.url+')')
  for(const a of repliesFor(r)){
   lines.push('- ['+T(...replyTypes[a.kind])+']('+a.url+') · '+replyTime(a)+' · '+T(...a.note))
   if(a.path)lines.push('  - '+depthLabel(a)+' · '+T('Chain verified ','逐层核对 ')+a.traceRead+(nested(a)?' · ['+T('Previous reply','上一层')+'](https://x.com/i/status/'+a.path.at(-2)+')':''))
   lines.push('  - FxEmbed · '+T('Thread','讨论串')+' '+a.threadRead+' · '+T('Reply','回复')+' '+a.replyRead)
   if(a.resource)lines.push('  - ['+T('Linked project','项目链接')+']('+a.resource+')'+(a.htmlAt?' · HTML '+a.htmlAt:''))
  }
  if(r.promptLink)lines.push('- ['+(r.projectPrompt?T('Creator’s brief','作者提示词文件'):T('Community prompt file','社区整理的提示词文件'))+']('+r.promptLink+')')
  if(r.revision){
   const rev=r.revision
   lines.push('- ['+T('Version ','固定版 ')+rev.sha.slice(0,8)+']('+rev.url+') · '+rev.checked)
   if(rev.readme)lines.push('- [README]('+rev.url.replace('/tree/','/blob/')+'/README.md)')
   if(r.htmlAt)lines.push('- '+T('HTML response only','仅确认 HTML 响应')+' · '+r.htmlAt)
  }
  for(const k of ['likes','saves','replies']){
   const from=r.via[k],obs=from?r.samples[from]:null
   lines.push('- '+T(...fields[k])+' '+(from==='E'?'≈':'')+fmt(r[k])+(obs?' · '+T(...names[from])+' · '+obs.at:''))
  }
  if(r.baseline){
   const b=r.baseline
   lines.push('',T('Earlier reading','此前记录')+' · FxEmbed · '+b.at)
   for(const k of ['likes','saves','replies'])lines.push('- '+T(...fields[k])+' '+fmt(b[k]))
  }
  if(r.note)lines.push('',md(r.note[+zh]))
  lines.push('')
 }
 const a=cell('a')
 a.download='astra-list-'+pinned.size+'.md'
 a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}))
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),4000)
}
