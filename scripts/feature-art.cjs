// Editorial illustrations for the directory. All shapes are drawn here.
// They share a page size and type scale, so long project names don't move a row.
const {prints,scenes}=require('../src/motion.json')
const sky='#d0f5eb',ivory='#fff6d9',orange='#ff784e',jade='#44dad3',midnight='#0c2532',yellow='#ffd780'
const PI=Math.PI,cos=Math.cos,sin=Math.sin
const round=n=>Math.round(n*10)/10
const attrs=s=>s.replace(/-?\d+\.\d{3,}/g,n=>round(Number(n)))
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const random=(i,seed=0)=>{const x=sin(i*137.23+seed*274.1+92)*13778.99;return x-Math.floor(x)}
const box=(x,y,w,h,c,rx=0,o=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${rx}" opacity="${o}"/>`
const dot=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`
const oval=(x,y,rx,ry,c,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`
const path=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`
const line=(d,c=ivory,w=1,o=1)=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" opacity="${o}" stroke-linejoin="round" stroke-linecap="round"/>`
const circle=(x,y,r,c,w=1,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${w}" fill="none" opacity="${o}"/>`
const group=(xf,s,o=1)=>`<g transform="${xf}" opacity="${o}">${s}</g>`
const move=(x,y,s,k=1,a=0)=>group(`translate(${x} ${y}) scale(${k}) rotate(${a})`,s)
const gradient=(id,colors,x=0,y=1)=>`<linearGradient id="${id}" x2="${x}" y2="${y}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const glow=(id,c)=>`<radialGradient id="${id}"><stop stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`
const light=(x,y,r,hot=false,o=.9)=>dot(x,y,r,hot?'url(#amber)':'url(#cyan)',o)
const flecks=(n=32,c=ivory,h=165)=>repeat(n,i=>dot(random(i)*400,random(i,2)*h,.35+random(i,3)*1.4,c,.36+random(i,5)*.57))
const waves=(y,c,count=39)=>repeat(count,i=>{const x=random(i,80)*415-15,dy=random(i,3)*72
 return line(`M${x} ${y+dy}q9 -1 ${5+random(i,44)*(14+dy/3)} 0`,c,.45+dy*.012,.21+.49*random(i,24))})
const range=(y,size,color,seed=5)=>{
 const ridge=repeat(31,i=>`L${i*14-7} ${y-size*(.52+.25*sin(i*1.11+seed)+random(i,seed)*.36)}`)
 return path('M-4 260'+ridge+'V260Z',color)
}
const mountains=(y=160,palette=['#9fbda4','#527f79','#1b5354'])=>palette.map((color,i)=>range(y+14*i,85-15*i,color,10+i)).join('')
const pine=(x,y,s,c)=>move(x,y,path('M0 -44L-7 -24H-4L-11 -11H-6L-15 -2H-1V4H1V-2H15L6 -11H11L4 -24H7Z',c))
const city=(y,c,a,seed=0)=>repeat(18,i=>{
 const h=13+random(i,100+seed)*73,x=i*24-5
 return box(x,y-h,23,h,c)+box(x,y-h,3,h,a,0,.23)+repeat(7,n=>box(x+5+n%3*5,y-h+4+7*Math.floor(n/3),2,2,a,0,.18+random(i,n)*.7))
})
const horizon=(x,y)=>light(x,y,80,true,.58)+dot(x,y,23,'#fff2b8')
const road=(y,asphalt,lane)=>path('M174 '+y+'H222L392 250H-54Z',asphalt)+line('M176 '+y+'L-8 250M220 '+y+'L375 250',lane,2)+
 repeat(7,i=>box(196-i/2,y+1+i*i*3,1+i*.6,1+i*i*.38,lane))
const outline=(x,y,w,h,r,c=ivory,d=1,o=.85)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${c}" stroke-width="${d}" opacity="${o}"/>`
const arch=(x,y,w,h,c)=>path(`M${x} ${y}v-${h-w/2}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w/2}z`,c)
function skyline(x,y,w,h,c,l){
 return box(x,y-h,w,h,c)+repeat(5,i=>box(x+4,y-h+8+i*h*.165,w-8,2.3,l,.5,.78))+line(`M${x} ${y}V${y-h}h${w}`,l,1.25)
}
function pagoda(x,y,size,a,b,f){
 return move(x,y,repeat(f,i=>{let w=31-i*3.8,h=-(i+1)*12
  return box(-w*.52,h,w*1.04,12,b)+line(`M${-w*.32} ${h}v12M0 ${h}v12M${w*.32} ${h}v12`,a,2)+path(`M${-w} ${h-4}Q${-w*.7} ${h+1} 0 ${h-12}Q${w*.7} ${h+1} ${w} ${h-4}L${w-5} ${h+1}H${5-w}Z`,a)
 })+line('M0 '+(-f*12-9)+'v-12',a,2))
}
function tree(x,y,k,c,leaf,seed=0){
 const branch=(x,y,s,t,level,num)=>{
  const x2=x+Math.sin(t)*s,y2=y-Math.cos(t)*s
  let out=line(`M${x} ${y}L${x2} ${y2}`,c,level*1.08+.6)
  if(level===0)return out+dot(x2,y2,4+6*random(num,seed),leaf[num%leaf.length],.88)
  for(let sign of [-1,1])out+=branch(x2,y2,s*(.65+random(num,seed+level)*.17),t+sign*(.31+random(num,level+seed)*.4),level-1,2*num+(sign+1)/2)
  return out
 }
 return move(x,y,branch(0,0,39,0,5,1),k)
}
const boat=(x,y,k)=>move(x,y,path('M-43 -5L39 -10L24 3H-29Z',midnight)+path('M-32 -5L35 -10L29 -5L-22 -1Z',orange)+box(-15,-20,25,13,ivory)+box(-11,-17,6,5,midnight)+box(-3,-17,6,5,midnight)+line('M0 -22V-44M-15 -21H12',midnight,2)+dot(0,-45,2,yellow)+light(0,-45,13,true))
const pitch=(x,y,c,w=3)=>line(`M${x} ${y}l8 9l10 -10`,c,w)
const glassroof=(c,accent)=>repeat(9,i=>{
 const x=200+(i-4)*42
 return line(`M${x} 185V93Q200 -34 ${400-x} 93`,c,2.6)+line(`M${x-4} 185V93`,accent,1.25)
})+repeat(6,i=>line(`M18 ${90+9*i}H382`,c,i===0?3:1))
const scenesById={
 afterrain(){
  const wheat=repeat(120,i=>{
   const left=i%2,r=random(i,15),y=136+r*65
   const x=(left?120-r*64:244+r*68)+(left?-1:1)*random(i,16)*120
   return move(x,y,line('M0 2Q1 -8 -3 -22M-1 -6L5 -17','#6b492a',1.2)+
    repeat(5,j=>oval(-2+j%2*2,-13-j*2,1.5,3,j%2?'#fbb54e':yellow)),.45+r*.95,8+random(i,10)*20)
  })
  return [['#634357','#f8a05a','#ffe296'],light(247,91,100,true,.65)+dot(247,91,32,'#fff6b7')+
   range(149,57,'#8f5150',2)+range(152,39,'#5f4746',7)+
   box(0,130,400,120,'#d68438')+path('M225 131C180 149 110 156 141 173S233 177 98 251H360C340 164 180 173 187 159Q186 148 236 131Z','#904834')+
   path('M224 133Q169 151 191 162L238 172Q282 192 249 207H153Q231 177 170 170Q121 158 224 133Z','#f9b26c')+
   waves(142,'#ffeba2',26)+repeat(5,i=>move(170+i*19,132,box(-7,-8,14,8,'#684045')+path('M-11 -8L0 -17L11 -8Z','#63343c')+box(-4,-6,3,4,yellow),.67+random(i)*.44))+
   tree(70,147,1.22,'#482c35',['#733f39','#503438','#84513f'])+tree(352,146,.86,'#66343a',['#624042','#7e4140','#97503b'])+wheat]
 },
 lastdrop(){
  const planes=path('M-73 -33L-47 -27L-32 -6L45 -8Q83 -8 86 2Q86 15 51 15L-57 2Z','#f0ac23')+
    path('M-64 -12L55 -6Q80 -5 86 2L71 7L-60 -3Z','#bc4224')+
    path('M-31 -2L-8 -7L-35 -58H-55ZM-22 -1L20 1L-23 39L-55 39Z',yellow)+
    path('M34 -8H67L73 -3H39Z',midnight)+repeat(4,i=>box(14+i*6,-5,4,3,midnight,1))+
    box(-15,10,27,8,orange,3)+line('M12 -4V31',ivory,2)+oval(12,14,3,19,ivory,.4)
  return [['#713957','#e27d45','#fbca70'],light(294,87,100,true)+dot(294,87,46,'#ffdf7c')+
   range(156,54,'#a24e38',1)+range(177,48,'#643747',6)+path('M0 8L86 31L99 91L133 111L155 193H0ZM400 13L341 38L317 122L285 184H400Z','#492f39')+
   box(0,165,400,85,'#205262')+waves(169,sky)+repeat(21,i=>dot(96+random(i)*105,136+random(i,5)*29,random(i,4)*4+1,ivory,.75))+
   path('M193 116 Q170 134 103 146 Q145 139 175 165 L211 109Z','#a8e7e3',.89)+move(200,105,planes,1.05,-9)]
 },
 pcatlas(){
  const fan=dot(0,0,31,'#122937')+circle(0,0,28,jade,1.5)+repeat(8,i=>group('rotate('+i*45+')',path('M3 0Q25 0 19 -13Q6 -14 2 -3Z','#66cec3')))+dot(0,0,8,ivory)
  const board=box(-87,-34,174,69,'#0b242d',5)+outline(-88,-35,176,70,4,jade,2)+repeat(12,i=>box(-57+i*4,35,3,5,yellow))+
   repeat(2,i=>move(-43+i*84,0,fan))+line('M-71 -23H-76V25H-65M71 -23H76V25H65',ivory,1)
  return [['#133f4c','#0c6869','#072c45'],repeat(14,i=>line('M0 '+i*18+'H400M'+i*32+' 0V245',jade,.8,.19))+
   group('translate(200 89) skewY(-9)',box(-105,-43,210,119,'#154250',4)+outline(-105,-43,210,119,6,'#70fff3',2)+
    repeat(8,i=>box(-90+10*i,-28,5,69,sky,1,.4))+box(14,-26,60,61,'#177678',2)+outline(17,-23,54,55,3,ivory,2)+
    box(24,-17,40,42,'#a7ddd0',4)+repeat(4,i=>line('M'+(-93+i*61)+' 48v50',jade,1)))+
    light(189,111,97,false,.5)+move(180,144,board,1.12,-10)+
    repeat(3,i=>move(292+i*9,47+i*27,box(-29,-7,58,14,i%2?orange:yellow,2)+repeat(4,j=>box(-24+13*j,-4,9,8,midnight)),1,-10))]
 },
 sonomika(){
  const tracks=repeat(5,i=>{
   const y=56+i*27,c=[jade,'#ffe268',orange,'#cf97ff','#8abfff'][i]
   return box(21,y,136,21,'#030e22',3,.59)+dot(30,y+10,4,c)+
   repeat(6,j=>box(46+j*18,y+4,14,13,c,2,.21+.79*random(i,j)))+
   line('M155 '+(y+10)+'C205 '+(y+10)+' 203 109 247 109',c,1.6,.88)
  })
  return [['#242047','#152136','#411c3c'],flecks(60)+light(280,105,106,false,.35)+tracks+
   repeat(16,i=>move(279,106,'<ellipse cx="0" cy="0" rx="'+(16+i*2)+'" ry="80" fill="none" stroke="'+[jade,'#a7a1ff',orange,'#ffcc80'][Math.floor(i/4)]+'" stroke-width="1.9"/>',1,i*11.25))+
   repeat(29,i=>{const h=9+39*(.25+.75*random(i))*(1+sin(i*.9))/2;return box(210+4.9*i,112-h/2,2.4,h,ivory,1)})]
 },
 sectors(){
  const slice='M0 0L-9.15 -46.1A47 47 0 0 1 9.15 -46.1Z'
  return [['#14373c','#136a64','#0a3941'],repeat(10,i=>line('M0 '+i*24+'H400M'+i*40+' 0V250',jade,.65,.24))+
   repeat(16,i=>move(95,111,path(slice,i%2?yellow:'#ef8055')+line(slice,midnight,.8),1.23,i*22.5))+
   line('M66 57L95 111L151 95',ivory,2)+dot(95,111,3,midnight)+
   line('M170 111H200M191 102L201 111L191 120',ivory,2.4)+
   repeat(8,i=>move(216+i*18.3,134,path(slice,yellow)+line(slice,midnight,.85))+
    move(225.15+i*18.3,88,path(slice,orange)+line(slice,midnight,.85),1,180))+
   line('M207 149v6h156v-6M207 73v-6h156v6',ivory,1.35)+dot(285,155,3,ivory)]
 },
 orbit(){
  const ring=(d,o)=>group('rotate(-18 209 110)',repeat(11,i=>{
   let r=95+i*5.4
   return line('M'+(209-r)+' 110A'+r+' '+(r*.19)+' 0 0 '+d+' '+(209+r)+' 110',i===6?'#241d38':[ivory,'#ffd37a','#ac7e75'][i%3],i===6?4:3.3,o)
  }))
  return [['#0a1732','#221934','#353c66'],flecks(112,sky,208)+light(242,94,100,true,.45)+ring(1,.72)+dot(209,110,70,'#da985c')+
   group('rotate(-18 209 110)',repeat(18,i=>{
    const y=53+i*6.6,r=Math.sqrt(68**2-(110-y)**2)
    return line('M'+(209-r)+' '+y+'Q209 '+(y+9)+' '+(209+r)+' '+y,[yellow,'#ffd9a6','#ad6853','#f2be76'][i%4],5,.8)
   }))+path('M218 41A70 70 0 0 1 209 180Q315 118 218 41Z',midnight,.57)+ring(0,.94)+dot(74,63,8,sky)+dot(346,51,4,yellow)]
 },
 letter(){
  const packet=box(-54,-33,108,66,yellow,7)+line('M-53 28L-15 -2M53 28L15 -2','#cf772a',2)+path('M-54 -30L0 11L54 -30Z','#fff4b9')+
    line('M-52 -29L0 11L52 -29','#e48b3f',2)+dot(0,7,10,orange)+dot(0,7,5,ivory)
  return [['#103544','#146078','#133e54'],repeat(7,i=>line('M0 '+(i*27+30)+'H400',jade,.8,.23))+
    repeat(5,i=>{let x=38+i*80,y=115+37*cos(i*1.6);return circle(x,y,11,ivory,2)+dot(x,y,5,jade)+line('M'+x+' '+y+'Q'+(x+40)+' '+(84+30*sin(i))+' '+(x+80)+' '+(115+37*cos((i+1)*1.6)),ivory,2,.7)})+
   light(197,99,95,true,.55)+move(198,101,packet,1.12,-12)+move(89,67,packet,.34,13)+move(320,141,packet,.33,-8)]
 },
 sweet(){
  const sweet=path('M0 -31L9 -13L31 -8L16 6L19 29L0 19L-19 29L-16 6L-31 -8L-9 -13Z',yellow)+dot(-4,-7,5,ivory,.62)
  return [['#331737','#692438','#b26133'],move(202,114,box(-147,-81,294,162,'#d59555',15)+box(-141,-75,282,150,'#123a3a',12)+
    repeat(15,i=>{let x=(i%5-2)*52,y=(Math.floor(i/5)-1)*44
     return dot(x,y,21,'#051f28')+(i<8?dot(x,y,18,[orange,'#da4261',jade][i%3])+dot(x-6,y-7,5,ivory,.45):move(x,y,sweet,.61,(i-9)*8))
    }),1,-7)+light(80,141,34,true,.58)+flecks(24)]
 },
 remix(){
  const stop=scenes.find(s=>s[3]==='finale.py')[0]
  return [['#113742','#123738','#176052'],repeat(6,i=>move(202,100,box(-68,-61,134,126,['#fa8038','#f5bc6d','#f4dfb1','#7bd9b5','#0d756f','#ee673f'][i],1)+outline(-61,-54,119,112,2,'#11292c',1.2),1,(i-3)*14))+
   dot(202,96,46,ivory)+repeat(6,i=>group(`rotate(${i*60} 202 96)`,path('M202 94Q218 51 230 76Q239 99 202 94','#192a2d')))+
   box(0,153,400,38,'#0b2628',0,.94)+prints.map((f,i)=>{let n=(prints[i+1]||stop)-f;return box(33+i*12.25,185-n*1.12,8.5,n*1.12,i===prints.length-2?orange:ivory,1,.93)}).join('')+
   line('M358 146V192',orange,1.8)+path('M352 146H364L358 153Z',orange)]
 },
 station(){
  return [['#314866','#f29272','#f5b87e'],horizon(298,78)+city(139,'#664764','#fdb282')+
   path('M0 0H134L262 85L249 91L0 52Z','#163145')+path('M0 9L249 85L0 30Z','#4b5662')+
   line('M0 28L245 86',ivory,3)+line('M0 53L243 91M0 0L253 81M190 0L252 88M400 2L296 109','#192b38',1.6)+
   box(19,3,12,175,'#172e3a')+box(166,63,7,99,'#283a40')+box(225,83,4,64,'#2d434d')+
   path('M0 136H268L126 250H0Z','#6a6964')+path('M0 144L262 134L156 250H0Z','#b39573')+line('M0 211L257 137','#ffdb75',7)+
   path('M229 250L259 136H400V250Z','#222839')+line('M259 136L192 250M268 135L390 250','#f3bd89',4)+
   path('M270 103L404 75V197L270 139Z','#b9c6c9')+path('M270 111L400 103V142L270 129Z','#284756')+path('M270 133L400 154V163L270 135Z','#fc9741')+
   repeat(8,i=>{let x=270+i*i*2.7;return box(x,106,1+i*.42,29+i*1.2,'#c0c9c0')})+
   line('M286 83V39H358V21M286 52H400M300 39L316 54M327 52V98','#272c3d',2)+
   move(96,87,box(-49,-23,98,46,'#0e2430',2)+box(-46,-20,92,40,'#f3e1b2',1)+box(-46,8,92,6,'#da6525')+
    '<text fill="#202e33" font-family="sans-serif" font-size="20" text-anchor="middle" y="2" font-weight="700">高円寺</text>',1,-3)]
 },
 guitar(){
  return [['#241e34','#503241','#c27443'],light(300,60,138,true,.66)+repeat(4,i=>circle(315,48,40+15*i,ivory,1.3,.19))+
   group('rotate(-15 200 122)',box(-22,77,448,93,'#1b2431',4)+repeat(11,i=>box(-22+45*i,78,2.5,91,'#958379'))+
   repeat(6,i=>line(`M-20 ${87+i*14.5}H430`,ivory,2.1-i*.29,.78))+
   repeat(4,i=>dot(90+i*90,123,3,ivory,.48))+[[90,4],[136,3],[181,3],[224,1],[314,2]].map(([x,y],i)=>light(x,87+y*14.5,24,i<3)+dot(x,87+y*14.5,8,i<3?yellow:jade)+dot(x,87+y*14.5,3,midnight)).join(''))+
   repeat(56,i=>{let h=(4+24*random(i))*Math.pow(Math.cos(i*.24),2);return line(`M${23+i*4} ${56-h/2}v${h}`,'#ffd6a0',1.8,.78)})]
 },
 forest(){
  return [['#082b39','#064c47','#134130'],light(190,88,134)+flecks(59)+
   '<defs><clipPath id="d"><path d="M116 175V106a84 84 0 0 1 168 0V175Z"/></clipPath></defs>'+
   '<g clip-path="url(#d)">'+box(110,14,180,167,'#298280')+light(174,65,83,true,.73)+range(150,81,'#396c63')+
   repeat(24,i=>pine(118+7*i,139+random(i)*24,1+random(i,10),'#184d43'))+line('M193 107Q210 138 183 149T233 178','#8bbfab',6)+
   repeat(54,i=>dot(115+random(i)*168,144+random(i,58)*28,4+random(i,111)*8,['#144f39','#87b53d','#419847','#9dcb62'][i%4]))+
   repeat(19,i=>oval(107+random(i)*167,84+random(i,12)*46,33,5,ivory,.12))+'</g>'+
   line('M116 171V106a84 84 0 0 1 168 0V171',sky,2)+line('M128 145V105Q128 52 180 36',ivory,5,.64)+line('M272 131V104Q271 67 247 53',sky,2,.5)+
   oval(200,177,100,16,'#112736')+box(100,166,200,11,'#886543')+oval(200,166,100,10,'#162f25')+box(176,172,48,10,'#e3b568',1)]
 },
 shibuya(){
  let neon=['#ff8d44','#49d6ff','#f45284','#5a78ba']
  return [['#141731','#453258','#dab179'],city(134,'#222638','#ffcc72',4)+
   repeat(8,i=>{const x=i<4?i*39:248+(i-4)*39,y=12+42*random(i),w=38,h=121-y
    return box(x,y,w,h,'#142237')+repeat(4,j=>box(x+3,y+4+(h-6)*j/4,31,h/4-5,neon[(i+j)%4],1,.79)+line(`M${x+9} ${y+8+(h-6)*j/4}h17`,ivory,1.6,.64))})+
   box(0,129,400,121,'#182240')+repeat(38,i=>{let x=random(i)*400;return line(`M${x} 132l${(x-200)*.31} ${random(i,30)*94}`,neon[i%4],1.5+5*random(i,3),.5)})+
   repeat(13,i=>path(`M${i*31-6} 150h19l${(i-6)*1.9} 17h-21Z`,ivory,.75))+
   move(211,145,box(-42,-19,84,24,'#161123',6)+path('M-36 -15L-21 -31H21L36 -15Z','#171d2b')+path('M-29 -19L-19 -29H18L30 -19Z','#557084')+line('M-35 -11H36','#ff6780',4)+box(-11,-6,22,6,ivory))+light(179,137,20,true)+light(246,137,20,true)+
   repeat(69,i=>line(`M${400*random(i)} ${random(i,9)*202}l-3 9`,sky,.9,.34))]
 },
 kun(){
  let tail='M53 112Q70 98 99 112C190 153 239 53 305 101Q253 96 235 120C186 181 112 172 53 112Z'
  return [['#a38476','#f5d995','#ddb788'],dot(281,84,54,'#f5a149')+mountains(198,['#997c65','#725f59','#413f41'])+
   repeat(12,i=>oval(random(i)*406,80+70*random(i,45),45,3+random(i,77)*7,ivory,.22))+
   path(tail,'#143d46')+path('M54 112Q80 109 103 125Q164 155 212 124Q151 187 54 112','#548481')+
   repeat(13,i=>line(`M90 133q55 ${3+2*i} 102 2`,'#d4c98a',.7,.36))+
   repeat(13,i=>path(`M232 120Q${259+i*2} 71 ${246+i*8} ${23+i*2}Q${235+i*9} 80 256 110Z`,i%2?'#113340':'#23515a'))+
   path('M138 138L200 183Q144 175 138 138','#173d45')+dot(87,124,2.5,yellow)+repeat(10,i=>pitch(30+i*15,62+14*sin(i)+i,'#604739',1))]
 },
 pool(){
  return [['#042935','#267177','#358994'],path('M0 0H390L323 87L51 93Z','#133744')+repeat(8,i=>arch(12+i*54,126,47,103,i%3?'#21495a':'#fce19c'))+
   line('M0 124H400','#d8b682',5)+box(0,127,400,127,'#318884')+
   repeat(10,i=>line(`M0 ${126+i*i*1.3}h400`,'#134f56',1.1,.6))+
   repeat(19,i=>line(`M${33+i*18} 127L${-437+i*70} 250`,'#124e54',1.2,.65))+
   repeat(24,i=>{let x=random(i)*406,y=131+random(i,14)*63;return line(`M${x} ${y}q12 -9 24 -2t23 -4t20 6`,sky,1.7,.53)})+
   path('M246 28L344 34L214 164L58 161Z','#ffde84',.37)+light(180,135,93,true,.62)+
   line('M268 165V117C268 99 294 99 294 117V131M308 171V117C308 99 334 99 334 117V131M268 139H307M268 154H307',ivory,3.5)]
 },
 boat(){
  return [['#17223d','#4c5579','#ada799'],light(245,69,92,false,.65)+
   path('M240 0L246 27L228 38L240 41L193 103L212 57L195 56L224 25Z',ivory)+
   repeat(9,i=>oval(40+i*40,28+random(i)*35,75,24,'#192b42',.59))+
   repeat(5,i=>path(`M-10 ${115+i*18}q48 ${i%2?-58:39} 100 2t99 1t118 0t103 -2V260H-10Z`,['#396480','#22506a','#103851','#0b2e48','#081f39'][i]))+
   boat(193,129,1.35)+
   repeat(29,i=>line(`M${random(i)*410} ${142+random(i,2)*54}q15 -12 34 -5`,sky,1.3,.63))+
   repeat(60,i=>line(`M${random(i,10)*423} ${random(i,23)*166}l-6 12`,sky,.9,.43))]
 },
 garden(){
  return [['#599e9d','#fdead0','#d49e88'],horizon(223,68)+mountains(146,['#739fa4','#4a7670','#15484d'])+
   box(0,135,400,115,'#49807e')+oval(199,143,120,7,'#9bb8a3')+waves(133,'#e1d8a1',33)+
   pagoda(261,134,.95,'#0e3837','#ecad7c',3)+tree(83,151,1.12,'#4c3734',['#ffafaf','#ea8591','#f68c8b','#ffdae0'])+
   tree(355,158,.9,'#533431',['#e28589','#e28186','#f9999d','#ffc2b8'],20)+
   path('M145 157Q188 166 226 159L214 167H169Z','#2c3336')+path('M178 155V110Q223 131 212 155Z','#ad452b')+
   repeat(24,i=>oval(random(i)*400,54+random(i,42)*118,2.3,1.4,'#ffbabb'))]
 },
 metro(){
  const tiles=repeat(10,i=>line(`M${i*46} 193L200 70`,'#a4bdaa',1.4,.6))
  return [['#174249','#628782','#cf9b63'],arch(23,180,354,219,'#152e30')+arch(43,181,314,201,'#335251')+
   arch(69,180,262,173,'#0d2c32')+repeat(4,i=>line(`M${70+i*11} 170a${130-i*11} ${133-i*9} 0 0 1 ${260-i*22} 0`,sky,2,.55))+
   box(0,154,400,96,'#304546')+tiles+line('M126 158L85 221M227 158L270 221',ivory,3)+
   path('M225 52L344 112V166L225 179Z','#1b726a')+repeat(6,i=>path(`M${239+17*i} ${74+7.8*i}l12 6v${41-4*i}l-12 -2Z`,'#f8df98',.72))+
   box(111,52,132,126,'#d6ddc1',18)+box(115,56,124,91,'#143036',16)+box(141,61,72,14,'#040d0d',5)+
   '<text x="177" y="72" text-anchor="middle" font-size="10" fill="#ffe496">MÉTRO</text>'+
   box(122,81,51,56,'#688e8a',6)+box(181,81,51,56,'#a5c7ae',6)+path('M125 83H162L124 115Z',sky,.45)+box(112,142,130,18,'#2db69a')+
   repeat(2,i=>dot(130+i*93,151,9,midnight)+dot(130+i*93,151,6,ivory)+light(130+i*93,151,32,true))+
   circle(339,69,21,'#f9c34c',5)+line('M329 79V59L339 74L349 59V79','#ffe193',3.8)]
 },
 glass(){
  return [['#352673','#956fc5','#ef908a'],dot(235,126,97,'#e55281')+dot(119,133,84,'#3865c2')+light(142,126,93,false,.74)+light(270,100,90,true)+
   repeat(12,i=>line(`M0 ${133+9*i}C173 ${164-6*i} 210 ${17+i*4} 400 ${-9+i*9}`,ivory,1.1,.32))+
   move(212,121,box(-99,-64,198,128,'#fff',22,.19)+outline(-99,-64,198,128,22,'#fcf7ff',2.3)+
    box(-78,-40,48,48,'#cdfffd',14,.4)+circle(-54,-16,14,ivory,4)+
    box(-14,-31,88,7,ivory,3)+box(-14,-13,55,4,ivory,2,.63)+box(-78,27,151,12,'#312853',8,.56)+box(-78,27,89,12,ivory,8,.85)+
    dot(11,33,17,'#d5f0ff',.83)+circle(11,33,16,ivory,2),1,-12)+
   circle(307,56,37,'#fcf7ff',1.4)+dot(307,56,35,'#cce7ff',.27)+light(305,67,28)+oval(292,40,7,4,'#fff',.78)]
 },
 car(){
  return [['#141737','#9d473f','#fc9d56'],horizon(221,102)+mountains(140,['#994238','#572f40','#2f233c'])+
   path('M0 180Q63 147 231 128Q318 120 207 114Q155 111 194 105C151 107 139 113 215 118C241 120 275 122 156 131Q33 136 0 152','#ffe0b4')+
   path('M-5 148Q167 121 203 123C87 133 55 155 144 166L413 177V254H0Z','#273144')+
   line('M-5 151Q68 132 177 126Q-182 161 405 193','#e84339',6)+
   line('M-5 151Q68 132 177 126Q-182 161 405 193',ivory,4,.67)+
   repeat(14,i=>line(`M${120+i*23} ${167+i*1.2}l14 1.2`,ivory,2.6))+
   move(215,131,oval(0,15,84,7,'#091721',.64)+box(-65,-6,24,25,'#101321',4)+box(47,-6,24,25,'#101321',4)+path('M-78 0L-52 -12L-27 -31L30 -34L55 -14L77 -10V11H-72Z','#ff3b27')+
    path('M-50 -14L-25 -29L27 -31L47 -14Z','#19283e')+box(-69,-6,140,10,'#361729',3)+line('M-65 -3H-17M10 -3H65','#ffc082',3.8)+box(-15,3,25,5,ivory)+light(44,-4,24,true)+light(-47,-4,26,true),1,-5)]
 },
 temple(){
  return [['#2a7c94','#ffdd9d','#e49761'],dot(239,96,73,'#ffefa2')+city(182,'#97735a','#fada9a')+
   repeat(10,i=>{let h=[87,108,145,130,177,154,140,124,108,73][i],x=87+24*i
    return move(x,183-h,path(`M-11 ${h}L-7 42L-3 9H4L8 42L14 ${h}Z`,i%2?'#a45b36':'#b97c48')+path(`M0 ${h}V10L5 25L11 ${h}Z`,'#653b2e')+dot(0,9,6,'#dfbc66')+line('M0 10V0M-4 4H4','#633d38',2)+repeat(6,j=>box(-3,34+j*8,5,4,'#593b2f',1)))})+
   path('M100 185V150L128 118L153 142L195 85L249 142L272 119L298 149V185Z','#db9959')+
   repeat(9,i=>arch(111+i*20,185,15,32+13*cos((i-4)*.55),'#563435'))+circle(195,128,15,'#f7d898',4)+dot(195,128,12,'#584235')+
   repeat(8,i=>line(`M195 128l${12*cos(i*PI/4)} ${12*sin(i*PI/4)}`,'#f5c382',1.6))]
 },
 cloud(){
  return [['#194376','#4aa3ca','#fddebf'],horizon(306,69)+
   repeat(3,j=>repeat(13,i=>{const x=random(i,3*j)*280-3+j*44,y=162-42*j+random(i+1,j)*43,r=(26+random(i*2,j)*28)*(j===2?.65:1)
    return dot(x,y-5,r,'#fff7e8')+dot(x-5,y+4,r-1,['#adc6dd','#bfd3ea','#d8e4f4'][j])+dot(x-12,y+19,r-3,'#8ba6c9',.55)}))+
   line('M39 162L302 68L336 156',ivory,1.45,.84)+repeat(10,i=>dot(76+19*i,149-6.8*i,2.8,ivory))+
   repeat(4,i=>circle(302,68,34+i*14,ivory,.7,.45))]
 },
 keyboard(){
  return [['#201a43','#485eae','#fdb880'],flecks(48)+horizon(279,81)+
   repeat(4,i=>oval(60+93*i,119+15*sin(i),84,18,'#eac9de',.75))+
   repeat(13,i=>{let x=i*36-20,y=101+16*sin(i*.87);return move(x,y,path('M0 0L26 -9L54 -2L29 8Z',i===6?yellow:ivory)+path('M0 0L29 8V36L0 26Z','#aea4c3')+path('M29 8L54 -2V25L29 36Z','#655879')+line('M15 0l14 -4','#716698',1.6))})+
   move(198,64,box(-15,-18,30,21,orange,3)+box(-10,-11,21,10,'#422342')+dot(-5,-6,2,sky)+dot(5,-6,2,sky)+box(-11,3,22,17,orange)+box(-15,16,9,6,ivory)+box(7,15,10,6,ivory)+path('M-9 6L-45 23L-40 14L-62 6L-5 2Z','#e54e4c'),1,-10)+
   repeat(6,i=>move(93+i*43,68+22*sin(i),path('M-5 0L0 -8L5 0L0 8Z',yellow)))]
 },
 goal(){
  return [['#0c4039','#267554','#346b38'],repeat(8,i=>path(`M${40+40*i} 0h23L${-18+68*i} 251h-34Z`,ivory,.054))+
   line('M-10 62L407 30M255 42L267 148L408 145M55 0L-11 245',ivory,1.6,.72)+
   line('M295 39L298 85L378 79L382 32M313 39L312 18L361 15L362 36',ivory,2.5)+
   repeat(7,i=>line(`M${314+i*8} 39v-20`,sky,.7,.6))+
   line('M255 97C213 100 221 129 266 124',ivory,1.35)+
   [[62,127],[93,65],[135,114],[194,123],[198,72],[248,72],[281,98],[333,60],[261,149],[123,160],[87,186]].map(([x,y],i)=>oval(x+6,y+7,13,6,'#072f25',.59)+dot(x,y,9,i%2?'#ff8868':sky)+circle(x,y,9.6,ivory,1.5)).join('')+
   line('M61 127Q172 62 221 87Q298 45 336 28',yellow,2.5)+line('M320 26L336 28L331 44',yellow,2.5)+dot(220,87,5,ivory)+circle(220,87,15,ivory,1.7)+circle(220,87,23,ivory,1,.58)]
 },
 mountains(){
  return [['#245374','#ffbd85','#ffd7a7'],horizon(127,82)+mountains(144,['#ac7971','#65526a','#473f51'])+
   path('M0 135Q200 109 400 132V236H0Z','#54838d')+
   repeat(7,i=>line(`M-10 ${136+i*4}Q164 ${119+i*8} 410 ${133+i*5}`,sky,.9,.52))+
   path('M0 55L120 130L198 136L64 151L221 197L-10 223Z','#17414b')+path('M404 53L332 102L291 121L230 133L311 154L122 190L317 209H414Z','#1e4245')+
   repeat(9,i=>line(`M0 ${83+i*5}L${80-i*9} 127L${118-10*i} 134L${41-i*9} 145`,sky,.8,.29))+
   repeat(14,i=>pine(301+random(i)*104,152+random(i,29)*37,.6+random(i,32)*1.4,'#0b2b31'))+dot(196,144,2,ivory)]
 },
 tree(){
  return [['#173c41','#5e9b7b','#c8ca79'],light(164,112,142,true,.8)+
   repeat(11,i=>line(`M${20+i*36} 0v190M0 ${i*22}h400`,ivory,.9,.2))+
   oval(202,180,103,13,'#203d33',.4)+tree(200,181,1.4,'#20302d',['#c8d463','#668733','#f4be44','#e19543','#e8a42a'])+
   repeat(4,i=>line(`M${70+266*(i%2)} ${49+119*Math.floor(i/2)}h${i%2?-20:20}m${i%2?20:-20} 0v${i<2?19:-19}`,sky,2))]
 },
 towers(){
  const block=(x,y,k,a,color)=>move(x,y,box(-38,-84,65,84,color)+path('M-38 -84L-20 -94L42 -94L27 -84Z','#ddbea2')+
   path('M27 -84L42 -94V-10L27 0Z','#413948')+repeat(20,i=>box(-32+i%5*12,-73+19*Math.floor(i/5),7.5,12,i%3?'#343845':'#e7baa1')),k,a)
  return [['#37364a','#aa6960','#f3935b'],horizon(279,86)+city(156,'#835455','#f9a47b')+
   block(79,173,1.35,-9,'#c59269')+block(324,181,1.43,8,'#bf8b6e')+block(195,193,1.26,29,'#b18574')+
   block(164,97,.91,-28,'#af7a62')+
   repeat(42,i=>move(153+random(i,100)*134,55+random(i)*129,box(-5,-4,10,8,i%2?'#332f40':'#f9bc82'),.3+random(i,23)*1.36,180*random(i)))+
   repeat(30,i=>dot(86+random(i,10)*219,159+random(i)*31,13+random(i,24)*20,'#f4c48d',.36))]
 },
 music(){
  return [['#2d223e','#86365c','#df7b59'],dot(209,118,85,'#321c34')+
   repeat(17,i=>circle(209,118,31+3*i,i%2?'#f58b84':'#c6acf1',1,i%2?.3:.5))+
   dot(209,118,30,orange)+dot(209,118,7,'#42264f')+line('M296 47L259 114L247 112','#edd6ac',5)+dot(296,47,10,yellow)+
   repeat(80,i=>{let h=random(i,5)*46*(.6+.4*sin(i*.52));return line(`M${i*5} ${154-h/2}v${h}`,i<40?'#ff9d91':ivory,2.2,.82)})+
   path('M68 106V65L109 57V99H104V68L73 75V106Z',ivory)+oval(61,107,12,8,ivory)+oval(97,100,12,8,ivory)]
 },
 bath(){
  return [['#63858c','#eab585','#ffe8b8'],dot(316,61,38,yellow)+arch(47,136,306,171,'#f7da9d')+
   repeat(8,i=>arch(20+i*48,138,32,65,'#668984'))+
   glassroof('#42484a','#a3644c')+repeat(5,i=>line(`M0 ${i*21}L200 68L400 ${i*21}`,'#604f49',1.5))+
   box(0,139,400,111,'#368889')+waves(136,'#e9dfb9')+path('M112 142L59 196H89L132 142M291 142L322 196H352L307 142','#e9cb97')+
   line('M0 138H400M0 148H400','#ffc4a7',3)+repeat(4,i=>line(`M${20+95*i} 129v-16c0 -16 20 -16 20 0v43`,'#432d33',2.7))+
   repeat(26,i=>line(`M${120+random(i)*168} ${147+random(i,11)*34}h${8+random(i,32)*15}`,'#e4e6be',1.7,.6))]
 },
 printer(){
  const rail=(x,y,c)=>move(x,y,path('M-101 0L-14 -32L99 -5L12 30Z',c)+path('M-101 0L12 30L99 -5V3L12 39L-101 8Z','#101c30')+line('M-101 0L12 30L99 -5',sky,1))
  return [['#193452','#225879','#488994'],repeat(14,i=>line(`M${-200+i*55} 0l510 231M${-20+i*55} 0l-488 220`,sky,.55,.2))+
   rail(200,161,'#152936')+rail(200,136,'#a4c1c7')+repeat(10,i=>line(`M${110+i*10} ${132-i*3.6}l110 27`,midnight,1,.43))+
   line('M100 158V58L187 29V114M299 157V55L187 29M211 186V85L100 57M211 85L299 55','#09283b',8)+
   line('M100 158V58L187 29M299 157V55L187 29M211 186V85L100 57M211 85L299 55',sky,1.5)+
   line('M151 61L254 89',ivory,4)+box(183,59,38,38,'#ea6537',4)+box(190,66,23,23,midnight,11)+circle(202,77,7,sky,1.5)+
   path('M193 97H211L202 112Z',yellow)+line('M202 110V132',yellow,2)+circle(87,93,27,orange,13)+circle(87,93,16,ivory,4)]
 },
 sundrive(){
  const petal=repeat(12,i=>group(`rotate(${30*i})`,oval(0,-8,3.3,7,'#ffbb20')))+dot(0,0,6,'#602c14')
  return [['#185899','#6cc8c7','#bdcb67'],dot(264,62,37,'#ffea6a')+repeat(5,i=>circle(264,62,41+i*5,yellow,2,.53))+
   repeat(14,i=>line(`M-6 ${36+i*5}q22 -13 45 -5t49 -1t53 8t62 -2`,sky,1.9,.68))+
   range(160,68,'#286346')+box(0,117,400,133,'#ad9225')+road(107,'#925d3d',ivory)+
   repeat(30,i=>{const k=.25+i*.037;return move(i%2?234+3*i+random(i)*78:159-3*i-random(i)*80,112+i*2-21*random(i,17),line('M0 0v34','#39632e',4)+petal,k,random(i)*18-9)})+
   move(194,146,box(-33,-9,66,24,'#1b8c9a',7)+box(-26,-27,52,26,'#117588',7)+box(-22,-22,44,13,sky,3)+box(-30,12,13,8,midnight,2)+box(17,12,13,8,midnight,2)+dot(-24,5,5,orange)+dot(24,5,5,orange)+box(-11,3,22,6,ivory))]
 },
 hand(){
  return [['#efd9af','#fceaca','#b0946b'],repeat(11,i=>line(`M0 ${50+16*i}H400`,'#337680',.75,.33))+line('M81 0V250','#bb503c',1.3,.61)+
   line('M80 129C124 37 171 41 136 92S78 166 101 140S206 51 214 92S99 162 159 93S184 179 251 117','#152b40',3.2)+
   repeat(8,i=>dot(82+19*i,129-50*sin(i*.72),3.2,'#bc562b'))+
   move(245,125,path('M-9 -32V-153H10V-32L0 0Z','#165976')+path('M-9 -32H10L0 0Z','#e1a271')+path('M-3 -10H3L0 0Z',midnight)+box(-1,-153,5,121,'#4ca6a9'),1,46)+
   move(184,127,box(-93,-16,186,32,'#414e54',5,.92)+repeat(10,i=>line(`M${-73+i*15} 10l12 -20`,sky,1,.48)),1,-2)]
 },
 echoes(){
  const column=move(0,0,box(-12,0,24,143,'#102439')+box(-18,115,36,9,'#273848')+box(-22,124,44,23,'#112332')+line('M-10 0V114','#788997',2))
  return [['#091f34','#608291','#e3b78b'],light(204,94,84,true)+
   path('M0 0H400V154H264V98Q264 33 200 0Q135 35 135 98V154H0Z','#101e32')+
   path('M126 156V77Q126 29 198 -10Q118 21 118 73V156Z','#8eaaab')+
   arch(157,154,88,107,'#2f4659')+repeat(4,i=>arch(167+i*18,154,13,55+20*sin(i),ivory))+
   circle(201,73,17,'#d49a73',3)+repeat(10,i=>line(`M201 73l${17*cos(i*PI/5)} ${17*sin(i*PI/5)}`,'#f4d68b',2))+
   [30,86,315,370].map((x,i)=>move(x,0,column,1.2-.12*(i%2))).join('')+
   box(0,150,400,100,'#194052')+light(202,169,45,true,.56)+waves(143,'#b6d2c9')+path('M127 204L164 155H241L268 204Z','#263240')+
   repeat(6,i=>box(157-i*5,159+i*7,89+i*10,2,'#a99180'))]
 },
 bounce(){
  return [['#1b3450','#19384c','#15293d'],path('M0 0H175L214 28V145L18 200Z','#90746e')+path('M214 28L368 0H400V205L214 145Z','#56768f')+
   path('M0 207L214 145L400 203V250H0Z','#224770')+path('M0 203L214 145L138 250H0Z','#e66b49')+
   path('M0 0H89L315 152L400 174V219L196 164Z','#ffe99a',.36)+light(135,132,116,true,.76)+light(289,139,106,false,.78)+
   box(39,54,88,70,'#fff6cd',2)+line('M85 50V125M36 88H133','#84614d',6)+
   line('M85 90L228 165L309 93M295 92L309 93L306 108',ivory,2.5)+circle(228,165,7,ivory,1.8)+
   dot(309,93,4,ivory)+circle(309,93,20,sky,1.2)]
 },
 street(){
  const houses=repeat(5,i=>{const x=i*38-8,y=37+i*13;return box(x,y,44,154-i*18,i%2?'#533e47':'#343449')+path(`M${x-4} ${y}l20 -22l34 21Z`,'#272938')+
   repeat(2,m=>box(x+4,y+5+m*23,15,18,i%2?yellow:'#b2866c')+box(x+21,y+5+m*23,8,18,yellow))})
  return [['#554977','#ef8b68','#fcc46e'],horizon(217,94)+city(139,'#665161','#ffd596',2)+
   path('M0 149L216 133L400 147V250H0Z','#735673')+path('M93 235L210 131H235L380 245Z','#be8171')+houses+
   group('translate(438 -4) scale(-1 1)',houses)+repeat(3,i=>{let x=70+49*i,y=8+i*20
    return line(`M${x} ${y}v${177-i*21}m-17 -152h36`,'#191d31',4-i)+line(`M0 ${y}Q${x} ${y+54} ${x} ${y+27}Q300 120 400 ${y+18}`,'#282337',1.4)})+
   box(89,74,23,58,'#c34c36',4)+repeat(3,i=>dot(100,85+i*17,5.5,ivory))+light(102,101,28,true,.6)+waves(168,'#f3b473',12)]
 },
 trail(){
  return [['#040e22','#171940','#743768'],dot(270,77,52,'#e8645b')+city(126,'#202743','#624489')+box(0,127,400,123,'#15152f')+
   repeat(11,i=>line(`M200 125L${-260+i*96} 246`,jade,1,.41))+
   repeat(8,i=>line(`M0 ${127+i*i*2.5}H400`,'#8a7cc7',1.3,.51))+
   line('M38 213Q116 144 248 155T191 119Q72 107 165 88',jade,21,.21)+line('M18 219Q116 144 248 155T191 119Q72 107 165 88',jade,4)+
   line('M152 242Q209 199 292 188Q404 170 359 128L217 104Q91 70 165 88','#f364b6',4)+
   move(181,137,box(-28,-2,55,7,yellow,5)+dot(-10,-33,7,ivory)+line('M-10 -26L-4 -16L-17 -5M-5 -16L12 -5M-10 -25L-24 -21M-9 -24L6 -24',ivory,4),1,16)]
 },
 glasshouse(){
  return [['#456a85','#bed3ca','#ecca9a'],horizon(86,58)+box(0,146,400,104,'#ba9667')+box(11,93,378,56,'#82aaa4')+
   arch(119,153,162,143,'#e3e2c5')+arch(128,151,144,135,'#86b7b3')+circle(200,88,62,sky,2)+
   repeat(23,i=>line(`M${14+17*i} 94V146`,ivory,3))+
   repeat(13,i=>line(`M200 89L${200+65*cos(i*PI/12)} ${89-65*sin(i*PI/12)}`,ivory,2))+
   repeat(4,i=>line(`M8 ${91+i*16}H392`,'#fff1ce',3.5))+
   repeat(5,i=>arch(139+i*25,153,21,45,'#345360'))+path('M109 212L178 151H223L298 212Z','#e7ca93')+
   repeat(4,i=>pine(9+37*i,160+i*4,.81+i*.16,'#315a4a')+pine(390-34*i,155+i*4,.84+i*.19,'#315a4a'))+
   oval(200,172,53,11,'#73b4b4')+path('M171 173Q200 107 230 173Q202 124 171 173',ivory)+line('M200 172V123',sky,2)]
 },
 nightshift(){
  const db=(x,y,h,c)=>move(x,y,box(-23,-h,46,h,'#193653')+oval(0,0,23,8,'#193653')+oval(0,-h,23,8,c)+
   repeat(3,i=>line(`M-22 ${-h*.8+i*h/3}q23 14 44 0`,c,1.8)))
  return [['#10152e','#2a2b60','#5d4182'],flecks(50)+city(164,'#1a223a','#6f82ce')+
   path('M0 165L191 93L400 153L251 249Z','#312c58')+repeat(9,i=>line(`M${-50+32*i} 127l211 95M${94+i*36} 118l-183 91`,'#585aab',1.4))+
   line('M64 165L207 101L337 159L218 206L64 165',jade,2)+line('M263 175L185 149L270 125',orange,3)+
   db(82,152,46,'#7584f1')+db(214,98,48,jade)+db(312,153,66,yellow)+db(169,170,80,'#fb7d7b')+
   repeat(5,i=>dot(187+i*16,155+i*6,4,ivory))+
   circle(337,64,22,yellow,3)+line('M337 48v16l11 7',yellow,2.5)]
 },
 chip(){
  return [['#002d2b','#006859','#0f4041'],repeat(20,i=>{let x=i*23-22;return line(`M${x} 0V${26+i*4}L${x+45} ${65+i*4}V210`,i%2?'#78d7ac':'#eaba66',1.3,.65)+dot(x+45,172,4,yellow)})+
   move(198,119,repeat(4,i=>group(`rotate(${90*i})`,repeat(11,j=>box(-47+j*9,-76,6,30,'#eec16a',1))))+
    box(-60,-60,120,120,midnight,9)+outline(-55,-55,110,110,6,'#729d93')+box(-38,-38,76,76,'#345758',2)+
    repeat(16,i=>box(-32+i%4*17,-32+17*Math.floor(i/4),13,13,i%3?'#7fafa1':'#4ad4ab'))+dot(-48,-48,3,ivory),.92,19)+
   repeat(12,i=>move(38+318*(i%2),45+24*Math.floor(i/2),box(-18,-6,36,12,'#c78847',1)+box(-18,-6,7,12,'#ffe2ac')+box(11,-6,7,12,'#ffe2ac')))]
 },
 storm(){
  return [['#11234d','#405783','#70c9cb'],light(176,84,125)+path('M160 0L131 49L158 39L138 86L161 74L130 121L179 61L156 68L181 22L147 41L169 0',ivory)+
   repeat(4,i=>path(`M0 ${90+i*16}Q58 ${47+i*14} 112 ${102+i*17}T218 ${105+i*15}T334 ${91+i*20}T450 ${88+i*19}V252H0Z`,['#337691','#245e74','#185075','#143d61'][i]))+
   move(205,178,path('M0 -70Q-48 13 -56 110H52Q45 9 0 -70Z','#e59249')+path('M0 -51Q-42 23 -43 105H43Q40 12 0 -51Z','#512f39')+
    repeat(5,i=>line(`M${-15-6*i} ${-12+i*19}h${30+12*i}`,'#cf9352',5)),1,7)+
   repeat(32,i=>line(`M${random(i)*450} ${random(i,8)*170}l-9 20`,sky,1,.58))+
   repeat(26,i=>dot(random(i)*132+(i%2)*278,110+random(i,4)*66,1+random(i)*3,sky,.58))]
 },
 lantern(){
  return [['#120f3c','#334377','#67488c'],dot(82,66,17,ivory)+light(82,66,50,false,.5)+flecks(64)+
   path('M29 151L151 203L222 239L368 150Z','#213849')+oval(202,147,166,38,'#28625d')+oval(209,157,118,18,'#3488a6')+
   pagoda(124,141,1.06,yellow,'#ba4228',6)+pagoda(72,152,.71,orange,'#752e30',4)+pagoda(248,164,.7,ivory,'#885547',5)+
   skyline(222,143,18,75,'#284274',jade)+skyline(253,137,21,107,'#2d2974','#89e1ff')+skyline(283,146,27,82,'#46579a','#ffc569')+
   line('M184 150V40','#ff9ada',3)+path('M170 151L183 95L198 151Z','#bd4970')+dot(184,97,16,'#ed6f91')+dot(184,64,8,'#eb6aa8')+light(184,90,34,true,.62)+
   repeat(36,i=>box(115+random(i)*160,150+random(i,7)*16,9,1.1,i%2?ivory:orange,1,.79))+
   repeat(12,i=>move(341,56,line('M0 -8L0 -26',i%3?yellow:jade,1.8),1,i*30))]
 },
 campus(){
  const windows=repeat(6,i=>box(12+i*27,11,23,26,'#27475b',2)+line(`M${15+i*27} 16h16`,ivory,1.7,.86))
  return [['#1c2746','#f3987d','#fdc39b'],horizon(312,75)+mountains(149,['#656383','#5c536f','#264651'])+
   box(0,147,400,80,'#344349')+box(0,126,400,22,'#4a665b')+
   box(94,57,20,75,'#ecbd8a')+box(87,40,34,25,'#30304a')+dot(104,52,10,ivory)+line('M98 52H104V46','#383455',2)+
   repeat(4,i=>pine(16+16*i,155,1.1+i*.29,'#1b3845'))+box(236,47,164,102,'#354855')+
   repeat(20,i=>box(249+i%5*32,54+Math.floor(i/5)*23,26,18,i%3?'#d19661':'#fdda77'))+
   move(93,94,box(0,0,212,62,'#e8eadb',9)+box(0,6,212,35,'#0b2133',4)+windows+box(0,44,212,13,'#2773a9')+
    box(176,11,31,26,'#326b85',2)+box(151,11,17,44,'#13364a')+line('M2 47H211',yellow,3)+
    repeat(2,i=>dot(34+i*136,61,14,midnight)+dot(34+i*136,61,7,'#8da6a4'))+box(190,48,22,7,ivory,2)+light(213,52,22,true),1.12,-1)]
 },
 cat(){
  return [['#512742','#b24537','#ffc070'],path('M50 0H126L296 193H111Z',ivory,.18)+path('M261 0H338L231 193H111Z',ivory,.18)+
   oval(200,184,146,18,'#f1a45e')+oval(200,181,90,10,'#773134')+
   line('M238 164Q296 177 285 129T316 111','#ed903c',19)+
   oval(201,146,46,40,'#ffae55')+oval(193,153,28,27,ivory)+
   path('M144 94L137 36L180 62L219 62L263 36L254 100Z','#fbb165')+
   path('M151 75L146 48L171 64M228 65L254 48L249 76','#bb5248')+
   oval(199,98,59,46,'#ffc77e')+oval(199,119,27,18,ivory)+
   repeat(2,i=>dot(174+i*49,96,11,'#32272e')+dot(171+i*49,92,3,ivory)+oval(170+59*i,177,17,10,ivory))+
   path('M191 112Q198 108 206 112L199 120Z','#64414b')+line('M199 118Q194 128 187 121M199 118Q204 128 211 121','#372a36',1.6)+
   repeat(3,i=>line(`M163 ${112+i*5}l-36 ${i*8-6}M235 ${112+i*5}l36 ${i*8-6}`,ivory,1.6))+
   repeat(26,i=>move(i%2?35+random(i)*75:300+random(i)*80,random(i,3)*180,path('M-5 0L0 -3L4 0L0 4Z',ivory),.6+random(i,7)*.75,random(i)*180))]
 },
 patio(){
  return [['#437e85','#f4d5a3','#f5baa0'],horizon(112,75)+mountains(158,['#6e9591','#396060','#214c4d'])+box(0,139,400,111,'#659e9e')+
   waves(137,'#fad9a4')+path('M110 147Q176 124 263 138L301 149Z','#134847')+pagoda(196,142,1.76,'#11383a','#d68754',2)+
   repeat(3,i=>line(`M${115+i*54} 126L${116+i*54} 140`,midnight,2))+
   line('M57 150C-49 97 196 56 327 94C455 133 299 179 118 165',ivory,1.9,.8)+line('M141 157L118 165L134 173',ivory,2.5)+
   path('M250 158L335 153L328 162Q277 169 250 158',midnight)+arch(274,157,31,19,midnight)+
   repeat(6,i=>pine(10+50*random(i),158,.9+random(i,92),'#164041'))]
 },
 pantheon(){
  return [['#5d3b35','#e2a369','#f7dc96'],dot(300,57,33,'#ffedbd')+
   box(155,90,200,83,'#7c4935')+arch(155,152,200,123,'#dc9655')+arch(167,168,176,126,'#472b32')+
   repeat(5,i=>line(`M${173+i*15} 128a${82-i*15} ${84-i*15} 0 0 1 ${164-i*30} 0`,'#c28454',2.7))+
   repeat(13,i=>line(`M255 130L${255+85*cos(i*PI/12)} ${130-85*sin(i*PI/12)}`,'#e1b57e',1))+
   box(170,111,174,62,'#a86845')+repeat(6,i=>arch(178+i*27,172,21,48,'#362f35'))+box(157,108,198,7,'#ffd090')+box(169,114,175,6,'#865241')+
   box(239,22,32,24,'#d7a05c')+oval(255,40,16,4,ivory)+path('M238 39H269L204 174H149Z',ivory,.38)+
   path('M26 106L101 71L174 106Z','#ebc293')+path('M45 102L101 80L154 102Z','#694838')+
   box(34,105,140,10,'#c6844a')+repeat(6,i=>box(44+i*21,115,15,56,'#f4c483')+box(44+i*21,115,5,56,'#b48759'))+
   repeat(3,i=>box(35-i*4,171+4*i,325+i*10,4,i%2?'#936243':'#e1ab7e'))]
 },
 ski(){
  const fir=path('M0 -68L-20 -22L-11 -23L-26 -1H27L11 -23L20 -22Z','#f8fcf4')+path('M0 -68V-1H27L11 -23L20 -22Z','#509096')+path('M-26 -1L0 -11L27 -1Z','#a6dbe1')+path('M0 0L44 9L26 -1Z','#7fb6c4')
  return [['#4381ae','#c0dfdb','#e5f2ed'],dot(286,58,29,'#f7e9a9')+
   repeat(4,i=>{let x=i*103-19,y=40+random(i)*59
    return path(`M${x-100} 170L${x} ${y}L${x+133} 170Z`,'#eff8ee')+path(`M${x} ${y}L${x+133} 170H${x-33}Z`,'#77abc1')})+
   path('M0 134L142 121L267 162L400 122V255H0Z','#f2f6ea')+path('M400 117L80 173L330 187H400Z','#c7e9e9')+
   repeat(8,i=>move(i<4?30+36*i:116+33*i,153+26*random(i),fir,.36+random(i,25)))+
   line('M0 30Q200 107 400 16',midnight,1.5)+repeat(3,i=>move(97+104*i,[59,64,51][i],line('M0 0v10',midnight,3)+box(-16,9,31,29,orange,5)+box(-13,12,25,14,midnight,3)))]
 },
 studio(){
  return [['#132641','#21385c','#49949a'],repeat(3,i=>move(200+(i-1)*81,120+i%2*-9,
   box(-56,-72,112,144,['#d35f3b','#f3e5bf','#27868a'][i],2)+
   repeat(3,j=>box(-45,-60+j*5,76-11*j,2,i===1?midnight:ivory))+
   repeat(16,j=>group(`rotate(${j*11.25} 0 7)`,`<ellipse cx="0" cy="7" rx="${8+i*6}" ry="39" fill="none" stroke="${i===1?'#156161':'#ffebc0'}" stroke-width="1.25"/>`))+
   dot(0,7,7,i===1?orange:yellow)+box(-45,56,44,4,i===1?midnight:ivory),1,(i-1)*13))]
 },
 notes(){
  return [['#233234','#345455','#d66a4c'],repeat(16,i=>move(87+i%4*75,58+33*Math.floor(i/4),
   box(-32,-13,64,27,[ivory,'#d66b43','#35a59b','#faac4a'][Math.floor(i/4)],3)+
   repeat(2,j=>box(-27+j*48,-9,6,4,midnight,1,.82)+box(-27+j*48,6,6,4,midnight,1,.82))+
   `<text x="0" y="7" text-anchor="middle" font-size="17" font-weight="700" fill="#0e2b38">${String(i+1).padStart(2,'0')}</text>`))+
   line('M35 181H365',ivory,2)+dot(162,181,6,ivory)+dot(162,181,2,orange)]
 }
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
module.exports=function artwork(card,language){
 const isText=language!=null
 const name=esc(card.name[language||0])
 const source=(card.post?'X  ·  @':language===1?'小红书  ·  ':'RedNote  ·  ')+esc(card.by)
 const [colors,shapes]=scenesById[card.slug]()
 const labelWidth=Math.min(332,14+Array.from(source).reduce((w,c)=>w+(/[^\x00-\x7f]/.test(c)?17:10),0))
 const titleSize=language?Math.min(30,324/(card.name[language].length+.1)):Math.min(30,327/(card.name[0].length*.57))
 const titles=isText?box(0,0,400,250,'url(#shade)')+box(13,12,labelWidth,28,'#051c28',8,.79)+
  `<text x="22" y="32" font-size="16" font-weight="500" fill="#fffff2">${source}</text><text x="18" y="229" font-size="${titleSize}" font-weight="700" fill="#fffdee">${name}</text>`+
  dot(365,217,17,'#fffced')+line('M358 224L372 210M358 210H372V224','#142832',2.6):''
 return attrs(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 400 250" lang="${['en','zh-CN','ja'][language]||'en'}">
<title>${name} · ${source}</title>
<defs>${gradient('sky',colors)}${glow('cyan','#9fe7fb')}${glow('amber','#ffbb64')}<linearGradient id="shade" x2="0" y2="1"><stop offset=".58" stop-color="#051624" stop-opacity="0"/><stop offset=".8" stop-color="#021520" stop-opacity=".69"/><stop offset="1" stop-color="#031524" stop-opacity=".98"/></linearGradient></defs>
<rect width="400" height="250" fill="url(#sky)"/>
<g font-family="Helvetica Neue,Arial,PingFang SC,Hiragino Sans,sans-serif">${shapes}${titles}</g>
</svg>\n`)
}
