#!/usr/bin/env python3
"""Builds a real page (own address, title and summary) for every golfer, season and coach.
Run from the repo folder with the local test server on :8123, after any change to index.html or data.json:
    python3 tools/build_pages.py
index.html stays the one source file; this writes app.css, app.js, the page folders, 404.html and sitemap.xml."""
import re, json, os, shutil, hashlib, html, datetime
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(ROOT)
SITE='https://nchsboysgolf.github.io'
GEN=['golfers','seasons','coaches','players','records','media']
src=open('index.html',encoding='utf-8').read()

# ---- split index.html into a small shell + shared app.css / app.js ----
si=src.index('<script>')
styles=re.findall(r'<style>(.*?)</style>',src[:si],re.S)
scripts=re.findall(r'<script>(.*?)</script>',src[si:],re.S)
css='\n'.join(styles);js='\n'.join(scripts)
open('app.css','w',encoding='utf-8').write(css);open('app.js','w',encoding='utf-8').write(js)
v=hashlib.sha1((css+js).encode()).hexdigest()[:8]
shell=src[:si];first=True
def stub(m):
    global first
    if first:first=False;return f'<link rel="stylesheet" href="/app.css?v={v}">'
    return ''
shell=re.sub(r'<style>.*?</style>\n?',stub,shell,flags=re.S)
shell=shell+f'<script src="/app.js?v={v}"></script>\n</body>\n</html>\n'
# move the stylesheet link into <head> so the page never flashes unstyled
shell=shell.replace(f'<link rel="stylesheet" href="/app.css?v={v}">','',1).replace('</head>',f'<link rel="stylesheet" href="/app.css?v={v}">\n</head>',1)
LOAD='<main id="app"><p class="band" id="loading">Loading the record book…</p></main>'
assert LOAD in shell

def page(path,title,desc,h1=None,image=None,noindex=False,canon=None):
    e=lambda s:html.escape(s,quote=True)
    url=SITE+(canon or path);s=shell
    s=re.sub(r'<title>.*?</title>',f'<title>{e(title)}</title>',s,count=1)
    s=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{e(desc)}">',s,count=1)
    s=re.sub(r'<link rel="canonical" href="[^"]*">',f'<link rel="canonical" href="{url}">'+('\n<meta name="robots" content="noindex">' if noindex else ''),s,count=1)
    s=re.sub(r'<meta property="og:title" content="[^"]*">',f'<meta property="og:title" content="{e(title)}">',s,count=1)
    s=re.sub(r'<meta property="og:description" content="[^"]*">',f'<meta property="og:description" content="{e(desc)}">',s,count=1)
    s=re.sub(r'<meta property="og:url" content="[^"]*">',f'<meta property="og:url" content="{url}">',s,count=1)
    if image:
        s=re.sub(r'<meta property="og:image" content="[^"]*">\n<meta property="og:image:width" content="\d+">\n<meta property="og:image:height" content="\d+">',f'<meta property="og:image" content="{SITE}/{image}">',s,count=1)
        s=s.replace('<meta name="twitter:card" content="summary_large_image">','<meta name="twitter:card" content="summary">')
    s=s.replace(LOAD,f'<main id="app"><section class="band"><div class="wrap"><h1>{e(h1 or title)}</h1><p>{e(desc)}</p><p id="loading">Loading the record book…</p></div></section></main>')
    out=path.strip('/')
    fn=os.path.join(out,'index.html') if out else None
    if fn:
        os.makedirs(out,exist_ok=True);open(fn,'w',encoding='utf-8').write(s)
    return s

# ---- ask the app itself for every golfer, season and coach ----
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page()
    pg.goto('http://localhost:8123/');pg.wait_for_function('window.__site');pg.wait_for_timeout(500)
    S=pg.evaluate("()=>({P:__site.P.map(p=>({name:p.name,slug:p.slug,y0:p.y0,y1:p.y1,car:p.car,aw:p.aw,nAC:p.nAC,poy:p.poy,stI:p.stI,stT:p.stT,sub70:(p.sub70||[]).length})),coaches:__site.PROG.coaches,HOF:__site.HOF,HS:__site.D.HS||{},CL:(__site.D.CL||[]).map(c=>c[0]),PGRP:__site.PGRP})")
    home_links=pg.evaluate("[...new Set([...document.querySelectorAll('a[href^=\"/coaches/\"]')].map(a=>a.getAttribute('href')))]")
    pg.goto('http://localhost:8123/#seasons');pg.wait_for_timeout(800)
    years=sorted({int(m) for m in re.findall(r'/seasons/(\d{4})/',' '.join(pg.evaluate("[...document.querySelectorAll('a[href^=\"/seasons/\"]')].map(a=>a.getAttribute('href'))")))})
    seas={}
    for y in years:
        pg.goto(f'http://localhost:8123/#s-{y}');pg.wait_for_timeout(250)
        seas[y]=pg.evaluate("[...document.querySelectorAll('main p')].map(p=>p.innerText.trim()).filter(t=>t.length>80&&!/^(Help us|Red marks|Under-par)/.test(t))[0]||''")
    coachd={}
    for l in home_links:
        pg.goto('http://localhost:8123'+l);pg.wait_for_timeout(250)
        coachd[l]=pg.evaluate("[...document.querySelectorAll('main p')].map(p=>p.innerText.trim()).filter(t=>t.length>80)[0]||''")
    b.close()

