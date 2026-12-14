// A local index. Only the data version is sent when loading it, never the query.
const finder=$('#finder'),finderField=$('#findQuery'),findList=$('#findList')
const sourceOptions={all:['All sites','全部来源'],x:['X','X'],red:['RedNote','小红书'],local:['Originals','本站原创']}
const findTypes={
 all:['All','全部',()=>true],
 demo:['Play','试玩',r=>r.demo],
 brief:['Prompts','提示词',r=>r.brief],
 source:['Code','源码',r=>r.source],
 hot:['Hot','热门',r=>r.hot],
 recent:['New','X 新作',r=>r.recent]
}
const topicWords={
 games:['Games','游戏'],av:['Audio and video','音视频'], '3d':['3D and physics','三维与物理'],
 ui:['Web and UI','界面设计'],visuals:['Visual art','视觉艺术'],education:['Learning','教学'],
 engineering:['Engineering','工程'],dataviz:['Data','数据可视化'],compare:['Comparison','对比'],
 agents:['Agents','智能体'],more:['Other','其他'],official:['Reference','参考']
}
const briefLabels={
 template:['Adapted template','作者改写模板'],
 reply:['Prompt reply','提示词回复'],authorFile:['Creator’s brief','作者指令'],file:['Prompt file','提示词文件'],
 reverse:['Inferred brief','反推指令'],summary:['Brief summary','指令转述'],followup:['Later prompt','后续指令'],
 note:['Find the brief','提示词位置'],study:['Rebuild','复现提示词']
}
const vocabulary=[
 ['guitar','吉他','ギター'],['piano','钢琴','ピアノ'],['sound','audio','声音','音频'],['music','音乐','音楽'],
 ['game','games','游戏','ゲーム'],['motion','动效'],['education','教学','课件','课堂'],
 ['physics','物理'],['water','水面'],['simulation','模拟'],['driving','驾驶'],['racing','赛车'],
 ['architecture','建筑'],['typography','排版'],['tennis','网球'],['football','足球'],['basketball','篮球'],
 ['animation','动画'],['landscape','风景'],['planet','行星'],['flash','闪烁'],['threejs','three.js'],
 ['storyboard','分镜'],['train','列车','火车'],['metro','地铁'],['3d','三维'],['ink wash','水墨']
]
const normal=s=>String(s).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").trim()
const tokenGroups=new Map(vocabulary.flatMap(xs=>xs.map(x=>[x,xs])))
let allRecords,finderTask,findMode='all',findSource='all',findLimit=12,findBusy=false
const lookup=new Map()
const groupHits=(g,ts)=>ts.some(a=>a.some(t=>normal([...g.name,...g.hint,g.url].join(' ')).includes(t)))
function prepareCatalogue(data){
 const baseline=Date.parse(data.snapshot)
 let rank=0
 allRecords=data.rows.map(r=>{
  const recent=r.at && baseline-Date.parse(r.at)<=86400000 && baseline>=Date.parse(r.at)
  const name=normal([r.by,...r.title||[],r.raw||''].join(' '))
  const aliases=[r.id,...r.replyIds||[]]
  const words=normal([name,'@'+r.by,...aliases,...r.tags||[],...topicWords[r.topic]||[],
   ...(r.group||[]).flatMap(g=>[...g.name,...g.hint,g.url]),r.terms||'',r.demo||'',r.source||'',typeof r.brief==='string'?r.brief:''].join(' '))
  const row={...r,recent,name,words,rank:rank++}
  // A creator reply may also have a row with its own counters. Pasted reply
  // links should open the parent project, with the exact reply below it.
  if(!lookup.has(r.id))lookup.set(r.id,row)
  for(const id of r.replyIds||[])lookup.set(id,row)
  return row
 })
}
function loadCatalogue(){
 if(!finderTask)finderTask=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='assets/catalogue.js?v=/*FIND_VERSION*/'
  script.onload=()=>{
   try{
    prepareCatalogue(window.astraCatalogue)
    delete window.astraCatalogue
    resolve()
   }catch(e){reject(e)}
  }
  script.onerror=()=>reject(new Error('Search index unavailable'))
  document.head.append(script)
 })
 return finderTask
}
function publicKey(raw){
 const value=raw.trim()
 if(/^(?:\d{17,20}|[a-f0-9]{24})$/i.test(value))return value.toLowerCase()
 try{
  const u=new URL(value)
  if(!['https:','http:'].includes(u.protocol))return ''
  if(/^(?:www\.|mobile\.)?(?:twitter\.com|x\.com)$/.test(u.hostname))
   return u.pathname.match(/^\/(?:\w+|i\/web)\/status\/(\d{17,20})(?:\/|$)/)?.[1]||''
  if(/^(?:www\.)?xiaohongshu\.com$/.test(u.hostname))
   return u.pathname.match(/\/(?:explore|item|search_result)\/([0-9a-f]{24})(?:\/|$)/i)?.[1]?.toLowerCase()||''
 }catch{}
 return ''
}
function findName(r){
 if(r.title)return L(...r.title)
 const topic=topicWords[r.topic]||topicWords.more
 return (r.tags?.length?r.tags.join(' · '):L(...topic))+' / @'+r.by
}
function findOrder(r,needle,groups){
 // No popularity score merges different networks. By default interleave our
 // small editorial selections, then show recent items with working materials.
 let score=0
 if(needle){
  if(normal(r.by)===needle.replace(/^@/,''))score+=5000
  if(r.name.includes(needle))score+=1800
  if(r.title?.some(v=>normal(v)===needle))score+=2500
  if(r.group?.some(item=>item.name.some(v=>normal(v)===needle)))score+=3000
  for(const aliases of groups)if(aliases.some(t=>r.name.includes(t)))score+=300
 }
 if(r.order!==undefined)score+=300-r.order*2
 if(!needle&&r.order!==undefined)return score
 if(r.discussion)score-=45
 if(r.demo)score+=9
 if(r.source)score+=8
 if(r.brief)score+=8
 if(r.hot)score+=3
 if(r.recent)score+=2
 if(r.title)score+=8
 return score
}
function findRow(r,groups){
 const article=el('article'),body=el('div','find-row')
 article.dataset.id=r.id
 const local=r.type==='local',red=r.type==='red'
 const record=red?url('rednote.html','&note='+r.id):local?'#'+r.id:url('radar.html','&pick=all&q='+r.id)
 const mainLink=r.art?'#case-'+r.art:local?url(r.demo):record
 if(r.art||local){
  const img=el('img'),a=anchor('',mainLink,'find-thumb')
  img.alt='';img.loading='lazy';img.width=122;img.height=76
  img.src=r.art?'assets/guide/'+r.art+'-'+L('en','zh')+'.svg':'assets/gallery/'+r.id+'-'+L('en','zh')+'.jpg'
  a.tabIndex=-1;a.setAttribute('aria-hidden','true');a.append(img);article.append(a)
 }
 const meta=[L(...sourceOptions[r.type])]
 if(!local)meta.push((red?'':'@')+r.by)
 if(r.saves!=null||r.rounded?.saves)meta.push((r.rounded?.saves?'≈'+r.rounded.saves:pretty(r.saves))+L(' saves',' 收藏'))
 if(r.discussion)meta.push(L('Commentary','转述或讨论'))
 if(r.recent)meta.push('24h')
 const title=el('h3')
 title.append(anchor(findName(r),mainLink))
 body.append(el('div','find-meta',meta.join(' · ')),title)
 const actions=el('div','result-links')
 const seen=new Set()
 const add=(name,href,action)=>{
  if(!href||seen.has(href))return
  const ext=href.startsWith('https://'),a=anchor(name+(ext?' ↗':' →'),href)
  if(ext){a.rel='noreferrer';a.target='_blank'}
  a.dataset.resource=action
  actions.append(a);seen.add(href)
 }
 const play=()=>{if(!r.group&&r.demo)add(L('Play','试玩'),local?url(r.demo):r.demo,'demo')}
 const code=()=>add(r.pinned?L('Pinned code','固定版源码'):L('Code','源码'),r.source,'source')
 const prompt=()=>{if(r.brief)add(L(...briefLabels[r.kind]),typeof r.brief==='string'?r.brief:record,'brief')}
 const preferred={source:code,brief:prompt,demo:play}
 if(preferred[findMode])preferred[findMode]()
 play();prompt();code()
 const requested=publicKey(finderField.value)
 if(requested&&r.replyIds?.includes(requested))
  add(L('Matched reply','对应回复'),'https://x.com/'+r.by+'/status/'+requested,'reply')
 if(r.story)add(L('Story','手记'),url('paths.html','#'+r.story),'story')
 if(!red&&!local)add(L('X post','X 原帖'),'https://x.com/'+r.by+'/status/'+r.id,'post')
 if(red)add(L('Note','笔记'),record,'note')
 if(!red&&!local&&!r.art)add(L('Details','详情'),record,'details')
 body.append(actions)
 if(r.group){
  const detail=el('details'),n=r.group.length,set=el('div','find-set')
  detail.append(el('summary','',L('Choose from '+n+' projects',n+' 个作品任选')))
  const ordered=[...r.group].sort((a,b)=>Number(groupHits(b,groups))-Number(groupHits(a,groups)))
  for(const g of ordered){
   const a=anchor(L(...g.name)+' ↗',g.url)
   a.append(el('small','',L(...g.hint)));a.target='_blank';a.rel='noreferrer';set.append(a)
  }
  detail.open=!!groups.length&&groupHits(ordered[0],groups)
  detail.append(set);body.append(detail)
 }
 article.append(body)
 return article
}
function renderFinder(more=false){
 if(!allRecords||!finder.open)return
 if(!more){findLimit=12;$('.find-content').scrollTop=0}
 const key=publicKey(finderField.value)
 if(key&&key!==finderField.value){
  finderField.value=key
  findMode='all';$('#findSource').value=findSource='all';findFilters()
 }
 const query=normal(finderField.value)
 const terms=query.split(/\s+/).filter(Boolean).map(term=>tokenGroups.get(term)||[term])
 const source=key?[lookup.get(key)].filter(Boolean):allRecords
 const ranked=[]
 for(const r of source){
  if(findSource!=='all'&&findSource!==r.type)continue
  if(!findTypes[findMode][2](r))continue
  if(!key&&!terms.every(a=>a.some(t=>r.words.includes(t))))continue
  ranked.push([r,findOrder(r,query,terms)])
 }
 ranked.sort(([a,ax],[b,bx])=>findMode==='recent'?b.at.localeCompare(a.at):bx-ax||a.rank-b.rank)
 const entries=ranked.slice(0,findLimit)
 findList.replaceChildren(...entries.map(([item])=>findRow(item,terms)))
 if(!ranked.length)findList.append(el('p','find-empty',L('No matches. Try an author, a shorter phrase or all sources.','当前条件下没有结果。试试作者名、短关键词，或切换到全部来源。')))
 const n=pretty(ranked.length)
 put('#findTotal',findMode==='recent'?n+' X posts · last 24h of snapshot':n+(ranked.length===1?' result':' results'),findMode==='recent'?n+' 条 X 帖子 · 采样前 24 小时':n+' 条匹配')
 $('#findMore').hidden=ranked.length<=findLimit
 $('#clearFind').hidden=!query&&findSource==='all'&&findMode==='all'
 if(more) findList.children[findLimit-12]?.querySelector('h3 a')?.focus({preventScroll:true})
}
function findFilters(){
 $('.find-filters').replaceChildren(...Object.entries(findTypes).map(([k,[en,cn]])=>{
  const b=groupLabel(k,L(en,cn))
  b.setAttribute('aria-pressed',findMode===k)
  b.onclick=()=>{
   findMode=k
   if(k==='recent'&&!['x','all'].includes(findSource))$('#findSource').value=findSource='all'
   findFilters();renderFinder()
   $('.find-filters [value="'+k+'"]').focus({preventScroll:true})
  }
  return b
 }))
}
function paintFinder(){
 put('#findTitle','Search the collection','搜索全部案例')
 put('#finderLang','中文','English')
 put('#findLabel','Search all','搜索全部案例')
 put('#findMore','Show more','查看更多')
 put('#clearFind','Reset','清空条件')
 put('#findHint','Search stays on this device.','搜索内容只留在本机。')
 fill('#findIndex','X index →','X 作品库 →',url('radar.html','&pick=all'))
 fill('#findNotes','RedNote →','小红书 →',url('rednote.html'))
 finderField.placeholder=L('Guitar, @creator or post link','吉他、三维、作者名或帖子链接')
 finderField.setAttribute('aria-label',finderField.placeholder)
 $('#finderClose').setAttribute('aria-label',L('Close','关闭'))
 $('.find-filters').setAttribute('aria-label',L('Materials','按材料筛选'))
 $('#findSource').setAttribute('aria-label',L('Source','来源'))
 $('#findSource').replaceChildren(...Object.entries(sourceOptions).map(([k,n])=>new Option(L(...n),k)))
 $('#findSource').value=findSource
 findFilters()
}
async function openFinder(){
 if(!finder.open)finder.showModal()
 if(!allRecords){
  if(findBusy)return
  findBusy=true;put('#findTotal','Loading…','正在载入…')
  try{await loadCatalogue()}
  catch{
   finderTask=null;put('#findTotal','Cannot load the index.','索引载入失败。')
   const retry=groupLabel('retry',L('Retry','重试'))
   retry.onclick=openFinder;findList.replaceChildren(retry)
  }finally{findBusy=false}
 }
 renderFinder()
}
finderField.addEventListener('input',event=>{if(!event.isComposing)renderFinder()})
finderField.addEventListener('compositionend',()=>renderFinder())
finderField.addEventListener('keydown',e=>{
 if(!e.isComposing&&e.key==='Enter'){e.preventDefault();findList.querySelector('h3 a')?.focus()}
})
$('#findSource').onchange=e=>{
 findSource=e.target.value
 if(findMode==='recent'&&!['x','all'].includes(findSource)){findMode='all';findFilters()}
 renderFinder()
}
$('#clearFind').onclick=()=>{
 finderField.value='';findSource='all';findMode='all'
 paintFinder();renderFinder();finderField.focus()
}
$('#findMore').onclick=()=>{findLimit+=12;renderFinder(true)}
$('#finderLang').onclick=()=>$('#lang').click()
$('#finderClose').onclick=()=>finder.close()
finder.onclick=e=>{if(e.target===finder)finder.close()}
finder.onclose=()=>{
 if(location.hash!=='#find')return
 const href=new URL(location.href)
 href.hash=''
 history.replaceState({},'',href)
}
document.addEventListener('keydown',event=>{
 if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.isComposing&&!document.querySelector('dialog[open]')&&!event.target.closest('input,textarea,select,[contenteditable]')){
  event.preventDefault();location.hash='find'
 }
})
