"""Resolve public GitHub project links without checking out or executing code.

Only new links are processed by default. Keep snapshots immutable so readers
can see which repository state the reading notes describe.
"""
import argparse
import datetime as dt
import json
import os
from pathlib import Path
import re
import subprocess
import time
from urllib.error import HTTPError
from urllib.request import Request, urlopen

root = Path(__file__).resolve().parents[1]
store = root / 'data' / 'revisions.json'
cache = root / '.cache' / 'readmes'
pattern = re.compile(r'https://github\.com/([a-zA-Z0-9-]+/[\w.-]+)(?:/tree/(main|master)/([\w./-]+))?/?',re.ASCII)
def head(project, branch):
    ref = 'refs/heads/' + branch if branch else 'HEAD'
    result = subprocess.run(
        ['git', '-c', 'credential.helper=', '-c', 'http.followRedirects=false',
         'ls-remote', '--exit-code', 'https://github.com/'+project+'.git', ref],
        env={**os.environ, 'GIT_TERMINAL_PROMPT':'0'},timeout=20,capture_output=True,text=True,check=True)
    sha, name = result.stdout.strip().split()
    if re.fullmatch('[0-9a-f]{40}(?:[0-9a-f]{24})?',sha) and name==ref:
        return sha
    raise ValueError('missing ref')

def readme(project,sha,path):
    blob = (path+'/' if path else '')+'README.md'
    req = Request('https://raw.githubusercontent.com/'+project+'/'+sha+'/'+blob,
                  headers={'User-Agent':'AstraStudies/1.0'})
    try:
        with urlopen(req,timeout=15) as res:
            if res.status!=200 or res.url!=req.full_url:
                raise ValueError('unexpected destination')
            content=res.read(512*1024)
    except HTTPError as e:
        if e.code==404:return False
        raise
    if not content.strip():return False
    # Working copy for editorial review. Never put README contents in Git.
    dest = cache / project / sha / blob
    dest.parent.mkdir(exist_ok=True,parents=True)
    dest.write_bytes(content)
    return True

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--limit',type=int,default=12)
    args=parser.parse_args()
    posts=json.loads((root/'data/posts.json').read_text())['rows']
    data=json.loads(store.read_text()) if store.exists() else {}
    queue=list(dict.fromkeys(r['code'] for r in posts if r.get('code') and r['code'] not in data))
    heads={}
    failed=0
    for url in queue[:max(0,args.limit)]:
        m=pattern.fullmatch(url)
        if not m or any(x in ('.','..','') for x in url[19:].strip('/').split('/')):continue
        repo,branch,path=m.groups()
        path=(path or '').rstrip('/')
        try:
            if (repo,branch) not in heads:heads[repo,branch]=head(repo,branch)
            sha=heads[repo,branch]
            doc=readme(repo,sha,path)
            if path and not doc:
                print('No README at exact subdirectory, leaving link unpinned',url)
                continue
            stamp=dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
            data[url]=dict(sha=sha,checked=stamp,readme=doc)
            print('Pinned',repo,sha[:8],path,doc,flush=True)
            failed=0
        except (OSError,subprocess.SubprocessError,ValueError) as e:
            print('Skipped',url,type(e).__name__,getattr(e,'code',''),flush=True)
            failed+=1
            if getattr(e,'code',0) in (401,403,429) or failed>=3:break
        finally:
            time.sleep(.55)
    store.write_text(json.dumps(data,sort_keys=True,indent=2)+'\n')
    print(len(data),'pin records')
if __name__=='__main__':main()
