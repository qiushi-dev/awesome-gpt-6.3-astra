"""Collect optional public counters into an ignored local cache, then export.

No login. No private feeds. No media download. Each request concerns a known
public status ID. Do not commit the cache or try to work around service limits.
"""
import argparse, concurrent.futures as futures, csv, datetime, json, time, threading, re
import urllib.request, urllib.error
from pathlib import Path
from collections import Counter
root=Path(__file__).resolve().parents[1]
folder=root/'.cache'/'metrics'
folder.mkdir(exist_ok=True,parents=True)
data=root/'data'
args=argparse.ArgumentParser()
args.add_argument('--limit',type=int,default=100)
args.add_argument('--export',action='store_true')
args.add_argument('--max-age',type=int,default=0,help='Refresh local observations older than N hours. Default fills gaps only.')
args.add_argument('--near',action='store_true',help='Recheck only below-threshold posts at 70%% or more of any cutoff. Requires --max-age.')
args.add_argument('--leads',type=Path,help='Optional JSON object keyed by public post ID')
args.add_argument('--only-leads',action='store_true')
a=args.parse_args()
rows=json.loads((data/'posts.json').read_text())['rows']
if a.near:
    if a.max_age<1 or a.leads or a.export:args.error('use --near with --max-age >= 1 on the existing index only')
    def proximity(row):
        m=row['samples'].get('M',{})
        if row['hits'] or not all(k in m for k in ('likes','saves','replies')):return 0
        return max(m['likes']/300,m['saves']/300,m['replies']/100)
    rows=[r for r in rows if .7<=proximity(r)<=1]
if a.leads:
    leads=[{'id':k,'likes':0,'saves':None} for k in json.loads(a.leads.read_text())]
    if a.only_leads:rows=leads
    else:rows.extend(leads)
if a.export and (data/'leads.tsv').exists():
    ids={r['id'] for r in rows}
    for manifest in ('leads.tsv','context.tsv','readings.tsv'):
        with (data/manifest).open() as f:
            for r in csv.DictReader(f,delimiter='\t'):
                if r['id'] not in ids:
                    rows.append({'id':r['id']});ids.add(r['id'])
keys=['id','at','likes','replies','saves','views','reposts','lang']
dest=data/'metrics.tsv'
out={}
if dest.exists():
    with dest.open() as f:out={r['id']:r for r in csv.DictReader(f,delimiter='\t')}
now=time.time()
def path(row):
    assert re.fullmatch('[0-9]{17,20}',row['id'])
    return folder/(row['id']+'.json')
def get(row):
    if path(row).is_file():
        return json.loads(path(row).read_text())
    return out.get(row['id'])
if a.export:
    # Retain the first comparable observation. Do not infer missing metrics.
    first_file=data/'baselines.tsv'
    first={}
    if first_file.exists():
        with first_file.open() as file:
            first={r['id']:r for r in csv.DictReader(file,delimiter='\t')}
    def complete(obs):return all(str(obs.get(k,'')).isdigit() for k in ('likes','saves','replies'))
    for row in rows:
        record=get(row)
        if record and record.get('at','')>=out.get(row['id'],{}).get('at',''):
            old=out.get(row['id'])
            if old and record['at']>old['at'] and complete(old) and complete(record):
                first.setdefault(row['id'],old)
            out[row['id']]=record
    with (data/'review.tsv').open() as f:
        for decision in csv.DictReader(f,delimiter='\t'):
            if decision['skip']=='post':out.pop(decision['id'],None)
    with first_file.open('w') as f:
        w=csv.DictWriter(f,fieldnames=['id','at','likes','saves','replies'],extrasaction='ignore',delimiter='\t',lineterminator='\n')
        w.writeheader()
        for key in sorted(first):
            if key in out:w.writerow(first[key])
    with dest.open('w') as f:
        w=csv.DictWriter(f,fieldnames=keys,extrasaction='ignore',delimiter='\t',lineterminator='\n')
        w.writeheader()
        for key in sorted(out):
            item=out[key]
            w.writerow({**item,'lang':item.get('lang') or 'und'})
    print(len(out),'counter snapshots');raise SystemExit
def due(row):
    value=get(row)
    if not value:return True
    return a.max_age>0 and now-datetime.datetime.fromisoformat(value['at'].replace('Z','+00:00')).timestamp()>a.max_age*3600
lock=threading.Lock()
blocked=threading.Event()
last=0
def read(row):
    global last
    key=row['id']
    with lock:
        if blocked.is_set():return 'paused'
        time.sleep(max(0,.30+last-time.monotonic()))
        last=time.monotonic()
    req=urllib.request.Request('https://api.fxtwitter.com/2/status/'+key,headers={'User-Agent':'AstraStudies/1.0 (+https://github.com/qiushi-dev/awesome-gpt-6.3-astra)'})
    try:
        with urllib.request.urlopen(req,timeout=18) as f:
            status=json.load(f).get('status') or {}
        if str(status.get('id'))!=key or status.get('type')!='status':return 'missing'
        if status.get('author',{}).get('protected'):return 'private'
        stamp=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
        rec={'id':key,'at':stamp}
        for k in keys[2:-1]:
            x=status.get('bookmarks' if k=='saves' else k)
            if type(x)==int and x>=0:rec[k]=x
        if not any(k in rec for k in ('likes','saves','replies')):return 'empty'
        if re.fullmatch('[a-zA-Z-]{2,10}',status.get('lang') or ''):rec['lang']=status['lang']
        # Short working note for manual classification. Only counters go to Git.
        note=(status.get('article') or {}).get('title') or status.get('text') or ''
        if a.only_leads:
            rec['eligible']=bool(re.search(r'6[.-]3|6 3|6_3',note)) and not status.get('possibly_sensitive')
            rec['url']=status.get('url','')
        (folder/(key+'.txt')).write_text(note[:240])
        temp=path(row).with_suffix('.tmp')
        temp.write_text(json.dumps(rec));temp.replace(path(row))
        return 'ok' if 'saves' in rec else 'partial'
    except urllib.error.HTTPError as exc:
        if exc.code in (401,403,429):blocked.set()
        return str(exc.code)
    except (TimeoutError,OSError,ValueError) as exc:return type(exc).__name__
pool=[r for r in rows if due(r)]
pool.sort(key=lambda x:(get(x) is not None, x['saves'] is not None, -int(x['likes'] or 0)))
if a.near:pool.sort(key=lambda r:(-proximity(r),r['id']))
pool=pool[:max(0,a.limit)]
print('pending',len(pool),flush=True)
count=Counter()
with futures.ThreadPoolExecutor(max_workers=2 if a.only_leads else 4) as ex:
    for i,result in enumerate(ex.map(read,pool),1):
        count[result]+=1
        if i%100==0 and not blocked.is_set():print(i,count,flush=True)
        if i>=20 and count['ok']+count['partial']==0:blocked.set()
print(count)
