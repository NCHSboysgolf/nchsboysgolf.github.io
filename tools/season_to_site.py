#!/usr/bin/env python3
"""Turns one season of the History & Records Google Sheet into the website's data (data.json).

Usage (from the repo folder):
    python3 tools/season_to_site.py SHEET_DIR YEAR            # check only: shows what would change
    python3 tools/season_to_site.py SHEET_DIR YEAR --write    # replaces that season's rows in data.json

SHEET_DIR holds the five tabs saved as JSON (the Sheets "values" answer):
    round_log.json  (Round Log!A1:S12000)   team_log.json (Team Log!A1:W2600)
    career_log.json (Career Log!A1:P3300)   awards.json   (Awards!A1:K400)   dvc.json (DVC Finishes!A1:F170)
Optional: notes.json = the season file's Export!AE1:AO45 (team scores + the coach's Event Notes column).
    If it is there, every event note is printed next to its result, for writing the season summary.
    Notes are never copied onto the site as-is: the coach approves any wording first.

Rules it follows (from the coach):
  * Website is varsity only. A varsity golfer's JV-match round ("Varsity (JV match)") counts as varsity.
  * Match Play / Scramble / Baldwin Cup rounds stay listed but are flagged off the leaderboards (sheet column K = No).
  * Tournaments never count in the dual record (W/L/T come straight from the Team Log, where tournaments are 0-0-0).
  * A Regional/Sectional tie lost on the 5th card ("T-3 (lost on 5th card)") shows as T-3rd with that note.
Full end-of-season checklist (only after the coach says to publish - no current-season stats during the season):
  1. Save the five tabs to SHEET_DIR, run this script (check, then --write).
  2. python3 tools/build_pages.py   (new golfer + season pages, sitemap)
  3. Update by hand in index.html: PROG (Program at a Glance / Program Records tab numbers), the coach bio (CBIO),
     TEAMPICS + team photo, clippings (CL), videos (VID), Hall of Fame changes, SITE_UPDATED.
  4. Commit and push (GitHub then re-syncs app.js / app.css on its own).
The site picks up the newest season by itself (LAST in index.html = newest season in the data)."""
import json, re, sys, os

def ordinal(n):
    n=int(n);s='th' if 10<=n%100<=20 else {1:'st',2:'nd',3:'rd'}.get(n%10,'th');return f'{n}{s}'
def num(x):
    x=str(x).strip()
    if re.fullmatch(r'-?\d+',x):return int(x)
    if re.fullmatch(r'-?\d+\.0+',x):return int(float(x))
    return None
def etype(x):return re.sub(r'\s*\((Team|Individuals?)\)\s*$','',str(x).strip())  # 'State (Team)' -> 'State'
def tetype(x):return re.sub(r'\s*\(Team\)\s*$','',str(x).strip())  # team rows: 'State (Team)' -> 'State' ('(Individuals)' kept)
def yn(x):return 1 if str(x).strip().lower() in ('y','yes','1','true') else 0
def rows(path,ncol):
    v=json.load(open(path))['values']
    return [(i+1,(r+['']*ncol)[:ncol]) for i,r in enumerate(v) if r and re.fullmatch(r'\d{4}',str(r[0]).strip())]

