// Build a local, lazy search index. A query never goes into the script URL.
const fs = require('node:fs')
const {createHash} = require('node:crypto')
const posts = require('../data/posts.json')
const notes = require('../data/rednote.json')
const studies = require('./gallery.cjs')
const picks = require('./features.cjs').cards
const variations = require('../src/variations.json')
const storyByPost = new Map(require('../src/paths.json').flatMap(c=>c.steps.map(([id])=>[id,c.id])))
// Interleave the three sources in the first screen. The rest stay searchable.
const positions={x:0,red:0}
const ordered = new Map(picks.map(c=>{
 const n=c.note?positions.red++*5+2:Math.floor(positions.x/3)*5+[0,3,4][positions.x++%3]
 return [c.post || c.note,{...c,order:n}]
}))
const byId = new Map(posts.rows.map(p=>[p.id,p]))
const text = parts=>parts.flat(2).filter(Boolean).join(' ')
function postEntry(p) {
 const pick=ordered.get(p.id)
 const replies=[p.authorReply,...(p.additionalReplies||[])].filter(Boolean)
 const prompt=replies.find(a=>a.kind==='prompt')
 const source=p.revision?.url || p.code
 const brief=p.template || pick?.prompt || prompt?.url || p.promptLink
 return {
  id:p.id,by:p.by,type:'x',topic:p.topic,at:p.at,
  title:p.title,tags:p.tags,
  saves:p.saves,likes:p.likes,replies:p.replies,hot:p.hits.length||undefined,
  discussion:p.kind==='discussion'||undefined,
  demo:p.demo,group:p.demoSet?.items,source,pinned:!!p.revision||undefined,
  brief,kind:brief&&(p.template?'template':pick?.brief || (prompt?'reply':p.projectPrompt?'authorFile':'file')),
  replyIds:replies.length?replies.map(a=>a.url.split('/').at(-1)):undefined,
  order:pick?.order,art:pick?.slug,story:storyByPost.get(p.id),
  terms:text([pick?.name,pick?.hook,p.note,...replies.map(r=>r.note),
   ...(p.motion||[]).map(key=>variations[key]?.name)])||undefined
 }
}
function noteEntry(n){
 const pick=ordered.get(n.id),project=n.project
 const x=n.x&&byId.get(n.x)
 const brief=['body','body-reply','reply-text','reply-image','on-screen','followup','card'].includes(n.kind)
 const source=project?.repo&&'https://github.com/'+project.repo+'/tree/'+project.sha
 return {
  id:n.id,by:n.author,type:'red',title:n.topic,raw:n.title,read:n.read||notes.sampled.end,
  saves:n.saves,likes:n.likes,replies:n.comments,
  hot:[n.likes>300||n.rounded?.likes,n.saves>300||n.rounded?.saves,n.comments>100||n.rounded?.comments].filter(Boolean).length||undefined,
  rounded:n.rounded||undefined,
  source,pinned:!!source||undefined,demo:project?.preview?project.site:x?.demo,
  brief:brief||undefined,kind:brief?'note':undefined,
  order:pick?.order,art:pick?.slug,
  terms:text([n.description,n.where,pick?.name,pick?.hook,...(n.refs||[]).map(a=>a.label)])
 }
}
function compile(){
 const rows=[
  ...studies.map((c,i)=>({id:c.id,by:'Astra Studies',type:'local',title:c.name,terms:text([c.tag,c.line,c.check,c.prompt]),demo:c.page,source:'https://github.com/qiushi-dev/awesome-gpt-6.3-astra/blob/main/'+c.source,brief:true,kind:'study',order:i*5+1})),
  ...posts.rows.map(postEntry),
  ...notes.notes.map(noteEntry)
 ]
 return {snapshot:posts.snapshot,rows}
}
function data(){
 const literal=JSON.stringify(compile()).replaceAll('<','\\u003c').replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029')
 return 'window.astraCatalogue='+literal+';\n'
}
function build(){
 const js=data()
 fs.mkdirSync('assets',{recursive:true})
 fs.writeFileSync('assets/catalogue.js',js)
 return createHash('sha256').update(js).digest('hex').slice(0,12)
}
module.exports={build,data,compile}
