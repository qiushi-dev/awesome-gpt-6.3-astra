"""Cross-check public status labels against a versioned collection of prompt files.

Only post IDs, topic tags and file locations are exported. Prompt wording and media remain upstream.
"""
import argparse,csv,json,re,urllib.request
from pathlib import Path

root=Path(__file__).resolve().parents[1]
data=root/'data'
repo='motionvideohq/awesome-gpt-6-3-astra-motion-design'
target=data/'prompt-paths.tsv'
terms={'characters','music','shapes','kinetic-type','particles','product-ui','photos','diagrams','charts','phone','code'}

def fetch(url):
    with urllib.request.urlopen(url,timeout=22) as res:return json.load(res)

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--revision',help='Full Git SHA. Defaults to the sole revision of this source if unambiguous')
    args=parser.parse_args()
    with (data/'leads.tsv').open() as f:
        versions={r['revision'] for r in csv.DictReader(f,delimiter='\t') if r['source']==repo}
    sha=args.revision or (next(iter(versions)) if len(versions)==1 else None)
    if not sha or not re.fullmatch('[0-9a-f]{40}',sha):
        parser.error('Supply --revision with one source commit')
    inventory=fetch('https://api.github.com/repos/'+repo+'/git/trees/'+sha+'?recursive=1')
    if inventory.get('truncated'):raise ValueError('incomplete upstream tree')
    paths={item['path'] for item in inventory['tree'] if item.get('size',0)>0 and item.get('mode')=='100644'}
    videos=fetch('https://raw.githubusercontent.com/'+repo+'/'+sha+'/data/videos.json')
    authors={r['id']:r['by'].lower() for r in json.loads((data/'posts.json').read_text())['rows']}
    links={}
    if target.exists():
        with target.open() as f:
            for key,rev,name,*tags in csv.reader(f,delimiter='\t'):
                if key in authors and tags:links[key]=(rev,name,tags[0])
    count=0
    for v in videos:
        m=re.fullmatch(r'https://x\.com/(\w{1,15})/status/(\d{19})',v.get('post_url',''),re.ASCII)
        if not m or authors.get(m[2])!=m[1].lower() or v.get('model')!='GPT-6.3 Astra':continue
        slug=v['slug']
        if not re.fullmatch('[a-zA-Z0-9_-]{1,100}',slug) or not str(v.get('prompt') or '').strip():continue
        if 'prompts/'+slug+'.md' not in paths:continue
        if m[2] not in links:count+=1
        topics=','.join(k for k in v.get('categories',[]) if k in terms) or 'motion'
        links.setdefault(m[2],(sha,slug,topics))
    with target.open('w') as f:
        for key in sorted(links):f.write('\t'.join((key,*links[key]))+'\n')
    print(count,'new prompt links;',len(links),'total')

if __name__=='__main__':main()
