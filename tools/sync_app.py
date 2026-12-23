#!/usr/bin/env python3
"""Keeps app.css / app.js (used by the golfer, season and coach pages) in step with index.html.
Runs automatically on GitHub after every push (see .github/workflows/sync-app.yml). No browser needed."""
import re, hashlib, os, glob
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src=open('index.html',encoding='utf-8').read();si=src.index('<script>')
css='\n'.join(re.findall(r'<style>(.*?)</style>',src[:si],re.S));js='\n'.join(re.findall(r'<script>(.*?)</script>',src[si:],re.S))
v=hashlib.sha1((css+js).encode()).hexdigest()[:8]
open('app.css','w',encoding='utf-8').write(css);open('app.js','w',encoding='utf-8').write(js)
n=0
for f in glob.glob('*/**/index.html',recursive=True)+['404.html']:
    if f.startswith(('assets','clips','tools','.')) or not os.path.exists(f):continue
    s=open(f,encoding='utf-8').read();t=re.sub(r'/app\.(css|js)\?v=[0-9a-f]+',lambda m:f'/app.{m.group(1)}?v={v}',s)
    if t!=s:open(f,'w',encoding='utf-8').write(t);n+=1
print('app version',v,'·',n,'pages updated')
