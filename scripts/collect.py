"""Join public post metadata, keeping the clock and provenance of each source.
No X login or credentials. A repeat build uses the revisions in sources.json.
"""
import argparse, csv, datetime as dt, json, re, subprocess, urllib.request
from pathlib import Path
from urllib.parse import urlsplit
from collections import Counter

ROOT=Path(__file__).resolve().parent.parent
DATA=ROOT/'data'
p=argparse.ArgumentParser()
p.add_argument('--refresh',action='store_true',help='Resolve the latest public source revisions first')
p.add_argument('--cache',type=Path,default=ROOT/'.cache'/'index')
args=p.parse_args()
cache=args.cache.resolve()
cache.mkdir(exist_ok=True,parents=True)
def fetch(url):
    with urllib.request.urlopen(url,timeout=40) as r:
        return r.read()
def save(path,obj):
    path.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
sources=json.loads((DATA/'sources.json').read_text())
repos=sources['repos']
if args.refresh:
    for name,src in repos.items():
        current=json.loads(fetch('https://api.github.com/repos/'+src['slug']+'/commits/main'))
        src['sha']=current['sha']
        src['at']=current['commit']['committer']['date']
    sources['snapshot']=dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
def table(k):
    z=repos[k]
    path=cache/(z['sha']+'.json')
    if not path.exists():
        raw=fetch('https://raw.githubusercontent.com/'+z['slug']+'/'+z['sha']+'/'+z['path'])
        json.loads(raw)
        path.write_bytes(raw)
    return json.loads(path.read_text())
def eval_docs():
    repo=cache/'eval'
    src=repos['E']
    if not repo.exists():
        subprocess.run(['git','clone','--filter=blob:none','--no-checkout','--depth=1','https://github.com/'+src['slug']+'.git',str(repo)],check=True)
    def git(*cmd):return subprocess.check_output(['git','-C',str(repo),*cmd],text=True).strip()
    assert git('remote','get-url','origin')=='https://github.com/'+src['slug']+'.git'
    if git('rev-parse','HEAD')!=src['sha']:
        git('fetch','--depth=1','origin',src['sha'])
    git('sparse-checkout','set','cases','comparisons')
    git('checkout','--detach',src['sha'])
    return sorted(path for sub in ['cases','comparisons'] for path in (repo/sub).glob('*.md'))
board=table('F')
shelf=table('W')
items={}
# Keep editorial exclusions stable when any upstream file changes.
with (DATA/'review.tsv').open() as f:
    reviewed=list(csv.DictReader(f,delimiter='\t'))
bad={r['id'] for r in reviewed if r['skip']=='post'}
def post_id(url):
    m=re.fullmatch(r'https://(?:x|twitter)\.com/(\w{1,15})/status/(\d{17,20})(?:[?#].*)?',url or '')
    return m.groups() if m else (None,None)
