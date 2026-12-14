// Build a small GitHub-native route through the collection from each snapshot.
const fs=require('node:fs')
const db=require('../data/posts.json'),rows=db.rows
const site='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'
const entries=[
 ['2131508106660303136','play/line.html?case=1','Is the ball in or out?','这球压线了吗？','Call the bounce at 24 fps. Switch to 240 fps and compare the closest sample with the instant of contact. The original video remains unverified.','先在 24 帧下判断，再切换到 240 帧。比较最近一帧与精确触地的差异。原视频中的判罚尚未核实。'],
 ['2131676819099361417','play/pool.html?t=1.5&d=170','Where does the light in a swimming pool collect?','池底的光去了哪里？','Hide the mosaic. Reduce the depth to zero and watch the peak density approach the pool average. The study isolates refraction in a separate pool.','隐藏马赛克，把水深拉到零，观察最亮处的密度如何回到全池平均值。这个独立实验只研究折射聚光。'],
 ['2131841074440118479','compare.html?scene=drift','A dog disappears when playback stops','按下暂停就消失的狗','Remove motion contrast. Can you still find the animal if the two dot fields move together?','把内外点阵的动速差去掉，还能找到动物的位置吗？'],
 ['2131535183144996911','compare.html?scene=scroll','Stepping inside a painted river scene','走进长卷中的河岸','Move every ridge at the same speed. Which version still feels deep?','让远山和近山以相同速度移动，哪边仍有纵深感？'],
 ['2131513729556815971','compare.html?scene=phase','Following a performance note by note','跟着演奏逐音学习','Follow a single rhythm as the pendulums drift apart. What happens if all frequencies are identical?','追踪摆锤逐渐错开的节奏。把所有频率设为相同，节奏会怎样变化？'],
 ['2131961432640258138','play/echo.html?ref=1&m=0&s=16','What can you infer from a recording?','只凭录音能还原多少信息？','Guitar fingerings can be ambiguous. Start with a simpler sound. Raise the detector threshold and watch a missed bounce distort the estimated height.','一段吉他声可以有多种指法。换成条件明确的弹跳声，提高检测阈值，观察漏掉一次落地后估算高度会怎样变化。']
]
const escape=t=>String(t).replace(/[\n\r]+/g,' ').replace(/([\\`*_{}\[\]()<>#+!|~])/g,'\\$1')
const name=r=>'https://x.com/'+r.by+'/status/'+r.id
const metric=(r,k)=>r[k]==null?'—':(r.via[k]==='E'?'≈':'')+r[k].toLocaleString('en-US')
const n=x=>x.toLocaleString('en-US')
const hot=rows.filter(r=>r.hits.length)
const others=hot.filter(r=>!r.samples.W)
const covered=rows.filter(r=>r.saves!=null)
const count=k=>n(hot.filter(r=>r.hits.includes(k)).length)
for(const zh of [false,true]){
 const T=(a,b)=>zh?b:a,lang=T('en','zh'),other=T('picks.zh-CN.md','picks.md')
 const lines=[
  '# '+T('From X to a working experiment','从 X 热帖到能亲手验证的实验'),
  '['+T('简体中文','English')+']('+other+') · ['+T('Full index','完整索引')+']('+site+'radar.html?lang='+lang+') · ['+T('Sources and limits','来源与局限')+'](index.md)',
  T('Snapshot','本版快照')+' '+db.snapshot.slice(0,16).replace('T',' ')+' UTC',
  T('## Six things to try','## 先试这六个问题'),
  T('Each pair starts with a public post and leads to an original study that isolates one idea. The study does not recreate the author’s work or verify the generation process.','每条路线从一篇公开帖子出发，用独立的原创实验拆出一个可验证的问题。实验不能证明原作的生成过程。')
 ]
 for(const [id,path,en,cn,question,questionZh] of entries){
  const r=rows.find(r=>r.id===id)
  if(!r)continue
  lines.push('### '+T(en,cn),'[@'+escape(r.by)+']('+name(r)+') · '+metric(r,'saves')+T(' bookmarks',' 次收藏')+' · [**'+T('Try the experiment','打开实验')+' ↗**]('+site+path+'&lang='+lang+')',T(question,questionZh))
 }
 lines.push(T('## What the filters catch','## 这些筛选条件能找到什么'),
  T('This snapshot has '+n(rows.length)+' unique post IDs. '+count('likes')+' exceed 300 likes, '+count('saves')+' exceed 300 bookmarks and '+count('replies')+' exceed 100 replies. After overlap, '+n(hot.length)+' match at least one condition. Bookmarks are available for '+n(covered.length)+' posts.',
  '本版共收录 '+n(rows.length)+' 个去重帖子 ID。点赞超过 300 的有 '+count('likes')+' 条，收藏超过 300 的有 '+count('saves')+' 条，回复超过 100 的有 '+count('replies')+' 条。去重后共 '+n(hot.length)+' 条达标。能取得收藏数的共 '+n(covered.length)+' 条。'),
  T('Among the qualifying posts, '+n(others.length)+' IDs are absent from the [reference works file]','达标帖子中，有 '+n(others.length)+' 个 ID 没出现在[对照作品文件]')+'(https://github.com/fengyiqicoder/awesome-gpt-6.3-astra/blob/'+require('../data/sources.json').repos.W.sha+'/data/works.json)'+T('. This is an ID comparison. Several posts can describe the same project.','中。这里只比对帖子 ID，同一项目可能对应多条帖子。'),
  T('Counts are observations from different times. The details link shows field sources in the current index. A demo or code link may be unverified.','各项计数的取样时间可能不同。点「详情」可在索引中展开数据来源。外部体验或代码链接未逐一实测。'))
 const sections=[
  [T('Often saved, easy to miss','容易漏掉的高收藏帖'),r=>r.likes!=null&&r.likes<=300&&r.saves>300,'saves','pick=all&only=overlooked'],
  [T('Above all three thresholds','三项都达标'),r=>r.hits.length===3,'saves','pick=all&only=triple'],
  [T('Newly qualifying in the rechecked sample','复查后达标'),r=>r.crossed,'at','pick=all&only=crossed'],
  [T('Most bookmarked with a prompt file','附提示词文件的高收藏帖'),r=>r.promptLink,'saves','pick=all&only=prompt'],
  [T('Most bookmarked','高收藏'),r=>r.saves>300,'saves','pick=saves'],
  [T('Most replies','高回复'),r=>r.replies>100,'replies','pick=replies'],
  [T('Most liked','高点赞'),r=>r.likes>300,'likes','pick=likes'],
  [T('New demos under all three thresholds','新发布、暂无指标达标的体验链接'),r=>r.demo&&!r.hits.length&&Date.parse(db.snapshot)-Date.parse(r.at)<=86400000,'at','pick=new&only=demo']
 ]
 for(const [heading,include,sort,filter] of sections){
  const matches=rows.filter(include).sort((a,b)=>sort==='at'?b.at.localeCompare(a.at):b[sort]-a[sort]||b.at.localeCompare(a.at))
  if(!matches.length)continue
  const header=T('| Post | Likes | Saves | Replies | Links |','| 原帖 | 点赞 | 收藏 | 回复 | 入口 |')
  const table=[header,'|---|---:|---:|---:|---|']
  for(const r of matches.slice(0,10)){
   const text=r.title?.[+zh]||r.tags?.join(' · ')||'@'+r.by
   const links=['['+T('Details','详情')+']('+site+'radar.html?pick=all&lang='+lang+'&q='+r.id+')']
   if(r.promptLink)links.push('['+T('Prompt file','提示词文件')+']('+r.promptLink+')')
   if(r.demo)links.push('['+T('Demo','体验')+']('+r.demo+')')
   if(r.code)links.push('['+T('Code','源码')+']('+r.code+')')
   table.push('| ['+escape(text)+']('+name(r)+') | '+['likes','saves','replies'].map(k=>metric(r,k)).join(' | ')+' | '+links.join(' · ')+' |')
  }
  lines.push('## '+heading,table.join('\n'),'['+T('Browse related posts','继续浏览相关帖子')+' ↗]('+site+'radar.html?'+filter+'&sort='+sort+'&lang='+lang+')')
 }
 fs.writeFileSync(T('notes/picks.md','notes/picks.zh-CN.md'),lines.join('\n\n')+'\n')
}
