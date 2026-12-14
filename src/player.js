// A frame is a pure function of the permalink, viewport, and local rasterizer.
const query=new URLSearchParams(location.search);
function param(k,def,lo,hi){
  const n=query.has(k)?Number(query.get(k)):NaN;
  return Number.isFinite(n)?clamp(n,lo,hi):def;
}
let zh=query.has('lang')?query.get('lang')==='zh':/^zh/i.test(navigator.language);
const tr=pair=>pair[+zh];
let seed=Math.round(param('seed',6301,0,999999)), mode=Math.round(param('m',0,0,2)),
    value=Math.round(param('v',cfg.start,0,100)), t=param('t',cfg.id==='phase'?3.35:6,0,cfg.duration);
let playing=!query.has('t')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
let traced=cfg.id==='drift'&&query.get('trace')==='1', audio=null, sound=false;
let W,H,study,then=0,dirty=true,point=null,notice;
const clock=$('#clock'),range=$('#range'),pause=$('#pause'),extra=$('#extra');
clock.max=cfg.duration;range.value=value;
function label(button,txt) {
  (button.querySelector('span')||button).textContent=txt;
  button.title=txt;button.setAttribute('aria-label',txt);
}
function localize(){
  document.documentElement.lang=zh?'zh-CN':'en';
  document.title=tr(cfg.name)+' · Astra Studies';
  $('h1').textContent=tr(cfg.name);
  $('#tag').textContent='GPT-6.3 Astra  /  '+cfg.number;
  $('#lang').textContent=zh?'EN':'中文';
  $('#back').href=(/\/play\//.test(location.pathname)?'../index.html':'https://qiushi-dev.github.io/awesome-gpt-6.3-astra/')+'?lang='+(zh?'zh':'en');
  $('#back').setAttribute('aria-label',tr(['Gallery','互动作品']));
  label($('#guide'),tr(['Brief + code','提示词与源码']));
  $('#done').setAttribute('aria-label',tr(['Close','关闭']));
  label($('#copyPrompt'),tr(['Copy brief','复制提示词']));
  $('#source').setAttribute('aria-label',tr(['View source on GitHub','在 GitHub 上查看源码']));
  $('#htmlFile').setAttribute('aria-label',tr(['Download standalone HTML','下载单文件 HTML']));
  $('dialog input').setAttribute('aria-label',tr(['Frame link','此帧链接']));
  $('#copyManual').setAttribute('aria-label',tr(['Rebuild brief','复现提示词']));
  $('#hint').textContent=tr(cfg.hint);
  $('#knob span').textContent=tr(cfg.axis);
  $('.seed').textContent='#'+String(seed).padStart(6,'0');
  label($('#share'),tr(['Share frame','分享此帧']));
  label($('#mix'),tr(['New seed','换种子']));
  label(pause,playing?'Ⅱ':'▶');
  const p=playing?tr(['Pause','暂停']):tr(['Play','播放']);
  pause.title=p+' (Space)';pause.setAttribute('aria-label',p);
  if(cfg.id==='phase'){
    label(extra,sound?tr(['Sound on','声音开']):tr(['Sound off','声音关']));
    extra.setAttribute('aria-pressed',sound);
  }else if(cfg.id==='drift'){
    label(extra,traced?tr(['Hide trace','隐藏轮廓']):tr(['Trace','显形']));
    extra.setAttribute('aria-pressed',traced);
  }else label(extra,tr(['Field note','创作笔记']));
  for(const [i,btn] of [...$('.modes').children].entries()){
    label(btn,tr(cfg.modes[i]));btn.setAttribute('aria-pressed',mode===i);
  }
  canvas.setAttribute('aria-label',tr(cfg.detail));
}
function init(){
  study=buildStudy(W,H,seed,mode);dirty=true;
}
function resize(){
  const d=min(2,devicePixelRatio||1,2000/max(innerWidth,innerHeight));
  W=canvas.width=max(1,Math.round(innerWidth*d));
  H=canvas.height=max(1,Math.round(innerHeight*d));init();
}
function tell(msg){
  clearTimeout(notice);$('#toast').textContent=msg;$('#toast').style.visibility='visible';
  notice=setTimeout(()=>$('#toast').style.visibility='',2200);
}
function freeze(next){
  playing=next;then=0;dirty=true;localize();
}
function draw(){
  t=Math.round(t*1000)/1000;
  study.render(t,value,traced);
  clock.value=t;$('#timestamp').textContent=t.toFixed(2)+'s';
  dirty=false;
}
function tick(now){
  if(!document.hidden&&playing){
    const delta=then?min(.1,(now-then)/1000):0;
    if(delta>0){
      if(sound&&study.chime) study.chime(audio,t,t+delta);
      t=(t+delta)%cfg.duration;dirty=true;
    }
    then=now;
  }
  if(dirty) draw();
  requestAnimationFrame(tick);
}
function setValue(n){value=clamp(Math.round(n),0,100);range.value=value;dirty=true}
for(let i=0;i<3;i++){
  const b=document.createElement('button');
  b.onclick=()=>{mode=i;init();localize()};$('.modes').appendChild(b);
}
pause.onclick=()=>freeze(!playing);
$('#lang').onclick=()=>{zh=!zh;localize()};
clock.oninput=()=>{freeze(false);t=Number(clock.value);draw()};
range.oninput=()=>setValue(+range.value);
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  point={x:e.clientX,v:value};
};
canvas.onpointermove=e=>{if(point)setValue(point.v+(e.clientX-point.x)*100/innerWidth*(cfg.id==='scroll'?-1:1))};
canvas.onlostpointercapture=()=>{point=null};
$('#mix').onclick=()=>{seed=(Math.imul(seed,1733)+47)>>>0;seed%=1000000;init();localize()};
const dialog=$('dialog');
let resumeAfterGuide=false;
$('#source').href='https://github.com/qiushi-dev/awesome-gpt-6.3-astra/blob/main/src/'+cfg.id+'.js';
$('#htmlFile').href=location.href.split(/[?#]/)[0];
$('#htmlFile').download=cfg.id+'.html';
function note(txt,a,b,link='',materials=false){
  $('#materials').hidden=!materials;$('#copyManual').hidden=true;
  $('#promptNotice').textContent='';
  $('dialog h2').textContent=txt;$('#brief').textContent=a;$('#inspect').textContent=b;
  $('dialog input').hidden=!link;$('dialog input').value=link;
  dialog.showModal();$('.note-body').scrollTop=0;
  if(link){const box=$('dialog input');box.focus();box.select()}
}
$('#done').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{
  if(resumeAfterGuide){resumeAfterGuide=false;freeze(true)}
};
$('#guide').onclick=()=>{
  resumeAfterGuide=playing;
  if(playing)freeze(false);
  label($('#copyPrompt'),tr(['Copy brief','复制提示词']));
  note(tr(['Rebuild brief','复现提示词'])+' · '+tr(cfg.name),tr(cfg.prompt),tr(cfg.check),'',true);
};
$('#copyPrompt').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(tr(cfg.prompt));
    $('#promptNotice').textContent='';$('#copyManual').hidden=true;
    label($('#copyPrompt'),tr(['Copied ✓','已复制 ✓']));
  }catch{
    label($('#copyPrompt'),tr(['Copy brief','复制提示词']));
    $('#promptNotice').textContent=tr(['Select and copy the text','长按文字以复制']);
    const box=$('#copyManual');
    box.value=tr(cfg.prompt);box.hidden=false;box.focus();box.select();
    $('.note-body').scrollTop=$('.note-body').scrollHeight;
  }
};
extra.onclick=async()=>{
  if(cfg.id==='phase'){
    try{
      if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
      if(sound){await audio.suspend();sound=false}
      else{await audio.resume();sound=true;freeze(true)}
    }catch{tell(tr(['Audio unavailable','当前环境不支持音频']))}
  }else if(cfg.id==='drift'){traced=!traced;dirty=true}
  else note(tr(cfg.name),tr(cfg.detail),tr(cfg.check));
  localize();
};
$('#save').onclick=()=>{
  if(dirty)draw();
  const a=document.createElement('a');a.href=canvas.toDataURL('image/png');
  a.download=cfg.id+'-'+seed+'-'+mode+'-'+value+'-'+t+'.png';a.click();
};
$('#share').onclick=async()=>{
  freeze(false);draw();
  const url=new URL(location.href);url.hash='';
  url.search=new URLSearchParams({seed,m:mode,v:value,t,lang:zh?'zh':'en',...(traced?{trace:1}:{})});
  if(location.protocol==='file:'){
    url.href='https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/'+cfg.id+'.html'+url.search;
  }else history.replaceState({},'',url);
  try{await navigator.clipboard.writeText(url.href);tell(tr(['Frame link copied','此帧链接已复制']))}
  catch{note(tr(['Frame link','此帧链接']),tr(cfg.check),'',url.href)}
};
function hide(){document.body.classList.toggle('clean')}
$('#minimal').onclick=hide;$('#restore').onclick=hide;
addEventListener('keydown',e=>{
  if(dialog.open||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.code==='KeyH'||(e.code==='Escape'&&document.body.classList.contains('clean')))hide();
  if(e.code==='Space'&&!e.repeat&&e.target.tagName!=='BUTTON'){
    e.preventDefault();freeze(!playing);
  }
});
document.addEventListener('visibilitychange',()=>{then=0});
addEventListener('resize',resize);
resize();localize();draw();requestAnimationFrame(tick);