def get(url):
    author,key=post_id(url)
    if not key or key in bad:return None
    # /i/status/ is an authorless X permalink. Only attach its observations
    # to a post already identified from a named link with this exact ID.
    if author.lower()=='i':return items.get(key)
    when=dt.datetime.fromtimestamp(((int(key)>>22)+1288834974657)/1000,dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    if when<board['release']['at'] or author.lower() in {'openai','chatgpt','openaidevs','openainewsroom'}:return None
    return items.setdefault(key,dict(id=key,by=author,at=when,topic='more',samples={}))
def safe_link(row,url,kind):
    u=urlsplit(url or '')
    if u.scheme!='https' or not u.hostname or u.username or u.password or u.port or u.query or u.hostname in ('x.com','youtube.com','t.co','youtu.be','twitter.com') or len(url)>210:return
    if kind=='code' and u.hostname not in ('github.com','gitlab.com','codepen.io','gist.github.com'):return
    if not re.fullmatch(r'[\w.\-]+',u.hostname) or re.search(r'[^\w.\-/:#~@%+]',url):return
    row.setdefault(kind,url)
def measure(at,likes=None,replies=None,saves=None,views=None,reposts=None):
    return {k:v for k,v in zip(['at','likes','replies','saves','views','reposts'],[at,likes,replies,saves,views,reposts]) if v is not None}
# Short discovery terms are controlled vocabulary. Do not relay post text or prompts.
signals={
 'Blender':'blender|bpy','Three.js':r'three\.?js','WebGL':'webgl','WebGPU':'webgpu','Unreal':'unreal engine|ue5','HTML':r'\bhtml','SVG':r'\bsvg\b','C++':r'c\+\+','Python':'python','Godot':'godot','Unity':r'\bunity\b','shader':'shader|glsl','simulation':'simulat|模拟|シミュ','physics':'physics|物理','music':'music|midi|piano|guitar|instrument|音乐|吉他|ピアノ|音楽','audio':r'\baudio|sound|voice|音频|音声|配音','video':'video|film|movie|视频|映画|動画','game':r'\bgame|gaming|游戏|ゲーム','3D':r'\b3d|三维','animation':'animat|动画|アニメ','design':'design|设计|デザイン','web':'website|frontend|browser|网页|浏览器','sport':'soccer|football|match|tennis|basketball|体育|足球|篮球','explain':'tutorial|explainer|breakdown|解説|解说|科普|教程','cinema':'cinema|trailer|电影|预告','dance':'dance|dancing|舞蹈','city':'city|town|station|metro|street|城市|地铁','water':'water|ocean|sea |海洋|水面','space':'space |planet|orbit|银河|太空','race':'racing|race |driving|赛车','architecture':'architect|cathedral|palace|reconstruct|建筑|重建','Codex':'codex','persistent':'persisten|持续模式','comparison':'versus| vs |对比|比较'
}
patterns=[(key,re.compile(pattern,re.I)) for key,pattern in signals.items()]
for entry in board['projects']:
    flags=set(entry.get('flags',[]))
    if flags.intersection({'needs-review','post-unavailable','stats-unverified','pre-release'}) or entry.get('official'):
        bad.add(post_id(entry['x']['url'])[1]); continue
    row=get(entry['x']['url'])
    if not row:continue
    stats=entry['stats']
    row['samples']['F']=measure(stats['at'],stats.get('likes'),stats.get('replies'),None,stats.get('views'),stats.get('reposts'))
    row['topic']=entry['category']
    words=' '.join([entry.get('proof',''),entry['what']['en'],entry['title']['en']])
    row['tags']=[label for label,regex in patterns if regex.search(words)][:6]
    if entry.get('prompt'):row['briefSignal']=True
    if 'link-broken' not in flags:
        for link in entry.get('links',[]):
            name=link['label']['en']
            if name in ('Demo','Play it','Open it','Code'):safe_link(row,link['url'],'code' if name=='Code' else 'demo')
topics={'游戏':'games','3D 场景':'3d','网页与工具':'ui','视频与动画（附源码）':'av','video-only':'av'}
for entry in shelf:
    row=get(entry['post'])
    if not row:continue
    row['samples']['W']=measure(repos['W']['at'],entry['likes'])
    row['title']=[entry['title'][:92],entry['title_zh'][:80]]
    row['topic']=topics.get(entry['section'],row['topic'])
    if entry.get('url'):
        safe_link(row,entry['url'],'code' if 'github.com/' in entry['url'] else 'demo')
    for extra in entry.get('extra_links',[]):
        if 'https://github.com/' in extra:safe_link(row,extra.split(' ')[-1],'code')
# Day-level observations and public counters are both retained. A subsequent
# refresh can advance any metric independently. Keep missing measurements null.
if (DATA/'leads.tsv').exists():
    with (DATA/'leads.tsv').open() as f:
        for lead in csv.DictReader(f,delimiter='\t'):
            row=get('https://x.com/'+lead['by']+'/status/'+lead['id'])
            if not row:continue
            if row['topic']=='more':row['topic']=lead['topic']
            row['origin']=lead['source']
# Reviewed web discoveries. The referring site supplies a lead, never its counts.
with (DATA/'readings.tsv').open() as f:
    for c in csv.DictReader(f,delimiter='\t'):
        row=get('https://x.com/'+c['by']+'/status/'+c['id'])
        if not row:continue
        source=urlsplit(c['source'])
        assert source.scheme=='https' and source.hostname and not (source.query or source.username or source.password or source.port)
        assert row['by'].lower()==c['by'].lower() and c['kind'] in {'case','discussion'}
        row.update(topic=c['topic'],title=[c['en'],c['zh']],kind=c['kind'],
                   reading={'source':c['source'],'at':c['read']})
# Reviewed post chains and coverage. Attribution evidence is separate from counters.
with (DATA/'context.tsv').open() as f:
    for c in csv.DictReader(f,delimiter='\t'):
        row=get('https://x.com/'+c['by']+'/status/'+c['id'])
        if not row:continue
        assert c['basis'] in {'quote','thread','body','coverage','report'}
        assert c['by'].lower()==row['by'].lower()
        context={'basis':c['basis'],'url':c['context']}
        row.update(topic=c['topic'],title=[c['en'],c['zh']],note=[c['noteEN'],c['noteZH']],context=context)
        if c['code']!='-':safe_link(row,c['code'],'code')
with (DATA/'observations.tsv').open() as f:
    for o in csv.DictReader(f,delimiter='\t'):
        row=get(o['url'])
        assert row and o['ideaZH'] is not None,o['url']
        row['samples']['X' if o['method']=='post' else 'S']=measure(o['date'],*[int(o[s]) if o[s] else None for s in ['likes','replies','saves','views','reposts']])
        row.update(title=[o['en'],o['zh']],note=[o['ideaEN'],o['ideaZH']],topic=o['category'],lens=o['lens'])
        for key in ('demo','code'):
            if o[key]:
                row.pop(key,None);safe_link(row,o[key],key)
# Run after the independent bylines above so generic status links can
# contribute counts without creating a fictitious @i or guessing from prose.
for path in eval_docs():
    body=path.read_text()
    m=re.search(r'https://x\.com/\w+/status/\d+',body)
    if not m:continue
    row=get(m.group())
    if not row:continue
    m=re.search(r'\| Original post \| (.+?) \(as of (\d{4}-\d\d-\d\d)\)',body)
    if not m:continue
    def num(k):
        n=re.search(r'([\d.,]+)([kKmM]?) '+k,m[1])
        if n:return round(float(n[1].replace(',',''))*dict(k=1000,m=1000000).get(n[2].lower(),1))
    row['samples']['E']=measure(m[2],*[num(s) for s in ['likes','replies','bookmarks','views','reposts']])
    row['eval']=str(path.relative_to(cache/'eval'))
    if not row.get('title'):
        name=path.stem.replace('-',' ').capitalize()
        row['title']=[name,name]
with (DATA/'labels.tsv').open() as f:
    for key,kind,en,zh in csv.reader(f,delimiter='\t'):
        if key in items and not items[key].get('note'):
            items[key].update(title=[en,zh],kind=kind)
# Keep the work's counts separate from replies, including replies that have
# independent entries in the index. One work may have several creator links.
reply_kinds=('prompt','source','demo','process')
threads={}
reply_ids=set()
traces={}
with (DATA/'reply-traces.tsv').open() as f:
    for trace in csv.DictReader(f,delimiter='\t'):
        key=trace['reply']
        chain=trace['path'].split(',')
        assert key not in traces and chain[-1]==key
        assert all(re.fullmatch(r'\d{19}',b) and a<b for a,b in zip([trace['post']]+chain,chain))
        traces[key]=(trace['post'],dict(path=chain,traceRead=trace['checked']))
with (DATA/'replies.tsv').open() as f:
    for e in csv.DictReader(f,delimiter='\t'):
        row=items[e['post']]
        assert row['by'].lower()==e['by'].lower()
        kind=e['kind']
        assert kind in reply_kinds and re.fullmatch(r'\d{19}',e['reply']) and int(e['reply'])>int(row['id'])
        assert e['reply'] not in reply_ids and (e['post'] not in threads or row['topic']==e['topic'])
        reply_ids.add(e['reply'])
        row['topic']=e['topic']
        item=dict(kind=kind,url='https://x.com/'+row['by']+'/status/'+e['reply'],
                  threadRead=e['threadRead'],replyRead=e['replyRead'],note=[e['en'],e['zh']])
        if e['reply'] in traces:
            root,evidence=traces.pop(e['reply'])
            assert root==row['id'] and evidence['traceRead']>=max(e['threadRead'],e['replyRead'])
            item.update(evidence)
        if kind in ('demo','source'):
            field='demo' if kind=='demo' else 'code'
            target=e['resource']
            safe_link(row,target,field)
            assert row.get(field,'').rstrip('/')==target.rstrip('/') and target.startswith('https://'),e['reply']
            item['resource']=target
        else:assert e['resource']=='-'
        if e['html']!='-':
            assert kind=='demo'
            item['htmlAt']=e['html']
        threads.setdefault(e['post'],[]).append(item)
assert not traces,'Reply path does not match a published reply'
for key,links in threads.items():
    # Keep authorReply as the main shortcut for readers of earlier snapshots.
    links.sort(key=lambda a:(reply_kinds.index(a['kind']),a['url']))
    items[key]['authorReply']=links[0]
    if len(links)>1:items[key]['additionalReplies']=links[1:]
# An author may publish a demo alongside code, or a template behind a link.
# Preserve the single reply ID and a separate HTML check for each extra link.
with (DATA/'reply-links.tsv').open() as fh:
    for entry in csv.DictReader(fh,delimiter='\t'):
        key,reply,kind,target=entry['post'],entry['reply'],entry['kind'],entry['url']
        row=items[key]
        msg=next(r for r in threads[key] if r['url'].endswith('/'+reply))
        assert kind in ('demo','template') and msg['kind']!=kind
        assert kind!='template' or msg['kind']=='prompt'
        assert msg['replyRead']<=entry['html']
        assert kind not in row and not any(link['kind']==kind for link in row.get('also',[]))
        safe_link(row,target,kind)
        assert row.get(kind)==target
        row.setdefault('also',[]).append(dict(reply=reply,kind=kind,html=entry['html']))
if (DATA/'metrics.tsv').exists():
    with (DATA/'metrics.tsv').open() as f:
        for rec in csv.DictReader(f,delimiter='\t'):
            if rec['id'] not in items:continue
            row=items[rec['id']]
            row['samples']['M']=measure(rec['at'],*[int(rec[k]) if rec.get(k) else None for k in ('likes','replies','saves','views','reposts')])
            if rec.get('lang'):row['lang']=rec['lang']
# Compare complete public observations only from the same intermediary.
thresholds={'likes':300,'saves':300,'replies':100}
with (DATA/'baselines.tsv').open() as file:
    for rec in csv.DictReader(file,delimiter='\t'):
        row=items.get(rec['id'])
        if not row:continue
        now=row['samples'].get('M',{})
        if not all(k in now for k in thresholds) or rec['at']>=now.get('at',''):continue
        row['baseline']={'at':rec['at'],**{k:int(rec[k]) for k in thresholds}}
# Manually reviewed public links from the post body. The post read and HTML
# response are independent observations. Never visit upstream links while building.
direct=set()
with (DATA/'direct.tsv').open() as file:
    for entry in csv.DictReader(file,delimiter='\t'):
        key,kind,url=entry['id'],entry['kind'],entry['url']
        assert kind in {'demo','code'} and (key,kind) not in direct
        direct.add((key,kind))
        row=items.get(key)
        if not row:continue
        if kind in row and row[kind].rstrip('/')!=url.rstrip('/'):continue
        safe_link(row,url,kind)
        assert row.get(kind,'').rstrip('/')==url.rstrip('/')
        row['topic']=entry['topic']
        record={'read':entry['read']}
        if entry['html']!='-':
            assert kind=='demo'
            record['html']=entry['html']
        row.setdefault('direct',{})[kind]=record
# A single X post can link a whole series. Keep a single status ID and
# one set of counters. Retain the first URL for existing JSON consumers.
for key,group in json.loads((DATA/'demo-sets.json').read_text()).items():
    row=items[key]
    assert row['by']==group['by'] and row['at']<=group['read']
    urls=set()
    for project in group['items']:
        target={}
        safe_link(target,project['url'],'demo')
        assert target.get('demo') and target['demo'] not in urls
        assert group['read']<=project['html']
        urls.add(target['demo'])
    assert len(urls)>1 and 'demo' not in row
    row.update(demo=group['items'][0]['url'],demoSet=group)
# Reviewed GitHub Pages matches. Never infer code links solely from a project name.
with (DATA/'pages-sources.tsv').open() as fh:
    for rec in csv.DictReader(fh,delimiter='\t'):
        r=items.get(rec['id'])
        if not r or r.get('code') or not r.get('demo'):continue
        name=rec['repo']
        assert re.fullmatch(r'[a-zA-Z0-9-]+/[a-zA-Z0-9_.-]+',name)
        owner,project=name.split('/')
        if r['demo'].rstrip('/')!='https://'+owner.lower()+'.github.io/'+project:continue
        safe_link(r,'https://github.com/'+name,'code')
        if r.get('code'):r['repoMatch']=rec['evidence']
# Link to an immutable commit rather than silently following future changes.
pins=json.loads((DATA/'revisions.json').read_text())
landings=json.loads((DATA/'landings.json').read_text())
hide_demo={d['id'] for d in reviewed if d['skip']=='demo'}
hide_code={d['id'] for d in reviewed if d['skip']=='code'}
for row in items.values():
    code=row.get('code')
    if not code or code not in pins or row["id"] in hide_code:continue
    m=re.fullmatch(r'https://github\.com/([a-zA-Z0-9-]+/[\w.-]+)(?:/tree/(?:main|master)/([\w./-]+))?/?',code,re.ASCII)
    pin=pins[code]
    assert m and re.fullmatch('[a-f0-9]{40}(?:[a-f0-9]{24})?',pin['sha'])
    repo,path=m.groups()
    link='https://github.com/'+repo+'/tree/'+pin['sha']+('/'+path if path else '')
    row['revision']={**pin,'url':link}
    landing=landings.get(code)
    if not landing or landing['sha']!=pin['sha'] or row['id'] in hide_demo:continue
    owner,project=repo.split('/')
    assert landing['url']=='https://'+owner.lower()+'.github.io/'+project+'/'
    safe_link(row,landing['url'],'demo')
    if row.get('demo','').rstrip('/')==landing['url'].rstrip('/'):
        row['htmlAt']=landing['checked']
if (DATA/'prompt-paths.tsv').exists():
    with (DATA/'prompt-paths.tsv').open() as file:
        for key,sha,slug,terms in csv.reader(file,delimiter='\t'):
            if key not in items:continue
            assert re.fullmatch('[a-f0-9]{40}',sha) and re.fullmatch('[A-Za-z0-9_-]{1,100}',slug)
            items[key]['motion']=terms.split(',')
            items[key]['promptLink']='https://github.com/motionvideohq/awesome-gpt-6-3-astra-motion-design/blob/'+sha+'/prompts/'+slug+'.md'
# Creator-published files have a different provenance from community transcriptions.
with (DATA/'project-prompts.tsv').open() as fh:
    for f in csv.DictReader(fh,delimiter='\t'):
        r=items[f['post']]
        assert r['revision']['sha']==f['sha'] and not r.get('promptLink')
        assert re.fullmatch(r'(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-]+[.](?:md|txt)',f['file'])
        r['promptLink']=r['revision']['url'].replace('/tree/','/blob/')+'/'+f['file']
        r['projectPrompt']=True
        r['motion']=[]
for decision in reviewed:
    field=decision['skip']
    assert field in ('post','code','demo') and decision['reason']
    if field!='post' and decision['id'] in items:
        row=items[decision['id']]
        row.pop(field,None)
        if 'direct' in row:
            row['direct'].pop(field,None)
            if not row['direct']:row.pop('direct')
        if field=='code':row.pop('repoMatch',None)
def latest(row,metric):
    opts=[(k,v) for k,v in row['samples'].items() if metric in v]
    if not opts:return None
    # Day-only observations cannot be ordered to the second. An API reading
    # wins ties on the same calendar day in Shanghai.
    def order(opt):
        name,values=opt
        at=values['at']
        day=at if len(at)==10 else (dt.datetime.fromisoformat(at.replace('Z','+00:00'))+dt.timedelta(hours=8)).date().isoformat()
        return day,'EWFSXM'.index(name),at
    return max(opts,key=order)[0]
for row in items.values():
    row['via']={k:latest(row,k) for k in ('likes','replies','saves','views','reposts')}
    for k,source in row['via'].items():
        row[k]=row['samples'][source][k] if source else None
    row['hits']=[k for k,limit in thresholds.items() if (row[k] or 0)>limit]
    base=row.get('baseline')
    if base and all(base[k]<=t for k,t in thresholds.items()) and any(row['via'][k]=='M' for k in row['hits']):
        row['crossed']=True
filtered=[v for k,v in items.items() if k not in bad and v['samples']]
filtered.sort(key=lambda x:(-int(x['likes'] or 0),x['id']))
assert len(filtered)>100
stamp=max([sources['snapshot']]+[r['samples']['M']['at'] for r in filtered if 'M' in r['samples']])
index=dict(snapshot=stamp,rows=filtered)
out='{"snapshot":"'+stamp+'","rows":[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in filtered)+'\n]}\n'
(DATA/'posts.json').write_text(out)
if args.refresh:save(DATA/'sources.json',sources)
print(len(filtered),'unique |',sum(bool(x['hits']) for x in filtered),'hot |',sum(x.get('saves')!=None for x in filtered),'bookmark counts')
print(Counter(k for x in filtered for k in x['hits']))
print(Counter(k for x in filtered for k in x['samples']))
