// One row per linked code path. A post can be a response or a re-share.
const fs=require('node:fs')
const {rows}=require('../data/posts.json')
const root='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=pinned'
const groups=new Map()
for(const r of rows.filter(r=>r.revision)){
 if(!groups.has(r.code))groups.set(r.code,[])
 groups.get(r.code).push(r)
}
const checks=[
 ['norio/tokyo-platform','A reflection that gives away the camera','水面会泄露镜头的位置吗？',
  'Switch to 2126 with **T**. Use **F** to compare reflections as a bright object slips out of frame. Does the water lose the reflection in only one mode?',
  '按 **T** 进入 2126 年，用 **F** 切换反射方式。移动视角让一处亮物滑出屏幕，观察哪种模式下倒影先消失。'],
 ['JimLiu/taohuayuan','One sentence across two visual styles','换画风时，旁白能接上吗？',
  'Start the narration. Mid-sentence, switch between two visual styles. Listen for a repeated or missing phrase and check the caption against the audio.',
  '开启朗读，在一句话的中间切换两种画风。听有没有漏字或重复，再比较字幕和声音是否仍然同步。'],
 ['StarKnightt/storm-run','A second camera on the same wave','同一片海，两种镜头',
  'Keep the steering still. Switch between the wheel and the chase camera with **C**. Track the lighthouse and the horizon through several waves. Which movements belong to the camera?',
  '保持航向不变，用 **C** 切换驾驶位和跟随镜头。连续观察几个浪头里灯塔与地平线的相对位置，分辨哪些运动来自镜头。'],
 ['lovisdotio/cloud-lab','Separate shape from illumination','分开观察云的形状与光照',
  'Hold the seed, camera and time fixed while changing the light. Compare the illuminated silhouette with a slice through the density field. Did the cloud shape change?',
  '固定种子、视角和时刻，只改光照。对照亮边和密度切片，判断是云形发生变化，还是阴影改变了视觉印象。']
]
const x=r=>'https://x.com/'+r.by+'/status/'+r.id
const reference=r=>r.revision.url.replace('/tree/','/blob/')+'/README.md'
const items=[...groups.values()].map(group=>group.sort((a,b)=>(b.saves??-1)-(a.saves??-1)))
items.sort((a,b)=>(b[0].saves??-1)-(a[0].saves??-1))
const list=[
 '# Repository snapshots · 作品版本索引',
 '[Browse posts ↗]('+root+'&lang=en) · [按帖子浏览 ↗]('+root+'&lang=zh) · [Method / 方法](index.md)',
 items.length+' distinct repository paths across '+items.flat().length+' posts. Links below pin the revision observed during collection. The linked version may differ from the post or the public demo. The questions are suggestions for your own tests.',
 '这里按仓库路径合并重复链接。固定版本对应核对时刻，可能与作者发帖时或线上演示的版本有差异。下面是根据项目说明设计的验证问题，实际效果有待读者和维护者检查。'
]
for(const [slug,en,zh,test,task] of checks){
 const group=groups.get('https://github.com/'+slug)
 const work=group?.find(r=>r.demo&&r.revision.readme)
 if(!work)continue
 list.push('## '+en+' · '+zh,
  '[Demo / 体验]('+work.demo+') · [X]('+x(work)+') · [README]('+reference(work)+') · [`'+work.revision.sha.slice(0,8)+'`]('+work.revision.url+')',
  test,task)
}
list.push('## By repository path · 按仓库路径查看',
 'Ordered by the largest observed bookmark count in each group. Counts are never added together. The README column links to a file retrieved at that revision. The HTML column records the last successful Pages response observed here. A dash means no matching reading.',
 '按每组帖子的最高收藏数排序，不累加转述的热度。README 一栏指向该版本成功读取的说明文件。HTML 一栏记录最近一次取到仓库所列 Pages 页面内容的时间。破折号表示没有对应记录。',
 ['| Path / 路径 | Post / 原帖 | Revision / 版本 | README | HTML · UTC |',
  '|---|---|---|---|---|',
  ...items.map(group=>{
    const r=group[0],rev=r.revision,live=group.find(item=>item.htmlAt)
    const points=group.map(item=>'[@'+item.by.replaceAll('_','\\_')+']('+x(item)+')').join(' · ')
    const slug=r.code.slice('https://github.com/'.length).replace(/\/tree\/(main|master)\//,'/')
    return '| [`'+slug+'`]('+r.code+') | '+points+' | [`'+rev.sha.slice(0,8)+'`]('+rev.url+') | '+
      (rev.readme?'[Read / 阅读]('+reference(r)+')':'—')+' | '+
      (live?'['+live.htmlAt.slice(0,16).replace('T',' ')+']('+live.demo+')':'—')+' |'
  })].join('\n'))
fs.writeFileSync('notes/repositories.md',list.join('\n\n')+'\n')
