// Deep links for each original exercise with the size of its inspiration pool.
const fs=require('node:fs')
const prompts=require('../src/variations.json')
const {rows}=require('../data/posts.json')
for(const zh of [false,true]){
 const T=(en,cn)=>zh?cn:en
 const root='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang='+T('en','zh')+'&pick=all&only=prompt&sort=saves&topic=motion-'
 const lines=[
  '# '+T('Eleven motion exercises','十一道动效练习'),
  '['+T('简体中文','English')+']('+T('practice.zh-CN.md','practice.md')+') · ['+T('Gallery','作品页')+'](../'+T('README.md','README.zh-CN.md')+')',
  T('Pick a brief and tap **Copy brief**. It includes an observable check. Make a version, then change one thing and compare. The posts below a brief are community examples sharing a topic tag. They were made independently and can have other prompts. An example may appear in multiple categories.','选一道题，点「复制练习」。每道题都附有可以直接观察的验证方法。先做一版，再只改一个条件，对照结果。下面的帖子来自社区，按主题标签关联，与练习使用的提示词不同。一条帖子可能出现在多个分类中。'),
  T('Try the hourglass first. Keep the number of grains fixed and flip it twice. A convincing animation can still lose particles at the neck.','建议先试沙漏。固定粒子总数，连续翻转两次。画面即使看起来流畅，也可能在沙漏颈部悄悄丢失粒子。'),
  T('| Copy a brief | A check to try | Related posts |','| 打开练习 | 动手验证 | 相关帖子 |'),
  '|---|---|---:|'
 ]
 for(const [key,task] of Object.entries(prompts)){
  const n=rows.filter(r=>r.promptLink&&r.motion.includes(key)).length
  lines.push('| ['+T(...task.name)+' ↗]('+root+key+') | '+T(...task.check)+' | '+n+' |')
 }
 const head=lines.slice(0,4).join('\n\n')+' ['+T('Play Starfall · press Play to follow both flips','试试星砂漏 · 点击播放，观察两次翻转')+'](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/sand.html?lang='+T('en','zh')+'&t=168&f=185,334)'
 const table=lines.slice(4).join('\n')
 fs.writeFileSync(T('notes/practice.md','notes/practice.zh-CN.md'),head+'\n\n'+table+'\n\n['+T('Editable bilingual briefs','可编辑的中英双语题面')+'](../src/variations.json) · ['+T('How the posts were selected','收录口径')+'](index.md)\n')
}
