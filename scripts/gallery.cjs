const cards=require('../src/gallery.json'),scenes=require('../src/studies.json')
const sizes={scroll:[5.1,40,18],phase:[3.35,7,14],drift:[1,7,12]}
module.exports=cards.map((card,index)=>{
 const {id}=card,scene=scenes.find(s=>s.id===id)
 const frames=(scene?.modes||[]).map((mode,k)=>({name:mode,query:'&seed=6301&v='+scene.start+'&m='+k+'&t='+sizes[id][k]+(id==='drift'?'&trace=1':'')}))
 const page=id==='compare'?'compare.html':'play/'+id+'.html'
 return {...card,...(scene?{prompt:scene.prompt,check:scene.check,tag:scene.tag}:{}),frames,page,
   number:id==='compare'?'A/B':String(index+1).padStart(2,'0'),source:'src/'+id+(id==='compare'?'.html':'.js')}
})
