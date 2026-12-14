// Only known gallery keys become links or image paths. Titles are plain text.
;(()=>{
 const $=id=>document.getElementById(id)
 const url=new URL(location.href)
 const online='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/'
 const repo='https://github.com/qiushi-dev/awesome-gpt-6.3-astra'
 const lookup=new Map(items.map(x=>[x.id,x]))
 const example=['scroll','phase','drift','candy']
 const maximum=12
 let zh=url.searchParams.has('lang')?url.searchParams.get('lang')==='zh':navigator.language.startsWith('zh')
 let editing=true,chosen=[],topic='*',name='',toast,notice=''
 const L=(a,b)=>zh?b:a,put=(id,en,cn)=>$(id).textContent=L(en,cn)
 const lang=()=>L('en','zh')
 const defaultTitle=()=>chosen.join('.')==='scroll.sand.phase.drift'?L('Four offline experiments','四个离线互动实验'):L('My Astra gallery','我的 Astra 作品集')
 const title=()=>name||defaultTitle()
 const itemName=x=>x.name[Number(zh)]
 const target=x=>x.page+'?lang='+lang()+(x.hash||'')
 const image=(x,label=false)=>x.type==='o'?'assets/gallery/'+x.id+(label?'-'+lang():'')+'.jpg':'assets/guide/'+x.id.slice(2)+'-'+(label?lang():'art')+'.svg'
 const node=(tag,css='',text='')=>{const e=document.createElement(tag);e.className=css;e.textContent=text;return e}
 const link=(label,href,css='')=>Object.assign(node('a',css,label),{href})
 const clean=t=>Array.from(String(t||'').replace(/[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim()).slice(0,52).join('')
 const norm=s=>s.normalize('NFKC').toLowerCase().trim()
 const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll('@','&#64;')
 const announce=s=>{clearTimeout(toast);$('status').textContent=s;toast=setTimeout(()=>$('status').textContent='',2400)}
 function read(){
  const [mode,query]=location.hash.slice(1,1200).split('?')
  const params=new URLSearchParams(query||'')
  const keys=params.has('p')?params.get('p').split('.').filter(Boolean):example
  chosen=[...new Set(keys.filter(id=>lookup.has(id)))].slice(0,maximum)
  editing=mode==='edit'||!chosen.length
  name=clean(params.get('t'))
  notice=chosen.length!==keys.length?L('Only known covers are shown.','只保留了能在本站找到的封面。'):''
 }
 function hash(edit=editing){
  const p=new URLSearchParams({p:chosen.join('.')})
  if(name)p.set('t',name)
  return '#'+(edit?'edit':'gallery')+'?'+p
 }
 function shared(){
  return online+'collection.html?lang='+lang()+hash(false)
 }
 function sync(){
  const link=new URL(location.href)
  link.search='?lang='+lang()
  link.hash=hash()
  try{history.replaceState(null,'',link)}catch{}
  $('manual').hidden=true
  document.title=title()+' · Astra Studies'
 }
 function cover(c,eager=false){
  const img=document.createElement('img')
  img.loading=eager?'eager':'lazy';img.decoding='async';img.src=image(c);img.alt=''
  return img
 }
 function focusItem(id,key){
  const el=Array.from($('wall').children).find(el=>el.dataset.id===id)
  const control=el?.querySelector('[data-shift="'+key+'"]:not(:disabled)')||el?.querySelector('button:not(:disabled)')||$('query')
  control.focus({preventScroll:true})
 }
 function change(id){
  if(chosen.includes(id))chosen=chosen.filter(n=>n!==id)
  else if(chosen.length<maximum)chosen.push(id)
  else return announce(L('Remove a cover to add another.','先移除一张，再加新封面。'))
  refresh()
 }
 function move(id,k){
  const prev=chosen.indexOf(id),next=prev+k
  if(prev<0||next<0||next>=chosen.length)return
  chosen.splice(prev,1);chosen.splice(next,0,id)
  refresh()
  focusItem(id,k)
 }
 function refresh(){
  sync()
  $('title').placeholder=defaultTitle()
  const wall=$('wall')
  wall.replaceChildren()
  if(!chosen.length){
   const empty=node('p','',L('Choose a cover below to begin.','从下面选一张封面，开始做自己的精选。'))
   empty.id='empty';wall.append(empty)
  }
  chosen.forEach((id,i)=>{
   const c=lookup.get(id),piece=node('article','piece')
   piece.dataset.id=id
   const a=link('',target(c),'cover'),h=node('h3')
   a.setAttribute('aria-label',itemName(c))
   a.append(cover(c,true),node('span','rank',String(i+1).padStart(2,'0')),node('span','open',c.type==='o'?'▶':'↗'))
   h.append(link(itemName(c),target(c)))
   piece.append(a,h,node('small','',c.by))
   if(editing){
    const row=node('div','move')
    for(const [key,label,word] of [[-1,'←',L('Move earlier','前移')],[1,'→',L('Move later','后移')],[0,'×',L('Remove','移除')]]){
     const b=node('button','',label)
     b.dataset.shift=key
     b.title=word;b.setAttribute('aria-label',word+' · '+itemName(c))
     b.disabled=(i+key<0||i+key>=chosen.length)
     b.onclick=()=>{
      if(key)move(id,key)
      else{change(id);focusItem(chosen[Math.min(i,chosen.length-1)],0)}
     }
     row.append(b)
    }
    piece.append(row)
   }else piece.append(node('p','',L(...c.hook)))
   wall.append(piece)
  })
  $('count').textContent=chosen.length+' / '+maximum
  $('mode').disabled=editing&&!chosen.length
  for(const id of ['copy','download','share','clear','poster'])$(id).disabled=!chosen.length
  for(const b of $('choices').children){
   if(!b.dataset.id)continue
   const picked=chosen.includes(b.dataset.id)
   b.setAttribute('aria-pressed',String(picked))
   b.disabled=!picked&&chosen.length>=maximum
   b.querySelector('.open').textContent=picked?'✓':'+'
  }
 }
 function list(){
  const needle=norm($('query').value)
  const shown=items.filter(c=>(topic==='*'||c.type===topic)&&norm([...c.name,c.by,...c.hook].join(' ')).includes(needle))
  for(const button of $('filters').children)button.setAttribute('aria-pressed',String(button.value===topic))
  $('total').textContent=shown.length+L(' covers',' 张封面')
  $('choices').replaceChildren(...shown.map(c=>{
   const b=node('button','candidate'),a=node('span','cover')
   b.dataset.id=c.id
   b.setAttribute('aria-label',itemName(c)+' · '+c.by)
   const picked=chosen.includes(c.id)
   b.disabled=!picked&&chosen.length>=maximum
   b.setAttribute('aria-pressed',String(picked))
   a.append(cover(c),node('span','open',picked?'✓':'+'))
   b.append(a,node('strong','',itemName(c)),node('small','',c.by))
   b.onclick=()=>change(c.id)
   return b
  }))
  if(!shown.length){
   const empty=node('p','',L('No matches. Try another title or author.','没找到匹配项，换个标题或作者试试。'))
   empty.id='none';$('choices').append(empty)
  }
 }
 function screen(){
  document.documentElement.lang=L('en','zh-CN')
  $('home').href='index.html?lang='+lang()
  put('lang','中文','English');$('lang').lang=L('zh-CN','en')
  put('label',editing?'Curate a collection':'Selected works · Astra Studies',editing?'自选作品集':'精选作品 · Astra Studies')
  $('name').textContent=title()
  $('title').value=name
  $('title').setAttribute('aria-label',L('Gallery title','作品集标题'))
  $('name').hidden=editing
  for(const id of ['titleInput','tray','editor'])$(id).hidden=!editing
  put('mode',editing?'Preview':'Remix',editing?'预览':'改成我的')
  put('share','Copy link','复制分享链接')
  put('goPublish','Export ↓','导出 ↓')
  put('poster','Poster','海报')
  put('sheetHeader','Share your selection','分享你的精选')
  put('sheetSave','Save PNG','保存 PNG')
  put('sheetCopy','Copy link','复制链接')
  put('sheetSend','Share link…','分享链接…')
  put('sheetWeb','Open on the website →','到网页版生成海报 →')
  $('sheetLink').setAttribute('aria-label',L('Share URL','分享链接'))
  $('sheetClose').setAttribute('aria-label',L('Close','关闭'))
  const more=link(L('Search all posts ↗','全站搜索 ↗'),'index.html?lang='+lang()+'#find')
  $('lead').replaceChildren(notice+' '+(editing?
   L('Choose up to 12 covers. Use the arrows to set the order. ','最多选 12 张封面，用箭头调整顺序。'):
   L('Open a cover to play or inspect the source. ','点开封面，试玩或查看出处。')),more)
  put('hint','Selected · changes stay in the link','已选 · 修改保存在链接里')
  put('example','Use example','用示例')
  put('clear','Clear','清空')
  put('chooseTitle','Pick your covers','选取封面')
  $('query').placeholder=L('Search by project or creator','搜索作品或作者')
  $('query').setAttribute('aria-label',$('query').placeholder)
  $('filters').setAttribute('aria-label',L('Source','来源'))
  $('filters').replaceChildren(...[['*','All','全部'],['o','Originals','本站原创'],['x','X','X'],['r','RedNote','小红书']].map(([type,en,cn])=>{
   const b=node('button','',L(en,cn));b.value=type
   b.onclick=()=>{topic=type;list()};return b
  }))
  put('repoTitle','Publish on GitHub','放进你的 GitHub')
  put('about','The generated Markdown includes your covers, credits and links. You can use it in a fork or in your own repository.','生成的 Markdown 自带封面、作者和链接。可以保存在本仓库的 Fork 里，也可以用在你已有的项目。')
  put('copy','Copy Markdown','复制 Markdown')
  put('download','Save MY-GALLERY.md','下载 MY-GALLERY.md')
  put('fork','Fork on GitHub ↗','前往 GitHub Fork ↗')
  $('steps').replaceChildren(...[
   L('Copy the Markdown or download MY-GALLERY.md.','复制 Markdown，或下载 MY-GALLERY.md。'),
   L('Create a fork. Open your copy and choose Add file → Create new file. Name it MY-GALLERY.md and paste the text.','在 GitHub 创建 Fork。到自己的仓库里点 Add file → Create new file，新建 MY-GALLERY.md，粘贴内容。'),
   L('Use Preview to check the covers, then commit the new file. Your existing README stays intact.','在 Preview 里检查封面，再提交新文件。原来的 README 会保留。')
  ].map(s=>node('li','',s)))
  put('privacy','A shared link contains the title and public cover IDs. Leave private details out of the title.','分享链接含标题和公开的封面编号。请勿在标题里写隐私信息。')
  put('credit','Guide illustrations by Astra Studies. Linked works belong to their creators.','导览插图由本站绘制。外链作品归各自创作者所有。')
  $('footerLink').href=repo
  put('footerLink','☆ Star Astra Studies on GitHub','☆ 在 GitHub 收藏 Astra Studies')
  if(editing)list()
  refresh()
 }
 function markdown(){
  const rows=[]
  const short=s=>safe(s).replaceAll('[','&#91;').replaceAll(']','&#93;')
  rows.push('<h1 align="center">'+safe(title())+'</h1>')
  rows.push('<p align="center"><a href="'+safe(shared())+'">'+L('Open the gallery','打开作品集')+'</a> · <a href="'+repo+'">Astra Studies</a></p>')
  const selected=chosen.map(k=>lookup.get(k))
  for(let start=0;start<selected.length;start+=4){
   const group=selected.slice(start,start+4)
   const links=group.map(c=>{
    const img='https://raw.githubusercontent.com/qiushi-dev/awesome-gpt-6.3-astra/main/'+image(c,true)
    const alt=safe(itemName(c)+' · '+c.by)
    return '<a href="'+online+target(c)+'"><picture><source media="(max-width: 740px)" srcset="'+img+'" width="48%"><img src="'+img+'" width="24%" alt="'+alt+'"></picture></a>'
   })
   rows.push('<p align="center">\n'+links.join(' ')+'\n</p>')
  }
  rows.push(selected.map(c=>'- ['+short(itemName(c))+']('+online+target(c)+') · '+short(c.by)).join('\n'))
  rows.push(L('Guide illustrations by Astra Studies. Linked works belong to their respective creators.','导览插图由 Astra Studies 绘制。外链作品归各自创作者所有。'))
  return rows.join('\n\n')+'\n'
 }
 async function copy(s,ok){
  try{await navigator.clipboard.writeText(s);announce(ok)}
  catch{
   $('manual').value=s;$('manual').hidden=false;$('manual').focus();$('manual').select()
   announce(L('Text selected. Copy it now.','已选中文字，可直接复制。'))
  }
 }
 const sheet=$('sheet'),art=$('sheetArt')
 let generation=0
 function release(){
  generation++
  $('sheetSave').removeAttribute('href')
  for(const id of ['sheetLink','sheetSave','sheetArt','sheetWeb','sheetSend'])$(id).hidden=true
  $('sheetSaved').textContent=''
 }
 sheet.onclose=release
 // Show the canvas immediately. Encode it only when the visitor saves a copy.
 // This also avoids relying on idle time for hidden-canvas PNG encoding.
 $('sheetSave').onclick=e=>{
  try{
   const url=art.toDataURL('image/png')
   if(!url.startsWith('data:image/png;base64,'))throw Error('PNG unavailable')
   $('sheetSave').href=url
  }catch{
   e.preventDefault()
   put('sheetSaved','PNG unavailable. Copy the link instead.','当前无法保存图片，可以复制链接。')
  }
 }
 sheet.onclick=e=>{if(e.target===sheet)sheet.close()}
 $('sheetClose').onclick=()=>sheet.close()
 $('sheetCopy').onclick=async()=>{
  try{
   await navigator.clipboard.writeText(shared())
   put('sheetSaved','Link copied','已复制链接')
  }catch{
   $('sheetLink').hidden=false;$('sheetLink').value=shared();$('sheetLink').select()
   put('sheetSaved','Select and copy the link','长按以复制链接')
  }
 }
 $('sheetSend').onclick=async()=>{
  try{await navigator.share({title:title(),url:shared()})}
  catch(e){if(e.name!=='AbortError')$('sheetCopy').click()}
 }
 $('poster').onclick=async()=>{
  release()
  const key=generation
  put('sheetNotice','Preparing cover…','正在排版…')
  $('sheetSend').hidden=typeof navigator.share!=='function'
  sheet.showModal()
  const entries=Array.from($('wall').children).map(node=>{
   const item=lookup.get(node.dataset.id)
   return {name:itemName(item),by:item.by,local:item.type==='o',img:node.querySelector('img')}
  })
  try{
   await Promise.all(entries.map(entry=>entry.img.decode()))
   await document.fonts.ready
   if(key!==generation||!sheet.open)return
   coverSheet(art,entries,title(),zh)
   // Fail early for a canvas that the browser cannot safely export (e.g. file://).
   art.getContext('2d').getImageData(0,0,1,1)
   art.setAttribute('aria-label',title()+' · '+entries.map(e=>e.name+' '+e.by).join(' · '))
   $('sheetSave').href='#save-poster'
   art.hidden=$('sheetSave').hidden=false
   $('sheetNotice').textContent=L('Save the poster and copy the link.','保存海报，配上链接一起分享。')+
    (entries.every(e=>e.local)?'':L(' Guide artwork is illustrated by Astra Studies.','社区作品封面为 Astra Studies 绘制的导览插画。'))
  }catch{
   if(key!==generation||!sheet.open)return
   put('sheetNotice','This browser cannot export the image. The gallery link still works.','当前浏览器不能导出图片，仍可复制作品集链接。')
   if(location.protocol==='file:'){
    $('sheetWeb').href=shared();$('sheetWeb').hidden=false
   }
  }
 }
 $('goPublish').onclick=e=>{e.preventDefault();$('publishing').scrollIntoView({block:'start'});$('copy').focus({preventScroll:true})}
 $('lang').onclick=()=>{zh=!zh;screen()}
 $('title').oninput=()=>{name=clean($('title').value);sync()}
 $('query').oninput=list
 $('mode').onclick=()=>{editing=!editing;screen();window.scrollTo(0,0)}
 $('example').onclick=()=>{chosen=[...example];refresh()}
 $('clear').onclick=()=>{chosen=[];refresh()}
 $('share').onclick=()=>copy(shared(),L('Gallery link copied','已复制作品集链接'))
 $('copy').onclick=()=>copy(markdown(),L('Markdown copied','已复制 Markdown'))
 $('download').onclick=()=>{
  const file=new Blob([markdown()],{type:'text/markdown;charset=utf-8'})
  const a=link('',URL.createObjectURL(file))
  a.download='MY-GALLERY.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 window.onhashchange=()=>{sheet.close();read();screen()}
 read();screen()
})()
