// Only public IDs, local artwork, names and links from the checked gallery are exported.
const originals=require('./gallery.cjs')
const {cards}=require('./features.cjs')
const items=[
 ...originals.map(c=>({id:c.id,name:c.name,by:'Astra Studies',type:'o',page:c.page,hook:c.line.slice(0,2)})),
 ...cards.map(c=>({id:'p-'+c.slug,name:c.name,by:(c.post?'@':'')+c.by,type:c.post?'x':'r',page:'index.html',hash:'#case-'+c.slug,hook:c.hook}))
]
if(new Set(items.map(c=>c.id)).size!==items.length)throw new Error('Duplicate collection key')
module.exports={items}
