"""Optional discovery. Read only public X status links from the listed files.
Prepare candidate IDs, then import after the public counter lookup succeeds.
"""
import argparse, re, csv, json, urllib.request
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
CACHE=ROOT/'.cache'
DATA=ROOT/'data'
CACHE.mkdir(exist_ok=True)
LEADS=CACHE/'leads.json'
manifest=DATA/'leads.tsv'
p=argparse.ArgumentParser()
p.add_argument('--discover',action='store_true')
p.add_argument('--source',help='Restrict discovery to one repository in the source list')
p.add_argument('--import-checked',action='store_true')
args=p.parse_args()
catalog={
'xuanjia-liu/gpt-6.3-astra':'data.js',
'Fangx-AI/fx-promo':'data/films.json',
'motionvideohq/awesome-gpt-6-3-astra-motion-design':'README.md',
'VR-Jobs/ChatGPT-6.3-Astra-1000-Video-Prompts':'README.md',
'momozi1996/awesome-gpt-6.3-astra-games':'README.md',
'hhxpoint/awesome-gpt-6.3astra':'data/works.json',
'mofa-si/awesome-gpt-6-3-astra-videos':'data/collection.json',
'pagepop/awesome-gpt6.3-astra-prompts':'data/cases.json',
'dataelement/awesome-6.3astra':'README.md',
'dataelement/awesome-gpt-6.3-astra':'data/works.json',
'yihui-dev/awesome-gpt-astra-6-3':'data/videos.json',
'GoEnhanceAI/awesome-gpt-6.3-astra-videos':'README.md',
'cheercheung/awesome-gpt-6-3-astra-guide-and-use-cases':'astra-usecase-curated.json',
'BeatAPI/awesome-gpt-6-3-astra-prompts':'data/cases.json',
'coolbat/awesome-gpt-6-3-astra':'data/usecases.json',
'JackChen-me/awesome-gpt-6.3-astra-games':'README.md',
'JackChen-me/awesome-gpt-6.3-astra-blender':'README.md',
'VibeClip/awesome-gpt-6-3-astra':'data/cases.json'
}
def read(url):
    with urllib.request.urlopen(url,timeout=18) as resp:return resp.read()
if args.source and (not args.discover or args.source not in catalog):
    p.error('Use --source with --discover and a repository listed in catalog')
if args.discover:
    seen={r['id'] for r in json.loads((DATA/'posts.json').read_text())['rows']}
    with (DATA/'review.tsv').open() as fh:
        seen.update(r['id'] for r in csv.DictReader(fh,delimiter='\t') if r['skip']=='post')
    found={}
    for name,src in catalog.items():
        if args.source and args.source!=name:continue
        try:
            sha=json.loads(read('https://api.github.com/repos/'+name+'/commits/HEAD'))['sha']
            data=read('https://raw.githubusercontent.com/'+name+'/'+sha+'/'+src).decode()
        except (OSError,ValueError) as exc:
            print(name,exc);continue
        for handle,key in re.findall(r'https?://(?:www\.)?(?:twitter|x)\.com/(\w{1,15})/status/(\d{19})',data):
            if key in seen or key<'2131466959531442389' or handle.lower() in {'i','openai','openaidevs','chatgpt'}: continue
            found.setdefault(key,[handle,name,src,sha])
    LEADS.write_text(json.dumps(found,indent=1))
    print(len(found),'lead IDs')
if args.import_checked:
    records={}
    if manifest.exists():
        with manifest.open() as fh:
            for row in csv.DictReader(fh,delimiter='\t'): records[row['id']]=row
    before=len(records)
    patterns=[
       ('games',r'game|ゲーム|游戏|juego|oyun|jogo|게임'),
       ('3d',r'\b3d|blender|three\.?js|webgl|建模|レンダ|模型制作'),
       ('ui',r'\bUI\b|website|webpage|landing page|前端|网页|网站'),
       ('av',r'video|song|music|film|audio|动画|视频|影片|音频|音楽|動画|映像|ムービー|音声'),
       ('agents',r'agent|自动化|workflow'),('compare',r'compar|\bvs\b|对比|比較')]
    for key,(handle,name,path,sha) in json.loads(LEADS.read_text()).items():
        if not re.fullmatch(r'\d{19}',key) or key in records:continue
        if name not in catalog or path!=catalog[name] or not re.fullmatch(r'[0-9a-f]{40}',sha):continue
        f=CACHE/'metrics'/(key+'.json')
        if not f.exists():continue
        state=json.loads(f.read_text())
        if not state.get('eligible') or state['url'].lower()!='https://x.com/'+handle.lower()+'/status/'+key:continue
        txt=f.with_suffix('.txt').read_text()
        if not re.search(r'gpt[ _.-]*6[._ -]?3|6[.-]3[ _.-]*astra|astra[ _.-]*6[.-]3',txt,re.I):continue
        topic=next((t for t,rx in patterns if re.search(rx,txt,re.I)),'more')
        if name=='motionvideohq/awesome-gpt-6-3-astra-motion-design' and topic=='more':topic='av'
        records[key]=dict(id=key,by=handle,topic=topic,source=name,revision=sha,file=path)
    with manifest.open('w') as f:
        w=csv.DictWriter(f,fieldnames='id by topic source revision file'.split(),delimiter='\t',lineterminator='\n')
        w.writeheader()
        for key in sorted(records):w.writerow(records[key])
    print(len(records)-before,'additional links with an explicit model mention')