def season_rows(sheet_dir,year,names):
    y=str(year);idx={n:i for i,n in enumerate(names)};new=[]
    def nid(n):
        n=n.strip()
        if n not in idx:idx[n]=len(names)+len(new);new.append(n)
        return idx[n]
    R=[];T=[];C=[];A=[];DV=[];GY={}
    for _,r in rows(os.path.join(sheet_dir,'round_log.json'),19):
        if r[0]!=y or not r[1].startswith('Varsity') or not r[2].strip():continue
        if num(r[6]) is None:continue
        R.append([year,0,nid(r[2]),r[3].strip(),num(r[5]),num(r[6]),num(r[7]),yn(r[9]),yn(r[10]),r[11].strip(),etype(r[12]),r[18].strip()])
    for _,r in rows(os.path.join(sheet_dir,'team_log.json'),23):
        if r[0]!=y or r[1]!='Varsity' or not r[3].strip():continue
        place=num(r[21]);label=None;note=None
        m=re.fullmatch(r'T-(\d+)\s*(?:\((.*)\))?',r[21].strip())
        if m:
            label='T-'+ordinal(m.group(1));note=m.group(2)
            place=int(m.group(1))+(1 if note and 'lost' in note else 0)
        t=[year,0,r[3].strip(),num(r[5]),num(r[6]),num(r[7]),yn(r[9]),tetype(r[16]),num(r[17]),r[18].strip(),r[19].strip(),r[20].strip(),place,num(r[22]),r[2].strip() or 'NCHS']
        if label:t+=[label]+([note] if note else [])
        T.append(t)
    for _,r in rows(os.path.join(sheet_dir,'career_log.json'),16):
        if r[0]!=y or r[1]!='Varsity' or not r[2].strip():continue
        C.append([year,0,nid(r[2])]+[num(x) for x in r[3:15]])
        if num(r[15]):GY[r[2].strip()]=num(r[15])
    for _,r in rows(os.path.join(sheet_dir,'awards.json'),11):
        if r[0]!=y or not r[1].strip():continue
        a=[year,r[1].strip()]+[x.strip() for x in r[2:11]]
        if not a[7]:  # Regional / Sectional champion comes from a 1st-place finish
            a[7]=', '.join(n for n,f in (('Regional',a[9]),('Sectional',a[10])) if f=='1st')
        A.append(a)
    for _,r in rows(os.path.join(sheet_dir,'dvc.json'),6):
        if r[0]!=y or r[1]!='Varsity':continue
        f=r[2].strip();f=ordinal(f) if re.fullmatch(r'\d+',f) else f
        DV.append([year,'Varsity',f,r[5].strip()])
    # low scores of 0 mean "none" in the season files
    for c in C:
        for k in (10,14):
            if c[k]==0 or c[k] is None:c[k]=None
    return dict(R=R,T=T,C=C,A=A,DV=DV),new,GY

def print_notes(sheet_dir):
    f=os.path.join(sheet_dir,'notes.json')
    if not os.path.exists(f):return
    v=json.load(open(f,encoding='utf-8'))['values'][1:]
    out=[]
    for i,r in enumerate(v[:44]):
        r=list(r)+['']*(11-len(r));note=str(r[10]).strip()
        if not note:continue
        lv='Varsity' if i<22 else 'JV';k=i%22+1
        ev=str(r[3]).strip() or '(no score yet)';sc=str(r[6]).strip();tp=str(r[8]).strip()
        out.append(f'  {lv} event {k}: {ev}'+(f' - {sc} ({tp})' if sc else '')+f'\n      Note: {note}')
    print(f'Event notes ({len(out)}):' if out else 'Event notes: none');print('\n'.join(out)) if out else None

def main():
    sheet_dir,year=sys.argv[1],int(sys.argv[2]);write='--write' in sys.argv
    here=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));p=os.path.join(here,'data.json')
    d=json.load(open(p,encoding='utf-8'))
    got,new,gy=season_rows(sheet_dir,year,d['names'])
    print(f'{year}: {len(got["R"])} rounds, {len(got["T"])} team results, {len(got["C"])} career lines, {len(got["A"])} award rows, {len(got["DV"])} DVC rows')
    if new:print('New golfers:',', '.join(new))
    print_notes(sheet_dir)
    for k in got:
        old=[r for r in d[k] if r[0]==year]
        if old!=got[k]:print(f'  {k}: {len(old)} rows on the site now -> {len(got[k])} from the sheet')
    if not write:print('(check only - nothing written)');return
    d['names']+=new
    d.setdefault('GY',{}).update(gy)  # grad years (seniors of the newest season get a career summary)
    for k in got:
        pos=next((i for i,r in enumerate(d[k]) if r[0]==year),None)
        d[k]=[r for r in d[k] if r[0]!=year]
        if pos is None:pos=next((i for i,r in enumerate(d[k]) if r[0]<year),len(d[k])) if k in('DV',) else len(d[k])
        d[k][pos:pos]=got[k]
    open(p,'w',encoding='utf-8').write(json.dumps(d,separators=(',',':'),ensure_ascii=False))
    print('data.json updated - now run tools/build_pages.py')
if __name__=='__main__':main()