def cut(t,n=300):
    t=re.sub(r'\s+',' ',t).strip()
    if len(t)<=n:return t
    t=t[:n];return t[:t.rfind(' ')].rstrip(',;:')+'…'
def yrs(l):
    l=sorted(set(l));return ', '.join(map(str,l[:-1]))+(' and ' if len(l)>1 else '')+str(l[-1]) if l else ''

for d in GEN:
    if os.path.isdir(d):shutil.rmtree(d)
urls=[('/',1.0)]
T='Naperville Central Boys Golf'
for path,t,dsc in [('/records/','Record Book','The all-time Naperville Central boys golf Record Book: low rounds, scoring averages, team records and leaderboards since 1956.'),
                   ('/players/','Players & Honors','Every Naperville Central varsity boys golfer since 1956, with All-Conference, Player of the Year, State, MVP and Hall of Fame honors.'),
                   ('/seasons/','Seasons','Every Naperville Central boys golf season since 1956: results, dual records, conference finishes, postseason and rosters.'),
                   ('/media/','Media','Newspaper clippings, videos and photos from Naperville Central boys golf history.')]:
    page(path,f'{t} · {T}',dsc);urls.append((path,0.8))
for g in S['PGRP']:
    for k,lab in g[1:]:
        if k=='all':continue
        page(f'/players/{k}/',f'{lab} · {T}',f'Naperville Central boys golf {lab}: every golfer, by year.',canon=f'/players/{k}/');urls.append((f'/players/{k}/',0.6))
for y in years:
    d=seas[y] or f'The {y} Naperville Central Redhawks boys golf season: results, roster, scoring averages and honors.'
    page(f'/seasons/{y}/',f'{y} Season · {T}',cut(d),h1=f'{y} Naperville Central Boys Golf');urls.append((f'/seasons/{y}/',0.7))
for y in S['CL']:
    if y in years:page(f'/seasons/{y}/clips/',f'{y} Newspaper Clippings · {T}',f'Newspaper clippings from the {y} Naperville Central boys golf season.',canon=f'/seasons/{y}/')
for l,d in coachd.items():
    sl=l.strip('/').split('/')[1];c=next((c for c in S['coaches'] if re.sub(r'[^a-z0-9]+','-',c[0].lower()).strip('-')==sl),None)
    nm='Coach '+(c[0] if c else sl.replace('-',' ').title())
    page(l,f'{nm} · {T}',cut(d or f'{nm}, Naperville Central boys golf head coach {c[1] if c else ""}.'));urls.append((l,0.7))
for g in S['P']:
    c=g['car'][0] if g['car'] else {};parts=[]
    span=f"{g['y0']}" if g['y0']==g['y1'] else f"{g['y0']}–{g['y1']}"
    poy=[a['yr'] for a in g['aw'] if a.get('poy')=='Y'];st=[a['yr'] for a in g['aw'] if a.get('st')];mvp=[a['yr'] for a in g['aw'] if a.get('mvp')];rw=[a['yr'] for a in g['aw'] if a.get('rw')];ac=[a['yr'] for a in g['aw'] if a.get('ac') and 'Honorable' not in a['ac']]
    if g['name'] in S['HOF']:parts.append(f"Athletic Hall of Fame ({S['HOF'][g['name']]['y']})")
    if poy:parts.append(f"DVC Player of the Year ({yrs(poy)})")
    if st:parts.append(f"State qualifier ({yrs(st)})")
    if ac:parts.append(f"All-Conference ({yrs(ac)})")
    if mvp:parts.append(f"Team MVP ({yrs(mvp)})")
    if rw:parts.append(f"Red & White Award ({yrs(rw)})")
    stats=[]
    if c.get('n9'):stats.append(f"{c['s9']/c['n9']:.2f} 9-hole average")
    if c.get('n18'):stats.append(f"{c['s18']/c['n18']:.2f} 18-hole average")
    if c.get('l18'):stats.append(f"low 18 of {c['l18']}")
    elif c.get('l9'):stats.append(f"low 9 of {c['l9']}")
    d=f"{g['name']} played varsity golf for Naperville Central ({span})."+(' '+'; '.join(parts)+'.' if parts else '')+(f" Career: {', '.join(stats)}." if stats else '')+' Season-by-season stats, honors and every round.'
    img=f"assets/heads/{g['slug']}.jpg" if S['HS'].get(g['slug']) and os.path.exists(f"assets/heads/{g['slug']}.jpg") else None
    page(f"/golfers/{g['slug']}/",f"{g['name']} · {T}",cut(d,320),h1=g['name'],image=img);urls.append((f"/golfers/{g['slug']}/",0.6))
open('404.html','w',encoding='utf-8').write(page('','Page not found · '+T,'Naperville Central boys golf history and records.',noindex=True))
today=datetime.date.today().isoformat()
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{SITE}{u}</loc><lastmod>{today}</lastmod><priority>{pr}</priority></url>\n' for u,pr in urls)+'</urlset>\n')
print(f'{len(urls)} pages in sitemap · {len(S["P"])} golfers · {len(years)} seasons · {len(coachd)} coaches · app v{v}')
