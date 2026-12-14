// Small, deterministic ZIP of the playable subset. Store entries uncompressed:
// most bytes are already JPEGs. No system ZIP tool or dependency is needed.
const fs=require('node:fs'),assert=require('node:assert/strict')
const cards=require('./gallery.cjs')
const target='downloads/astra-offline.zip'
const project='https://github.com/qiushi-dev/awesome-gpt-6.3-astra'
const catalogue=cards.map(({id,page,number,name,line,prompt,check})=>({id,page,number,name,line,prompt,check}))
const table=Uint32Array.from({length:256},(_,x)=>{
 for(let i=0;i<8;i++)x=(x>>>1)^((x&1)?0xedb88320:0)
 return x
})
function crc32(bytes){
 let value=0xffffffff
 for(const n of bytes)value=(value>>>8)^table[(value^n)&255]
 return (value^0xffffffff)>>>0
}
function archive(files){
 const local=[],directory=[]
 let offset=0
 const seen=new Set()
 for(const [path,bytes] of files){
  const name=Buffer.from('Astra-Studies/'+path)
  assert(/^[\w.-]+(?:\/[\w.-]+)*$/.test(path)&&!path.includes('..')&&!seen.has(path))
  assert(bytes.length<0xffffffff&&offset+bytes.length<0xffffffff)
  seen.add(path)
  // ZIP 2.0, method 0, ASCII entry names and a fixed DOS date (1980-01-01).
  const entry=Buffer.alloc(30)
  entry.writeUInt32LE(0x04034b50)
  entry.writeUInt16LE(20,4)
  entry.writeUInt16LE(33,12)
  entry.writeUInt32LE(crc32(bytes),14)
  entry.writeUInt32LE(bytes.length,18)
  entry.writeUInt32LE(bytes.length,22)
  entry.writeUInt16LE(name.length,26)
  local.push(entry,name,bytes)
  const record=Buffer.alloc(46)
  record.writeUInt32LE(0x02014b50)
  record.writeUInt16LE(20,4)
  entry.copy(record,6,4,30)
  record.writeUInt32LE(offset,42)
  directory.push(record,name)
  offset+=entry.length+name.length+bytes.length
 }
 const end=Buffer.alloc(22)
 assert(seen.size<65535)
 end.writeUInt32LE(0x06054b50)
 end.writeUInt16LE(seen.size,8)
 end.writeUInt16LE(seen.size,10)
 end.writeUInt32LE(directory.reduce((n,row)=>n+row.length,0),12)
 end.writeUInt32LE(offset,16)
 return Buffer.concat([...local,...directory,end])
}
function files(){
 const html=fs.readFileSync('src/offline.html','utf8').replace('/*OFFLINE_INDEX*/',()=>JSON.stringify(catalogue).replaceAll('<','\\u003c'))
 const entries=[['index.html',Buffer.from(html)],['LICENSE',fs.readFileSync('LICENSE')]]
 const readme=[
  'Astra Studies · GPT-6.3 Astra','',
  'Open index.html in a browser. Eight interactive studies and a blind test run offline.',
  'Each HTML file in play/ can also run on its own. The two briefs files include prompts and checks.',
  'The complete gallery, outside sources and shared replays need a connection.','',
  '解压后用浏览器打开 index.html。八个原创实验和一组盲测都能离线使用。',
  'play 里的单个 HTML 文件可以独立运行。两份 briefs 文档含复现提示词和检查方法。',
  '访问完整版画廊、外部来源和分享的回放链接需要联网。','',project,''
 ].join('\n')
 entries.push(['README.txt',Buffer.from(readme)])
 for(const [n,lang] of ['en','zh-CN'].entries()){
  const content=['# Astra Studies',n?'这些提示词根据本站成品编写，供重新实现时参考。':'Use these briefs to rebuild the originals. Each includes an observable check.']
  for(const c of catalogue){
   content.push('## '+c.number+' · ['+c.name[n]+']('+c.page+')',c.prompt[n],(n?'**检查方法**　':'**Check**  ')+c.check[n])
  }
  entries.push(['briefs.'+lang+'.md',Buffer.from(content.join('\n\n')+'\n')])
 }
 for(const c of catalogue){
  entries.push([c.page,fs.readFileSync(c.page)])
  const cover='assets/gallery/'+c.id+'.jpg'
  entries.push([cover,fs.readFileSync(cover)])
 }
 return entries
}
function build(){
 fs.mkdirSync('downloads',{recursive:true})
 fs.writeFileSync(target,archive(files()))
}
module.exports={build,archive,files,target}
