// A timing diagram from the creator's published cut list. No film frames are embedded.
const {prints,scenes}=require('../src/motion.json')
const stop=scenes.find(row=>row[3]==='finale.py')[0]
const durations=prints.map((first,i)=>(prints[i+1]||stop)-first)
module.exports=function spotlight(lang){
 const label={en:'Frame map',zh:'逐帧拆解',ja:'フレーム分析'}[lang]
 const colors=['#207565','#2f806e','#679989','#257a68']
 const bars=durations.map((frames,i)=>{
  const h=4*frames,fill=i===durations.length-2?'#c6481c':colors[i%4]
  return '  <rect x="'+(448+17*i)+'" y="'+(133-h)+'" width="12" height="'+h+'" rx="2" fill="'+fill+'"/>'
 })
 return `<svg xmlns="http://www.w3.org/2000/svg" lang="${lang}" viewBox="0 0 1040 168" width="1040" height="168">
<title>Motion Remix · @redkendl · ${label}</title>
<rect width="1040" height="168" fill="#e7efe6"/>
<g font-family="Helvetica Neue, Arial, sans-serif" fill="#103d35">
 <text x="38" y="62" font-size="30" font-weight="500">@redkendl · ${label}</text>
 <text x="36" y="128" font-size="57" letter-spacing="-2" font-weight="600">Motion Remix</text>
</g>
<g>
${bars.join('\n')}
</g>
<path d="M448 137H920" stroke="#84ab9c" stroke-width="2"/>
<path d="M885 107h20l-10 13Z" fill="#c6481c"/>
<circle cx="979" cy="84" r="35" fill="#103d35"/>
<path d="M965 98l28-28m-25 0h25v25" stroke="#fffbef" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>
</svg>\n`
}
