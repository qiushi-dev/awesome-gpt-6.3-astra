"""Check only public project Pages URLs explicitly present in a pinned README.

No web page scripts run. No cookies, login, redirects or site discovery.
"""
import argparse
import datetime as dt
import json
from pathlib import Path
import re
from urllib.error import HTTPError
from urllib.request import Request, build_opener, HTTPRedirectHandler
import time

ROOT=Path(__file__).resolve().parents[1]
DATA=ROOT/'data'
PATH=DATA/'landings.json'

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self,*args):return None

opener=build_opener(NoRedirect)

def read(url,typ):
    request=Request(url,headers={'User-Agent':'AstraStudies/1.0'})
    with opener.open(request,timeout=15) as res:
        if res.status!=200 or res.url!=url or res.headers.get_content_type()!=typ:
            raise ValueError('unexpected response')
        return res.read(512*1024).decode('utf-8','replace')

def check(project,pin):
    m=re.fullmatch(r'https://github\.com/([A-Za-z0-9-]+)/([\w.-]+)/?',project,re.ASCII)
    if not m or not pin['readme']:return
    owner,name=m.groups()
    sha=pin['sha']
    if not re.fullmatch('[0-9a-f]{40}(?:[0-9a-f]{24})?',sha) or name in ('.','..'):return
    file=ROOT/'.cache'/'readmes'/owner/name/sha/'README.md'
    if file.is_file():
        text=file.read_text(errors='replace')
    else:
        text=read('https://raw.githubusercontent.com/'+owner+'/'+name+'/'+sha+'/README.md','text/plain')
    # Match a primary project path, excluding other websites, images and subpages.
    url='https://'+owner.lower()+'.github.io/'+name+'/'
    if not re.search(re.escape(url.rstrip('/'))+r'''/?(?=$|[)\s>"'*])''',text,re.I):return
    html=read(url,'text/html')
    if not re.search(r'<(?:html|head|body)\b',html,re.I):return
    if not re.search(r'<(?:canvas|script|iframe)\b',html,re.I):return
    if re.search(r'<meta[^>]+http-equiv\s*=\s*["\x27]?refresh',html,re.I):return
    heading=re.search(r'<title[^>]*>(.*?)</title>',html,re.I|re.S)
    print(url, (heading.group(1).strip()[:72] if heading else 'Untitled'),flush=True)
    return {'url':url,'sha':sha,'checked':dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--refresh',action='store_true')
    args=parser.parse_args()
    links=json.loads(PATH.read_text()) if PATH.exists() else {}
    pins=json.loads((DATA/'revisions.json').read_text())
    for project,pin in pins.items():
        if not args.refresh and links.get(project,{}).get('sha')==pin['sha']:continue
        try:
            observation=check(project,pin)
            if observation:links[project]=observation
        except (ValueError,OSError) as err:
            print('Skipped',project,type(err).__name__,getattr(err,'code',''))
            if isinstance(err,HTTPError) and err.code in (401,403,429):break
        time.sleep(.35)
    PATH.write_text(json.dumps(links,indent=2,sort_keys=True)+'\n')
    print(len(links),'Pages readings')
if __name__=='__main__':main()
