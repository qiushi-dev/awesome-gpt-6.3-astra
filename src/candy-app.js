// The guarantee belongs to a drawing rule. The example is just one hand.
;(()=>{
 const $=id=>document.getElementById(id)
 const cm=candyMath,tray=candyTray($('candies')),slots=tray.slots
 const source=new URL(location.href),q=source.searchParams
 let zh=q.get('lang')==='zh'||(!q.has('lang')&&navigator.language.startsWith('zh'))
 const t=(en,cn)=>zh?cn:en
 const text=(id,en,cn)=>$(id).textContent=t(en,cn)
 const number=v=>v.toLocaleString('en-US')
 const pressed=(el,value)=>el.setAttribute('aria-pressed',String(value))
 const clamp=(v,max)=>Math.max(0,Math.min(v,max))
 const readIndex=(key,max,fallback)=>/^\d{1,12}$/.test(q.get(key))?clamp(Number(q.get(key)),max):fallback
 const validPick=/^[0-9a-z]{1,9}$/.test(q.get('pick')||'')?parseInt(q.get('pick'),36):-1
 const first=()=>({r:9,s:11,n:28})
 const plan={r:readIndex('r',24,9),s:readIndex('s',17,11),n:readIndex('n',41,28)}
 let blind=q.has('n'),index=readIndex('i',201600,0),manual=validPick>=0&&validPick<2**41?
    slots.map((_,i)=>Math.floor(validPick/2**i)%2===1):null
 let shown=[],next,resetCopy,hand,totals
 const labels=()=>t(['Apple','Peach','Melon'],['苹果','桃子','西瓜'])
 const shapes=()=>t(['Rounds','Stars','All shapes'],['圆形','星形','任意形状'])
 const formatSplit=(r,s)=>t(r+' round'+(r===1?'':'s')+' + '+s+' star'+(s===1?'':'s'),r+' 颗圆形 + '+s+' 颗星形')
 const flavours=bin=>t(labels()[bin%3]+' '+(bin<3?'round':'star'),shapes()[bin<3?0:1]+labels()[bin%3]+'糖')
 const cells=cm.stock.map(()=>document.createElement('td'))
 const roving=i=>buttons.forEach((b,j)=>b.tabIndex=+(i===j)-1)
 const buttons=slots.map(({x,y,r,bin},i)=>{
  const b=document.createElement('button')
  b.className='spot'
  Object.assign(b.style,{left:x/14.4+'%',top:y/10.32+'%',width:2*r/14.4+'%',height:2*r/10.32+'%'})
  b.addEventListener('focus',()=>roving(i))
  b.onclick=()=>{
   manual=shown.slice()
   manual[i]=!manual[i]
   index=0
   render()
  }
  b.onkeydown=e=>{
   const direction={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
   if(!direction)return
   e.preventDefault()
   const [dx,dy]=direction
   let best=Infinity,to=i
   slots.forEach((slot,j)=>{
    const u=slot.x-x,v=slot.y-y
    const dot=u*dx+v*dy,distance=u*u+v*v
    if(dot>0&&dot*dot>=distance*.5&&distance<best){best=distance;to=j}
   })
   buttons[to].focus({preventScroll:true})
  }
  $('slots').appendChild(b)
  return b
 })
 roving(0)
 const bounds=cm.zones.map(({r,s})=>{
  const b=document.createElement('button')
  b.append(document.createElement('span'),document.createElement('strong'))
  b.onclick=()=>go({r,s},true)
  $('bounds').append(b)
  return b
 })
 const choices=[...cm.frontier.map(([r,s])=>({r,s})),{n:cm.blind}].map(item=>{
  const b=document.createElement('button')
  b.onclick=()=>go(item,true)
  $('choices').append(b)
  return {item,b}
 })
 const shapeRows=[0,1].map(i=>{
  const row=document.createElement('tr'),name=document.createElement('th')
  name.scope='row'
  row.append(name,...cells.slice(i*3,i*3+3))
  $('inventory').append(row)
  return name
 })
 const controls=Array.from(document.querySelectorAll('.control')).map(c=>{
  const key=c.dataset.k,input=$(key),out=c.querySelector('output'),max=Number(input.max)
  const edits=Array.from(c.querySelectorAll('button'))
  const change=v=>{plan[key]=clamp(v,max);reset()}
  input.oninput=()=>change(input.valueAsNumber)
  edits.forEach(b=>b.onclick=()=>change(plan[key]+Number(b.dataset.add)))
  return {c,key,input,out,max,edits}
 })
 function language(){
  document.documentElement.lang=t('en','zh-CN')
  text('title','The Candy Box','糖果盲盒')
  document.title=$('title').textContent+' · Astra Studies'
  text('tag','Combinatorics · 41 sweets','组合数学 · 41 颗糖')
  text('question','You need one apple and one peach, in different shapes. How many sweets must you take to be certain?','要凑齐一颗苹果糖和一颗桃子糖，而且形状不同。最少要拿几颗，才能保证凑成一对？')
  text('lang','简体中文','English')
  $('lang').lang=t('zh-CN','en')
  $('home').href=(location.pathname.includes('/play/')?'../':'https://qiushi-dev.github.io/awesome-gpt-6.3-astra/')+'index.html?lang='+t('en','zh')
  $('origin').href=(location.protocol==='file:'?'https://qiushi-dev.github.io/awesome-gpt-6.3-astra/':'../')+'rednote.html?lang='+t('en','zh')+'&note=6b1cd04e000000002501f8d7'
  text('origin','Read the original puzzle ↗','查看原题出处 ↗')
  text('note','An independent study inspired by a puzzle shared by 无问硅基行 on RedNote.','题目线索来自小红书作者无问硅基行。本页独立绘制、编程与验算。')
  for(const id of ['save','saveFoot']){
   text(id,'Save HTML','下载网页')
   $(id).href=location.href.split(/[?#]/)[0]
   $(id).download='candy.html'
  }
  text('legendLabel','In your hand / in the box','手上有几颗 / 整盒有几颗')
  text('headShape','Shape','形状')
  document.querySelectorAll('th.fruit').forEach((el,i)=>el.textContent=labels()[i])
  shapeRows.forEach((el,i)=>el.textContent=shapes()[i])
  $('slots').setAttribute('aria-label',t('Your hand. Move with arrow keys, toggle with Space.','手中的糖。用方向键移动，按空格选取或放回。'))
  buttons.forEach((b,i)=>{
   const {bin,index}=slots[i]
   const label=flavours(bin)+' · '+(index+1)+' / '+cm.stock[bin]
   b.setAttribute('aria-label',label)
   b.title=label
  })
  document.querySelector('.mode').setAttribute('aria-label',t('Drawing rule','抽取规则'))
  text('shape','Choose by shape','能摸出形状')
  text('blind','Draw blind','完全盲取')
  text('again','Next hand','换一把')
  text('all','Take all','看整盒')
  controls.forEach(({c,edits},i)=>{
   c.querySelector('label').textContent=shapes()[i]
   edits.forEach((b,j)=>b.setAttribute('aria-label',t((j?'Add':'Remove')+' one · '+shapes()[i],(j?'多拿':'少拿')+'一颗'+shapes()[i]+'的糖')))
  })
  text('reset','Reset','重置')
  text('proofLink','See the proof ↓','看推导 ↓')
  text('mapLabel','All 450 splits','全部 450 种取法')
  text('riskKey','Can fail','可能失败')
  text('safeKey','Always works','一定成功')
  text('mapTitle','Where does luck end?','从哪一格开始稳拿？')
  text('ruleTitle','Four ways to miss','为什么凑不成一对？')
  text('frontier','The three circled splits work even in the worst case. Take one fewer of either shape and each can fail. The cheapest is 9 + 12, just 21 sweets.','圈出的三种搭配在最坏情况下也能成功。每种搭配里，任意一种形状少拿一颗都可能失败。其中最省的是 9 圆加 12 星，共 21 颗。')
  text('reason','The pair can be a round apple with a peach star or a round peach with an apple star. Block both routes by leaving out one kind from each pair. Take everything else and you get these four hands. Try one.','圆苹果配星桃，或者圆桃配星苹果。要让两种搭配都失败，就得从每一对里各缺一种。把剩下的糖全部拿走，就得到下面四把。点一把看看。')
  const omit=t(['No apple or peach rounds','No apples of either shape','No peaches of either shape','No apple or peach stars'],
               ['圆形里没有苹果和桃子','两种形状都没有苹果','两种形状都没有桃子','星形里没有苹果和桃子'])
  bounds.forEach((b,i)=>{
   const {r,s,n}=cm.zones[i]
   b.firstChild.textContent=omit[i]
   b.lastChild.textContent=r+' + '+s+' = '+n+' ↗'
  })
  choices.forEach(({item,b})=>b.textContent=item.n?t('Blind · 29','盲取 29 颗'):item.r+' + '+item.s)
  text('blindBound','Any losing split fits inside one of these four limits. The largest losing hand has all 24 rounds and the 4 melon stars. Draw 29 blindly and you must have a pair.','每个失败的取法都在这四种上限以内。最满的一把有 24 颗圆形和 4 颗星形西瓜糖。完全盲取时，第 29 颗才能保证成功。')
  text('back','↑ Back to the box','↑ 回到糖盒')
  text('csv','Save counts · CSV','导出计数 · CSV')
  $('map').setAttribute('aria-label',t('Horizontal axis rounds, vertical axis stars. Choose a split by tapping or using the arrow keys.','横轴为圆形数，纵轴为星形数。点选格子或用方向键选择。'))
 }
 function reset(){manual=null;index=0;render()}
 function go(target,scroll=false){
  Object.assign(plan,target)
  blind=target.n!==undefined
  reset()
  if(scroll)$('game').scrollIntoView({block:'start'})
 }
 function state(){
  const params=new URLSearchParams({lang:t('en','zh')})
  for(const k of blind?['n']:['r','s'])params.set(k,plan[k])
  if(manual)params.set('pick',manual.reduce((sum,on,i)=>sum+Number(on)*2**i,0).toString(36))
  else if(index)params.set('i',index)
  return '?'+params.toString()
 }
 $('lang').onclick=()=>{zh=!zh;language();render(false)}
 $('reset').onclick=()=>{Object.assign(plan,first());reset()}
 $('shape').onclick=()=>{if(blind){blind=false;reset()}}
 $('blind').onclick=()=>{if(!blind){blind=true;reset()}}
 $('nextPlan').onclick=()=>go(next)
 $('again').onclick=()=>{index=manual?0:index+1;manual=null;render()}
 $('all').onclick=()=>go(blind?{n:41}:{r:24,s:17})
 function copyName(){text('copy','Copy this hand','复制这把')}
 $('copy').onclick=async()=>{
  const url='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/candy.html'+state()
  try{
   await navigator.clipboard.writeText(url)
   text('copy','Copied','已复制')
   clearTimeout(resetCopy)
   resetCopy=setTimeout(copyName,1800)
  }catch{
   window.prompt(t('Copy the link to this hand','复制这把糖的链接'),url)
  }
 }
 function suggest(won){
  const {r,s,n}=plan
  if(blind){
   const target=won?cm.blind-1:cm.blind
   next={n:target}
   text('nextPlan',won?'See how 28 can fail':'Try 29 to be certain',won?'退回 28 颗，看哪一把会失败':'试试 29 颗，保证成功')
   return
  }
  const dist=pair=>Math.abs(pair.r-r)+Math.abs(pair.s-s)
  const candidates=won?cm.zones.map(z=>({r:Math.min(z.r,r),s:Math.min(z.s,s)})):
   cm.frontier.map(([a,b])=>({r:Math.max(r,a),s:Math.max(s,b)}))
  next=candidates.sort((a,b)=>dist(a)-dist(b))[0]
  const change=(x,i)=>t(x+' '+(i?'star':'round')+(x===1?'':'s'),x+' 颗'+shapes()[i])
  const how=[Math.abs(next.r-r),Math.abs(next.s-s)].map((x,i)=>x?change(x,i):'').filter(Boolean).join(t(' and ','和'))
  text('nextPlan',won?'Remove '+how+' to see a miss':'Add '+how+' to be certain',
      won?'少拿 '+how+'，看反例':'再拿 '+how+'，保证成功')
 }
 function render(animate=true){
  let v,pair
  if(manual){
   v=Array(6).fill(0)
   slots.forEach(({bin},i)=>{if(manual[i])v[bin]++})
   if(blind)plan.n=cm.count(v)
   else{plan.r=cm.count(v.slice(0,3));plan.s=cm.count(v.slice(3))}
   pair=v[0]&&v[4]?[0,4]:v[1]&&v[3]?[1,3]:null
  }
  const {r,s,n}=plan,args=blind?[n,undefined]:[r,s]
  totals=cm.read(...args)
  const won=totals.miss===0
  hand=cm.example(...args,index)
  index=hand.current
  if(!manual){v=hand.v;pair=hand.pair}
  shown=manual||slots.map(slot=>slot.index<v[slot.bin])
  tray.render(v,pair,shown,animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
  buttons.forEach((b,i)=>pressed(b,shown[i]))
  cells.forEach((cell,i)=>{
   const small=document.createElement('small')
   small.textContent=' / '+cm.stock[i]
   cell.replaceChildren(String(v[i]),small)
  })
  copyName()
  pressed($('blind'),blind);pressed($('shape'),!blind)
  if(blind)text('modeHelp','You can only pick a total. Every shape and flavour is hidden until you open your hand.','你只能决定总数。松开手之前，形状和口味都不知道。')
  else text('modeHelp','Feel for rounds and stars. You can choose how many of each to take. Flavours stay hidden.','摸得出圆形和星形，可以分别决定拿几颗。口味要拿出来才知道。')
  $('taken').textContent=blind?n:r+s
  $('result').classList.toggle('guarantee',won)
  if(won)text('result','Guaranteed','一定成功')
  else text('result','Can still fail','仍可能失败')
  if(pair){
   const withPair=pair.map(flavours).join(t(' + ','配'))
   text('verdict',withPair+'. '+(won?'Every possible hand works.':'This hand works, but another can miss.'),
      withPair+'。'+(won?'怎么拿都至少有一对。':'这把凑齐了，换一把却可能失败。'))
  }else if(!v[0]&&!v[3]&&!v[1]&&!v[4])text('verdict','No apples or peaches in this hand.','这把里既没有苹果糖，也没有桃子糖。')
  else if(!v[0]&&!v[3])text('verdict','Not one apple in this hand. You still need an apple to make a pair.','这把没有苹果糖，换成哪种形状的桃子糖都配不上。')
  else if(!v[1]&&!v[4])text('verdict','Not one peach in this hand. You still need a peach to make a pair.','这把没有桃子糖，圆形和星形的苹果糖都缺个搭档。')
  else if(!v[0]&&!v[1])text('verdict','The apples and peaches are all stars. You need different shapes.','这把的苹果糖和桃子糖都是星形，凑不出两种形状。')
  else text('verdict','The apples and peaches are all round. You need different shapes.','这把的苹果糖和桃子糖都是圆形，凑不出两种形状。')
  if(manual)text('sampleType','Your hand','你选的一把')
  else if(won)text('sampleType','A match','成功的一把')
  else text('sampleType','A miss','一把反例')
  $('sampleCount').textContent=manual?formatSplit(cm.count(v.slice(0,3)),cm.count(v.slice(3))):(index+1)+' / '+number(hand.size)
  $('again').disabled=!manual&&hand.size===1
  if(manual)text('again',won?'See a hand':'See a miss',won?'看示例':'看反例')
  else text('again','Next hand','换一把')
  text('hint','Bright sweets are in your hand. Tap any sweet to take it or put it back. A gold ring marks a pair.','亮起的是手中的糖。点一颗就能拿起或放回，金圈标出一对。')
  controls.forEach(({c,key,input,out,max,edits})=>{
   c.hidden=(key==='n')!==blind
   input.value=plan[key]
   const small=document.createElement('span')
   small.textContent=' / '+max
   out.replaceChildren(String(plan[key]),small)
   edits[0].disabled=plan[key]===0
   edits[1].disabled=plan[key]===max
  })
  suggest(won)
  const {ways,miss,losers,variants}=totals
  $('fraction').textContent=number(miss)+' / '+number(ways)
  text('fractionNote','Losing hands / all hands, counting each sweet separately. The examples group hands with the same flavour and shape counts.','失败的拿法 / 全部拿法。每颗糖单独计数。上面的示例会把形状和口味数量相同的拿法合在一起。')
  choices.forEach(({item,b})=>pressed(b,blind?item.n===n:item.r===r&&item.s===s))
  drawMap()
  const intro=blind?t('The outline follows every split that adds up to '+n+'. ','描边处是总数为 '+n+' 的所有搭配。'):formatSplit(r,s)+t('. ','。')
  $('split').textContent=intro+t('Tap a square or use the arrow keys to try another split.','点格子或用方向键试试其他搭配。')
  text('detail','Of '+number(variants)+' distinct combinations here, '+number(losers)+' can miss. Picking one of seven round apples counts seven ways. Picking all seven counts once. There are 201,600 combinations across the map.',
       '这里有 '+number(variants)+' 种数量组合，其中 '+number(losers)+' 种会失败。7 颗圆苹果里挑 1 颗有 7 种拿法，全拿却只有 1 种。整张图共检查了 201,600 种数量组合。')
  try{history.replaceState(null,'',state()+location.hash)}catch{}
 }
 const map=$('map'),ctx=map.getContext('2d'),step=37.5,left=90,baseline=700
 function drawMap(){
  const small=innerWidth<=480
  ctx.clearRect(0,0,1040,780)
  ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle'
  const label=(str,x,y,size=24)=>{
   ctx.font='500 '+size+'px -apple-system, sans-serif'
   ctx.fillStyle='#27453e';ctx.fillText(str,x,y)
  }
  const {r:rr,s:ss,n}=plan
  for(let s=0;s<=17;s++){
   for(let r=0;r<=24;r++){
    const x=left+r*step,y=baseline-s*step,win=!cm.read(r,s).miss
    const focus=blind?r+s===n:r===rr&&s===ss
    ctx.fillStyle=win?'#188674':'#e4b09c'
    ctx.beginPath();ctx.roundRect(x-16.8,y-16.8,33.6,33.6,5);ctx.fill()
    if(focus){
     ctx.strokeStyle='#102831';ctx.lineWidth=5;ctx.stroke()
     ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fillStyle=win?'white':'#542032';ctx.fill()
    }
    if(cm.frontier.some(([a,b])=>a===r&&b===s)){
     ctx.strokeStyle='#fff6cc';ctx.lineWidth=3.5
     ctx.beginPath();ctx.arc(x,y,11,0,Math.PI*2);ctx.stroke()
    }
    if(r===0&&((small?s%4===0&&s<16:s%2===0)||s===17))label(s,x-50,y,small?36:26)
    if(s===0&&r%(small?4:2)===0)label(r,x,y+45,small?36:26)
   }
  }
  label(shapes()[1]+' ↑',left,21,small?36:26)
  label(shapes()[0]+' →',923,21,small?36:26)
 }
 let hold=null
 function point(e){
  const box=map.getBoundingClientRect()
  const r=clamp(Math.round(((e.clientX-box.left)*1040/box.width-left)/step),24)
  const s=clamp(Math.round((baseline-(e.clientY-box.top)*780/box.height)/step),17)
  if(blind||plan.r!==r||plan.s!==s||manual)go({r,s})
 }
 map.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  map.setPointerCapture(e.pointerId);hold=e.pointerId;point(e)
 }
 map.onpointermove=e=>{if(hold===e.pointerId)point(e)}
 map.onlostpointercapture=()=>hold=null
 map.onkeydown=e=>{
  const dir={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key]
  if(!dir)return
  e.preventDefault()
  const r=blind?slots.filter((slot,i)=>shown[i]&&slot.bin<3).length:plan.r
  const s=blind?plan.n-r:plan.s
  go({r:clamp(r+dir[0],24),s:clamp(s+dir[1],17)})
 }
 $('csv').onclick=()=>{
  const rows=['rule,rounds,stars,total,hands,misses,combinations,losing_combinations,guaranteed,example_round_apple,example_round_peach,example_round_melon,example_star_apple,example_star_peach,example_star_melon']
  const add=(r,s)=>{
   const {ways,miss,variants,losers}=cm.read(r,s)
   const example=miss?cm.example(r,s).v:Array(6).fill('')
   const keys=s===undefined?['blind','','',r]:['by_shape',r,s,r+s]
   rows.push([...keys,ways,miss,variants,losers,miss===0,...example].join(','))
  }
  for(let r=0;r<=24;r++)for(let s=0;s<=17;s++)add(r,s)
  for(let n=0;n<=41;n++)add(n)
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([rows.join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'}))
  link.download='candy-box-counts.csv'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),10000)
 }
 matchMedia('(max-width:480px)').addEventListener('change',drawMap)
 language()
 render(false)
})()
