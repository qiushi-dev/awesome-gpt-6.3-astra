// A permanent link from a README cover opens the same work as a gallery card.
const directory=$('#links'),panel=$('#caseDialog')
const labels={
 demo:['Demo','体验'],site:['Project page','项目页'],code:['Source','源码'],story:['Story','创作手记'],
 prompt:['Prompt','提示词'],reply:['Prompt reply','作者提示词'],reverse:['Reconstructed brief','反推参考'],summary:['Brief summary','要求转述'],followup:['Later prompt','后续指令'],
 rednote:['Find the brief','提示词位置'],thread:['Creator reply','作者回复'],codeReply:['Source reply','源码回复'],
 original:['X post','X 原帖'],search:['Search RedNote','小红书搜原题'],record:['Post details','收录详情'],
 frames:['Frame map','逐帧拆解'],test:['What to try','复现检查'],note:['RedNote details','笔记详情'],study:['Our study','本站实验']
}
const options={
 all:['All picks','全部精选',()=>true],
 demo:['Demos','可体验',c=>!!c.demo&&!c.about],
 prompts:['Prompts','找指令',c=>!!c.brief],
 code:['Code','读源码',c=>!!c.source],
 stories:['Breakdowns','看拆解',c=>!!(c.story||c.test)],
 red:['RedNote','小红书',c=>!!c.note]
}
const initial=new URLSearchParams(location.search)
let category=Object.hasOwn(options,initial.get('show'))?initial.get('show'):'all'
const guideImage=c=>'assets/guide/'+c.slug+'-'+L('en','zh')+'.svg'
const guideHash=c=>'#case-'+c.slug
const cardName=c=>L(...c.name)
const authorName=c=>(c.post?'@':'')+c.by
const articleURL=c=>c.post?url('radar.html','&pick=all&q='+c.post):url('rednote.html','&note='+c.note)
const groupLabel=(type,title)=>Object.assign(el('button','',title),{type:'button',value:type})
const pretty=n=>n?.toLocaleString('en-US')??'—'
function caseLinks(c){
 const record=articleURL(c)
 const links=[]
 const add=(kind,target)=>{if(target&&!links.some(a=>a.target===target))links.push({kind,target})}
 if(c.slug==='remix')add('frames',url('paths.html','#remix'))
 add(c.about?'site':'demo',c.demo)
 if(c.brief)add(c.brief,c.note?record:c.prompt)
 add('code',c.source)
 if(c.story)add('story',url('paths.html','#'+c.story))
 if(c.test)add('test',url('checks.html','#'+c.test))
 if(c.study)add('study',url('play/'+c.study+'.html'))
 add('codeReply',c.codeReply)
 add('thread',c.thread)
 add(c.note?'note':'record',record)
 add(c.note?'search':'original',c.url)
 return links
}
function caseAction({kind,target},cls='action'){
 const label=L(...labels[kind])
 const link=anchor(label+(target.startsWith('https://')?' ↗':' →'),target,cls)
 link.dataset.action=kind
 if(target.startsWith('https://'))link.rel='noreferrer'
 return link
}
function showCards(){
 const visible=picks.filter(options[category][2])
 $('#filters').replaceChildren(...Object.entries(options).map(([k,[en,cn,match]])=>{
  const button=groupLabel(k,L(en,cn))
  button.append(el('span','tally',picks.filter(match).length))
  button.setAttribute('aria-pressed',k===category)
  button.onclick=()=>{
   category=k
   const u=new URL(location.href)
   if(k==='all')u.searchParams.delete('show')
   else u.searchParams.set('show',k)
   u.hash='discover'
   history.replaceState({},'',u)
   showCards()
   $('#filters button[value="'+k+'"]').focus({preventScroll:true})
  }
  return button
 }))
 directory.replaceChildren(...visible.map(c=>{
  const box=el('article','project')
  box.dataset.slug=c.slug
  const heading=el('h3'),cover=anchor('',guideHash(c),'illustration'),img=el('img')
  img.alt=cardName(c)+' · '+authorName(c);img.src=guideImage(c);img.width=800;img.height=500;img.loading='lazy'
  cover.append(img);cover.setAttribute('aria-haspopup','dialog');heading.append(cover)
  const desc=el('p','',L(...c.hook)),row=el('div','row')
  const links=caseLinks(c)
  const primary=links.filter(l=>!['record','thread','codeReply','test','story','search','original'].includes(l.kind))
  for(const link of (primary.length?primary:links).slice(0,2))row.append(caseAction(link))
  const more=anchor(L('Details','详情')+' →',guideHash(c),'case-more')
  more.setAttribute('aria-label',cardName(c)+' · '+more.textContent);more.setAttribute('aria-haspopup','dialog')
  if(!row.querySelector('[data-action="note"]'))row.append(more)
  box.append(heading,desc,row)
  return box
 }))
 put('#totalPicks',visible.length+' picks',visible.length+' 个作品')
}
function paintDirectory(){
 if(!$('#caseCover').getAttribute('src'))$('#caseCover').src=guideImage(picks[0])
 put('#picks','Community picks','社区精选')
 put('#illusCredit','Covers illustrated by Astra Studies. Open a card for the original work and materials.','导览插画由本站绘制。点开卡片，查看原作与复现材料。')
 $('#filters').setAttribute('aria-label',L('Find community projects','筛选社区作品'))
 fill('#more',pretty(totals.x)+' posts on X →',pretty(totals.x)+' 条 X 帖子 →',url('radar.html','&pick=all'))
 fill('#countPlay',pretty(totals.demos)+' posts with demos',pretty(totals.demos)+' 条附体验链接',url('radar.html','&pick=all&only=demo'))
 fill('#countCode',pretty(totals.code)+' pinned sources',pretty(totals.code)+' 条固定版源码',url('radar.html','&pick=all&only=pinned'))
 fill('#countPrompt',pretty(totals.prompts)+' with prompt replies',pretty(totals.prompts)+' 例附作者提示词',replyLink())
 fill('#countRed',pretty(totals.notes)+' RedNote posts',pretty(totals.notes)+' 篇小红书',url('rednote.html'))
 showCards()
}
function currentCase(){return picks.find(c=>guideHash(c)===location.hash)}
function showCase(c){
 const actions=$('#caseActions')
 panel.dataset.slug=c.slug
 const img=$('#caseCover')
 img.src=guideImage(c)
 img.alt=L('Astra Studies illustration · ','本站导览插画 · ')+cardName(c)
 put('#caseName',...c.name)
 put('#caseHook',...c.hook)
 $('#caseAuthor').textContent=(c.note?'RedNote':'X')+' · '+authorName(c)
 $('#caseClose').setAttribute('aria-label',L('Close','关闭'))
 const info=$('#caseInfo')
 info.replaceChildren()
 const add=(title,text)=>{
  if(!text)return
  info.append(el('h3','',title),el('p','',text))
 }
 if(c.note){
  add(L('Find it on RedNote','小红书原题'),c.raw)
  add(L('Where to look','材料在哪里'),L(...(c.where||c.text)))
 }else if(c.text){
  const heading=c.thread?L('In the creator’s reply','作者回帖要点'):L('What to check','查看要点')
  add(heading,L(...c.text))
 }
 actions.replaceChildren(...caseLinks(c).map(v=>caseAction(v,'case-btn')))
 const primary=c.post?'original':'search'
 const direct=actions.querySelector('[data-action="'+primary+'"]')
 if(direct)actions.insertBefore(direct,actions.firstChild)
 const timestamp=c.read.slice(0,10)
 $('#caseMetrics').textContent=[timestamp,pretty(c.likes)+L(' likes',' 赞'),pretty(c.saves)+(c.post?L(' bookmarks',' 书签'):L(' saves',' 收藏')),pretty(c.replies)+L(c.post?' replies':' comments',c.post?' 回复':' 评论')].join(' · ')
 put('#caseCopy','Copy link','复制链接')
 put('#caseLabel','Astra Studies illustration','本站导览插画')
 const list=picks.filter(options[category][2])
 const cycle=list.includes(c)?list:picks
 const pos=cycle.indexOf(c)
 $('#casePosition').textContent=(pos+1)+' / '+cycle.length
 $('#casePrev').setAttribute('aria-label',L('Previous project','上一个作品'))
 $('#caseNext').setAttribute('aria-label',L('Next project','下一个作品'))
 const change=delta=>{
  const u=new URL(location.href);u.hash=guideHash(cycle[(pos+delta+cycle.length)%cycle.length])
  history.replaceState({},'',u)
  showCase(currentCase())
 }
 $('#casePrev').onclick=()=>change(-1);$('#caseNext').onclick=()=>change(1)
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
$('#caseCopy').onclick=async()=>{
 const link='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'+url('index.html',location.hash)
 try{await navigator.clipboard.writeText(link);put('#caseCopy','Link copied','已复制链接')}
 catch{window.prompt(L('Copy this link','复制链接'),link)}
}
$('#caseClose').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel)panel.close()}
panel.onclose=()=>{
 const c=currentCase()
 if(!c)return
 const u=new URL(location.href);u.hash='discover';history.replaceState({},'',u)
 const card=directory.querySelector('[data-slug="'+c.slug+'"] .illustration')
 if(card&&card.getBoundingClientRect().top>=0&&card.getBoundingClientRect().bottom<=innerHeight)card.focus({preventScroll:true})
 else if(card){card.scrollIntoView({block:'center'});card.focus({preventScroll:true})}
 else $('#discover').scrollIntoView()
}
