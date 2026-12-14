// Each directory entry points to one work. Creator replies, code revisions and
// counts come from the indexes, so the cards cannot drift as the indexes grow.
const fs=require('node:fs'),assert=require('node:assert/strict')
const draw=require('./feature-art.cjs')
const posts=require('../data/posts.json').rows
const notes=require('../data/rednote.json')
const entries=require('../src/featured.json')
const stories=new Map(require('../src/paths.json').flatMap(s=>s.steps.map(([id])=>[id,s.id])))
const tests=new Map(require('../src/checks.json').map(c=>[c.id,c.slug]))
const redOnly=new Map(notes.notes.map(n=>[n.id,n]))
const byPost=new Map(posts.map(p=>[p.id,p]))
const xURL=p=>'https://x.com/'+p.by+'/status/'+p.id
const slugs=new Set(),sources=new Set()
const count={
 x:posts.length,hot:posts.filter(p=>p.hits.length).length,notes:notes.notes.length,
 demos:posts.filter(p=>p.demo).length,code:posts.filter(p=>p.revision).length,
 prompts:posts.filter(p=>p.authorReply?.kind==='prompt').length,
 selected:entries.length,tracks:posts.filter(p=>p.authorReply).length
}
const cards=entries.map(item=>{
 const {slug,name,hook,note,post}=item
 assert(/^[a-z][a-z0-9-]*$/.test(slug)&&!slugs.has(slug),slug)
 assert(!!note!==!!post&&!sources.has(note||post))
 sources.add(note||post);slugs.add(slug)
 assert(name.length===3&&hook.length===2&&[...name,...hook].every(s=>s.trim().length>0))
 if(note){
  const n=redOnly.get(note)
  assert(n,slug)
  const project=n.project||{},x=n.x&&byPost.get(n.x)
  const isBrief=['body','body-reply','reply-text','reply-image','on-screen','followup','card'].includes(n.kind)
  return {slug,name,hook,note,by:n.author,likes:n.likes,saves:n.saves,replies:n.comments,read:n.read||notes.sampled.end,
   text:n.description,where:n.where,raw:n.title,brief:isBrief?'rednote':undefined,
   url:'https://www.xiaohongshu.com/search_result?keyword='+encodeURIComponent(n.title),
   source:project.repo&&'https://github.com/'+project.repo+'/tree/'+project.sha,
   demo:project.site||x?.demo||undefined,pair:n.pair,study:n.study,
   about:project.site&&!project.preview,exercise:n.exercise}
 }
 const p=byPost.get(post)
 assert(p,slug)
 const replies=[p.authorReply,...(p.additionalReplies||[])].filter(Boolean)
 const target=item.reply?replies.find(r=>r.url.endsWith('/'+item.reply)):p.authorReply
 assert(!item.reply||target,slug)
 const followup=item.followup&&byPost.get(item.followup)
 if(item.followup)assert(followup?.by===p.by&&followup.id!==post)
 const brief=followup?'followup':target?.kind==='prompt'?(item.prompt||'reply'):undefined
 if(item.prompt)assert(['reverse','summary'].includes(item.prompt)&&target.kind==='prompt')
 const text=target?.note||p.note
 return {slug,name,hook,post,by:p.by,likes:p.likes,saves:p.saves,replies:p.replies,read:p.samples[p.via.likes]?.at||p.at,
  url:xURL(p),demo:p.demo,source:p.revision?.url,brief,story:stories.get(post),test:tests.get(post),
  prompt:followup?xURL(followup):brief?target.url:undefined,
  thread:target?.url,threadKind:target?.kind,text,
  codeReply:replies.find(r=>r.kind==='source')?.url}
})
const languages=['en','zh','ja']
const src=(c,id)=>'assets/guide/'+c.slug+'-'+id+'.svg'
function build(){
 fs.mkdirSync('assets/guide',{recursive:true})
 for(const c of cards){
  fs.writeFileSync(src(c,'art'),draw(c,null))
  languages.forEach((id,i)=>fs.writeFileSync(src(c,id),draw(c,i)))
 }
}
module.exports={build,count,cards,src,draw}
