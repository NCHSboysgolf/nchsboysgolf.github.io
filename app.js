
{
const app=document.getElementById('app');
const SITE_UPDATED='December 23, 2026';
let LAST=2026; /* newest season on the site – set from the data once it loads */
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'],ONES=['','one','two','three','four','five','six','seven','eight','nine'],words=n=>n<20||n>99?String(n):TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:'');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const tp=(v,d=0)=>v==null||isNaN(v)?'–':(Math.abs(v)<0.005?'E':(v>0?'+':'−')+Math.abs(v).toFixed(d));
const tpc=v=>v!=null&&v<-0.004?'under':'';
const FLAG='<svg class="flag" viewBox="0 0 24 48" aria-hidden="true"><rect x="3" y="2" width="2.4" height="44" rx="1.2" fill="#fff"/><path d="M5.4 3 L22 9.5 L5.4 16 Z" fill="#fff"/><ellipse cx="4.2" cy="46" rx="4" ry="1.6" fill="rgba(0,0,0,.25)"/></svg>';
const sk=(sc,d)=>d==null||d>-1?esc(sc):`<span class="sk${d<=-3?' cc':''}" title="${d<=-3?'3 or more under par':'Under par'}">${esc(sc)}</span>`;
const f2=v=>v==null?'–':v.toFixed(2);
const LV=['Varsity','JV'];
let D=null,P=[],bySlug={};
/* ---------- real page addresses (/golfers/name/ etc.) instead of #hash links ---------- */
const RT=/^(home|records|players|seasons|media|honors|p-|s-\d|c-)/;
const h2p=h=>{h=String(h).replace(/^#/,'');let m;if(!h||h==='home')return '/';
  if(m=h.match(/^p-(.+)/))return '/golfers/'+m[1]+'/';if(m=h.match(/^s-(\d+)-clips$/))return '/seasons/'+m[1]+'/clips/';
  if(m=h.match(/^s-(\d+)/))return '/seasons/'+m[1]+'/';if(m=h.match(/^c-(.+)/))return '/coaches/'+m[1]+'/';
  if(m=h.match(/^(players|media)-(.+)/))return '/'+m[1]+'/'+m[2]+'/';return '/'+h+'/'};
const p2h=p=>{const s=decodeURIComponent(p).replace(/index\.html$/,'').replace(/^\/+|\/+$/g,'').split('/');if(!s[0])return '';
  if(s[0]==='golfers'&&s[1])return 'p-'+s[1];if(s[0]==='seasons'&&s[1])return 's-'+s[1]+(s[2]==='clips'?'-clips':'');if(s[0]==='coaches'&&s[1])return 'c-'+s[1];
  if((s[0]==='players'||s[0]==='media')&&s[1])return s[0]+'-'+s[1];return s[0]};
const curH=()=>p2h(location.pathname)||'home';
const nav=(h,rep)=>{if(String(h).startsWith('/'))h=p2h(h)||'home';const u=h2p(h);if(rep)history.replaceState(null,'',u);else if(location.pathname!==u||location.hash)history.pushState(null,'',u);route()};
{const x=location.hash.slice(1);if(x&&RT.test(x))history.replaceState(null,'',h2p(x))}
const isPg=x=>/^\/(?!assets\/|clips\/|data\.json)/.test(x);
const fixLinks=r=>{for(const a of (r||document).querySelectorAll('a[href^="#"]')){const x=a.getAttribute('href').slice(1);if(x&&RT.test(x))a.setAttribute('href',h2p(x))}};
new MutationObserver(()=>fixLinks()).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[href]');if(!a||a.target==='_blank')return;const x=a.getAttribute('href');
  if(x.startsWith('#')){const y=x.slice(1);e.preventDefault();if(y&&RT.test(y))nav(y);else{const t=y&&document.getElementById(y);if(t){const hd=document.querySelector('header');window.scrollTo({top:t.getBoundingClientRect().top+scrollY-(hd?hd.offsetHeight:0),behavior:'smooth'})}}}
  else if(isPg(x)){e.preventDefault();nav(x)}});
const state={lv:0,cat:'r18',yr:'all',q:'',dec:'all',hon:'all'};

/* ---------- static program facts (History & Records file, Program Records tab, through 2026) ---------- */
const PROG={figs:[['565–253–10','Varsity Dual Record','68.8% All-Time'],['18','Conference Titles','10 DVC Championships'],['10','Regional Titles','Most Recent: 2020'],['2','Sectional Titles','1974 & 2002'],['13','Team State Trips','Best: 3rd in Fall 1974','Most Recent: 11th in 2017'],['25','Individual State Qualifiers','Best: 2nd, Mike Baldwin 1999','Most Recent: 40th, Graeme Cavanagh 2026'],['131','All-Conference Picks','Plus 17 Honorable Mentions','5 DVC Players of the Year']],
state:[[1968,'11th','665'],[1969,'14th','654'],[1970,'11th','639'],[1972,'6th','618'],[1973,'14th','645'],[1974,'12th','641','Spring'],[1974,'3rd','619','Fall'],[1986,'5th','666'],[1988,'5th','645'],[1989,'14th','672'],[1990,'6th','654'],[2002,'5th','658'],[2017,'11th','643']],
med:[['Steve Schultz',['District','Sectional'],'1973',[]],['Andy Hill',['Regional'],'1991',[[76,4]]],['Josh Kneifel',['Regional'],'1993',[[77,5]]],['Curtis Malm',['Regional','Sectional'],'1995',[[72,0],[72,0]]],['Mike Baldwin',['Regional'],'1999',[[74,2]]],['Ryan Julius',['Sectional'],'2002',[[73,1]]],['David Thonn',['Regional'],'2004',[[72,0]]],['John Doyle',['Regional'],'2010',[[69,-3]]],['Graeme Cavanagh',['Regional'],'2025 & 2026',[[68,-4],[70,-2]]]],
top10:[['Robb Rugg','5th',1974,[[69,-4],[78,6]]],['Scott Persin','5th',1992,[[75,4],[78,7]]],['Curtis Malm','6th',1995,[[74,2],[85,13]]],['Mike Baldwin','2nd',1999,[[77,5],[74,2]]],['Peter Mandich','5th',2012,[[74,2]]]],
coaches:[['Donald Miller','1956–1961','18–20 Dual Record (4 of 6 Seasons on File)',[['Conference Titles','1960, 1961'],['Individual State Qualifier','1 (1958)']]],
['Cal Grosshuesch','1962–1982','253–104–6 Dual Record',[['Conference Titles','1962, 1963, 1971, 1972, 1973, 1974'],['District Titles','1968, 1969, 1970, 1973, Spring 1974, Fall 1974'],['Sectional Title','1974'],['State Teams','1968, 1969, 1970, 1972, 1973, Spring 1974, Fall 1974 · Best: 3rd in Fall 1974'],['State Team Golfers','17 on File (Some Lineups Missing)'],['Individual State Qualifiers','2']]],
['Jim Caudill','1983–1993','115–31–2 Dual Record',[['Conference Titles','1984, 1985, 1986, 1987, 1988, 1992'],['Regional Title','1986'],['State Teams','1986, 1988, 1989, 1990 · Best: 5th in 1986 & 1988'],['State Team Golfers','23'],['Individual State Qualifiers','5']]],
['Bob Sterr','1994–2004','81–35–2 Dual Record',[['Conference Titles','1999, 2004'],['Regional Titles','1995, 1999'],['Sectional Title','2002'],['State Team','2002 · 5th'],['State Team Golfers','6'],['Individual State Qualifiers','7']]],
['Barry Baldwin','2005–2026','98–63 Dual Record',[['Conference Titles','2022, 2023'],['Regional Title','2020'],['State Team','2017 · 11th'],['State Team Golfers','6'],['Individual State Qualifiers','10']]],
['Brad Neubauer','2027–','Current Head Coach',[]]]};

/* ---------- derived data ---------- */
const TEAMST=new Set(PROG.state.map(x=>x[0]));
function build(){
  /* team State trips after 2026 come from the season files (Team Log type "State"), like the sheet's State Trip column */
  {const g=new Map();for(const t of D.T)if(t[1]===0&&/^State/.test(t[7]||'')&&t[7]!=='State (Individuals)'&&+t[0]>2026){const y=+t[0];if(!g.has(y))g.set(y,[]);g.get(y).push(t)}
   for(const [y,R] of [...g].sort((a,b)=>a[0]-b[0])){if(TEAMST.has(y))continue;const pl=R.map(t=>t[12]).filter(v=>v!=null&&v!=='').pop(),tot=R.reduce((s,t)=>s+(+t[4]||0),0);
    TEAMST.add(y);PROG.state.push([y,pl?ord(+String(pl).replace(/\D/g,'')):'',tot?String(tot):'']);}
   const f=PROG.figs.find(x=>x[1]==='Team State Trips'),last=PROG.state[PROG.state.length-1];if(f&&g.size){f[0]=String(PROG.state.length);f[3]='Most Recent: '+(last[1]?last[1]+' in ':'')+last[0]}}
  /* individual State qualifiers box: counted from the awards data */
  {const I=D.A.filter(a=>a[5]&&a[5]!=='–'&&!TEAMST.has(+a[0])),f=PROG.figs.find(x=>x[1]==='Individual State Qualifiers');
   if(f&&I.length){const n=v=>/^T?-?\d+(st|nd|rd|th)$/.test(v)?+v.replace(/\D/g,''):9999,b=[...I].sort((x,y)=>n(x[5])-n(y[5])||x[0]-y[0])[0],r=[...I].sort((x,y)=>y[0]-x[0]||n(x[5])-n(y[5]))[0];
    f[0]=String(I.length);if(n(b[5])<9999)f[2]=`Best: ${b[5]}, ${b[1]} ${b[0]}`;f[3]=`Most Recent: ${n(r[5])<9999?r[5]+', ':''}${r[1]} ${r[0]}`}}
  const names=D.names, pl=new Map();
  const get=n=>{if(!pl.has(n))pl.set(n,{name:n,slug:slug(n),seasons:[],aw:[],rounds:[]});return pl.get(n)};
  for(const r of D.C){const p=get(names[r[2]]);p.seasons.push({yr:r[0],lv:r[1],rd:r[3]||0,ex:r[4]||0,ct:r[5]||0,first:r[6]||0,n9:r[7]||0,s9:r[8]||0,p9:r[9],l9:r[10],n18:r[11]||0,s18:r[12]||0,p18:r[13],l18:r[14]})}
  for(const r of D.R)get(names[r[2]]).rounds.push(r);
  for(const a of D.A)get(a[1]).aw.push({yr:a[0],ac:a[2],poy:a[3],rw:a[4],st:a[5],mvp:a[6],med:a[7],dvc:a[8],reg:a[9],sec:a[10]});
  P=[...pl.values()];
  for(const p of P){
    p.seasons.sort((a,b)=>a.yr-b.yr||a.lv-b.lv);
    const yrs0=[...new Set([...p.seasons.map(s=>s.yr),...p.aw.map(a=>a.yr)])];
    /* a season where his only rounds were varsity rounds at the Bob Sterr (JV kids getting experience) doesn't count as a varsity season */
    const sterrOnly=y=>{const rr=p.rounds.filter(r=>r[0]===y);return rr.length>0&&rr.every(r=>r[1]===0&&/^bob sterr/i.test(r[3]||''))&&!p.aw.some(a=>a.yr===y)};
    let yrs=yrs0.filter(y=>!sterrOnly(y));if(!yrs.length)yrs=yrs0;
    p.vyrs=yrs.slice().sort((a,b)=>a-b);
    p.y0=Math.min(...yrs);p.y1=Math.max(...yrs);
    p.lvls=[...new Set(p.seasons.map(s=>s.lv))];
    p.car=[0,1].map(lv=>{const c={n9:0,s9:0,p9:0,n18:0,s18:0,p18:0,first:0,rd:0,l9:null,l18:null};for(const s of p.seasons.filter(s=>s.lv===lv)){c.n9+=s.n9;c.s9+=s.s9;c.p9+=(s.p9??36*s.n9);c.n18+=s.n18;c.s18+=s.s18;c.p18+=(s.p18??72*s.n18);c.first+=s.first;c.rd+=s.rd;if(s.l9!=null)c.l9=c.l9==null?s.l9:Math.min(c.l9,s.l9);if(s.l18!=null)c.l18=c.l18==null?s.l18:Math.min(c.l18,s.l18)}return c});
    p.nAC=p.aw.filter(a=>/^All/i.test(a.ac||'')).length;
    p.sub70=p.rounds.filter(r=>r[1]===0&&!r[7]&&r[8]&&r[4]===18&&r[5]!=null&&r[5]<70).sort((a,b)=>a[5]-b[5]||a[0]-b[0]);
    p.state=p.aw.filter(a=>a.st).length;p.stT=p.aw.filter(a=>a.st&&TEAMST.has(+a.yr)).length;p.stI=p.state-p.stT;
    p.poy=p.aw.filter(a=>a.poy==='Y').length;
    bySlug[p.slug]=p;
  }
  P.sort((a,b)=>last(a.name).localeCompare(last(b.name))||a.name.localeCompare(b.name));
}
const last=n=>{const w=n.split(' ');return w[w.length-1]+' '+w.slice(0,-1).join(' ')};

/* ---------- record lists ---------- */
const CATS=[['s9','Season Average · 9 Holes','Min. 6 Rounds'],['s18','Season Average · 18 Holes','Min. 3 Rounds'],['c9','Career Average · 9 Holes','Min. 15 Rounds'],['c18','Career Average · 18 Holes','Min. 6 Rounds'],['r9','Lowest 9-Hole Round',''],['r18','Lowest 18-Hole Round',''],['t9','Best Team Score · 9 Holes','4 Lowest Scores'],['t18','Best Team Score · 18 Holes','4 Lowest Scores'],['ta9','Team Season Average · 9 Holes','Min. 3 Scores'],['ta18','Team Season Average · 18 Holes','Min. 2 Scores'],['st18','State Finals · Best 18-Hole Round',''],['st36','State Finals · Best 36-Hole Total','']];
const seasonsOnly=new Set(['c9','c18']);
function list(cat,lv,yr,all){
  let out=[];const Y=yr==='all'?null:+yr;
  if(cat==='s9'||cat==='s18'){const h=cat==='s9'?9:18,mn=h===9?6:3;
    for(const p of P)for(const s of p.seasons){if(s.lv!==lv||(Y&&s.yr!==Y))continue;const n=s['n'+h];if(n<mn)continue;const a=s['s'+h]/n,par=s['p'+h];out.push({p,yr:s.yr,n,val:a.toFixed(2),tp:par!=null?(s['s'+h]-par)/n:null,key:(s['s'+h]-(par??(h*4)*n))/n})}}
  else if(cat==='c9'||cat==='c18'){const h=cat==='c9'?9:18,mn=h===9?15:6;
    for(const p of P){const c=p.car[lv];const n=c['n'+h];if(n<mn)continue;const ys=p.seasons.filter(s=>s.lv===lv&&s['n'+h]).map(s=>s.yr);out.push({p,yr:Math.min(...ys)+(Math.max(...ys)>Math.min(...ys)?'–'+Math.max(...ys):''),n,val:(c['s'+h]/n).toFixed(2),tp:(c['s'+h]-c['p'+h])/n,key:(c['s'+h]-c['p'+h])/n})}}
  else if(cat==='r9'||cat==='r18'||cat==='st18'){const h=cat==='r9'?9:18;
    for(const r of D.R){if(r[1]!==lv||r[4]!==h||r[7]||!r[8]||(Y&&r[0]!==Y))continue;if(cat==='st18'&&r[10]!=='State')continue;const par=r[6]??h*4;out.push({p:bySlug[slug(D.names[r[2]])],yr:r[0],ev:evLabel(r[0],r[3],r[4])+(r[9]?' · '+r[9]:''),val:r[5],tp:r[6]!=null?r[5]-r[6]:null,key:r[5]-par})}}
  else if(cat==='st36'){const g=new Map();for(const r of D.R){if(r[1]!==lv||r[10]!=='State'||r[4]!==18||r[7]||(Y&&r[0]!==Y))continue;const k=r[0]+'|'+r[2];if(!g.has(k))g.set(k,[]);g.get(k).push(r)}
    for(const [k,rs] of g){if(rs.length<2)continue;const t=rs[0][5]+rs[1][5],par=(rs[0][6]??72)+(rs[1][6]??72);out.push({p:bySlug[slug(D.names[rs[0][2]])],yr:rs[0][0],ev:rs[0][5]+' · '+rs[1][5],val:t,tp:t-par,key:t-par})}}
  else if(cat==='t9'||cat==='t18'){const h=cat==='t9'?9:18;
    for(const t of D.T){if(t[1]!==lv||t[3]!==h||!t[6]||t[4]==null||(Y&&t[0]!==Y))continue;const par=t[5]??h*16;out.push({team:1,yr:t[0],ev:evLabel(t[0],t[2]),course:courseOf(t[0],t[2]),val:t[4],tp:t[5]!=null?t[4]-t[5]:null,key:t[4]-par})}}
  else {const h=cat==='ta9'?9:18,mn=h===9?3:2,g=new Map();
    for(const t of D.T){if(t[1]!==lv||t[3]!==h||!t[6]||t[4]==null||(Y&&t[0]!==Y))continue;if(!g.has(t[0]))g.set(t[0],[]);g.get(t[0]).push(t)}
    for(const [y,ts] of g){if(ts.length<mn)continue;const s=ts.reduce((a,t)=>a+t[4],0),par=ts.reduce((a,t)=>a+(t[5]??h*16),0);out.push({team:1,yr:y,n:ts.length,val:(s/ts.length).toFixed(2),tp:(s-par)/ts.length,key:(s-par)/ts.length})}}
  out.forEach(o=>o.d=/^(s\d|c|ta)/.test(cat)?2:0);
  out.sort((a,b)=>a.key-b.key||(+a.val)-(+b.val)||String(a.yr).localeCompare(String(b.yr)));
  out.forEach((o,i)=>{o.rk=i&&out[i-1].key===o.key&&out[i-1].val==o.val?out[i-1].rk:i+1});
  out.forEach((o,i)=>{o.tie=out.some((x,j)=>j!==i&&x.rk===o.rk)});
  return all?out:out.slice(0,25).filter(o=>o.rk<=25);
}
const EVN={'Match-Match-Medal':'Match-Match-Medal Tournament','203 MATCH':'D203 Match Play','203 MATCHPL':'D203 Match Play','203MATCH':'D203 Match Play','203MATCHNN':'D203 Match Play','203 Match Play':'D203 Match Play','DISTRICT 203':'D203 Match Play',
'BOB STERR':'Bob Sterr Invitational','BOBSTERR':'Bob Sterr Invitational','Bob Sterr':'Bob Sterr Invitational','Bob Sterr Inv.':'Bob Sterr Invitational','Bob Sterr Invite':'Bob Sterr Invitational','Bob Sterr Invite – Team 1':'Bob Sterr Invitational – Team 1','Bob Sterr Invite – Team 2':'Bob Sterr Invitational – Team 2',
'CITY':'City Meet','CITY NN':'City Meet (Naperville North)','DEKALB':'DeKalb','Dekalb':'DeKalb','DGS':'Downers Grove South','DGS QUAD':'Downers Grove South Quad',
'DVC':'DVC Tournament','DVC JV':'DVC Tournament','DVC MEET':'DVC Tournament','DVC TOUR':'DVC Tournament','DVC TOURN':'DVC Tournament','DVC Tourn.':'DVC Tournament',
'GE':'Glenbard East','GLEN EAST':'Glenbard East','GLEN. EAST':'Glenbard East','GN':'Glenbard North','GL. NORTH':'Glenbard North','GLEN NORTH':'Glenbard North','GLEN. NORTH':'Glenbard North','GLENBARD W':'Glenbard West','Glen. West':'Glenbard West',
'GEN':'Geneseo Invitational','GEN INVITE':'Geneseo Invitational','GENESEO':'Geneseo Invitational','Geneseo':'Geneseo Invitational','GENEVA':'Geneva',
'H. CENT. INV':'Hinsdale Central Invitational','HC INVITE':'Hinsdale Central Invitational','HC TOURN':'Hinsdale Central Invitational','HC TOURNY':'Hinsdale Central Invitational','HCINV':'Hinsdale Central Invitational','HC Invite':'Hinsdale Central Invitational',
'HF INVITE':'Homewood-Flossmoor Invitational','HF Invite':'Homewood-Flossmoor Invitational','HINS INVITE':'Hinsdale Central Invitational','HINSOU COG':'Hinsdale South (Cog Hill)',
'HUNT/SWIFTY':'Hunt/Gustafson Match Play','Swifty/Hunt MP':'Hunt/Gustafson Match Play','Hunt/Mikey MP':'Hunt/Gustafson Match Play','MIKEY G MP':'Gustafson Match Play',
'L-PERU INVITE':'LaSalle-Peru Invitational','L. PERU INVIT':'LaSalle-Peru Invitational','L.PERU INV.':'LaSalle-Peru Invitational','LASALLE INV':'LaSalle-Peru Invitational','LeSalle-Peru':'LaSalle-Peru Invitational','LP INVITE':'LaSalle-Peru Invitational','LP Invitational (LaSalle-Peru)':'LaSalle-Peru Invitational',
'LAKE PARK':'Lake Park','LOCKPORT':'Lockport','LYONS':'Lyons Township','Lyons':'Lyons Township','LYONS JV':'Lyons Township (JV)',
'M-M-M':'Match-Match-Medal Tournament','M-M-M INVITE':'Match-Match-Medal Tournament','M-M-M TOURN':'Match-Match-Medal Tournament','M-M-MEDAL':'Match-Match-Medal Tournament','MMM':'Match-Match-Medal Tournament','Match Medal':'Match-Match-Medal Tournament',
'MAC':'Bishop McNamara Invitational','MACNAMARA':'Bishop McNamara','MCNAMARA':'Bishop McNamara','McNamara':'Bishop McNamara','METEA':'Metea Valley','Metea':'Metea Valley','MVHS':'Metea Valley','MONTINI':'Montini',
'N Quad':'Naperville North Quad','NN Quad':'Naperville North Quad','QUAD NN':'Naperville North Quad','NAPQUAD':'Naperville Quad','Naper Quad':'Naperville Quad','Naper Quad JV':'Naperville Quad (JV)','Naper Quad jv':'Naperville Quad (JV)','naper quad jv':'Naperville Quad (JV)',
'NAP. NORTH':'Naperville North','NAPER N':'Naperville North','NAPER NORTH':'Naperville North','NN':'Naperville North','NNHS':'Naperville North','NVHS':'Neuqua Valley','Neuqua':'Neuqua Valley','NVHS JV':'Neuqua Valley (JV)',
'NN WN DGS':'Quad (Naperville North / Wheaton North / Downers Grove South)','NN,LP,DGS':'Quad (Naperville North / Lockport / Downers Grove South)','NC/NN/WV':'Triangular (Naperville North / Waubonsie Valley)',
'OSW INVITE':'Oswego Invitational','OSWEGO':'Oswego',
'PROV':'Providence Invitational','PROV INVITE':'Providence Invitational','PROV TOURN':'Providence Invitational','PROV. INVITE':'Providence Invitational','PROVIDENCE':'Providence Invitational','Providence':'Providence Invitational','Prov. Invite':'Providence Invitational',
'QUAD':'Quad','Quad EX':'Quad (exhibition)','Quad Ex':'Quad (exhibition)','Quad JV':'Quad (JV)','REDHAWK':'Bob Sterr Invitational (Redhawk Open)','Hunt Match Play':'Hunt/Gustafson Match Play','RHO':'Bob Sterr Invitational (Redhawk Open)',
'REG':'IHSA Regional','REGIONAL':'IHSA Regional','Regional':'IHSA Regional','SECT':'IHSA Sectional','SECTIONAL':'IHSA Sectional','Sectional':'IHSA Sectional',
'STATE #1':'IHSA State Final – Day 1','STATE 1':'IHSA State Final – Day 1','STATE DAY 1':'IHSA State Final – Day 1','STATE #2':'IHSA State Final – Day 2','STATE 2':'IHSA State Final – Day 2','STATE DAY 2':'IHSA State Final – Day 2','State':'IHSA State Final',
'STATE1':'IHSA State Final – Day 1 (front 9)','STATE2':'IHSA State Final – Day 1 (back 9)','STATE3':'IHSA State Final – Day 2 (front 9)','STATE4':'IHSA State Final – Day 2 (back 9)',
'ST.CHAREAST':'St. Charles East','ST.CH. N.':'St. Charles North','W. AURORA':'West Aurora','WA':'West Aurora','WEST AURO':'West Aurora','WAUBONSIE':'Waubonsie Valley','Waubonsie Vall':'Waubonsie Valley','WVHS':'Waubonsie Valley',
'WEGO':'West Chicago','WHEAT NORT':'Wheaton North','WHEATON N':'Wheaton North','WHEATON N.':'Wheaton North','WHEATONNO':'Wheaton North','WN':'Wheaton North','WN. NORTH':'Wheaton North','WNHS':'Wheaton North','Wnhs':'Wheaton North',
'WWS':'Wheaton Warrenville South','Wheaton South':'Wheaton Warrenville South','Vern McGonagle Invite':'Vern McGonagle Invitational','Geneseo Pizza Hut Invitational':'Geneseo Invitational (Pizza Hut)','Quad (Lockport / DGS / Naperville North)':'Quad (Lockport / Downers Grove South / Naperville North)'};
const MP203=/^(203 ?MATCH|203 Match Play|MIKEY G MP|HUNT\/SWIFTY|Swifty\/Hunt MP|Hunt\/Mikey MP|Hunt Match Play)/i;
const evName=(ev,h,y)=>{if(y&&MP203.test(ev))return y>=2018?'Hunt/Gustafson Match Play':y>=2013?'Gustafson Match Play':'D203 Match Play';if(ev==='LP')return h===18?'LaSalle-Peru Invitational':'Lockport';return EVN[ev]||ev.replace(/^Redhawk Open/,'Bob Sterr Invitational (Redhawk Open)')};
const MPBC=/Match Play|Baldwin Cup|Scramble/i;
const NOVS=/Invitational|Tournament|Quad|Triangular|Match Play|Open|Scramble|Cup|IHSA|DVC|Match-Match|City Meet|season|record|results not|Best Ball/i;
let TT=null;const evLabel=(y,ev,h0)=>{if(!TT){TT=new Map();for(const t of D.T)if(t[1]===0)TT.set(t[0]+'|'+t[2],[t[7],t[3]])}const tv=TT.get(y+'|'+ev)||[],ty=tv[0],h=h0??tv[1];const nm=evName(ev,h,y);return (ty&&/^(Dual|Conference|Quad)$/.test(ty)&&!/^vs\.? /i.test(nm)&&!NOVS.test(nm)?'vs ':'')+nm};
const courseOf=(y,ev)=>{const r=D.R.find(r=>r[0]===y&&r[1]===0&&r[3]===ev&&r[9]);return r?r[9]:''};
/* seasons the whole team made State: those golfers are 'with the team', all others qualified individually */
const stLabs=(p,short)=>{const n=p.stI+p.stT;return n?[`State Qualifier${n>1?' ×'+n:''}`]:[]};
const FIRSTST={n:'Shawn Moore',y:1958,t:'First State Qualifier in Program History'};
const MEMORIAL=new Set(['Connor Hunt']);
const HOF={'Robb Rugg':{y:2016,sp:'Golf & Football',cl:1975},'Curtis Malm':{y:2020,sp:'Golf',cl:1996}};
const HOFC={'Bob Sterr':2015};
{const L=[...Object.entries(HOF).map(([n,h])=>[n,h.y]),...Object.entries(HOFC).map(([n,y])=>['Coach '+n,y])].sort((a,b)=>a[1]-b[1]);PROG.figs.push([String(L.length),'Hall of Fame Inductees',...L.map(([n,y])=>`${n} · ${y}`)])}
const hofMedal=`<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="hofgr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e39a"/><stop offset=".5" stop-color="#c9a227"/><stop offset="1" stop-color="#8a6a12"/></linearGradient></defs><circle cx="60" cy="60" r="58" fill="url(#hofgr)"/><circle cx="60" cy="60" r="36" fill="#141414" stroke="#f6e39a" stroke-width="1.5"/><path fill="#141414" d="M26.94 30.69 24.67 28.81 22.75 31.12 25.03 33 24.11 34.11 18.81 29.72 19.73 28.61 21.84 30.36 23.75 28.05 21.64 26.3 22.56 25.19 27.86 29.58ZM33.16 24.88 31.56 23.92 29.55 25.61 30.21 27.35 29.1 28.27 26.62 21.38 27.92 20.29 34.25 23.97ZM27.95 21.65 28 21.75Q28.07 21.92 28.16 22.13Q28.25 22.35 29.1 24.57L30.62 23.3L28.83 22.22L28.24 21.84ZM35.82 22.97 32.37 17.02 33.62 16.3 36.51 21.29 39.7 19.44 40.26 20.4ZM42.02 19.6 39.57 13.17 40.91 12.65 42.97 18.04 46.42 16.72 46.81 17.77ZM58.82 12.26Q58.92 13.33 58.58 14.18Q58.24 15.03 57.49 15.54Q56.75 16.05 55.7 16.15Q54.08 16.31 53.07 15.45Q52.06 14.59 51.9 12.93Q51.74 11.29 52.56 10.27Q53.39 9.26 55.02 9.1Q56.64 8.94 57.65 9.79Q58.66 10.63 58.82 12.26ZM57.36 12.4Q57.25 11.29 56.66 10.71Q56.07 10.14 55.13 10.23Q54.16 10.32 53.7 11Q53.24 11.67 53.35 12.79Q53.46 13.92 54.06 14.52Q54.66 15.11 55.59 15.02Q56.55 14.93 57.01 14.24Q57.47 13.56 57.36 12.4ZM63.04 10.16 62.87 12.28 66.38 12.56 66.29 13.67 62.79 13.39 62.58 15.91 61.15 15.79 61.7 8.93 66.75 9.34 66.67 10.45ZM75.27 12.46 74.58 14.47 77.91 15.61 77.55 16.66 74.22 15.52 73.4 17.91 72.04 17.45 74.26 10.94 79.07 12.58 78.7 13.63ZM82.9 22.19 83.21 20.36 80.91 19.1 79.53 20.35 78.27 19.66 83.78 14.83 85.27 15.64 84.15 22.88ZM84.01 16.17 83.93 16.25Q83.81 16.38 83.64 16.54Q83.47 16.7 81.72 18.3L83.45 19.25L83.8 17.19L83.94 16.51ZM90.02 27.53 92.69 24.33Q92.78 24.23 92.87 24.12Q92.97 24.01 93.69 23.21Q92.58 24 92.12 24.29L88.71 26.44L87.92 25.78L89.43 22.04L90.2 20.3Q89.52 21.21 89.29 21.49L86.61 24.69L85.63 23.87L90.04 18.59L91.52 19.83L90 23.57L89.85 23.92L89.43 24.78L90.38 24.13L93.94 21.84L95.41 23.07L91 28.35ZM92.49 29.97 97.82 25.62 101.24 29.81 100.38 30.51 97.87 27.44 96.53 28.53 98.85 31.37 97.99 32.08 95.67 29.24 94.27 30.38 96.91 33.61 96.04 34.32ZM10.46 50.58 15.21 49.07Q14.58 49.01 14.2 48.94L10.95 48.25L11.17 47.22L16.69 48.39L16.41 49.71L11.61 51.24Q12.21 51.3 12.7 51.4L15.91 52.08L15.69 53.1L10.17 51.94ZM9.59 58.15 11.06 57.75 11.21 55.6 9.8 55 9.88 53.83 15.37 56.26 15.28 57.65 9.51 59.31ZM14.46 56.9 14.37 56.87Q14.23 56.82 14.05 56.75Q13.87 56.68 12.08 55.92L11.97 57.54L13.62 57.1L14.18 56.96ZM13.71 65.59Q13.16 65.62 12.72 65.4Q12.27 65.19 12.01 64.74Q11.74 64.29 11.7 63.66L11.61 62.26L9.63 62.4L9.55 61.22L15.18 60.84L15.35 63.37Q15.41 64.38 14.99 64.95Q14.56 65.53 13.71 65.59ZM13.61 64.4Q14.49 64.34 14.42 63.3L14.34 62.08L12.51 62.2L12.6 63.45Q12.63 63.94 12.89 64.19Q13.15 64.43 13.61 64.4ZM10.14 67.78 15.67 66.67 16.54 71.02 15.64 71.2 15 68.01 13.61 68.29 14.21 71.24 13.31 71.42 12.72 68.47 11.26 68.76 11.94 72.11 11.04 72.29ZM12.84 77.89 14.43 75.95 13.98 74.64 11.95 75.34 11.57 74.23 16.9 72.38 17.82 75.04Q18.15 76 17.92 76.66Q17.69 77.32 16.92 77.58Q16.36 77.78 15.84 77.6Q15.33 77.42 15.01 76.93L13.27 79.14ZM16.49 76.48Q17.25 76.21 16.91 75.23L16.42 73.8L14.84 74.34L15.35 75.8Q15.51 76.27 15.81 76.44Q16.1 76.61 16.49 76.48ZM15.3 83.33 14.75 82.26 18.84 77.85 19.4 78.95 16.69 81.62Q16.43 81.88 15.88 82.37L16.22 82.29L16.96 82.14L20.71 81.54L21.26 82.63ZM17.13 86.54 21.89 83.52 22.52 84.51 17.76 87.54ZM18.92 89.3 23.38 85.85 24.11 86.78 20.37 89.68 22.22 92.07 21.5 92.63ZM22.76 94.05 26.77 90.08 27.6 90.92 24.24 94.24 26.36 96.4 25.71 97.04ZM27.14 98.31 30.63 93.87 34.12 96.61 33.55 97.33 30.99 95.32 30.12 96.43 32.49 98.29 31.92 99.01 29.55 97.15 28.64 98.32 31.33 100.43 30.76 101.15ZM37.9 104.37Q38.85 104.85 39.71 104.08L40.45 104.89Q39.79 105.47 39.03 105.54Q38.28 105.61 37.48 105.2Q36.26 104.59 35.95 103.57Q35.63 102.55 36.25 101.31Q36.88 100.07 37.85 99.72Q38.83 99.38 40.05 99.99Q40.93 100.44 41.31 101.08Q41.69 101.71 41.57 102.52L40.51 102.3Q40.58 101.86 40.35 101.47Q40.12 101.07 39.65 100.83Q38.93 100.47 38.34 100.73Q37.75 100.99 37.32 101.84Q36.88 102.71 37.03 103.36Q37.18 104.01 37.9 104.37ZM41.54 106.97 43.37 101.63 47.57 103.08 47.27 103.94 44.19 102.88 43.73 104.22 46.58 105.2 46.28 106.06 43.43 105.09 42.95 106.49 46.18 107.6 45.89 108.47ZM51.2 109.66 49.63 104.92Q49.58 105.55 49.5 105.93L48.85 109.19L47.83 108.99L48.92 103.45L50.25 103.72L51.84 108.5Q51.89 107.89 51.98 107.4L52.62 104.19L53.65 104.39L52.55 109.93ZM57.61 105.63 57.3 110.35 56.13 110.28 56.43 105.56 54.62 105.44 54.68 104.53 59.49 104.84 59.43 105.75ZM64.75 110.22 63.31 108.17 61.93 108.26 62.07 110.39 60.89 110.47 60.52 104.84 63.33 104.66Q64.34 104.59 64.91 104.99Q65.49 105.39 65.54 106.2Q65.58 106.79 65.27 107.24Q64.97 107.69 64.4 107.87L66.08 110.13ZM64.36 106.32Q64.31 105.51 63.27 105.58L61.76 105.68L61.87 107.34L63.41 107.24Q63.9 107.21 64.14 106.97Q64.39 106.73 64.36 106.32ZM71.83 109.04 71.05 107.73 68.94 108.17 68.75 109.68 67.59 109.92 68.46 103.98 69.82 103.69 72.98 108.8ZM69.31 104.69 69.31 104.78Q69.3 104.93 69.28 105.12Q69.26 105.31 69.02 107.24L70.61 106.91L69.73 105.44L69.45 104.94ZM74.78 108.24 72.92 102.92 74.04 102.53 75.6 106.99 78.45 105.99 78.76 106.86ZM86.56 102.87 85.34 100.79 83.22 102.03 84.44 104.12 83.42 104.72 80.57 99.85 81.59 99.25 82.72 101.19 84.84 99.95 83.71 98.01 84.73 97.41 87.58 102.28ZM89.32 101.03 85.98 96.47 86.94 95.78 90.27 100.33ZM93.42 96.62Q93.76 96.31 93.99 95.92Q94.21 95.53 94.25 95.22L93.72 94.64L92.7 95.57L92.12 94.92L93.93 93.27L95.33 94.8Q95.31 95.44 94.95 96.12Q94.6 96.8 94.01 97.33Q93 98.26 91.94 98.19Q90.87 98.13 89.93 97.09Q88.99 96.06 89.04 95.01Q89.09 93.96 90.13 93.02Q91.59 91.68 92.98 92.4L92.4 93.38Q91.98 93.18 91.55 93.27Q91.13 93.36 90.75 93.7Q90.14 94.26 90.16 94.93Q90.18 95.59 90.81 96.29Q91.45 97 92.14 97.08Q92.82 97.17 93.42 96.62ZM99.76 91.03 97.89 89.49 96.33 91.39 98.2 92.93 97.45 93.84 93.09 90.26 93.84 89.35 95.58 90.78 97.14 88.87 95.4 87.45 96.15 86.54 100.51 90.11ZM104.23 80.74Q104.96 81.13 105.06 81.88Q105.16 82.63 104.61 83.68Q104.1 84.64 103.47 85Q102.84 85.37 102.07 85.16L102.44 84.06Q102.89 84.17 103.22 83.96Q103.56 83.76 103.84 83.24Q104.42 82.14 103.75 81.79Q103.54 81.68 103.34 81.73Q103.13 81.78 102.92 81.96Q102.71 82.14 102.23 82.72Q101.81 83.21 101.61 83.38Q101.41 83.56 101.21 83.68Q101.01 83.8 100.79 83.84Q100.57 83.89 100.33 83.85Q100.09 83.81 99.83 83.67Q99.15 83.31 99.06 82.61Q98.97 81.91 99.49 80.94Q99.98 80.02 100.51 79.7Q101.05 79.39 101.79 79.61L101.39 80.7Q101.03 80.61 100.74 80.76Q100.45 80.91 100.21 81.36Q99.71 82.3 100.3 82.62Q100.5 82.72 100.68 82.69Q100.85 82.65 101.04 82.5Q101.24 82.35 101.69 81.81Q102.22 81.18 102.51 80.93Q102.81 80.69 103.08 80.6Q103.34 80.51 103.63 80.55Q103.92 80.58 104.23 80.74ZM106.6 76.91Q106.97 75.9 106.11 75.14L106.83 74.31Q107.48 74.9 107.63 75.65Q107.78 76.39 107.47 77.23Q107 78.51 106.02 78.94Q105.04 79.37 103.74 78.89Q102.44 78.41 101.99 77.48Q101.54 76.55 102.01 75.27Q102.35 74.34 102.94 73.89Q103.53 73.44 104.34 73.47L104.25 74.55Q103.8 74.53 103.43 74.8Q103.07 75.08 102.89 75.57Q102.61 76.32 102.93 76.88Q103.25 77.44 104.15 77.77Q105.07 78.11 105.69 77.89Q106.32 77.66 106.6 76.91ZM109.55 69.43 107.18 68.92 106.66 71.32 109.03 71.83 108.78 72.99 103.26 71.8 103.51 70.64 105.71 71.11 106.23 68.71 104.03 68.24 104.28 67.08 109.8 68.27ZM107.66 60.37Q108.54 60.43 109.18 60.82Q109.82 61.21 110.13 61.88Q110.44 62.55 110.39 63.42Q110.3 64.74 109.46 65.44Q108.63 66.14 107.27 66.05Q105.92 65.96 105.21 65.16Q104.5 64.35 104.59 63.02Q104.68 61.68 105.5 60.98Q106.32 60.28 107.66 60.37ZM107.58 61.57Q106.67 61.51 106.12 61.9Q105.57 62.3 105.52 63.08Q105.47 63.87 105.95 64.34Q106.44 64.8 107.35 64.86Q108.28 64.93 108.84 64.52Q109.41 64.12 109.46 63.35Q109.51 62.56 109.02 62.1Q108.53 61.63 107.58 61.57ZM107.18 53.25Q108.06 53.18 108.75 53.47Q109.45 53.76 109.85 54.38Q110.26 55 110.33 55.86Q110.44 57.18 109.72 58Q109 58.82 107.65 58.93Q106.29 59.04 105.47 58.35Q104.65 57.67 104.54 56.33Q104.43 54.99 105.14 54.18Q105.84 53.36 107.18 53.25ZM107.28 54.45Q106.37 54.53 105.89 55Q105.41 55.47 105.47 56.25Q105.54 57.04 106.08 57.43Q106.63 57.82 107.55 57.74Q108.48 57.67 108.97 57.18Q109.47 56.7 109.41 55.94Q109.34 55.15 108.79 54.76Q108.23 54.37 107.28 54.45ZM109.65 51.02 104.14 52.24 103.89 51.08 108.51 50.06 107.85 47.11 108.74 46.91ZM106.26 38.05L104.49 39.88L105.48 42.21L103.20 41.10L101.28 42.76L101.64 40.25L99.47 38.93L101.97 38.50L102.54 36.03L103.73 38.27zM13.74 38.05L16.27 38.27L17.46 36.03L18.03 38.50L20.53 38.93L18.36 40.25L18.72 42.76L16.80 41.10L14.52 42.21L15.51 39.88z"/><image href="assets/hof-n.png" x="42" y="40" width="36" height="40" preserveAspectRatio="xMidYMid meet"/></svg>`;
const plink=p=>p?`<a href="#p-${esc(p.slug)}">${esc(p.name)}</a>`:'';

/* ---------- views ---------- */
function home(){
  const best=[['Individual Scoring Records',[['Low 9-Hole Score','r9'],['Season 9-Hole Average','s9'],['Career 9-Hole Average','c9'],['Low 18-Hole Score','r18'],['Season 18-Hole Average','s18'],['Career 18-Hole Average','c18']]],['Team Scoring Records',[['Team Low 9-Hole Score','t9'],['Team Season 9-Hole Average','ta9'],['Team Low 18-Hole Score','t18']]]];
  const rows=best.map(([g,items])=>items.map(([lab,c])=>{const o=list(c,0,'all')[0];if(!o)return'';const pt=o.ev!=null?String(o.ev).split(' · '):[],ev=pt[0]||'',crs=pt[1]||(o.ev!=null&&o.course)||'';return `<div><small>${lab}</small><b>${esc(o.val)}<em class="${o.tp<0?'under':''}">${tp(o.tp,o.d)}</em></b><strong>${o.team?`<a href="#s-${o.yr}">${o.yr} Redhawks</a>`:plink(o.p)}</strong><span>${esc([o.team?'':o.yr,ev||(o.n+(o.team?' Scores':' Rounds'))].filter(Boolean).join(' · '))}</span>${crs?`<span>${esc(crs)}</span>`:''}</div>`}).join('')).join('');
  const yrs=D.C.map(r=>r[0]),y0=1956,y1=LAST;
  const pins=PROG.state.map(([y,pl,,ssn])=>`<a href="#s-${y}" class="dot${pl==='3rd'?' big':''}" style="left:${(y+(ssn==='Spring'?-.4:ssn?.4:0)-y0)/(y1-y0)*100}%" data-y="${ssn?ssn+' ':''}${y}" data-p="${esc(pl)} Place" aria-label="${ssn?ssn+' ':''}${y} season, ${esc(pl)} at State"></a>`).join('')+'<a class="tlpop" hidden tabindex="-1" aria-hidden="true"></a>';
  const cards=PROG.state.map(([y,pl,sc],i)=>{const tg='a';return `<${tg} class="sc${pl==='3rd'?' best':''}"${tg==='a'?` href="#s-${y}" aria-label="See the ${y} season"`:''}><b>${y}${PROG.state[i][3]?`<em class="ssn">${PROG.state[i][3]}</em>`:''}</b><span>${esc(pl)} Place</span><small>Team Total ${esc(sc)}</small>${tg==='a'?'<i class="go">See Season</i>':''}</${tg}>`}).join('');
  const ticks=[1960,1970,1980,1990,2000,2010,2020].map(y=>`<span class="yr" style="left:${(y-y0)/(y1-y0)*100}%">${y}</span>`).join('');
  app.innerHTML=`
<section class="rbar hm"><div class="wrap">
 <h1>Naperville Central Boys Golf</h1>
 <p>${words(LAST-1955).replace(/^./,c=>c.toUpperCase())} seasons of Redhawk golf, from 1956 to today. Look up a Redhawk golfer, explore the Record Book, or scroll down for titles, State trips and the coaches who built the program.</p>
 <div class="hsearch"><label for="hq">Find a Redhawk</label><div class="hsbox"><input id="hq" type="search" placeholder="Type a golfer's name…" autocomplete="off"><div id="hres" class="hres" hidden></div></div><div class="hsmall">Varsity golfers from 1956 to today, with more added as old rosters, results and yearbooks turn up · <a href="#players">Browse all players</a></div></div></div></section>
<section class="rhero arc hg">${(()=>{const LY=Math.max(...D.C.map(r=>r[0])),si=seasonInfo(LY),tw=new Set(D.T.filter(t=>t[0]===LY&&t[1]===0&&t[7]==='Tournament'&&String(t[12])==='1').map(t=>t[2].replace(/\s*[–-]\s*Team \d+$/,''))).size,sq=D.A.filter(a=>a[0]===LY&&a[5]).length;const secq=D.A.filter(a=>a[0]===LY&&a[10]).length;const rg=D.T.find(t=>t[0]===LY&&t[1]===0&&t[7]==='Regional');return `<span class="aghost" aria-hidden="true">${LY}</span><div class="wrap"><div class="ahead"><p class="atitle">${LY} at a Glance</p><a class="abtn" href="#s-${LY}">See the ${LY} Season</a></div><div class="hfigs"><div><b>${si.rec||'–'}</b><span>Dual Record</span></div><div><b>${si.crec||'–'}</b><span>Conference Record</span></div><div><b>${esc(si.dv||'–')}</b><span>DVC Finish</span></div><div><b>${rg&&rg[12]?ord(+rg[12]):'–'}</b><span>Regional Finish${rg&&rg[13]?' (of&nbsp;'+rg[13]+')':''}</span></div><div><b>${secq}</b><span>Sectional Qualifier${secq===1?'':'s'}</span></div><div><b>${sq}</b><span>State Qualifier${sq===1?'':'s'}</span></div></div>${TEAMPICS.includes(LY)?`<div class="aprint"><a class="aphoto" href="#s-${LY}" aria-label="See the ${LY} season"><img src="assets/team/${LY}.jpg" alt="${LY} team photo"><i>${LY} Redhawks</i></a></div>`:""}</div>`})()}</section>
<section class="rhero arc hb"><div class="wrap"><div class="ahead"><p class="atitle">Varsity Program Bests</p><a class="abtn" href="#records">Open the Record Book</a></div><div class="hsheet"><div>${rows}</div></div></div></section>
<section class="band sbody"><div class="wrap">
 <h2>The Program at a Glance</h2><p class="sub">The program’s biggest milestones at a glance: conference titles, postseason titles and trips to State. Stats are complete for 1983–1988, 1995–1996 and 2000 to today; other seasons were pieced together from newspaper archives, so some may be incomplete.</p>
 <div class="stats open">${PROG.figs.map(([b,s,...e])=>`<div><b>${esc(b)}</b><span>${esc(s)}</span>${e.map(x=>`<em>${esc(x)}</em>`).join('')}</div>`).join('')}</div>
</div></section>
<section class="band dark"><div class="wrap">
 <h2>${PROG.state.length} Trips to State</h2><p class="sub">Every Redhawk team trip to the IHSA State Tournament, from the first in 1968 to the most recent in 2017. The best finish is 3rd in Fall 1974.</p>
 <div class="tl">${pins}${ticks}</div><div class="scs open">${cards}</div>
</div></section>

<section class="band sbody alt" id="coaches"><div class="wrap">
 <h2>Varsity Head Coaches</h2><p class="sub">Each varsity head coach’s tenure, dual record, conference and postseason titles, and State qualifiers. Dual records include only seasons with results on file.</p>
 <div class="coaches open">${PROG.coaches.map(c=>`<div class="coach"><a class="cpa" href="#${cSlug(c[0])}" tabindex="-1" aria-hidden="true"><img class="cph" src="assets/heads/${slug(c[0])}.jpg" alt="Coach ${esc(c[0])}" loading="lazy" width="288" height="360"></a><b><a href="#${cSlug(c[0])}">${esc(c[0])}</a></b>${HOFC[c[0]]?`<em class="hofc"><span class="hofn"><img src="assets/hof-n.png" alt=""></span>NCHS Athletic Hall of Fame · ${HOFC[c[0]]}</em>`:''}<span>${esc(c[1])}</span><span>${esc(c[2])}</span>${c[3].length?`<dl>${c[3].map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:''}</div>`).join('')}</div>
</div></section>`+footer();heroSearch();tripPop();
  app.querySelectorAll('#coaches .coach>.hofc').forEach(h=>{const b=h.parentElement.querySelector(':scope>b');b.classList.add('chn');const n=h.querySelector('.hofn');h.textContent='Hall of Fame · '+(h.textContent.match(/\d{4}/)||[''])[0];h.prepend(n);h.title='NCHS Athletic Hall of Fame';b.append(h)});
  (()=>{const hs=app.querySelector('.hsheet');if(!hs)return;hs.classList.add('scard');const gd=hs.firstElementChild,cells=[...gd.children];gd.classList.add('sgrid');
    [['9 Holes','r9'],['18 Holes','r18'],['Team','rt']].forEach(([t,c],i)=>{const l=document.createElement('div');l.className='rlab '+c;l.innerHTML=`<i>${t}</i>`;gd.insertBefore(l,cells[i*3])});
    hs.insertAdjacentHTML('afterbegin',`<div class="schead"><img src="assets/logo.png" alt=""><div><strong>Naperville Central Redhawks</strong><span>Varsity Program Bests · 1956–${LAST}</span></div></div>`);
    })();
  app.querySelectorAll('#coaches .coach').forEach(c=>{const d=c.querySelector('dl'),h=c.querySelector('b a').getAttribute('href');const lk=`<a class="cmore" href="${h}">The ${c.querySelector('b a').textContent.split(' ').pop()} Years</a>`;if(d)d.outerHTML=lk;else c.insertAdjacentHTML('beforeend',lk)});
  const sb=app.querySelector('#coaches .sub');if(sb)sb.textContent='Six head coaches in '+(LAST-1955)+' seasons. Tap a coach for his titles, State trips and standout golfers.';
}
const shortYr=y=>{y=String(y);return y.includes('–')?"'"+y.slice(2,4)+"–'"+y.slice(-2):y};
const scoreTp=([v,d])=>`${v} <span class="${d<0?'under':''}">(${d===0?'E':(d>0?'+':'−')+Math.abs(d)})</span>`;
const stage=r=>{const e=String(r[3]),t=String(r[10]||'');if(/^(ihsa )?state/i.test(e)||t==='State')return 4;if(/^(ihsa )?sect(ional)?\b/i.test(e)||t==='Sectional')return 3;if(/^(ihsa )?reg(ional)?\b/i.test(e)||t==='Regional')return 2;if(/^(dvc|conference tournament|conf\.? tourn)/i.test(e))return 1;return 0};
/* small headshot + name, used in the honors lists */
const faceOf=n=>{const k=slug(n);return (D.HS||{})[k]||k==='bob-sterr'?`<img src="assets/heads/s/${k}.jpg" alt="${esc(n)}" loading="lazy" width="96" height="120">`:headBlank(1)};
/* the headshot links to his player page (same link as his name) */
const faceLink=n=>{const p=bySlug[slug(n)];return p?`<a class="pfi" href="#p-${esc(p.slug)}" tabindex="-1" aria-hidden="true">${faceOf(n)}</a>`:`<span class="pfi">${faceOf(n)}</span>`};
const withFace=(n,h)=>`<span class="pf">${faceLink(n)}<span class="pfn">${h}</span></span>`;
const linkName=n=>{const p=bySlug[slug(n)];return p?plink(p):esc(n)};
const footer=()=>`<footer class="band foot"><div class="wrap"><b>Redhawk Boys Golf · History &amp; Records</b><br>Help us complete the record book. Stats are complete for 1983–1988, 1995–1996 and 2000 to today; other seasons come from newspaper archives and may be missing results. If you have scores, clippings or photos from any season, contact Head Coach Brad Neubauer at <a href="mailto:bneubauer@naperville203.org" style="color:#fff">bneubauer@naperville203.org</a>. Follow the team on Instagram at <a href="https://www.instagram.com/nchsboysgolf/" target="_blank" rel="noopener" style="color:#fff">@nchsboysgolf</a>.<span class="fupd">Last updated ${SITE_UPDATED}</span></div></footer>`;

const RGRP=[['Low Rounds','r9','r18'],['Season Averages','s9','s18'],['Career Averages','c9','c18'],['Team Scores','t9','t18'],['Team Averages','ta9','ta18'],['State Finals','st18','st36']];
function records(){
  const yrs=[...new Set(D.C.map(r=>r[0]).concat(D.T.map(t=>t[0])))].sort((a,b)=>b-a);
  app.innerHTML=`<section class="rbar"><div class="wrap"><h1>Record Book</h1>
 <div class="rtabs" role="group" aria-label="Record type">${RGRP.map((g,i)=>`<button type="button" data-g="${i}">${g[0]}</button>`).join('')}</div>
 <div class="rsub"><div class="rseg" role="group" aria-label="Holes"><button type="button" data-h="1"></button><button type="button" data-h="2"></button></div>
 <label>Season<select id="yr"><option value="all">All-Time</option>${yrs.map(y=>`<option${String(y)===state.yr?' selected':''}>${y}</option>`).join('')}</select></label></div></div></section>
<section class="rhero" id="rhero"></section><section class="band sbody"><div class="wrap" id="out"></div></section>`+footer();
  const $=q=>app.querySelector(q);
  const draw=()=>{const c=CATS.find(c=>c[0]===state.cat),gi=RGRP.findIndex(g=>g.includes(state.cat)),g=RGRP[gi],career=seasonsOnly.has(state.cat),yr=career?'all':state.yr,L=list(state.cat,state.lv,yr);
    app.querySelectorAll('[data-g]').forEach((b,i)=>b.setAttribute('aria-pressed',i===gi));
    app.querySelectorAll('[data-h]').forEach(b=>{const k=+b.dataset.h;b.setAttribute('aria-pressed',g[k]===state.cat);b.textContent=g[0]==='State Finals'?['18 Holes','36 Holes'][k-1]:['9 Holes','18 Holes'][k-1]});
    $('#yr').disabled=career;$('#yr').value=yr;
    const hero=$('#rhero'),o=$('#out'),ttl=c[1].replace(' · ',', ');
    if(!L.length){hero.className='rhero';hero.innerHTML=`<div class="wrap"><div><p class="rk1">${esc(c[1])}</p><h2>No marks on file${yr!=='all'?' for '+esc(yr):''}</h2><p>Try another season or All-Time.</p></div></div>`;o.innerHTML='';return}
    const top=L.filter(x=>x.rk===1),x=top[0],team=!!x.team,avg=/average/i.test(c[1]),hasN=x.n!=null,hasEv=x.ev!=null&&!team;
    const who=y=>team?`<a href="#s-${y.yr}">${esc(y.yr)} Redhawks</a>`:plink(y.p);
    const det=y=>[!team?esc(y.yr):'',y.ev!=null?esc(y.ev):'',hasN?`${y.n} ${team?'Scores':'Rounds'}`:''].filter(Boolean).join(' · ');
    const par=y=>`<em class="${tpc(y.tp)}">${tp(y.tp,y.d)}</em>`;
    const lab=`<p class="rk1">${yr==='all'?'Program Record':esc(yr)+' Season'}</p><p class="rcat">${esc(c[1])}</p>`;
    const grp=new Map();for(const y of top){const k=who(y);if(!grp.has(k))grp.set(k,[]);grp.get(k).push(y)}
    const G=[...grp],tms=n=>n===2?'twice':n===3?'three times':n+' times',rep=G.filter(q=>q[1].length>1);
    const wh=l=>l.map(y=>(yr==='all'&&!team?esc(y.yr)+' ':'')+(y.ev!=null?esc(y.ev):'')).filter(Boolean).join('<br>');
    const names=G.length>3?`${G.length}-Way Tie`:G.map(q=>q[0]).join('<br>'),sm=G.length===1?(top.length>1?`<b>${team?'Did':'Shot'} it ${tms(top.length)}</b><br>${wh(top)}`:det(x)):(G.length>3?G.map(q=>q[0]+(q[1].length>1?` (${tms(q[1].length)})`:'')).join(', '):'Tied for the '+(yr==='all'?'record':'lead')+rep.map(q=>`. ${q[0]} shot it ${tms(q[1].length)}`).join(''));
    /* headshot for the #1 golfer, or for everyone tied at #1 */
    const tp1=team?[]:[...new Map(top.map(y=>[y.p.slug,y.p])).values()],face=p=>`<a class="r1f" href="#p-${esc(p.slug)}" aria-label="See ${esc(p.name)}’s page" title="${esc(p.name)}">${(D.HS||{})[p.slug]?`<img src="assets/heads/${p.slug}.jpg" alt="${esc(p.name)}">`:headBlank(1)}</a>`,hd=tp1.length?`<div class="r1h${tp1.length===1?'':tp1.length<4?' tie':' many'}"><div class="r1p">${tp1.map(face).join('')}</div>`:'';
    /* team records: that season's team photo (both, if two seasons are tied) */
    const ty=team?[...new Set(top.flatMap(t=>+t.yr!==1974?[+t.yr+'|'+t.yr]:t.ev==null?['1974|1974','1974|1974-fall']:['1974|'+(half74(t.ev.replace(/^vs /,''))==='S'?'1974':'1974-fall')]))]:[],tpic=ty.length?`<div class="r1g${ty.length>1?' two':''}">${ty.map(q=>{const [y,f]=[+q.split('|')[0],q.split('|')[1]];return `<a class="r1f tm" href="#s-${y}" aria-label="See the ${y} season">${TEAMPICS.includes(y)?`<img src="assets/team/${f}.jpg" alt="${y} team photo">`:golfBlank()}</a>`}).join('')}</div>`:'';
    const ph=tpic||(hd?hd+'</div>':''),first=`<div class="r1">${lab}<div class="r1m${team?' team':''}"><div class="rval${String(x.val).length>4?' lng':''}">${esc(x.val)}${par(x)}</div><div class="r1s">${ph}<div class="r1t"><h2>${names}</h2><p>${sm}</p></div></div></div></div>`;
    const dec=new Map();for(const y of list(state.cat,state.lv,'all',1)){const k=Math.floor(+String(y.yr).slice(-4)/10)*10,q=dec.get(k);if(!q||y.key<q[0].key-1e-9||(Math.abs(y.key-q[0].key)<1e-9&&+y.val<+q[0].val))dec.set(k,[y]);else if(Math.abs(y.key-q[0].key)<1e-9&&y.val==q[0].val)q.push(y)}
    const dw=q=>[...new Map(q.map(y=>[who(y),y])).keys()].join(', '),dd=q=>q.length>1?[...new Set(q.map(y=>y.yr))].join(', '):[team?'':esc(q[0].yr),q[0].ev!=null?esc(q[0].ev):'',hasN?`${q[0].n} ${team?'Scores':'Rounds'}`:''].filter(Boolean).join(' · ');
    /* decade rows: headshot(s) for golfers, team photo for teams */
    const df=q=>{if(team){const T=[...new Map(q.map(t=>[t.yr,t])).values()].slice(0,4);return `<span class="dph tm${T.length>1?' n4':''}">${T.map(t=>{const f=+t.yr!==1974?t.yr:t.ev!=null&&half74(t.ev.replace(/^vs /,''))==='S'?'1974':'1974-fall';return `<a href="#s-${t.yr}" tabindex="-1" aria-hidden="true">${TEAMPICS.includes(+t.yr)?`<img src="assets/team/thumb/${f}.jpg" alt="${t.yr} Naperville Central boys golf team photo" loading="lazy">`:golfBlank()}</a>`}).join('')}</span>`}
      const ps=[...new Map(q.map(y=>[y.p.slug,y.p])).values()].slice(0,4);return `<span class="dph${ps.length===2?' n2':ps.length>2?' n4':''}">${ps.map(p=>`<a href="#p-${esc(p.slug)}" tabindex="-1" aria-hidden="true">${faceOf(p.name).replace('heads/s/',ps.length>1?'heads/s/':'heads/')}</a>`).join('')}</span>`};
    const decs=`<div class="rprog"><h2>Best by Decade</h2><p class="sub">The best mark on file from each decade.</p><div class="dhd"><span>Decade</span><span>${team?'Team':'Golfer'}</span><span class="rv">${avg?'Average':'Score'}<em>To Par</em></span></div><ol>${[...dec.keys()].sort((m,n)=>n-m).map(k=>{const q=dec.get(k);return `<li><span class="ryr">${k}s</span>${df(q)}<span class="rw"><b>${dw(q)}</b><small>${dd(q)}</small></span><span class="rv">${esc(q[0].val)}${q[0].tp==null?'<em></em>':par(q[0])}</span></li>`}).join('')}</ol><p class="rsm">Some seasons before 2000 are missing scores.${career?' Careers are listed by their final season.':''}</p></div>`;
    const H=10,up=L.slice(0,H).filter(y=>y.rk>1),low=L.slice(H);
    const side=up.length?`<ol class="rnext rtwo" style="--n:${Math.ceil(up.length/2)}">${up.map((y,q)=>`<li${q===Math.ceil(up.length/2)?' class="c2"':''}><span class="rn">${y.tie?'T-':''}${y.rk}</span><span class="rw"><b>${team&&y.ev!=null?esc(y.ev):who(y)}</b><small>${team?(y.ev!=null?esc(y.yr):`${y.n} Scores`):det(y)}</small></span><span class="rv">${esc(y.val)}${par(y)}</span></li>`).join('')}</ol>`:'';
    hero.className='rhero';hero.innerHTML=`<div class="wrap">${first}${side}</div>`;
    const tbl=low.length?`<div><h2>The Rest of the ${L.length<25?'List':'Top 25'}</h2><p class="sub">${c[2]?esc(c[2])+' · ':''}Ranked by score relative to par.</p><div class="scroll"><table class="t rbt"><thead><tr><th class="c">Rank</th><th>${team?'Event':'Golfer'}</th><th class="c">${career?'Seasons':'Season'}</th>${hasEv?'<th class="hide-s">Event</th>':''}${hasN?`<th class="c">${team?'Scores':'Rounds'}</th>`:''}<th class="c">${avg?'Average':'Score'}</th><th class="c">To Par</th></tr></thead><tbody>${low.map(x=>`<tr><td class="c">${x.tie?'T-':''}${x.rk}</td><td><span class="ev">${team?esc(x.ev??'Team Average'):plink(x.p)}</span></td><td class="c">${career?esc(x.yr):`<a class="ylk" href="#s-${x.yr}">${esc(x.yr)}</a>`}</td>${hasEv?`<td class="hide-s">${esc(x.ev)}</td>`:''}${hasN?`<td class="c">${x.n}</td>`:''}<td class="c">${avg?esc(x.val):sk(x.val,x.tp)}</td><td class="c ${tpc(x.tp)}">${tp(x.tp,x.d)}</td></tr>`).join('')}</tbody></table></div></div>`:'';
    const dc=yr==='all'?decs:'';
    o.innerHTML=tbl||dc?`<div class="rlow${tbl&&dc?'':' one'}">${tbl}${dc}</div>`:`<p class="sub">${c[2]?esc(c[2])+' · ':''}Ranked by score relative to par.</p>`};
  app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const k=Math.max(1,(RGRP.find(g=>g.includes(state.cat))||[]).indexOf(state.cat));state.cat=RGRP[+b.dataset.g][k];draw()});
  app.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{state.cat=RGRP.find(g=>g.includes(state.cat))[+b.dataset.h];draw()});
  $('#yr').onchange=e=>{state.yr=e.target.value;draw()};
  draw();
}

const DECS=[['all','All'],['2020','2020s'],['2010','2010s'],['2000','2000s'],['1990','1990s'],['1980','1980s'],['1970','1970s'],['1950','1950s–60s']];
const HON=[['all','Everyone'],['ac','All-Conference'],['sti','Individual State Qualifiers'],['stt','State Team'],['poy','Players of the Year']];

let meetLast=null;
function meetCard(){const HN=new Set(D.A.filter(a=>a[2]||a[3]==='Y'||a[4]==='Y'||a[5]||a[6]==='Y').map(a=>a[1])),pool=P.filter(p=>p.nAC||p.state||p.poy||HN.has(p.name)||p.sub70.length);let p;do{p=pool[Math.floor(Math.random()*pool.length)]}while(pool.length>1&&p===meetLast);meetLast=p;
 const c=p.car[0],bits=[];
 for(const h of [9,18]){const rs=p.rounds.filter(r=>r[1]===0&&!r[7]&&r[8]&&r[4]===h&&r[5]!=null).sort((x,y)=>x[5]-y[5]||((x[5]-(x[6]??99))-(y[5]-(y[6]??99))));if(!rs.length)continue;const r=rs[0],d=r[6]!=null?r[5]-r[6]:null;bits.push(`Best ${h}-Hole Score <b${d!=null&&d<0?' class="under"':''}>${r[5]}</b>`)}
 const tags=`${MEMORIAL.has(p.name)?'<span class="tag gold">In Loving Memory</span>':''}${p.nAC?`<span class="tag gold">All-Conf${p.nAC>1?' ×'+p.nAC:''}</span>`:''}${p.state?`<span class="tag">State${p.state>1?' ×'+p.state:''}</span>`:''}${p.poy?'<span class="tag">DVC POY</span>':''}${p.sub70.length?'<span class="tag">Sub-70 Club</span>':''}`;
 const AR=D.A.filter(x=>x[1]===p.name),yrs=f=>{const y=[...new Set(AR.filter(f).map(x=>+x[0]))].sort((a,b)=>a-b),o=[];for(const v of y){const l=o[o.length-1];if(l&&v===l[1]+1)l[1]=v;else o.push([v,v])}return o.map(([a,b])=>a===b?a:a+'–'+b).join(', ')},HT=[['DVC Player of the Year',x=>x[3]==='Y',1],['District Champion',x=>x[0]<1982&&/Regional/.test(x[7]),1],['Regional Champion',x=>x[0]>=1982&&/Regional/.test(x[7]),1],['Sectional Champion',x=>/Sectional/.test(x[7]),1],['State Qualifier',x=>x[5],1],['All-Conference',x=>x[2]==='All Conference',1],['All-Conference Honorable Mention',x=>x[2]==='Honorable Mention',0],['Red &amp; White Award',x=>x[4]==='Y',0],['Team MVP',x=>x[6]==='Y',0]];
 const yl=f=>[...new Set(AR.filter(f).map(x=>+x[0]))].sort((a,b)=>a-b),and=a=>a.length<3?a.join(' and '):a.slice(0,-1).join(', ')+' and '+a[a.length-1],NW=['','once','twice','three times','four times'];
 const yrsOf=f=>{const y=yl(f);return y.length>2?`${NW[y.length]||y.length+' times'} (${(()=>{const o=[];for(const v of y){const l=o[o.length-1];if(l&&v===l[1]+1)l[1]=v;else o.push([v,v])}return o.map(([a,b])=>a===b?a:a+'–'+b).join(', ')})()})`:'in '+and(y)};
 const ph=[],add=(t,f,suf)=>ph.push({t,y:f?yl(f):null,w:f?yrsOf(f):'',s:suf||''}),rg=yl(x=>/Regional/.test(x[7])),sx=yl(x=>/Sectional/.test(x[7]));
 if(yl(x=>x[3]==='Y').length)add('was named DVC Player of the Year',x=>x[3]==='Y');
 if(rg.length&&sx.length&&rg.join()===sx.join())add('won individual IHSA '+(parseInt(rg[0])<1982?'District':'Regional')+' and Sectional titles',x=>/Sectional/.test(x[7]));else{if(rg.length)add('won the individual IHSA Regional title',x=>/Regional/.test(x[7]));if(sx.length)add('won the individual IHSA Sectional title',x=>/Sectional/.test(x[7]))}
 for(const tm of [0,1]){const f=x=>x[5]&&TEAMST.has(+x[0])===!!tm;if(!yl(f).length)continue;const t=AR.filter(x=>f(x)&&/^T?-?\d+(st|nd|rd|th)$/.test(x[5])&&parseInt(x[5].replace(/\D/g,''))<=10).sort((a,b)=>parseInt(a[5].replace(/\D/g,''))-parseInt(b[5].replace(/\D/g,'')))[0],one=yl(f).length===1;add(tm?'played in the IHSA State Tournament with the team':'qualified individually for the IHSA State Tournament',f,t?`, finishing ${t[5]}${one?'':' in '+t[0]}`:'')}
 if(yl(x=>x[2]==='All Conference').length)add('earned All-Conference honors',x=>x[2]==='All Conference');
 if(yl(x=>x[2]==='Honorable Mention').length)add('earned All-Conference Honorable Mention',x=>x[2]==='Honorable Mention');
 if(yl(x=>x[6]==='Y').length)add('was named Team MVP',x=>x[6]==='Y');
 if(yl(x=>x[4]==='Y').length)add('won the Red &amp; White Award',x=>x[4]==='Y');
 if(p.sub70.length)add('joined the Sub-70 Club');
 if(HOF[p.name])add(`was inducted into the NCHS Athletic Hall of Fame in ${HOF[p.name].y}`);
 /* honors from the same single season read as one thought: "...in 1986 and also won the Red & White Award that year" */
 const key=e=>e.y&&e.y.length?e.y.join():'',out=[],also=t=>t.startsWith('was ')?'was also '+t.slice(4):'also '+t,when=n=>n===1?'that year':n===2?'both years':'each of those years';
 for(let i=0;i<ph.length;i++){const kk=key(ph[i]);if(!kk)continue;let k=i+1;for(let j=i+1;j<ph.length;j++)if(key(ph[j])===kk){const x=ph.splice(j,1)[0];ph.splice(k++,0,x)}i=k-1}
 for(let i=0;i<ph.length;){const e=ph[i],kk=key(e);let j=i+1;while(kk&&ph[j]&&key(ph[j])===kk)j++;const fl=ph.slice(i+1,j).sort((a,b)=>!!a.s-!!b.s);
   out.push(e.w?`${e.t} ${e.w}${e.s}`:e.t);fl.forEach((x,k)=>{const lastF=k===fl.length-1;out.push((k?x.t:also(x.t))+(lastF?' '+when(e.y.length):'')+(lastF?x.s.replace(/ in \d{4}$/,''):''))});i=j}
 const mt=(out.length?'He '+and(out)+'.':'')+(MEMORIAL.has(p.name)?' In loving memory.':'');
 const sc=[];for(const h of [9,18]){const rs=p.rounds.filter(r=>r[1]===0&&!r[7]&&r[8]&&r[4]===h&&r[5]!=null).sort((x,y)=>x[5]-y[5]);if(rs.length)sc.push([h,rs[0][5],rs[0][6]!=null?rs[0][5]-rs[0][6]:null])}
 const tpm=d=>d==null?'':` (${d===0?'E':d>0?'+'+d:'−'+(-d)})`,hof=HOF[p.name],hs=(D.HS||{})[p.slug],pg=`#p-${esc(p.slug)}`;
 const lines=sc.map(([h,v,d])=>`<span>Best ${h}-Hole <b>${v}</b>${tpm(d)}</span>`).join('');
 const big=sc.length?sc[0][1]:p.nAC?p.nAC+'×':p.state?p.state+'×':p.poy?'POY':'',sub=sc.length?`Best ${sc[0][0]}-Hole Score`:p.nAC?'All-Conference':p.stI?'State Qualifier':p.state?'State Team':p.poy?'DVC Player of the Year':'';
 /* scorecard: one box for every fact in the write-up, with a number that goes with it */
 const facts=[],F=(...c)=>{c=c.filter(Boolean);if(c.length)facts.push(c)},sgn=d=>d==null?'':Math.abs(d)<.005?'E':(d>0?'+':'−')+Math.abs(d),box=(h,n,t,u,y)=>({h,n:String(n),t:t||'',u,y});
 const avgs=(y,h)=>{const x=p.seasons.find(x=>x.yr===y&&x.lv===0);return x?[9,18].filter(k=>x['n'+k]>=(k===9?3:2)).map(k=>{const v=x['s'+k]/x['n'+k],d=x['p'+k]!=null?(x['s'+k]-x['p'+k])/x['n'+k]:null;return box(`${k}-Hole Average`,v.toFixed(2),y+(d!=null?` (${Math.abs(d)<.005?'E':(d>0?'+':'−')+Math.abs(d).toFixed(2)})`:''))}):[]};
 const season=(f,h)=>{const y=yl(f);if(!y.length)return;const c=y.flatMap(v=>avgs(v,h)).sort((a,b)=>/^9/.test(b.h)-/^9/.test(a.h)||a.n-b.n);F(...c,y.length>1?box(h,y.length+'×',y.join(', ').replace(/, (?=\d)/g,', '),0,1):box(h,y[0],'',0,1))};
 season(x=>x[3]==='Y','DVC Player of the Year');
 for(const [n,tt,yr,s] of PROG.med.filter(m=>m[0]===p.name)){const ys=String(yr).split(' & ').map(v=>v.length===2?String(yr).slice(0,2)+v:v);const won=(v,t)=>box(t,v[0],`${yr} (${sgn(v[1])})`,v[1]<0);if(ys.length>1)F(box(`${tt.join(' & ')} Titles`,ys.length+'×',s.length===ys.length?ys.map((y,i)=>`${s[i][0]} in ${y}`).join(', '):ys.join(', ')));else if(s.length===tt.length&&new Set(s.map(v=>v[0])).size>1)tt.forEach((t,k)=>F(won(s[k],`${t} Winning Score`)));else F(s.length?won(s[0],`${tt.join(' & ')} Winning Score`):box(`${tt.join(' & ')} Champion`,yr,'',0,1))}
 for(const tm of [0,1]){const R=AR.filter(x=>x[5]&&TEAMST.has(+x[0])===!!tm);if(!R.length)continue;const h=tm?'State Team':'State Qualifier',num=v=>/^T?-?\d+(st|nd|rd|th)$/.test(v)?+v.replace(/\D/g,''):9999,rd=y=>p.rounds.filter(r=>r[0]===y&&r[1]===0&&r[10]==='State'&&r[4]===18),q=[...R].sort((a,b)=>num(a[5])-num(b[5])||b[0]-a[0])[0],all=R.flatMap(x=>rd(+x[0])).sort((a,b)=>a[5]-b[5]),o=all[0];
  F(num(q[5])<9999?box(tm?'State Finish (State Team)':'State Finish',q[5],q[0]+(rd(+q[0]).length?' · '+rd(+q[0]).map(r=>r[5]).join(' and '):'')):null,o?box('Best State Round',o[5],o[0]+(o[6]!=null?` (${sgn(o[5]-o[6])})`:'')):null,R.length>1?box(h,R.length+'×',R.map(x=>x[0]).sort().join(', '),0,1):box(h,R[0][0],'',0,1))}
 season(x=>x[2]==='All Conference','All-Conference');season(x=>x[2]==='Honorable Mention','Honorable Mention');season(x=>x[6]==='Y','Team MVP');
 {const y=yl(x=>x[4]==='Y');if(y.length)F(box('Red &amp; White Award',y.length>1?y.length+'×':y[0],y.length>1?y.join(', '):'',0,1))}
 F(...p.sub70.map(r=>box('Sub-70 Club',r[5],r[0]+(r[6]!=null?` (${sgn(r[5]-r[6])})`:''),1)));
 const used=new Set(),take=c=>{const x=c.find(v=>!used.has(v.h)&&!used.has(v.n))||c.find(v=>!used.has(v.h));if(x){used.add(x.n);used.add(x.h)}return x};let bx=facts.map(take).filter(Boolean);
 bx=bx.slice(0,2);
 if(bx.length===1){const more=take(facts.flat().filter(v=>!v.y))||take(sc.slice().reverse().map(([h,v,d])=>box(`Best ${h} Holes`,v,d==null?'':sgn(d),d<0)));bx.push(more||box('Varsity Seasons',p.y1-p.y0+1,p.y0===p.y1?p.y0:p.y0+'–'+p.y1))}
 const yt=p.y0===p.y1?p.y0:p.y0+'–'+p.y1,card=(bx.length?`<div class="mcard n${bx.length}">${bx.map(v=>`<div><small>${v.h}</small><b>${esc(v.n)}</b><em class="${v.u?'under':''}">${esc(v.t)||'&nbsp;'}</em></div>`).join('')}</div>`:'');
 return `<section class="rhero arc" id="meet"><span class="aghost" aria-hidden="true">${p.y1}</span><div class="wrap"><div class="ahead"><p class="atitle">Meet a Redhawk Golfer</p><button type="button" id="meetNext" onclick="nextMeet()">Tee Up Another ↻</button></div><div class="abody"><div class="hsw"><div class="hsb">${hs?`<a class="hsp" href="${pg}" aria-label="See ${esc(p.name)}’s page"><img src="assets/heads/${p.slug}.jpg" alt="${esc(p.name)}"></a><p>From the Team Yearbook Photo</p>`:`<a class="hsp blank" href="${pg}" aria-label="See ${esc(p.name)}’s page">${headBlank(1)}</a><p>Photo Not Available</p>`}</div><div><h2 class="mname2"><a href="${pg}">${esc(p.name)}</a></h2><p class="myrs">Varsity ${yt}</p>${hof?`<div class="mmed">${hofMedal}</div>`:''}</div></div><p class="mtx">${mt}</p></div>${card?`<div class="aprint"><div class="aphoto mscore">${card}</div></div>`:''}</div></section>`}
const topOf=e=>window.scrollTo({top:e.getBoundingClientRect().top+scrollY-(document.querySelector('header')||{offsetHeight:0}).offsetHeight,behavior:'smooth'});
function nextMeet(){document.getElementById('meet').outerHTML=meetCard();fitArch();document.getElementById('meetNext').focus({preventScroll:true});if(innerWidth<=800)topOf(document.getElementById('meet'))}

/* ---------- State Qualifiers / State Team view (players page) ---------- */
function stateView(kind,dec,q){
  const PN={};P.forEach(p=>PN[p.name]=p);
  const inDec=y=>dec==='all'||(dec==='1950'?y<1970:(y>=+dec&&y<=+dec+9));
  const fin=v=>!v||v==='–'?'':/^Qualified$/.test(v)?'Qualified':v.replace(/^Outside Top (\d+)$/,'Outside Top $1');
  const ent=new Map(),add=(y,n,f)=>{const k=y+'|'+n;if(!ent.has(k))ent.set(k,{y,n,f:f||''});else if(f)ent.get(k).f=f};
  for(const a of D.A)if(a[5])add(+a[0],a[1],fin(a[5]));
  for(const p of P)for(const r of p.rounds)if(r[1]===0&&r[10]==='State')add(r[0],p.name,'');
  const team=kind==='stt',E=[...ent.values()].filter(e=>TEAMST.has(e.y)===team&&inDec(e.y)&&(!q||e.n.toLowerCase().includes(q)));
  const tile=e=>{const p=PN[e.n],hs=p&&(D.HS||{})[p.slug],rd=p?p.rounds.filter(r=>r[0]===e.y&&r[1]===0&&r[10]==='State'&&r[5]!=null):[],sc=rd.map(r=>r[5]),tot=sc.length>1?sc.reduce((a,b)=>a+b,0):null;if(team&&rd.length===1&&/#\s*2|Day 2/i.test(String(rd[0][3])))sc.unshift('–');
    const ph=hs?`<img src="assets/heads/${p.slug}.jpg" alt="${esc(p.name)}" loading="lazy">`:headBlank(1);
    const body=`<span class="stph">${ph}</span><span class="sttx"><b>${esc(e.n)}${hofB(e.n)}</b>${!team?`<em>${e.y}</em>`:''}${e.f&&!/^Qualified$/.test(e.f)?`<i class="stf">${esc(e.f)}</i>`:'<i class="stf none">Place not on file</i>'}${sc.length?`<small>${sc.join(' · ')}${tot?` = ${tot}`:''}</small>`:'<small>Scores not on file</small>'}</span>`;
    return p?`<a class="stt" href="#p-${esc(p.slug)}">${body}</a>`:`<span class="stt">${body}</span>`};
  if(!team){const L=E.sort((a,b)=>b.y-a.y||a.n.localeCompare(b.n));
    const first=L.find(e=>e.y===FIRSTST.y&&e.n===FIRSTST.n);
    return `<h2 aria-live="polite">${L.length} Individual State Qualifier${L.length===1?'':'s'}</h2><p class="sub">Golfers who reached the IHSA State Final on their own, without the team. Newest first. Scores are their State rounds.</p>${L.length?`<div class="stgrid">${L.map(tile).join('')}</div>`:'<p class="sub">No golfers match.</p>'}`}
  const trips=PROG.state.filter(t=>inDec(t[0])).slice().sort((a,b)=>b[0]-a[0]||(a[3]==='Fall'?-1:1));
  const used=new Set(),cards=trips.map(t=>{const g=E.filter(e=>e.y===t[0]);if(q&&!g.length)return '';
    const key=t[0]+(t[3]||'');if(used.has(t[0]+'|g')&&t[3])g.length=0;used.add(t[0]+'|g');
    const fk=e=>{const r=(PN[e.n]||{rounds:[]}).rounds.filter(r=>r[0]===e.y&&r[1]===0&&r[10]==='State'&&r[5]!=null),n=/\d/.test(e.f)&&!/Outside/.test(e.f)?+e.f.replace(/\D/g,''):9999;return [n,r.length>1?0:1,r.reduce((s,x)=>s+x[5],0)]},sorted=g.sort((a,b)=>{const x=fk(a),y=fk(b);return x[0]-y[0]||x[1]-y[1]||x[2]-y[2]||a.n.localeCompare(b.n)});
    return `<article class="stcard${t[1]==='3rd'||parseInt(t[1])<=5?' top':''}"><header><a class="sty" href="#s-${t[0]}">${t[0]}${t[3]?` <small>${t[3]}</small>`:''}</a><span class="stp"><b>${t[1]}</b> at State</span><span class="sts">${t[2]?`Team ${t[2]}`:''}</span></header>${sorted.length?`<div class="stgrid">${sorted.map(tile).join('')}</div>`:`<p class="stnone">Lineup not on file. Know who played? <a href="mailto:bneubauer@naperville203.org?subject=${encodeURIComponent(t[0]+(t[3]?' '+t[3]:'')+' State team lineup')}">Email Coach Neubauer.</a></p>`}</article>`}).filter(Boolean);
  return `<h2 aria-live="polite">${trips.length} Team State Trip${trips.length===1?'':'s'}</h2><p class="sub">Every time the team reached the IHSA State Final, newest first. Scores are each golfer's State rounds.</p>${cards.join('')||'<p class="sub">No golfers match.</p>'}`;
}

/* ---------- honor views inside the Players & Honors page ---------- */
const PGRP=[['Everyone',['all','Everyone']],['Conference',['ac','All-Conference'],['poy','Player of the Year'],['dvct','DVC Tournament Champions']],['Postseason',['ch','Regional & Sectional Champions'],['stt','State Team'],['sti','Individual State Qualifiers'],['top10','Top 10 at State']],['Team Awards',['rw','Red & White Award'],['mvp','Team MVP']],['Milestones',['sub70','Sub-70 Club'],['hof','Hall of Fame']]];
function htile(e,showY){const p=e.coach?null:bySlug[slug(e.n)],hs=p&&(D.HS||{})[p.slug],ph=e.coach?`<img src="assets/heads/${slug(e.n)}.jpg" alt="Coach ${esc(e.n)}" loading="lazy">`:hs?`<img src="assets/heads/${p.slug}.jpg" alt="${esc(p.name)}" loading="lazy">`:headBlank(1),med='';
  const body=`<span class="stph">${ph}${med}</span><span class="sttx"><b>${e.coach?'Coach ':''}${esc(e.n)}${hofB(e.n)}</b>${showY?`<em>${e.y}</em>`:''}${e.f?`<i class="stf">${e.f}</i>`:''}${e.s?`<small>${e.s}</small>`:''}</span>`;
  return e.coach?`<a class="stt" href="#c-${slug(e.n)}">${body}</a>`:p?`<a class="stt" href="#p-${esc(p.slug)}">${body}</a>`:`<span class="stt">${body}</span>`}
function honorView(cat,dec,q){
  const inDec=y=>dec==='all'||(dec==='1950'?y<1970:(y>=+dec&&y<=+dec+9)),tpS=(v,d)=>`${v} (${d==null?'':d===0?'E':(d>0?'+':'−')+Math.abs(d)})`;
  let E=[],ttl,note='',byYear=true,lead=null;
  if(cat==='ch'){for(const [n,tags,yr,sc] of PROG.med){const ys=String(yr).split(' & ').map(v=>v.length===2?String(yr).slice(0,2)+v:v);ys.forEach((y,i)=>E.push({y:+y,n,f:tags.join(' & ')+' Champion',s:sc[i]?tpS(sc[i][0],sc[i][1]):''}))}ttl=['Regional & Sectional Champions','First place at an IHSA Regional (called District through 1981) or Sectional.']}
  else if(cat==='top10'){for(const [n,pl,y,sc] of PROG.top10)E.push({y,n,f:pl+' at State',s:sc.map(v=>tpS(v[0],v[1])).join(' · ')});ttl=['Top 10 at State','Individual top-10 finishes at the IHSA State Final.']}
  else if(cat==='sub70'){for(const p of P)for(const r of p.sub70)E.push({y:r[0],n:p.name,f:tpS(r[5],r[6]!=null?r[5]-r[6]:null),s:esc(evName(r[3],r[4],r[0]))});ttl=['Sub-70 Club','Every 18-hole varsity round of 69 or better.']}
  else if(cat==='hof'){for(const [n,h] of Object.entries(HOF))E.push({y:h.y,n,f:'Class of '+h.cl,s:h.sp,hof:1});for(const [n,y] of Object.entries(HOFC))E.push({y,n,f:'Head Coach',s:'1994–2004',hof:1,coach:1});ttl=['Hall of Fame','These Redhawk golfers and coaches have been inducted into the Naperville Central Athletic Hall of Fame, honored for their achievements and the lasting mark they left on the program.']}
  else{const R=honorRows(cat);for(const [y,l] of R)for(const x of l)E.push({y:+y,n:x.n,f:x.hm?'Honorable Mention':(cat==='ac'?'All-Conference':''),s:x.d&&!x.hm&&!/^(Qualifier|Outside|Team MVP$)/.test(x.d)?esc(x.d):'',hm:x.hm});
    if(cat==='mvp'){const m=new Map();for(const e of E){const k=e.y+e.n,o=m.get(k);if(o){if(e.s)o.s=e.s;o.f='MVP · Low Average'}else m.set(k,{...e,f:e.s?'Low Average':'Team MVP'})}E=[...m.values()]}
    ttl={ac:['All-Conference','DVC All-Conference picks.'],poy:['DVC Player of the Year',''],dvct:['DVC Tournament Champions','Individual champions of the conference tournament.'],rw:['Red & White Award',''],mvp:['Team MVP','Named team MVP, or the lowest varsity average that season.']}[cat]}
  E=E.filter(e=>inDec(e.y)&&(!q||e.n.toLowerCase().includes(q)));
  const main=E.filter(e=>!e.hm),ppl=new Set(E.map(e=>e.n)).size;
  const cnt=new Map();for(const e of main)cnt.set(e.n,(cnt.get(e.n)||0)+1);const top=[...cnt].filter(x=>x[1]>1).sort((a,b)=>b[1]-a[1]||last(a[0]).localeCompare(last(b[0])));
  const nTop=top.length?top.filter(x=>x[1]>=top[Math.min(4,top.length-1)][1]).slice(0,6):[];
  const head=`<div class="hvhead"><div class="hvn"><b>${main.length}</b><span>${esc(ttl[0])}${main.length===1?'':''}</span>${cat==='hof'?`<span class="hvmed">${hofMedal}</span>`:''}</div><p class="sub">${[ttl[1],E.length-main.length?`Plus ${E.length-main.length} Honorable Mentions.`:'',cat==='hof'?'':`${ppl} golfer${ppl===1?'':'s'}.`].filter(Boolean).join(' ')}</p>${nTop.length?`<div class="hvlead"><span>Most Times</span>${nTop.map(([n,c])=>{const p=bySlug[slug(n)];return `<a href="${p?'#p-'+p.slug:'#'}">${p&&(D.HS||{})[p.slug]?`<img src="assets/heads/${p.slug}.jpg" alt="${esc(n)}">`:''}<b>${c}×</b> ${esc(n)}</a>`}).join('')}</div>`:''}</div>`;
  const G=new Map();for(const e of E.sort((a,b)=>b.y-a.y||(a.hm?1:0)-(b.hm?1:0)||last(a.n).localeCompare(last(b.n)))){if(!G.has(e.y))G.set(e.y,[]);G.get(e.y).push(e)}
  const yrs=[...G];
  return head+(yrs.length?yrs.map(([y,l],i)=>`<section class="hvyr"${i>=10?' hidden':''}><h3><a href="#s-${y}">${y}</a></h3><div class="stgrid">${l.map(e=>htile(e,0)).join('')}</div></section>`).join('')+(yrs.length>10?`<button type="button" class="hmore" onclick="this.parentNode.querySelectorAll('.hvyr[hidden]').forEach(x=>x.hidden=false);this.remove()">Show all ${yrs.length} seasons</button>`:''):'<p class="sub">No golfers match.</p>');
}
const hofB=n=>HOF[n]||HOFC[n]?`<span class="nhof" title="Naperville Central Athletic Hall of Fame">${hofMedal}</span>`:'';
/* tile names: shrink a long name a little so it fits on one line */
function fitNames(){requestAnimationFrame(()=>document.querySelectorAll('#gr .stt b').forEach(b=>{b.style.removeProperty('font-size');let f=parseFloat(getComputedStyle(b).fontSize);while(b.scrollWidth>b.clientWidth+1&&f>10.5){f-=.5;b.style.setProperty('font-size',f+'px','important')}}))}
addEventListener('resize',()=>{if(document.querySelector('#gr .stt'))fitNames()});
document.addEventListener('click',e=>{if(e.target.closest('.hmore'))fitNames()});
let pltr='A';
function players(){
  const ltr=p=>last(p.name)[0].toUpperCase(),LT=[...new Set(P.map(ltr))].sort();
  app.innerHTML=`<section class="rbar"><div class="wrap"><h1>Players &amp; Honors</h1>
 <label class="psearch"><span>Find a Golfer</span><input id="q" type="search" placeholder="Type a first or last name" value="${esc(state.q)}" autocomplete="off"></label>
 <div class="rtabs eras" role="group" aria-label="Era">${DECS.map(d=>`<button type="button" data-dec="${d[0]}" aria-pressed="${state.dec===d[0]}">${d[0]==='all'?'All Eras':d[1]}</button>`).join('')}</div>
 <p class="pglab">Browse by Honor</p><div class="rtabs pgrp" role="group" aria-label="Honor group">${PGRP.map((g,i)=>`<button type="button" data-pg="${i}">${g[0]}</button>`).join('')}</div>
 <div class="rsub" id="psub"></div></div></section>
<div id="mslot">${meetCard()}</div><section class="band sbody"><div class="wrap" id="gr"></div></section>`+footer();
  const $=q=>app.querySelector(q);
  const tag=p=>[MEMORIAL.has(p.name)?'In Loving Memory':'',HOF[p.name]?'Hall of Fame':'',p.nAC?`All-Conference${p.nAC>1?' ×'+p.nAC:''}`:'',...stLabs(p,1),p.poy?'DVC Player of the Year':'',p.sub70.length?'Sub-70 Club':''].filter(Boolean).join(' · ');
  const draw=()=>{const q=state.q.trim().toLowerCase(),idle=!q&&state.dec==='all'&&state.hon==='all';$('#mslot').hidden=!idle;fitArch();if(document.fonts)document.fonts.ready.then(fitArch);
    const L=P.filter(p=>idle?ltr(p)===pltr:(!q||p.name.toLowerCase().includes(q))&&(state.dec==='all'||(state.dec==='1950'?p.y0<1970:(p.y1>=+state.dec&&p.y0<=+state.dec+9)))&&(state.hon==='all'||(state.hon==='ac'&&p.nAC)||(state.hon==='sti'&&p.stI)||(state.hon==='stt'&&p.stT)||(state.hon==='poy'&&p.poy)));
    try{history.replaceState(null,'',h2p('players'+(state.hon!=='all'?'-'+state.hon:'')))}catch(e){}
    const gi=PGRP.findIndex(g=>g.slice(1).some(c=>c[0]===state.hon)),g=PGRP[gi<0?0:gi];app.querySelectorAll('[data-pg]').forEach((b,i)=>b.setAttribute('aria-pressed',i===(gi<0?0:gi)));
    $('#psub').hidden=g.length<3;$('#psub').innerHTML=g.length<3?'':`<div class="rseg hseg" role="group">${g.slice(1).map(c=>`<button type="button" data-hon="${c[0]}" aria-pressed="${c[0]===state.hon}">${esc(c[1])}</button>`).join('')}</div>`;
    $('#psub').querySelectorAll('[data-hon]').forEach(b=>b.onclick=()=>{state.hon=b.dataset.hon;draw()});
    if(!idle&&(state.hon==='sti'||state.hon==='stt')){$('#gr').innerHTML=stateView(state.hon,state.dec,q);fitNames();return}
    if(!idle&&state.hon!=='all'){$('#gr').innerHTML=honorView(state.hon,state.dec,q);fitNames();return}
    $('#gr').innerHTML=(idle?`<h2>Browse by Last Name</h2><div class="ltrs" role="group" aria-label="Last name starts with">${LT.map(l=>`<button type="button" data-l="${l}" aria-pressed="${l===pltr}">${l}</button>`).join('')}</div>`:`<h2 aria-live="polite">${L.length} Golfer${L.length===1?'':'s'}</h2>`)+(L.length?`<ul class="plist">${L.map(p=>`<li><a href="#p-${esc(p.slug)}"><span class="pav">${(D.HS||{})[p.slug]?`<img src="assets/heads/${p.slug}.jpg" alt="${esc(p.name)}" loading="lazy">`:headBlank(1)}</span><b>${esc(p.name)}</b><span>${p.y0===p.y1?p.y0:p.y0+'–'+p.y1}</span>${tag(p)?`<small title="${esc(tag(p))}">${esc(tag(p))}</small>`:''}</a></li>`).join('')}</ul>`:'<p class="sub">No golfers match. Try another spelling or choose a different era or honor.</p>');
    $('#gr').querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{pltr=b.dataset.l;draw();$(`[data-l="${pltr}"]`).focus()})};
  const q=$('#q');q.oninput=()=>{state.q=q.value;draw()};
  app.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{state.dec=b.dataset.dec;app.querySelectorAll('[data-dec]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  app.querySelectorAll('[data-pg]').forEach((b,i)=>b.onclick=()=>{const g=PGRP[i];state.hon=g[1][0];draw()});
  draw();
}

function honors(a){const h=[],med=a.med||'';if(a.dvc)h.push(a.dvc==='1st'?'DVC Tournament Champion':'DVC Tournament '+a.dvc);if(a.ac)h.push(a.ac.replace('All Conference','All-Conference'));if(a.poy==='Y')h.push('DVC Player of the Year');
  const post=(lab,fin)=>{if(/Regional|District/.test(lab)&&/Regional/.test(med)||/Sectional/.test(lab)&&/Sectional/.test(med)||fin==='1st')h.push(lab+' Champion');else if(fin)h.push(lab+' '+fin)};
  post((a.yr||a.dy)<1982?'District':'Regional',a.reg);post('Sectional',a.sec);if(a.st){const q=/^(Qualified|–)$/.test(a.st)?'':` (${a.st})`;h.push((a.yr&&TEAMST.has(+a.yr)?'State Team':'State Qualifier')+q)}if(a.rw==='Y')h.push('Red & White Award');if(a.mvp==='Y')h.push('Team MVP');return h}
let ro=null;
/* ---------- short golfer career summaries + "when he finished" ranks ---------- */
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten'],nw=n=>n<=10?NUMW[n]:String(n),
 andL=a=>a.length<2?(a[0]||''):a.slice(0,-1).join(', ')+' and '+a[a.length-1],
 lastYr=p=>Math.max(...p.seasons.filter(s=>s.rd>0).map(s=>s.yr));
function rkThenNow(p,cat,pick){
  const L=list(cat,0,'all'),mine=L.filter(x=>x.p===p&&(!pick||pick(x))).sort((a,b)=>a.key-b.key)[0];if(!mine)return null;
  const Y=lastYr(p),career=cat[0]==='c';
  const rk=(A)=>({n:A.filter(x=>x.key<mine.key-1e-9).length+1,tie:A.some(x=>x!==mine&&Math.abs(x.key-mine.key)<1e-9)});
  return {mine,Y,now:rk(L),then:rk(L.filter(x=>career?(x.p===p||lastYr(x.p)<=Y):+String(x.yr).slice(-4)<=Y))};
}
const rkS=o=>(o.tie?'T-':'')+ord(o.n);
function thenTag(p,cat,pick){const r=rkThenNow(p,cat,pick);if(!r||r.Y>=LAST||r.now.n>25||r.then.n>=r.now.n)return '';return r.then.n===1?`${r.then.tie?'Tied for Best':'Best'} When He Finished`:`${rkS(r.then)} When He Finished`}
const SUM26=new Set(['Graeme Cavanagh','Christian Hay','Ryan Kong','Andrew Rosenfeld','Ethan Lubek']);
const MED=(ks,y)=>ks.length===1?`was the ${y?y+' ':''}${ks[0]} Medalist`:`was Medalist at ${ks.length===2?'both ':''}the ${y?y+' ':''}${ks.slice(0,-1).join(', ')} and ${ks[ks.length-1]}`;
function careerShort(p){
  if((p.y1>=LAST||(p.seasons||[]).some(s=>s.yr>=LAST))&&!SUM26.has(p.name)&&(D.GY||{})[p.name]!==LAST+1)return '';
  const stats=p.seasons.some(s=>s.rd>0),allH=p.aw.flatMap(honors);if(!stats&&!allH.length)return '';
  const yrs=p.vyrs,n=yrs.length;
  const contig=yrs.every((y,i)=>!i||y===yrs[i-1]+1),span=n===1?`in ${yrs[0]}`:contig?`from ${yrs[0]} to ${yrs[n-1]}`:`in ${andL(yrs.map(String))}`;
  /* his teams */
  const T=[],inY=f=>yrs.filter(f),yl=ys=>ys.length>2&&ys.every((y,i)=>!i||y===ys[i-1]+1)?`${nw(ys.length)} straight`:'';
  const cf=inY(y=>CONF.includes(y));if(cf.length)T.push(cf.length===1?'won a conference title':yl(cf)?`won ${yl(cf)} conference titles`:`won ${nw(cf.length)} conference titles`);
  const st=PROG.state.filter(x=>yrs.includes(x[0]));if(st.length)T.push(st.length===1?`placed ${st[0][1]} at State`:`made ${nw(st.length)} trips to State`);
  else{const rg=inY(y=>REGT.includes(y));if(rg.length)T.push(`won ${rg.length===1?'a':nw(rg.length)} ${yrs[0]<1982?'District':'Regional'} title${rg.length>1?'s':''}`)}
  const out=[`${p.name.split(' ')[0]} played varsity golf ${span}${T.length?`, ${n===1?'a season':'a stretch'} when the Redhawks ${andL(T).replace(/ and won (a|an|two|three|four|five) /,' and $1 ')}`:''}.`];
  /* his biggest accomplishment */
  const by={};for(const w of p.aw)for(const h of honors(w))(by[h.replace(/\s*\(.*\)/,'')]=by[h.replace(/\s*\(.*\)/,'')]||[]).push([w.yr,(h.match(/\((.+)\)/)||[])[1]]);
  const hof=HOF[p.name],yrsL=ys=>{ys=[...new Set(ys.map(Number))].sort((a,b)=>a-b);return ys.length>2&&ys.every((y,i)=>!i||y===ys[i-1]+1)?`${ys[0]}–${ys[ys.length-1]}`:andL(ys.map(String))};
  const times=k=>k===2?'twice':nw(k)+' times',fin=x=>parseInt(String(x).replace('T-','')),lab={c18:'career 18-hole average',c9:'career 9-hole average',s18:'18-hole season average',s9:'9-hole season average',r18:'18-hole round',r9:'9-hole round'};
  const sq=by['State Qualifier']||[],sqF=sq.filter(x=>x[1]&&/^T?-?\d/.test(x[1])).sort((a,b)=>fin(a[1])-fin(b[1]))[0],sqY=andL(sq.map(x=>x[0]).sort((a,b)=>a-b).map(String));
  const ac=by['All-Conference']||[],mv=by['Team MVP'],rw=by['Red & White Award'],poy=by['DVC Player of the Year'];
  const ti=['DVC Tournament','District','Regional','Sectional'].filter(k=>by[k+' Champion']);
  const ranks=[];if(stats)for(const c of ['c18','s18','r18','c9','s9','r9']){const r=rkThenNow(p,c);if(r&&r.now.n<=25)ranks.push({...r,c,sc:Math.min(r.now.n,r.Y<LAST?r.then.n:99)*10+(c[0]==='c'?0:c[0]==='s'?1:2)})}
  ranks.sort((a,b)=>a.sc-b.sc);
  const star=!!hof||!!poy||sq.length>=2||(sqF&&fin(sqF[1])<=10)||ac.length>=3||ranks.some(r=>r.now.n<=10&&r.c[0]!=='r')||ranks.some(r=>r.now.n<=3);
  /* honors: each item has a yearless phrase (t), a phrase with its years (ty), and a single year (y) when it belongs to one season */
  const I=[],said=new Set(),it=(k,t,ty,y,o={})=>I.push({k,t,ty,y:y?+y:0,...o}),one=x=>x.length===1;
  if(poy)one(poy)?it(1,'was named DVC Player of the Year',`was named DVC Player of the Year in ${poy[0][0]}`,poy[0][0]):it(1,`was named DVC Player of the Year ${times(poy.length)}`,`was named DVC Player of the Year ${times(poy.length)} (${yrsL(poy.map(x=>x[0]))})`);
  const top=sqF&&fin(sqF[1])<=10;
  if(sq.length&&(star||I.length<2)){
    if(top)said.add('st'+sqF[0]);
    if(star&&sq.length>1){it(2,`was an Individual State Qualifier ${times(sq.length)}`,`was an Individual State Qualifier ${times(sq.length)} (${sqY})`);if(top)it(2.1,`finished ${sqF[1]} at State`,`finished ${sqF[1]} at State in ${sqF[0]}`,sqF[0])}
    else if(top)it(2,`finished ${sqF[1]} at State as an Individual State Qualifier`,`finished ${sqF[1]} at State as an Individual State Qualifier in ${sqF[0]}`,sqF[0]);
    else if(sq.length>1)it(2,`was an Individual State Qualifier ${times(sq.length)}`,`was an Individual State Qualifier ${times(sq.length)} in ${sqY}`);
    else it(2,'was an Individual State Qualifier',`was an Individual State Qualifier in ${sqY}`,sq[0][0],{sq:1})}
  {const tY=p.aw.filter(a=>a.st&&TEAMST.has(+a.yr)).map(a=>+a.yr).sort((a,b)=>a-b);if(sq.length&&tY.length&&I.some(b=>/Individual State Qualifier/.test(b.t))){const x=`also went to State with the team in ${andL(tY.map(String))}, making him a ${nw(sq.length+tY.length)}-time State Qualifier`;it(2.5,x,x)}}
  if(ti.length&&(star||I.length<2)){
    if(star){const one_={};for(const k of ti){const ys=by[k+' Champion'].map(x=>+x[0]);if(ys.length>1){ys.forEach(y=>said.add(k+y));it(3,`was the ${k} Medalist ${times(ys.length)}`,`was the ${k} Medalist ${times(ys.length)} (${yrsL(ys)})`)}else(one_[ys[0]]=one_[ys[0]]||[]).push(k)}
      for(const y of Object.keys(one_).sort()){one_[y].forEach(k=>said.add(k+y));it(3,MED(one_[y]),MED(one_[y],y),y)}}
    else if(ti.length>1||by[ti[0]+' Champion'].length>1){const x=ti.length>1?`was a ${andL(ti)} Medalist`:`was the ${ti[0]} Medalist ${times(by[ti[0]+' Champion'].length)}`;it(3,x,x)}
    else it(3,MED([ti[0]]),`was the ${ti[0]} Medalist in ${by[ti[0]+' Champion'][0][0]}`,by[ti[0]+' Champion'][0][0])}
  if(ac.length&&(star||I.length<2))ac.length>1?it(4,`earned All-Conference honors ${times(ac.length)}`,`earned All-Conference honors ${times(ac.length)}`):it(4,'earned All-Conference honors',`earned All-Conference honors in ${ac[0][0]}`,ac[0][0]);
  if(mv&&(star||I.length<1))mv.length>1?it(5,`was named Team MVP ${times(mv.length)}`,`was named Team MVP ${times(mv.length)} (${yrsL(mv.map(x=>x[0]))})`):it(5,'was named Team MVP',`was named Team MVP in ${mv[0][0]}`,mv[0][0]);
  if(rw){const y=Math.max(...rw.map(x=>+x[0]));it(6,'received the Red & White Award',`received the Red & White Award in ${y}`,y)}
  /* best season (fuller summaries only) */
  let bestY=0;const used=new Set();
  if(star&&stats&&yrs.length>1){
    const mx=Math.max(...p.seasons.map(z=>z.rd||0)),okY=x=>{const z=p.seasons.find(z=>z.yr===+String(x.yr).slice(-4));return z&&z.rd>=mx/2};
    let S=list('s18',0,'all').filter(x=>x.p===p&&okY(x)).sort((a,b)=>a.key-b.key)[0],hz='18';if(!S){S=list('s9',0,'all').filter(x=>x.p===p&&okY(x)).sort((a,b)=>a.key-b.key)[0];hz='9'}
    if(S){const yr=+String(S.yr).slice(-4),h=p.aw.filter(w=>+w.yr===yr).flatMap(honors);bestY=yr;
      const hn=['DVC Tournament','District','Regional','Sectional'].filter(k=>h.includes(k+' Champion')&&!said.has(k+yr));
      const r2c=ranks.find(r=>r!==ranks[0]&&r.c[0]!==ranks[0].c[0]&&r.now.n<=10),isRank=[ranks[0],r2c].some(r=>r&&r.c[0]==='s'&&+String(r.mine.yr).slice(-4)===yr);
      if(!isRank)it(0,`averaged ${S.val} for ${hz} holes`,'',yr,{bs:1});
      if(hn.length)it(3,MED(hn),'',yr,{bs:1});
      const sf=h.map(x=>(x.match(/^State (?:Qualifier|Team) \((.+)\)$/)||[])[1]).find(x=>x&&/^T?-?\d/.test(x));if(sf&&!said.has('st'+yr))it(2.2,`finished ${sf} at State`,'',yr,{bs:1})}}
  /* the season with the most to say gets one sentence, so its year is written once */
  const cnt={};I.forEach(x=>{if(x.y)cnt[x.y]=(cnt[x.y]||0)+1});
  let pk=bestY&&I.some(x=>x.bs)?bestY:0;if(!pk||cnt[pk]<2){const c=Object.keys(cnt).map(Number).filter(y=>cnt[y]>=2).sort((a,b)=>cnt[b]-cnt[a]||b-a)[0];if(c)pk=c}
  const P=pk?I.filter(x=>x.y===pk).sort((a,b)=>a.k-b.k):[];
  {const q=P.findIndex(x=>x.sq),f=P.findIndex(x=>x.k===2.2);if(q>=0&&f>=0){P[f]={...P[f],t:P[f].t+' as an Individual State Qualifier'};P.splice(q,1)}}
  {const m=I.find(x=>x.k===2&&!x.y&&star&&sq.length>1),f=I.find(x=>x.k===2.1);const sy=sq.map(x=>+x[0]).sort((a,b)=>a-b);if(m&&f&&!P.includes(f)&&f.y===sy[sy.length-1]){m.ty=`was an Individual State Qualifier ${times(sq.length)}, in ${andL(sy.slice(0,-1).map(String))} and again in ${f.y}, when he finished ${sqF[1]} at State`;m.t=m.ty;I.splice(I.indexOf(f),1)}}
  const B=I.filter(x=>!x.bs&&!P.includes(x)&&!(pk&&x.sq&&x.y===pk)).map(x=>pk&&!x.y?x.t:x.ty);
  const jn=L=>(L.length>2&&L.some(x=>/ and |, plus /.test(x)))||(L.length>1&&L.some(x=>/, plus |, when /.test(x)))?L.slice(0,-1).join(', ')+', and '+L[L.length-1]:andL(L);
  if(B.length<=3){if(B.length)out.push(`He ${jn(B)}.`)}
  else{const k=Math.ceil(B.length/2);out.push(`He ${jn(B.slice(0,k))}.`);out.push(`He also ${jn(B.slice(k))}.`)}
  if(P.length)out.push(pk===bestY?`His best season was ${pk}, when he ${jn(P.map(x=>x.t))}.`:`In ${pk}, he ${jn(P.map(x=>x.t))}.`);
  if(bestY&&pk!==bestY){const W=I.filter(x=>x.bs).sort((a,b)=>a.k-b.k);if(W.length)out.push(`His best season was ${bestY}, when he ${andL(W.map(x=>x.t))}.`)}
  /* his best ranking, then or now */
  if(ranks.length){const best=ranks[0];{const {c,mine,now,then,Y}=best,what=c[0]==='c'?`his ${lab[c]} (${mine.val})`:c[0]==='s'?`his ${mine.yr} ${lab[c]} (${mine.val})`:`his ${mine.val} in ${mine.yr}`,What=what[0].toUpperCase()+what.slice(1);
      if(Y<LAST&&then.n<now.n){out.push(`${Y===yrs[n-1]?'By the time he finished':`When he finished in ${Y}`}, ${what} ${then.n===1?(then.tie?'was tied for the best':'was the best'):'ranked '+rkS(then)} on record${c[0]==='r'?` for ${c.slice(1)} holes`:''}. It still ranks ${rkS(now)} all-time.`);used.add(c[0])}
      else if(now.n<=10){out.push(`${What} ${now.n===1?(now.tie?'is tied for the best':'is the best'):'ranks '+rkS(now)} in program history${c[0]==='r'?` for ${c.slice(1)} holes`:''}.`);used.add(c[0])}}
    if(star&&used.size){const r2=ranks.find(r=>!used.has(r.c[0])&&r.now.n<=10);if(r2){const {c,mine,now}=r2;
      const rr=now.n===1?(now.tie?'is also tied for the best in program history':'is also the best in program history'):`also ranks ${rkS(now)} all-time`;
      out.push(c[0]==='c'?`His ${lab[c]} (${mine.val}) ${rr}.`:c[0]==='s'?`His ${mine.yr} ${lab[c]} (${mine.val}) ${rr}.`:`His ${mine.val} in ${mine.yr} ${rr}${now.n===1?' for':' among'} ${c.slice(1)}-hole rounds.`)}}}
  if(GNOTE[p.name])out.push(GNOTE[p.name]);
  if(hof)out.push(`${p.name.split(' ')[0]} was inducted into the Naperville Central Athletic Hall of Fame in ${hof.y}.`);
  return out.join(' ');
}

/* personal notes added to a golfer's summary (from Hall of Fame write-ups and other sources) */
const GNOTE={'Scott Persin':'His son, Jackson Persin, played varsity golf for the Redhawks in 2024 and 2025.','Jackson Persin':'His father, Scott Persin, played varsity golf for the Redhawks from 1990 to 1992 and finished 5th at State in 1992.','Curtis Malm':'His 1995 DVC title, won with a birdie on the first playoff hole, made him the DuPage Valley Conference’s first four-time individual champion.','Robb Rugg':'He was also the Redhawks’ starting varsity quarterback as a sophomore and junior, while golf was still a spring sport. When boys golf moved to the fall in 1974, he chose golf over football for his senior season, and the Redhawks placed 3rd at State, still the program’s best finish. His 69 at State that fall is still the lowest State round by a Redhawk.'};

function player(p){
  if(!p){app.innerHTML=`<section class="band"><div class="wrap"><h1>Golfer not found</h1><p><a href="#players">Back to all players</a></p></div></section>`;return}
  const hs=(D.HS||{})[p.slug];
  const lvs=p.lvls.length?p.lvls:[0];const main=0,c=p.car[0];
  const rank=(cat,lv)=>{const L=list(cat,lv,'all');const o=L.find(x=>x.p===p);return o?(o.tie?'T-':'')+o.rk:null};
  const rrk=(cat,v)=>{if(v==null)return'';const o=list(cat,main,'all').find(x=>x.p===p&&String(x.val)===String(v));return o?` · #${(o.tie?'T-':'')+o.rk} All-Time`:''};
  const tiles=[[c.rd||p.seasons.filter(s=>s.lv===main).reduce((a,s)=>a+s.rd,0),LV[main]+' Rounds'],[c.n9?f2(c.s9/c.n9):'–',LV[main]+' 9-Hole Average'+(rank('c9',main)?` · #${rank('c9',main)} All-Time`:''),thenTag(p,'c9')],[c.l9??'–','Best 9 Holes'+rrk('r9',c.l9),thenTag(p,'r9',x=>String(x.val)===String(c.l9))],[c.n18?f2(c.s18/c.n18):'–',LV[main]+' 18-Hole Average'+(rank('c18',main)?` · #${rank('c18',main)} All-Time`:''),thenTag(p,'c18')],[c.l18??'–','Best 18 Holes'+rrk('r18',c.l18),thenTag(p,'r18',x=>String(x.val)===String(c.l18))],[c.first,'Team-Low Rounds']];
  const awBy=y=>p.aw.filter(a=>a.yr===y).flatMap(honors);
  const hasStats=p.seasons.some(x=>x.rd>0),mem=MEMORIAL.has(p.name);
  const bst=(f,lo=1)=>{const v=p.seasons.map(f).filter(x=>x!=null&&x!==0);return v.length>1?(lo?Math.min(...v):Math.max(...v)):null},BB=[bst(x=>x.n9?x.s9/x.n9:null),bst(x=>x.l9),bst(x=>x.n18?x.s18/x.n18:null),bst(x=>x.l18)];
  const cel=(v,k,t)=>`<td class="c${v!=null&&BB[k]!=null&&Math.abs(v-BB[k])<1e-9?' top':''}">${v==null?'–':t??v}</td>`;
  const rows=p.seasons.slice().reverse().map(s=>{const a=s.n9?s.s9/s.n9:null,b=s.n18?s.s18/s.n18:null;return `<tr><td><a href="#s-${s.yr}">${s.yr}</a></td><td class="c">${s.rd}</td>${cel(a,0,a&&f2(a))}${cel(s.l9,1)}${cel(b,2,b&&f2(b))}${cel(s.l18,3)}<td class="c hide-xs">${s.first}</td></tr>`}).join('');
  const awOnly=[...new Set(p.aw.map(a=>a.yr))].filter(y=>!p.seasons.some(s=>s.yr===y));
  const rdByYr=[...new Set(p.rounds.map(r=>r[0]+'|'+r[1]))].sort().reverse();
  const allHon=p.aw.flatMap(honors);
  const yrsT=p.y0===p.y1?p.y0:p.y0+'–'+p.y1,hon=[HOF[p.name]?'Hall of Fame':'',p.name===FIRSTST.n?FIRSTST.t:'',p.poy?'DVC Player of the Year':'',p.nAC?`All-Conference${p.nAC>1?' ×'+p.nAC:''}`:'',...(p.name!==FIRSTST.n?stLabs(p):[]),p.sub70.length?'Sub-70 Club':''].filter(Boolean);
  const multi=p.seasons.filter(x=>x.n9||x.n18).length>1;
  const side=hasStats?`<div class="pst">${tiles.map(t=>{const [l,k]=String(t[1]).split(' · ');return `<div><b>${esc(t[0])}</b><span>${esc(l)}</span>${k?`<em>${esc(k.replace(/#(T-)?(\d+)/,(m,t,n)=>(t||'')+ord(+n)))}</em>`:''}${t[2]?`<em class="thn">${esc(t[2])}</em>`:''}</div>`}).join('')}</div>`:mem?`<div class="pros"><p class="pyrs">In Loving Memory</p><p>Member of the ${p.seasons.map(x=>`<a href="#s-${x.yr}">${x.yr}</a>`).join(' & ')} Redhawk Varsity Team</p></div>`:`<div class="pros"><p class="rk1">On the Varsity Roster</p><p class="pyrs">${[...new Set([...p.seasons.map(x=>x.yr),...p.aw.map(x=>x.yr)])].sort().map(y=>`<a href="#s-${y}">${y}</a>`).join(', ')}</p><p>We don’t have any of his scores on file.</p></div>`;
  const honB=allHon.length?`<div><h2>Honors</h2><dl class="shon phon">${[...new Set(p.aw.map(a=>a.yr))].sort((a,b)=>b-a).map(y=>`<div><dt><a href="#s-${y}">${y}</a></dt><dd>${(p.name===FIRSTST.n&&y===FIRSTST.y?[...awBy(y).filter(h=>h!=='State Qualifier'),FIRSTST.t]:awBy(y)).map(esc).join(', ')}</dd></div>`).join('')}</dl></div>`:'';
  const seaB=hasStats?`<div><h2>Season by Season</h2>${multi?'<p class="sub">Red marks his best season in each column.</p>':''}<div class="scroll"><table class="t rost"><thead><tr><th>Season</th><th class="c">Rounds</th><th class="c">9-Hole Average</th><th class="c">Low 9</th><th class="c">18-Hole Average</th><th class="c">Low 18</th><th class="c hide-xs">Team-Low Rounds</th></tr></thead><tbody>${rows}</tbody></table></div></div>`:'';
  const rounds=k=>{const [y,l]=k.split('|').map(Number);const rs=p.rounds.filter(r=>r[0]===y&&r[1]===l).map((r,i)=>[r,i]).sort((A,B)=>stage(A[0])-stage(B[0])||A[1]-B[1]).map(x=>x[0]);return `<div class="scroll"><table class="t"><thead><tr><th>Event</th><th class="c hide-xs">Holes</th><th class="c">Score</th><th class="c">To Par</th></tr></thead><tbody>${rs.map(r=>`<tr><td>${esc(evLabel(r[0],r[3],r[4]))}${r[7]?'<span class="xh">EXH</span>':''}${r[11]?` <span class="xh">${esc(r[11])}</span>`:''}</td><td class="c hide-xs">${r[4]}</td><td class="c">${sk(r[5],r[6]!=null?r[5]-r[6]:null)}</td><td class="c ${tpc(r[6]!=null?r[5]-r[6]:null)}">${r[6]!=null?tp(r[5]-r[6]):'–'}</td></tr>`).join('')}</tbody></table></div>`};
  const cnt=k=>p.rounds.filter(r=>r[0]+'|'+r[1]===k).length;
  app.innerHTML=`<section class="rhero pl"><div class="wrap"><div><a class="back" href="#players">All Players</a><div class="hsw"><div class="hsb">${hs?`<a class="hsp" href="#s-${hs}" aria-label="See the ${hs} season"><img src="assets/heads/${p.slug}.jpg" alt="${esc(p.name)} in the ${hs} team photo"></a><p>From the Team Yearbook Photo</p>`:`<div class="hsp blank">${headBlank()}</div><p>Photo Not Available</p>`}</div><div><h1>${esc(p.name)}</h1><p>Varsity ${yrsT}</p></div></div>${hon.length?`<p class="phn">${hon.map(esc).join(' · ')}</p>`:''}${mem&&hasStats?'<p class="phn">In Loving Memory</p>':''}${HOF[p.name]?(h=>`<div class="phof">${hofMedal}<p><b>Athletic Hall of Fame</b><br>Inducted ${h.y} · ${esc(h.sp)} · Class of ${h.cl}</p></div>`)(HOF[p.name]):''}</div>${side}</div></section>
${(t=>t?`<section class="band sbody pstory"><div class="wrap"><h2>Career Summary</h2><p>${esc(t)}</p></div></section>`:'')(careerShort(p))}
${seaB||honB?`<section class="band sbody"><div class="wrap"><div class="${seaB&&honB?'rlow':'rlow one'}">${seaB}${honB}</div>${hasStats&&multi?`<h2 class="pch">Scoring Average by Season</h2><p class="figkey"><i><span class="k1"></span>${esc(p.name.split(' ')[0])}’s Average</i><i><span class="k2"></span>Varsity Team Average</i><i><span class="k3"></span>Par</i></p><div class="fig" id="fig"><svg></svg></div>`:''}</div></section>`:''}
${rdByYr.length?`<section class="band sbody alt"><div class="wrap"><h2>Every Round</h2><p class="sub">Under-par rounds are circled, like on a scorecard. A double circle is 3 or more under.${p.rounds.some(r=>r[7]&&!MPBC.test(evName(r[3],r[4],r[0])))?' Exhibition rounds (EXH) count toward his averages but not program records.':''}${p.rounds.some(r=>MPBC.test(evName(r[3],r[4],r[0])))?' Match Play, Baldwin Cup and Scramble rounds don’t count toward averages or records.':''}</p>${rdByYr.length>1?`<div class="ltrs ryrs" role="group" aria-label="Season">${rdByYr.map((k,i)=>`<button type="button" data-ry="${k}" aria-pressed="${!i}">${k.split('|')[0]}</button>`).join('')}</div>`:''}<p class="ryc" id="ryc"></p><p class="figkey rkey"><i><span class="k1"></span>Round Score</i><i><span class="k4"></span>Season Average</i><i><span class="k3"></span>Par</i></p><div class="fig rfig" id="rfig"><svg></svg></div><p class="rcap" id="rcap"></p><div id="ryo"></div></div></section>`:''}`+footer();
  let rro;const rchart=k=>{const fig=document.getElementById('rfig');if(!fig)return;const s=fig.querySelector('svg'),cap=document.getElementById('rcap');const [y,l]=k.split('|').map(Number);
    const rs=p.rounds.filter(r=>r[0]===y&&r[1]===l&&r[5]!=null&&!MPBC.test(evName(r[3],r[4],r[0]))).map((r,i)=>[r,i]).sort((A,B)=>stage(A[0])-stage(B[0])||A[1]-B[1]).map(x=>x[0]);
    const hs=[9,18].filter(n=>rs.some(r=>r[4]===n));fig.classList.toggle('two',hs.length>1);fig.style.display=document.querySelector('.rkey').style.display=rs.length?'':'none';
    const say=r=>{const d=r[6]!=null?r[5]-r[6]:null;cap.innerHTML=`<b>${esc(evLabel(r[0],r[3],r[4]))}</b> · ${r[4]} holes · ${r[5]}${d!=null?` (${tp(d)})`:''}`};cap.textContent=rs.length?'Tap or hover a dot to see the event.':'';
    const draw=()=>{const W=s.clientWidth,H=s.clientHeight,narrow=W<520,two=hs.length>1;const half=two&&!narrow?W/2-14:W,PH=two&&narrow?H/2:H;let out='';
      hs.forEach((n,pi)=>{const x0=two&&!narrow?pi*(W/2+14):0,y0=two&&narrow?pi*H/2:0,q=rs.filter(r=>r[4]===n),pr=q.filter(r=>r[6]!=null),par=pr.length?Math.round(pr.reduce((a,r)=>a+r[6],0)/pr.length):n*4,av=q.reduce((a,r)=>a+r[5],0)/q.length,mn=Math.min(...q.map(r=>r[5]));
        const vs=[...q.map(r=>r[5]),par],lo=Math.min(par-(n===9?2:4),Math.min(...vs)-1),hi=Math.max(par+(n===9?5:10),Math.max(...vs)+1),top=y0+44,bot=y0+PH-22,px=i=>x0+58+(q.length<2?(half-80)/2:i*(half-80)/(q.length-1)),py=v=>bot-(v-lo)/(hi-lo)*(bot-top);
        out+=`<text x="${x0+4}" y="${y0+16}" style="font-weight:700">${n}-Hole Rounds</text><line x1="${x0}" x2="${x0+half}" y1="${bot+10}" y2="${bot+10}" stroke="var(--line)"/>`;
        out+=`<line x1="${x0}" x2="${x0+half}" y1="${py(par)}" y2="${py(par)}" stroke="var(--mute)" stroke-dasharray="5 5" opacity=".7"/><text x="${x0+2}" y="${py(par)+15}" style="fill:var(--mute);font-size:12px">Par ${par}</text>`;
        out+=`<line x1="${x0}" x2="${x0+half}" y1="${py(av)}" y2="${py(av)}" stroke="var(--red)" stroke-width="2" stroke-dasharray="2 4" opacity=".8"/><text x="${x0+2}" y="${py(av)-7}" style="fill:var(--red);font-size:12px;font-weight:600">Avg ${av.toFixed(1)}</text>`;
        if(q.length>1)out+=`<polyline fill="none" stroke="var(--red)" stroke-width="1.5" opacity=".35" points="${q.map((r,i)=>px(i)+','+py(r[5])).join(' ')}"/>`;
        q.forEach((r,i)=>{const X=px(i),Y=py(r[5]),low=r[5]===mn;out+=`<circle class="rd" data-ri="${rs.indexOf(r)}" cx="${X}" cy="${Y}" r="${low?7:5.5}" fill="${low?'var(--red)':'var(--bg)'}" stroke="var(--red)" stroke-width="2.5"><title>${esc(evLabel(r[0],r[3],r[4]))}: ${r[5]}</title></circle>`;if(!narrow||q.length<=14||low)out+=`<text x="${X}" y="${Y-12}" text-anchor="middle" style="font-size:12px${low?';font-weight:700':''}">${r[5]}</text>`});
        if(q.length>1)out+=`<text x="${px(0)}" y="${y0+PH-2}" text-anchor="start" style="fill:var(--mute);font-size:12px">First round</text><text x="${px(q.length-1)}" y="${y0+PH-2}" text-anchor="end" style="fill:var(--mute);font-size:12px">Last round</text>`});
      s.innerHTML=out;s.querySelectorAll('.rd').forEach(c=>{const r=rs[+c.dataset.ri];c.onmouseenter=c.onclick=()=>{say(r);s.querySelectorAll('.rsel').forEach(o=>o.remove());const g=document.createElementNS('http://www.w3.org/2000/svg','circle');g.setAttribute('class','rsel');g.setAttribute('cx',c.getAttribute('cx'));g.setAttribute('cy',c.getAttribute('cy'));g.setAttribute('r',11);g.setAttribute('fill','none');g.setAttribute('stroke','var(--ink)');g.setAttribute('stroke-width',1.5);c.before(g)}})};
    rro?.disconnect();rro=new ResizeObserver(draw);rro.observe(s)};
  if(rdByYr.length){const sh=k=>{document.getElementById('ryc').textContent=`${k.split('|')[0]} · ${cnt(k)} Round${cnt(k)===1?'':'s'}`;document.getElementById('ryo').innerHTML=rounds(k);rchart(k);app.querySelectorAll('[data-ry]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ry===k))};app.querySelectorAll('[data-ry]').forEach(b=>b.onclick=()=>sh(b.dataset.ry));sh(rdByYr[0])}
  if(hasStats&&multi){const fig=document.getElementById('fig'),s=fig.querySelector('svg');
    const pts=h=>p.seasons.filter(x=>x['n'+h]).map(x=>({yr:x.yr,lv:x.lv,v:x['s'+h]/x['n'+h]}));
    const team=(h,y)=>{const r=D.C.filter(c=>c[0]===y&&c[1]===0),k=h===9?7:11,n=r.reduce((a,c)=>a+(c[k]||0),0);return n?r.reduce((a,c)=>a+(c[k+1]||0),0)/n:null};
    const parOf=h=>{const s=p.seasons.filter(x=>x.lv===0&&x['n'+h]&&x['p'+h]),n=s.reduce((a,x)=>a+x['n'+h],0);return n?Math.round(s.reduce((a,x)=>a+x['p'+h],0)/n):h*4};
    const draw=()=>{const W=s.clientWidth,H=s.clientHeight,narrow=W<520;const ys=[...new Set(p.seasons.map(x=>x.yr))].sort((a,b)=>a-b);
      const half=narrow?W:W/2-14,PH=narrow?H/2:H,panels=narrow?[[9,0,0],[18,0,H/2]]:[[9,0,0],[18,W/2+14,0]];let out='';
      for(const [h,x0,y0] of panels){const ps=pts(h);out+=`<text x="${x0+4}" y="${y0+16}" style="font-weight:700">${h}-Hole Average</text>`;if(!ps.length){out+=`<text x="${x0+4}" y="${y0+48}" style="fill:var(--mute)">No ${h}-hole rounds</text>`;continue}
        const tm=ys.map(y=>({y,v:team(h,y)})).filter(t=>t.v!=null&&ps.some(z=>z.yr===t.y&&z.lv===0)),par=parOf(h);
        const vs=[...ps.map(q=>q.v),...tm.map(t=>t.v),par],lo=Math.min(par-(h===9?2:4),Math.floor(Math.min(...vs))-1),hi=Math.max(par+(h===9?8:16),Math.ceil(Math.max(...vs))+1),top=y0+34,bot=y0+PH-30,px=i=>x0+24+(ys.length<2?(half-48)/2:i*(half-48)/(ys.length-1)),py=v=>bot-(v-lo)/(hi-lo)*(bot-top);
        out+=`<line x1="${x0}" x2="${x0+half}" y1="${bot+8}" y2="${bot+8}" stroke="var(--line)"/>`;
        out+=`<line x1="${x0}" x2="${x0+half}" y1="${py(par)}" y2="${py(par)}" stroke="var(--mute)" stroke-dasharray="5 5" opacity=".7"/><text x="${x0+2}" y="${py(par)+15}" style="fill:var(--mute);font-size:12px">Par ${par}</text>`;
        if(tm.length>1)out+=`<polyline fill="none" stroke="#9a9a9a" stroke-width="2" points="${tm.map(t=>px(ys.indexOf(t.y))+','+py(t.v)).join(' ')}"/>`;
        for(const t of tm){const X=px(ys.indexOf(t.y)),Y=py(t.v),me=ps.find(z=>z.yr===t.y&&z.lv===0),up=!me||Y<=py(me.v);out+=`<circle cx="${X}" cy="${Y}" r="3.5" fill="#9a9a9a"><title>${t.y} varsity team average ${t.v.toFixed(2)}</title></circle><text x="${X}" y="${up?Y-9:Y+17}" text-anchor="middle" style="fill:#7a7a7a;font-size:12px;paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round">${t.v.toFixed(1)}</text>`}
        for(const lv of [1,0]){const q=ps.filter(z=>z.lv===lv);if(q.length>1)out+=`<polyline fill="none" stroke="${lv?'var(--mute)':'var(--red)'}" stroke-width="2.5" points="${q.map(z=>px(ys.indexOf(z.yr))+','+py(z.v)).join(' ')}"/>`}
        for(const z of ps){const X=px(ys.indexOf(z.yr)),Y=py(z.v),tt=tm.find(t=>t.y===z.yr),LY=tt&&py(tt.v)<Y&&Y-py(tt.v)<26?Y+24:Y-12;out+=`<circle class="sjump" data-k="${z.yr}|${z.lv}" cx="${X}" cy="${Y}" r="6" fill="${z.lv?'var(--bg)':'var(--red)'}" stroke="var(--red)" stroke-width="2.5"><title>See every ${z.yr} round</title></circle><text x="${X}" y="${LY}" text-anchor="middle" style="paint-order:stroke;stroke:var(--bg);stroke-width:5px;stroke-linejoin:round">${z.v.toFixed(1)}</text>`}
        ys.forEach((y,i)=>{if(narrow&&ys.length>6&&i%2)return;out+=`<text x="${px(i)}" y="${y0+PH-8}" text-anchor="middle" style="fill:var(--mute)">${y}</text>`})}
      s.innerHTML=out;s.querySelectorAll('.sjump').forEach(c=>c.onclick=()=>{const bt=app.querySelector(`[data-ry="${c.dataset.k}"]`);if(!bt)return;bt.click();document.getElementById('ryc').scrollIntoView({behavior:'smooth',block:'start'})})};
    ro?.disconnect();ro=new ResizeObserver(draw);ro.observe(s);
  }
}


/* ---------- seasons ---------- */
const COACH=[[1956,1961,'Donald Miller'],[1962,1982,'Cal Grosshuesch'],[1983,1993,'Jim Caudill'],[1994,2004,'Bob Sterr'],[2005,2026,'Barry Baldwin'],[2027,9999,'Brad Neubauer']];
function trendLine(p){const s=p.seasons.filter(x=>x.lv===0).sort((a,b)=>a.yr-b.yr),bits=[];
  for(const h of [9,18]){const q=s.filter(x=>x['n'+h]);if(q.length<2)continue;const d=q[q.length-1]['s'+h]/q[q.length-1]['n'+h]-q[0]['s'+h]/q[0]['n'+h],per=bits.length?`per ${h}`:`strokes per ${h} holes`;
    bits.push(Math.abs(d)<0.005?`even ${bits.length?'per '+h:'per '+h+' holes'}`:`${d<0?'down':'up'} ${Math.abs(d).toFixed(2)} ${per}`)}
  if(!bits.length)return '';return `<p class="figsum">From ${s[0].yr} to ${s[s.length-1].yr}: ${bits.join(', ')}</p>`}
const coachOf=y=>(COACH.find(c=>y>=c[0]&&y<=c[1])||[,,''])[2];
const CONF=[1960,1961,1962,1963,1971,1972,1973,1974,1984,1985,1986,1987,1988,1992,1999,2004,2022,2023],DVCCH=[1984,1985,1986,1987,1988,1992,1999,2004,2022,2023],DVCT=[1985,1987,1988,1992,2004,2022],REGT=[1968,1969,1970,1973,1974,1986,1995,1999,2020],SECT=[1974,2002];
const ord=x=>x+(x%100>=11&&x%100<=13?'th':['th','st','nd','rd','th','th','th','th','th','th'][x%10]);

function heroSearch(){const q=document.getElementById('hq'),box=document.getElementById('hres');if(!q)return;let sel=0,hits=[];
 const show=()=>{const v=q.value.trim().toLowerCase();if(!v){box.hidden=true;return}
  hits=P.filter(p=>p.name.toLowerCase().includes(v)).sort((a,b)=>(a.name.toLowerCase().startsWith(v)?0:1)-(b.name.toLowerCase().startsWith(v)?0:1)||last(a.name).localeCompare(last(b.name))).slice(0,7);sel=0;
  box.innerHTML=hits.length?hits.map((p,i)=>`<a href="#p-${esc(p.slug)}" class="${i===0?'on':''}"><span>${esc(p.name)}</span><small>${p.y0===p.y1?p.y0:p.y0+'–'+p.y1}</small></a>`).join(''):'<div class="none">No golfer found – try a last name.</div>';box.hidden=false};
 q.addEventListener('input',show);
 q.addEventListener('keydown',e=>{if(box.hidden||!hits.length)return;const as=box.querySelectorAll('a');
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();as[sel].classList.remove('on');sel=(sel+(e.key==='ArrowDown'?1:hits.length-1))%hits.length;as[sel].classList.add('on')}
  else if(e.key==='Enter'){e.preventDefault();nav('p-'+hits[sel].slug)}});
 document.addEventListener('click',e=>{if(!e.target.closest('.hsbox'))box.hidden=true});}
/* dual record: 9-hole duals only, same rule as the History sheet */
const isDual=t=>(+t[3]===9||(t[0]>=1961&&t[0]<=1970&&t[7]==='Dual'))&&t[7]!=='Match Play'&&t[7]!=='Quad'&&(t[9]!==''||t[10]!==''||t[11]!=='');
function seasonInfo(y){
  const ts=D.T.filter(t=>t[0]===y&&t[1]===0);
  const sum=(f,k)=>ts.filter(f).reduce((a,t)=>a+(+t[k]||0),0);
  const dual=isDual;
  const w=sum(dual,9),l=sum(dual,10),ti=sum(dual,11);
  const cf=t=>t[7]==='Conference';const cw=sum(cf,9),cl=sum(cf,10),ct=sum(cf,11);
  const dv=(D.DV.find(d=>d[0]===y)||[])[2]||'';
  const st=PROG.state.filter(x=>x[0]===y).sort((a,b)=>parseInt(a[1])-parseInt(b[1]))[0];
  const tags=[];if(DVCCH.includes(y))tags.push('DVC Champions');else if(CONF.includes(y))tags.push('Conference Champions');if(DVCT.includes(y))tags.push('DVC Tournament Champions');if(REGT.includes(y))tags.push(y<1982?'District Champions':'Regional Champions');if(SECT.includes(y))tags.push('Sectional Champions');if(st)tags.push('State '+st[1]);
  return {y,ts,w,l,ti,cw,cl,ct,dv,tags,coach:coachOf(y),rec:(w+l+ti)?`${w}–${l}${ti?'–'+ti:''}`:'',crec:(cw+cl+ct)?`${cw}–${cl}${ct?'–'+ct:''}`:''};
}
const SDEC=[['all','All'],['2020','2020s'],['2010','2010s'],['2000','2000s'],['1990','1990s'],['1980','1980s'],['1970','1970s'],['1950','1950s–60s']];
let sdec='all',skind='all';
function rows74(){const s=seasonInfo(1974);return ['F','S'].map(k=>{const ts=s.ts.filter(t=>half74(t[2])===k);const dual=isDual;const w=ts.filter(dual).reduce((a,t)=>a+(+t[9]||0),0),l=ts.filter(dual).reduce((a,t)=>a+(+t[10]||0),0);const fin=ty=>{const t=ts.find(t=>t[7]===ty);return t&&t[12]?+t[12]:null};const dv=((s.dv||'').match(new RegExp('(\\w+)\\s*\\('+(k==='S'?'spring':'fall')+'\\)','i'))||[])[1];const tg=[];if(dv==='1st')tg.push('Conference Champions');if(fin('Regional')===1)tg.push('District Champions');if(fin('Sectional')===1)tg.push('Sectional Champions');const st=fin('State');if(st)tg.push('State '+ord(st));return {y:1974,half:k==='S'?'Spring':'Fall',f:k==='S'?'1974':'1974-fall',rec:`${w}–${l}`,dv,tags:tg}})}
function seasons(){
  const all=[];for(let y=LAST;y>=1956;y--)if(y===1974)all.push(...rows74());else{const s=seasonInfo(y);all.push({y,f:TEAMPICS.includes(y)?String(y):'',rec:s.rec,dv:s.dv,tags:s.tags})}
  app.innerHTML=`<section class="rbar"><div class="wrap"><h1>Seasons</h1>
 <div class="rtabs eras" role="group" aria-label="Era">${SDEC.map(d=>`<button type="button" data-sd="${d[0]}">${d[0]==='all'?'All Eras':d[1]}</button>`).join('')}</div>
 <div class="rsub"><div class="rseg hseg" role="group" aria-label="Show">${[['all','Every Season'],['ch','Championship Seasons'],['st','Trips to State']].map(c=>`<button type="button" data-sk="${c[0]}">${c[1]}</button>`).join('')}</div></div></div></section>
<div id="arch"></div><section class="band sbody"><div class="wrap" id="sg"></div></section>`+footer();
  const draw=()=>{app.querySelectorAll('[data-sd]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sd===sdec));app.querySelectorAll('[data-sk]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sk===skind));
    app.querySelector('#arch').hidden=sdec!=='all'||skind!=='all';
    const L=all.filter(s=>(sdec==='all'||(sdec==='1950'?s.y<1970:s.y>=+sdec&&s.y<=+sdec+9))&&(skind==='all'||s.tags.some(t=>skind==='ch'?/Champions/.test(t):/^State/.test(t))));
    document.getElementById('sg').innerHTML=`<h2>${sdec==='all'&&skind==='all'?'Every Season':`${L.length} Season${L.length===1?'':'s'}`}</h2>`+(L.length?`<ul class="slist">${L.map(s=>`<li><a href="#s-${s.y}"><span class="sth">${s.f?`<img src="assets/team/thumb/${s.f}.jpg" alt="${s.y} Naperville Central boys golf team photo" loading="lazy" width="120" height="80">`:'<img class="nol" src="assets/logo.png" alt="" loading="lazy">'}</span><span class="stx"><b>${s.half?s.half+' ':''}${s.y}</b><span>${[s.rec?s.rec+' Dual':'',s.dv?(s.y>=1975?'DVC ':'Conference ')+esc(s.dv):''].filter(Boolean).join(' · ')}</span>${s.tags.length?`<strong>${s.tags.map(esc).join(' · ')}</strong>`:''}</span></a></li>`).join('')}</ul>`:'<p class="sub">No seasons match. Try a different era.</p>')};
  app.querySelectorAll('[data-sd]').forEach(b=>b.onclick=()=>{sdec=b.dataset.sd;draw()});
  app.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{skind=b.dataset.sk;draw()});
  draw();
}
const FALL74=['Fenton (18 holes)','Rockford Invitational','St. Andrews Invitational','Homewood-Flossmoor','Fenton','18-hole match (Naperville CC)','Champaign Invitational'];
const half74=ev=>/spring/i.test(ev)?'S':/fall/i.test(ev)?'F':FALL74.includes(ev)?'F':'S';
const noHalf=ev=>ev.replace(/\s*\((spring|fall)\)/ig,'').replace(/,\s*spring\b/i,'').replace(/\s*\((spring|fall)\)\s*–/i,' –');
function halfRows(h){const m=new Map(),ev=new Map();
  const rr=D.R.filter(r=>r[0]===1974&&r[1]===0&&half74(r[3])===h);
  for(const r of rr){const k=r[3]+'|'+r[4];ev.set(k,Math.min(ev.get(k)??999,r[5]))}
  for(const r of rr){const p=bySlug[slug(D.names[r[2]])];if(!p)continue;if(!m.has(p))m.set(p,{rd:0,n9:0,s9:0,l9:null,n18:0,s18:0,l18:null,first:0});const s=m.get(p);s.rd++;
    if(r[4]===9){s.n9++;s.s9+=r[5];s.l9=s.l9==null?r[5]:Math.min(s.l9,r[5])}else if(r[4]===18){s.n18++;s.s18+=r[5];s.l18=s.l18==null?r[5]:Math.min(s.l18,r[5])}
    if(r[5]===ev.get(r[3]+'|'+r[4]))s.first++}
  const zr=D.C.filter(r=>r[0]===1974&&r[1]===0&&!r[3]).map(r=>D.names[r[2]]);for(const [,ns] of ((D.PH||{})[h==='S'?'1974':'1974-fall']||{rows:[]}).rows)for(const n of ns){const p=bySlug[slug(n)];if(p&&!m.has(p)&&(zr.includes(n)||p.seasons.some(x=>x.yr===1974)))m.set(p,{rd:0,n9:0,s9:0,l9:null,n18:0,s18:0,l18:null,first:0})}
  return [...m].map(([p,s])=>({p,s}))}
// golf tee lying on its side; the point shows the direction (flipped for next season)
const TEE='<svg class="tee" viewBox="0 0 58 24" aria-hidden="true"><path d="M1 12 L9 9.6 H36 C43 9.6 46 7.5 49 2.6 Q50 1 52 1 H54.5 Q57 1 57 3.5 V20.5 Q57 23 54.5 23 H52 Q50 23 49 21.4 C46 16.5 43 14.4 36 14.4 H9 Z"/></svg>';
/* ---------- season summaries ---------- */
function seasonStory(y,s,golf,A){
  const fn=n=>n, andL2=L=>L.length<2?(L[0]||''):L.slice(0,-1).join(', ')+' and '+L[L.length-1];
  const out=[],conf=y>=1975?'DVC':'conference',C=s.coach,ln=C?C.split(' ').pop():'';
  const first=C&&y>1956&&coachOf(y-1)!==C,last=C&&((y<2026&&coachOf(y+1)!==C)||(y===2026&&C==='Barry Baldwin'));
  const champ=DVCCH.includes(y)?'won the DVC title':CONF.includes(y)?'won the conference title':'';
  const dvf=s.dv&&/^T?-?\d/.test(s.dv)&&!champ?`finished ${s.dv} in the ${conf}`:'';
  const rec=s.rec?(s.crec&&s.crec===s.rec?`went ${s.rec} in ${y>=1975?'DVC':'conference'} dual meets`:`went ${s.rec} in dual meets${s.crec?` (${s.crec} in ${y>=1975?'DVC':'conference'} duals)`:''}`):'';
  const what=[rec,champ||dvf].filter(Boolean);
  const coachTxt=C?` in Coach ${ln}’s ${first?'first season as head coach':last?'final season as head coach':ord(y-[...Array(80)].map((_,i)=>y-i).filter(z=>z>=1956&&coachOf(z)===C).pop()+1)+' season'}`:'';
  out.push(what.length?`The ${y} Redhawks ${andL2(what)}${coachTxt}.`:`The ${y} Redhawks played${coachTxt}.`);
  if(DVCT.includes(y))out.push('They also won the DVC Tournament as a team.');
  /* postseason */
  const tt=ty=>s.ts.find(t=>t[7]===ty&&t[1]===0),rg=tt(y<1982?'District':'Regional')||tt('Regional')||tt('District'),sc=tt('Sectional'),stR=PROG.state.find(x=>x[0]===y);
  const nmR=y<1982?'District':'Regional',P=[];
  const pl=(t,nm)=>{if(!t)return '';const p=+t[12];if(t[15])return `finished ${t[15]} at the ${nm}${t[4]?` with a ${t[4]}`:''}${t[16]?(/5th card/i.test(t[16])?', losing the tiebreaker on the 5th card':` (${t[16]})`):''}`;return p===1?`won the ${nm}${t[4]?` with a ${t[4]}`:''}`:p?`finished ${ord(p)} at the ${nm}${t[4]?` with a ${t[4]}`:''}`:''};
  if(REGT.includes(y)&&!(rg&&+rg[12]))P.push(`won the ${nmR}`);else if(rg)P.push(pl(rg,nmR));
  if(SECT.includes(y)&&!(sc&&+sc[12]))P.push('won the Sectional');else if(sc)P.push(pl(sc,'Sectional'));
  if(stR)P.push(`placed ${stR[1]} at State with a team total of ${stR[2]}`);
  const PP=P.filter(Boolean).map((x,i,a)=>i&&a[i-1].startsWith('finished ')&&x.startsWith('finished ')?x.slice(9):x);
  if(PP.length)out.push(`In the postseason, the team ${andL2(PP)}.`);
  if(!sc){const stN=new Set(A.filter(a=>a[5]).map(a=>a[1])),adv=[...new Set(D.R.filter(r=>r[0]===y&&r[1]===0&&r[10]==='Sectional').map(r=>D.names[r[2]]))].sort((p,q)=>stN.has(q)-stN.has(p));if(adv.length)out.push(`${andL2(adv)} advanced to the Sectional as ${adv.length>1?'individuals':'an individual'}.`)}
  const R=A.map(a=>({n:a[1],a,h:honors({dy:a[0],ac:a[2],poy:a[3],rw:a[4],st:a[5],mvp:a[6],med:a[7],dvc:a[8],reg:a[9],sec:a[10]})}));
  const ind=[];
  for(const x of R){const t=x.h.filter(h=>/^(DVC Tournament|Regional|Sectional|District) Champion$/.test(h)).map(h=>h.replace(' Champion',''));const st=!stR&&x.a[5]?x.a[5]:'';
    if(!t.length&&!st)continue;const fin=/^T?-?\d/.test(st)?st:'';
    ind.push(`${x.n} ${t.length?MED(t):''}${t.length&&st?(t.length>1?', and ':' and '):''}${st?`advanced to State${t.length?'':' as an individual'}${fin?`, finishing ${fin}`:''}`:''}.`)}
  out.push(...ind);
  /* leader and low round */
  const live=golf.map(p=>({p,z:p.seasons.find(z=>z.yr===y)})).filter(o=>o.z&&o.z.rd);
  if(live.length){const mx=Math.max(...live.map(o=>o.z.rd)),q=live.filter(o=>o.z.rd>=Math.max(3,mx/2));
    const n9=q.filter(o=>o.z.n9).length,h=n9>=q.filter(o=>o.z.n18).length?9:18,k=h===9?['n9','s9']:['n18','s18'];
    const L=q.filter(o=>o.z[k[0]]).map(o=>({n:o.p.name,a:o.z[k[1]]/o.z[k[0]],r:o.z[k[0]]})).sort((a,b)=>a.a-b.a)[0];
    if(L)out.push(`${L.n} led the team with a ${L.a.toFixed(2)} ${h===9?'9-hole':'18-hole'} scoring average.`)}
  const poyN=R.filter(x=>x.h.includes('DVC Player of the Year')).map(x=>x.n);
  const lows=['r9','r18'].flatMap(c=>list(c,0,'all').filter(x=>+String(x.yr).slice(0,4)===y).map(x=>({...x,h:c==='r9'?9:18})));
  if(lows.length){const lo=lows.sort((a,b)=>(a.tp??99)-(b.tp??99)||a.val-b.val)[0];{const en=lo.ev?evName(lo.ev,lo.h,y):'',at=!en?'':/^vs\.? /i.test(en)?` against ${en.replace(/^vs\.? /i,'')}`:` at the ${en.replace(/^the /i,'')}`;out.push(`${lo.p.name}’s ${lo.val}${lo.tp!=null?` (${tp(lo.tp)})`:''}${at} was the team’s low ${lo.h}-hole round.`)}}
  if(poyN.length)out.push(`${andL2(poyN)} was named DVC Player of the Year.`);
  /* honors */
  const H=l=>R.filter(x=>x.h.includes(l)).map(x=>x.n);
  const poy=H('DVC Player of the Year'),ac=H('All-Conference'),hm=H('Honorable Mention'),mvp=H('Team MVP'),rw=H('Red & White Award');
  if(ac.length)out.push(`${andL2(ac)} ${ac.length>1?'earned':'earned'} All-Conference honors${hm.length?`, and ${andL2(hm)} ${hm.length>1?'were':'was'} named Honorable Mention`:''}.`);
  const aw=[mvp.length?`Team MVP went to ${andL2(mvp)}`:'',rw.length?`${andL2(rw)} received the Red & White Award`:''].filter(Boolean);
  if(aw.length)out.push(aw.join(', and ')+'.');
  /* he / his when the same golfer starts back-to-back sentences */
  let subj='';
  for(let i=0;i<out.length;i++){
    if(subj&&out[i].startsWith(subj+'’s '))out[i]='His '+out[i].slice(subj.length+3);
    else if(subj&&out[i].startsWith(subj+' ')&&!out[i].startsWith(subj+','))out[i]='He '+out[i].slice(subj.length+1);
    else if(!/^(He|His) /.test(out[i])){const m=out[i].match(/^([A-Z][\w.’'-]+ [A-Z][\w.’'-]+)(’s)? (?!Redhawks)/);subj=m&&!/^(The|In|They|Team) /.test(out[i])&&!out[i].startsWith(m[1]+' and ')&&!out[i].startsWith(m[1]+', ')?m[1]:''}}
  return out.length>1||s.rec?out.join(' '):'';
}

const SUM74={S:'The spring 1974 Redhawks went 11–3 in dual meets and finished 3rd in the conference in Coach Grosshuesch’s 13th season. In the postseason, they won the District, finished 3rd at the Sectional and placed 12th at State with a team total of 641. Robb Rugg was named Team MVP, and Jim Minta received the Red & White Award.',
F:'Boys golf’s first fall season turned into the best in program history. The Redhawks went 28–2 in dual meets and won the conference title, then won the District with a 305 and the Sectional before placing 3rd at State with a team total of 619, still the program’s best State finish. Robb Rugg finished 5th individually at State, opening with a 69. Terry Flynn led the team with a 74.00 18-hole scoring average, and his 68 was the team’s low round of the season. Flynn was named Team MVP, and Mike Heidorn received the Red & White Award.'};
function season(y){
  if(!(y>=1956&&y<=LAST)){app.innerHTML=`<section class="band"><div class="wrap"><h1>Season not found</h1><p><a href="#seasons">Back to all seasons</a></p></div></section>`;return}
  const s=seasonInfo(y);
  const result=t=>{const W=+t[9]||0,L=+t[10]||0,T=+t[11]||0;if(W+L+T>1)return `${W}–${L}${T?'–'+T:''} Record`;if(t[9]==='1')return `W ${t[4]??''}${t[8]!=null?'–'+t[8]:''}`;if(t[10]==='1')return `L ${t[4]??''}${t[8]!=null?'–'+t[8]:''}`;if(t[11]==='1')return `T ${t[4]??''}${t[8]!=null?'–'+t[8]:''}`;if(t[7]==='Dual'&&t[4]!=null&&t[8]!=null&&t[8]!==''){const a=+t[4],b=+t[8];return `${a<b?'W':a>b?'L':'T'} ${a}–${b}`}if(t[12]!=null)return (t[15]||ord(t[12]))+(t[13]?' of '+t[13]:'')+(t[16]?' ('+t[16]+')':'');return ''};
  const resTxt=t=>{const r=result(t);if(/^[WLT] /.test(r))return r.trim();const sc=t[4]!=null&&t[4]!==''?String(t[4]):'';return [sc,r].filter(Boolean).join(' · ')||'–'};
  const statsOf=(ts,o={})=>{
    const sum=(f,k)=>ts.filter(f).reduce((a,t)=>a+(+t[k]||0),0);const dual=isDual;
    const w=sum(dual,9),l=sum(dual,10),ti=sum(dual,11);const rec=(w+l+ti)?`${w}–${l}${ti?'–'+ti:''}`:'';
    const sc=ts.filter(t=>t[4]!=null&&t[6]&&t[7]!=='Match Play'&&t[3]);
    const avg=h=>{const x=sc.filter(t=>t[3]===h);return x.length?{a:x.reduce((a,t)=>a+t[4],0)/x.length,tp:x.every(t=>t[5]!=null)?x.reduce((a,t)=>a+t[4]-t[5],0)/x.length:null}:null};
    const a9=avg(9),a18=avg(18);
    const best=h=>sc.filter(t=>t[3]===h).sort((p,q)=>(p[4]-(p[5]??h*16))-(q[4]-(q[5]??h*16)))[0];
    const b18=best(18),bt=b18||best(9);
    const stF=PROG.state.find(x=>x[0]===y);
    const L=o.fin?[[rec,'Dual Record'],...o.fin]:[[rec,'Dual Record'],[s.crec,'Conference Record'],[s.dv,y>=1975?'DVC Finish':'Conference Finish'],...(stF?[[stF[1],'State Finish','Team Total '+stF[2]]]:[])];
    L.push([a9?a9.a.toFixed(1):'','Team Average · 9 Holes',a9&&a9.tp!=null?tp(a9.tp,1):''],[a18?a18.a.toFixed(1):'','Team Average · 18 Holes',a18&&a18.tp!=null?tp(a18.tp,1):''],[bt?bt[4]:'',`Best Team Score · ${b18?18:9} Holes`]);
    return {bt,html:(L=>L.length?`<div class="sst">${L.map(t=>`<div><b${String(t[0]).length>8?' class="lg"':''}>${esc(t[0])}</b><span>${esc(t[1])}${t[2]?` (${esc(t[2])})`:''}</span></div>`).join('')}</div>`:'')(L.filter(t=>t[0]!==''&&t[0]!=null&&t[0]!=='–'))};
  };
  const resultsOf=(ts,bt,o={})=>{
    const lab=o.strip?noHalf:(e=>e);
    const res=ts.map((t,i)=>[t,i]).sort((A,B)=>stage([0,0,0,A[0][2],0,0,0,0,0,0,A[0][7]])-stage([0,0,0,B[0][2],0,0,0,0,0,0,B[0][7]])||A[1]-B[1]).map(x=>x[0]);
    if(!res.length)return `<h2>${o.pre||''}Results</h2><p class="sub">No match results on file for this season.</p>`;
    const hasP=res.some(t=>t[4]!=null&&t[5]!=null),hasH=res.some(t=>t[3]);
    return `<h2>${o.pre||''}Results</h2><div class="scroll"><table class="t sres"><thead><tr><th>Event</th>${hasH?'<th class="c">Holes</th>':''}${hasP?'<th class="c">To Par</th>':''}<th class="r">Result</th></tr></thead><tbody>${res.map(t=>`<tr><td><span class="ev">${esc(lab(evLabel(y,t[2])))}</span>${t[7]==='Match Play'&&!/Match Play/i.test(evName(t[2],t[3],t[0]))?' <span class="xh">Match Play</span>':''}${t===bt?' <span class="xh">Team Best</span>':''}</td>${hasH?`<td class="c">${t[3]??'–'}</td>`:''}${hasP?`<td class="c ${tpc(t[4]!=null&&t[5]!=null?t[4]-t[5]:null)}">${t[4]!=null&&t[5]!=null?tp(t[4]-t[5]):'–'}</td>`:''}<td class="r">${esc(resTxt(t))}</td></tr>`).join('')}</tbody></table></div>`};
  const rosterOf=(rowsIn,o={})=>{
    const rows=rowsIn.sort((a,b)=>{const k=x=>x.s.n9?(x.s.s9/x.s.n9):x.s.n18?x.s.s18/x.s.n18/2:99;return k(a)-k(b)});
    if(!rows.length)return '';
    const live=rows.filter(r=>r.s.rd),rest=rows.filter(r=>!r.s.rd),names=L=>`<ul class="snames">${L.map(({p})=>`<li>${plink(p)}${MEMORIAL.has(p.name)?' <em>In Loving Memory</em>':''}</li>`).join('')}</ul>`;
    const h=`<h2>${o.pre||''}Varsity Roster</h2>`;
    if(!live.length)return h+`<p class="sub">No rounds on file for this season.</p>${names(rows)}`;
    const best=(f,lo=1)=>{const v=live.map(f).filter(x=>x!=null&&!isNaN(x));return v.length?(lo?Math.min(...v):Math.max(...v)):null};
    const a9=r=>r.s.n9?r.s.s9/r.s.n9:null,a18=r=>r.s.n18?r.s.s18/r.s.n18:null;
    const B={a9:best(a9),l9:best(r=>r.s.l9),a18:best(a18),l18:best(r=>r.s.l18),f:best(r=>r.s.first||null,0)};
    const ct=live.some(r=>r.s.ct);
    const cell=(v,bv,txt,c='')=>`<td class="c${c}${v!=null&&bv!=null&&Math.abs(v-bv)<1e-9?' top':''}">${txt}</td>`;
    return h+`<p class="sub">Red marks the team leader in each column.${ct?'<span class="hide-xs"> Counted is how many of his rounds counted toward the team score.</span>':''}</p><div class="scroll"><table class="t rost"><thead><tr><th>Golfer</th><th class="c">Rounds</th><th class="c">9-Hole Average</th><th class="c">Low 9</th><th class="c">18-Hole Average</th><th class="c">Low 18</th>${ct?'<th class="c hide-xs">Counted</th>':''}<th class="c hide-xs">Team-Low Rounds</th></tr></thead><tbody>${live.map(r=>{const {p,s}=r;return `<tr><td>${plink(p)}</td><td class="c">${s.rd}</td>${cell(a9(r),B.a9,s.n9?f2(a9(r)):'–')}${cell(s.l9,B.l9,s.l9??'–')}${cell(a18(r),B.a18,s.n18?f2(a18(r)):'–')}${cell(s.l18,B.l18,s.l18??'–')}${ct?`<td class="c hide-xs">${s.ct||0}</td>`:''}${cell(s.first||null,B.f,s.first,' hide-xs')}</tr>`}).join('')}</tbody></table></div>${rest.length?`<h3 class="salso">Also on the Roster</h3><p class="sub">No rounds on file for this season.</p>${names(rest)}`:''}`};
  const awRows=A=>A.map(a=>({n:a[1],a,h:honors({dy:a[0],ac:a[2],poy:a[3],rw:a[4],st:a[5],mvp:a[6],med:a[7],dvc:a[8],reg:a[9],sec:a[10]})})).filter(x=>x.h.length);
  const honOf=(R,t='Honors')=>{const honL=[['All-Conference',/^All-Conference/],['Honorable Mention',/Honorable/],['DVC Player of the Year',/Player of the Year/],['Team MVP',/MVP/],['DVC Tournament Champion',/^DVC Tournament Champion/],['District Champion',/^District Champion/],['Regional Champion',/^Regional Champion/],['Sectional Champion',/^Sectional Champion/],[TEAMST.has(y)?'State Team':'State Qualifier',/^State/],['Red & White Award',/Red & White/]].map(([l,f])=>[l,R.filter(x=>x.h.some(h=>f.test(h)))]).filter(x=>x[1].length);
  return honL.length?`<h2>${t}</h2><dl class="shon">${honL.map(([l,w])=>`<div><dt>${esc(y===FIRSTST.y&&l==='State Qualifier'?FIRSTST.t:l)}</dt><dd>${w.map(x=>linkName(x.n)).join(', ')}</dd></div>`).join('')}</dl>`:''};
  const finOf=R=>{const fin=R.filter(x=>x.a[8]||x.a[9]||x.a[10]||x.a[5]),fc=[['DVC',8],[y<1982?'District':'Regional',9],['Sectional',10],['State',5]].filter(([,k])=>fin.some(x=>x.a[k]));
  return fin.length?`<h2>Postseason Finishes</h2><div class="scroll"><table class="t sfin"><thead><tr><th>Golfer</th>${fc.map(([l])=>`<th class="c">${l}</th>`).join('')}</tr></thead><tbody>${fin.map(x=>`<tr><td>${linkName(x.n)}</td>${fc.map(([,k])=>x.a[k]).map(v=>`<td class="c${v==='1st'?' top':''}">${esc(v==='1st'?'Champion':v?v.replace('Outside Top 10','Qualified'):'–')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''};
  const A=D.A.filter(a=>a[0]===y);
  const media=(()=>{const cl=(D.CL||[]).find(c=>c[0]===y),V=(D.VID||[]).filter(v=>v[0]===y);if(!cl&&!V.length)return '';
    const icN=ICN,icV=ICV;
    return `<div class="smedia">${cl?`<a class="smb" href="#sclip" onclick="event.preventDefault();var e=document.getElementById('sclip'),h=document.querySelector('header');window.scrollTo({top:e.getBoundingClientRect().top+scrollY-(h?h.offsetHeight:0),behavior:'smooth'})">${icN}<span><b>Newspaper Clippings</b><small>${cl[2]} Page${cl[2]===1?'':'s'}</small></span></a>`:''}${V.length?`<a class="smb" href="#svid" onclick="event.preventDefault();var e=document.getElementById('svid'),h=document.querySelector('header');window.scrollTo({top:e.getBoundingClientRect().top+scrollY-(h?h.offsetHeight:0),behavior:'smooth'})">${icV}<span><b>NCTV17 Video${V.length===1?'':'s'}</b><small>${V.length} Video${V.length===1?'':'s'}</small></span></a>`:''}</div>`})();
  const clipSec=(()=>{const cl=(D.CL||[]).find(c=>c[0]===y);if(!cl)return '';const n=cl[2],src=i=>`clips/${y}/${i}.jpg`,I=[...Array(n)].map((_,i)=>i+1);
    return `<section class="band sbody alt" id="sclip"><div class="wrap"><h2>Newspaper Clippings</h2><p class="sub">${esc(cl[3]||'')} ${n>1?'Swipe or use the tees to turn the page, and tap':'Tap'} a page to see it full size.</p><div class="clv"><div class="clt">${I.map(i=>`<a class="cls" href="${src(i)}" target="_blank" rel="noopener"><img src="${src(i)}" alt="${y} newspaper clippings, page ${i}" loading="lazy"></a>`).join('')}</div>${n>1?`<div class="clbar"><button class="clb clp" aria-label="Previous page" disabled>${TEE}</button><span class="clc">Page <b>1</b> of ${n}</span><button class="clb cln" aria-label="Next page">${TEE}</button></div><div class="clth">${I.map(i=>`<button aria-label="Page ${i}"${i===1?' class="on"':''}><img src="${src(i)}" alt="" loading="lazy"></button>`).join('')}</div>`:''}</div></div></section>`})();
  const vidSec=(()=>{const V=(D.VID||[]).filter(v=>v[0]===y).map(v=>({d:new Date(v[1]),t:v[2].replace(/\s*\b\d\d\.\d\d\.\d\d\b/,'').replace(/,? ?\bBoys Golf\b/,'').trim(),u:v[3],ev:v[4]&&v[4]!=='Other'?v[4]:''})).sort((a,b)=>a.d-b.d);if(!V.length)return '';
    const play='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
    return `<section class="band sbody" id="svid"><div class="wrap"><h2>NCTV17 Videos</h2><p class="sub">Each one opens on NCTV17's site.</p><ul class="vlist">${V.map(v=>`<li><a href="${esc(v.u)}" target="_blank" rel="noopener"><i class="vpl">${play}</i><span><small>${[v.ev,v.d.toLocaleDateString('en-US',{month:'long',day:'numeric'})].filter(Boolean).map(esc).join(' · ')}</small><b>${esc(v.t)}</b></span></a></li>`).join('')}</ul></div></section>`})();
  const cols=(...c)=>{c=c.filter(Boolean);return c.length?`<div class="scols">${c.map(x=>`<div>${x}</div>`).join('')}</div>`:''},sect=(h,c='')=>h?`<section class="band sbody${c}"><div class="wrap">${h}</div></section>`:'';
  let main,top='';
  if(y===1974){
    const dvp=k=>{const m=(s.dv||'').match(new RegExp('(\\w+)\\s*\\('+k+'\\)','i'));return m?m[1]:'–'};
    const st=(k)=>{const t=s.ts.find(t=>t[7]==='State'&&half74(t[2])===k);return t&&t[12]?ord(+t[12]):'–'};
    // which 1974 season each award belongs to; anything not listed here shows under "Other 1974 Honors"
    const W74={'Robb Rugg':{5:'F',6:'S'},'John Murtaugh':{5:'F'},'Terry Flynn':{6:'F'},'Jeff Hartlaub':{5:'S'},'Jim Minta':{4:'S'},'Mike Heidorn':{4:'F'}};
    const half=k=>A.map(a=>a.map((v,i)=>i<2||!v||((W74[a[1]]||{})[i]||'')===k?v:'')).filter(a=>a.slice(2).some(Boolean));
    const hf=k=>{const h=awRows(half(k)),c=cols(honOf(h),finOf(h));return c?c+'<div class="sgap"></div>':''};
    const won=(ty,k)=>s.ts.some(t=>t[7]===ty&&half74(t[2])===k&&+t[12]===1),tg=(k,nm)=>[dvp(nm)==='1st'?'Conference Champions':'',won('Regional',k)?'District Champions':'',won('Sectional',k)?'Sectional Champions':'',st(k)!=='–'?'State '+st(k):''].filter(Boolean);
    top='<p class="snote">IHSA moved boys golf from spring to fall in 1974, so the Redhawks played two full seasons this year.</p>';
    main=[['S','Spring','1973–74 School Year · IHSA Spring Season'],['F','Fall','1974–75 School Year · IHSA Fall Season']].map(([k,nm,sub],i)=>{const ts=s.ts.filter(t=>half74(t[2])===k),S=statsOf(ts,{fin:[[dvp(nm),'Conference Finish'],[st(k),'State Finish']]});return sect(`<div id="h74-${k}"><h2 class="s74">${nm} 1974</h2><p class="sub">${sub}</p><div class="tags">${tg(k,nm).map(t=>`<span class="tag gold">${t}</span>`).join('')}</div>${S.html}<div class="s74sum"><h3>Season Summary</h3><p>${esc(SUM74[k])}</p></div></div>${hf(k)}${cols(resultsOf(ts,S.bt,{strip:1}),rosterOf(halfRows(k)))}`,i?' alt':'')}).join('')+(half('').length?sect(honOf(awRows(half('')),'Other 1974 Honors')+'<p class="sub" style="margin-top:12px">Our records don’t say whether these belong to the spring or the fall season.</p>'):'');
  }else{
    const S=statsOf(s.ts),golf=P.filter(p=>p.seasons.some(x=>x.yr===y));top=S.html;
    main=((t=>t?`<section class="band sbody pstory"><div class="wrap"><h2>Season Summary</h2><p>${esc(t)}</p></div></section>`:'')(seasonStory(y,s,golf,A)))+sect(cols([honOf(awRows(A)),finOf(awRows(A))].filter(Boolean).join('<div class="sgap"></div>'),resultsOf(s.ts,S.bt)))+sect(rosterOf(golf.map(p=>({p,s:p.seasons.find(x=>x.yr===y)}))),' alt');
  }
  const ps=TEAMPICS.includes(y)?picsFor(y):[];
  const pic=p=>`<button type="button" class="sphoto" aria-label="View the ${y} ${p.lab?p.lab.toLowerCase()+' ':''}team photo${(D.PH||{})[p.f]?' and names':''}"><img class="sbg" src="assets/team/${p.f}.jpg" alt="" aria-hidden="true"><img class="sfg" src="assets/team/${p.f}.jpg" alt="${y} ${p.lab?p.lab.toLowerCase()+' ':''}team photo"><i>${p.lab?p.lab+' · ':''}${(D.PH||{})[p.f]?'See Names':'Enlarge Photo'}</i></button>`;
  const nop=NOPHOTO[y]?`<div class="noph"><div class="nofr">${golfBlank()}<p>${NOPHOTO[y]}</p></div></div>`:'';
  app.innerHTML=`<section class="shero${ps.length||nop?'':' nopic'}">${ps.length?`<div class="sphotos">${ps.map(pic).join('')}</div>`:nop}
 <div class="sinfo"><div><a class="back" href="#seasons">All Seasons</a><h1>${y}</h1><p>Head Coach ${cLink(s.coach)}</p>${s.tags.length&&y!==1974?`<div class="tags">${s.tags.map(t=>`<span class="tag gold">${esc(t)}</span>`).join('')}</div>`:''}</div>
 ${top}${media}
 <div class="ynav">${y>1956?`<a class="yr" href="#s-${y-1}" aria-label="Previous season, ${y-1}">${TEE}<span>${y-1}</span></a>`:''}${y<LAST?`<a class="yr nx" href="#s-${y+1}" aria-label="Next season, ${y+1}"><span>${y+1}</span>${TEE}</a>`:''}</div></div></section>
${main}${clipSec}${vidSec}`+footer();
  app.querySelectorAll('.sphoto').forEach((b,k)=>b.onclick=()=>openPhoto(ps[k],y));
}


/* ---------- honors page ---------- */
const HCAT=[['ac','All-Conference'],['poy','DVC Player of the Year'],['dvct','DVC Tournament Champions'],['ch','Regional & Sectional Champions'],['sti','State Qualifiers'],['stt','State Team'],['rw','Red & White Award'],['mvp','Team MVP / Lowest Season Average'],['sub70','Sub-70 Club'],['top10','Top-10 State Finishes'],['hof','Hall of Fame']];
let hcat='ac';
function honorRows(cat){
  const out=new Map(),add=(y,html)=>{if(!out.has(y))out.set(y,[]);out.get(y).push(html)};
  for(const a of D.A){const [y,n,ac,poy,rw,st,mvp,med,dvc,reg,sec]=a;const nm=linkName(n);
    if(cat==='ac'&&ac)add(y,{nm,n,d:/^All/i.test(ac)?'':'Honorable Mention',hm:!/^All/i.test(ac)});
    if(cat==='poy'&&poy==='Y')add(y,{nm,n,d:''});
    if((cat==='sti'||cat==='stt')&&st&&TEAMST.has(+y)===(cat==='stt'))add(y,{nm,n,d:/^(Qualified)$/.test(st)?'Qualifier':st});
    if(cat==='rw'&&rw==='Y')add(y,{nm,n,d:''});
    if(cat==='mvp'&&mvp==='Y')add(y,{nm,n,d:'Team MVP'});
    if(cat==='dvct'&&dvc==='1st')add(y,{nm,n,d:''});
    if(cat==='ch'){const t=[];if(/Regional/.test(med||'')||reg==='1st')t.push(y<1982?'District':'Regional');if(/Sectional/.test(med||'')||sec==='1st')t.push('Sectional');if(t.length)add(y,{nm,n,d:t.join(' · ')+' Champion'})}}
  if(cat==='mvp'){const ys=[...new Set(D.C.filter(c=>c[1]===0).map(c=>c[0]))];
    for(const y of ys){const rows=P.flatMap(p=>p.seasons.filter(x=>x.yr===y&&x.lv===0).map(x=>({p,x})));
      let h=9,cand=rows.filter(o=>o.x.n9>=3);if(!cand.length){h=18;cand=rows.filter(o=>o.x.n18>=2)}
      if(!cand.length)continue;const av=o=>o.x['s'+h]/o.x['n'+h],best=Math.min(...cand.map(av));
      for(const o of cand.filter(o=>Math.abs(av(o)-best)<1e-9))add(y,{nm:plink(o.p),n:o.p.name,d:`${best.toFixed(2)} ${h}-Hole Average`,low:1})}}
  return [...out.entries()].sort((a,b)=>b[0]-a[0]).map(([y,l])=>[y,l.sort((a,b)=>(a.low?1:0)-(b.low?1:0)||(a.hm?1:0)-(b.hm?1:0)||last(a.n).localeCompare(last(b.n)))]);
}
const HGRP=[['Conference',['ac','All-Conference'],['poy','Player of the Year'],['dvct','Tournament Champions']],['Postseason',['ch','Regional & Sectional Champions'],['sti','State Qualifiers'],['stt','State Team'],['top10','Top 10 at State']],['Team Awards',['rw','Red & White Award'],['mvp','Team MVP']],['Sub-70 Club',['sub70','']],['Hall of Fame',['hof','']]];
function honorsPage(sub){if(sub==='st')sub='sti';if(sub&&HCAT.some(c=>c[0]===sub))hcat=sub;
  app.innerHTML=`<section class="rbar"><div class="wrap"><h1>Individual Honors</h1>
 <div class="rtabs" role="group" aria-label="Honor type">${HGRP.map((g,i)=>`<button type="button" data-hg="${i}">${g[0]}</button>`).join('')}</div>
 <div class="rsub" id="hsub"></div></div></section>
<section class="rhero" id="hhero"></section><section class="band sbody" id="hlow"></section>`+footer();
  const $=q=>app.querySelector(q);
  const runs=ys=>{const o=[];for(const v of [...new Set(ys)].sort((a,b)=>a-b)){const l=o[o.length-1];if(l&&v===l[1]+1)l[1]=v;else o.push([v,v])}return o.map(([a,b])=>a===b?a:a+'–'+b).join(', ')};
  const yl=y=>`<a href="#s-${y}">${y}</a>`,pl=(n,o,m=o+'s')=>`${n} ${n===1?o:m}`;
  const row=(l,n,nm,sm,v='')=>`<li class="hf"><span class="rn">${l}</span>${faceLink(n)}<span class="rw"><b>${nm}</b>${sm?`<small>${sm}</small>`:''}</span><span class="rv">${v}</span></li>`;
  const sc1=x=>{const t=scoreTp(x);return t};
  const draw=()=>{const gi=HGRP.findIndex(g=>g.slice(1).some(c=>c[0]===hcat)),g=HGRP[gi];
    app.querySelectorAll('[data-hg]').forEach((b,i)=>b.setAttribute('aria-pressed',i===gi));
    $('#hsub').hidden=g.length<3;$('#hsub').innerHTML=g.length<3?'':`<div class="rseg hseg" role="group" aria-label="${g[0]}">${g.slice(1).map(c=>`<button type="button" data-hc="${c[0]}" aria-pressed="${c[0]===hcat}">${esc(c[1])}</button>`).join('')}</div>`;
    $('#hsub').querySelectorAll('[data-hc]').forEach(b=>b.onclick=()=>{hcat=b.dataset.hc;draw()});
    let big,ttl,sm,rt='',list='',low='';
    if(hcat==='hof'){const L=[...Object.entries(HOF).map(([n,h])=>({n,y:h.y,d:`${h.sp} · Class of ${h.cl}`,c:0})),...Object.entries(HOFC).map(([n,y])=>({n,y,d:'Head Coach · 1994–2004',c:1}))].sort((a,b)=>b.y-a.y);
      big=`<div class="hbigm">${hofMedal}</div>`;ttl='Hall of Fame';sm=`${L.length} Redhawk golf inductees in the Naperville Central Athletic Hall of Fame`;rt='Inductees';list=L.map(x=>row(x.y,x.n,x.c?esc(x.n):linkName(x.n),esc(x.d))).join('')}
    else if(hcat==='ch'){const L=PROG.med.slice().sort((a,b)=>+b[2].slice(-4)-+a[2].slice(-4)),t=L.reduce((a,m)=>a+Math.max(m[1].length,m[2].includes('&')?2:1),0);big=t;ttl='Regional & Sectional Titles';sm=`${pl(L.length,'Champion')} · First place at an IHSA Regional (called District through 1981) or Sectional`;rt='Champions';
      list=L.map(([n,tags,y,sc])=>row(y.includes('&')?y.replace(/(\d{4}) & (\d\d)(\d\d)/,'$1<br>$2$3'):y,n,linkName(n),tags.map(x=>esc(x)+' Champion').join('<br>')+(y.includes('&')?'<br>Two-Time':''),sc.length?sc.map(sc1).join('<br>'):'')).join('')}
    else if(hcat==='top10'){const L=PROG.top10.slice().sort((a,b)=>parseInt(a[1])-parseInt(b[1])||b[2]-a[2]);big=L.length;ttl='Top 10 at State';sm='Individual top-10 finishes at the IHSA State Tournament';rt='Finishes';list=L.map(([n,p,y,sc])=>row(y,n,linkName(n),sc.map(sc1).join(' · ')+(sc.length===1?' · Rain-Shortened':''),esc(p))).join('')}
    else if(hcat==='sub70'){const M=P.filter(p=>p.sub70.length).sort((a,b)=>b.sub70.length-a.sub70.length||a.sub70[0][5]-b.sub70[0][5]||last(a.name).localeCompare(last(b.name))),RR=M.flatMap(p=>p.sub70.map(r=>({p,r}))).sort((a,b)=>b.r[0]-a.r[0]||a.r[5]-b.r[5]);
      big=RR.length;ttl='Rounds of 69 or Better';sm=`${pl(M.length,'Golfer')} · 18-hole varsity rounds`;rt='Members';list=M.map(p=>row(p.sub70.length,p.name,plink(p),p.sub70.map(r=>r[5]).join(', '))).join('');
      low=`<h2>Every Round</h2><div class="scroll"><table class="t"><thead><tr><th>Golfer</th><th class="c">Season</th><th>Event</th><th class="c">Score</th><th class="c">To Par</th></tr></thead><tbody>${RR.map(({p,r})=>{const d=r[6]!=null?r[5]-r[6]:null;return `<tr><td>${withFace(p.name,plink(p))}</td><td class="c">${yl(r[0])}</td><td>${esc(evName(r[3],r[4],r[0]))}</td><td class="c">${sk(r[5],d)}</td><td class="c ${tpc(d)}">${d!=null?tp(d):'–'}</td></tr>`}).join('')}</tbody></table></div>`}
    else{const R=honorRows(hcat);if(hcat==='mvp')for(const x of R){const m=new Map();for(const z of x[1]){const q=m.get(z.n);q?(q.d+=', '+z.d):m.set(z.n,{...z,d:z.low?z.d:'MVP'})}x[1]=[...m.values()]}const all=R.flatMap(([y,l])=>l.map(x=>({y,...x}))),main=all.filter(x=>!x.hm),hm=all.length-main.length,ppl=new Set(all.map(x=>x.n)).size;
      const T={ac:['All-Conference Selections','Most Selections'],poy:['DVC Players of the Year','Winners'],dvct:['DVC Tournament Champions','Champions'],sti:['State Qualifiers','Most Trips on His Own'],stt:['State Team Golfers','Most State Teams'],rw:['Red & White Award Winners','Most Recent'],mvp:['Team MVP / Lowest Average','Most Times']}[hcat];
      const cnt=new Map();for(const x of main){if(!cnt.has(x.n))cnt.set(x.n,{n:x.n,nm:x.nm,ys:new Set()});cnt.get(x.n).ys.add(x.y)}
      const L=[...cnt.values()].map(c=>({n:c.n,nm:c.nm,ys:[...c.ys]})).sort((a,b)=>b.ys.length-a.ys.length||Math.max(...b.ys)-Math.max(...a.ys));
      big=hcat==='mvp'?new Set(main.map(x=>x.y+x.n)).size:main.length;ttl=T[0];rt=T[1];
      sm=[hm?`Plus ${pl(hm,'Honorable Mention')}`:'',pl(ppl,'Golfer'),pl(R.length,'Season')].filter(Boolean).join(' · ');
      const det=x=>x.d&&!/^(Qualifier|Outside|Honorable)/.test(x.d)?x.d.replace(' Average',' Avg.'):'';
      let from=0;
      if(all.length<=10)list=all.map(x=>row(x.y,x.n,x.nm,'')).join('');
      else if(L[0].ys.length>1){let t=2;while(L.filter(x=>x.ys.length>=t).length>10)t++;list=L.filter(x=>x.ys.length>=t).map(x=>row(x.ys.length+'×',x.n,x.nm,runs(x.ys))).join('')}
      else{let k=0;while(from<R.length&&k+R[from][1].length<=10){k+=R[from][1].length;from++}list=R.slice(0,from).flatMap(([y,l])=>l.map(x=>row(y,x.n,x.nm,''))).join('')}
      if(all.length>10){const nm=x=>withFace(x.n,`${x.nm}${det(x)?`<small>${esc(det(x))}</small>`:x.hm?'<small>Honorable Mention</small>':''}`);
        low=`<h2>${from?'Earlier Winners':'Every Season'}</h2>${hcat==='sti'?'<p class="sub">Golfers who advanced to State on their own, out of the Sectional (or the District in earlier years).</p>':hcat==='stt'?'<p class="sub">Golfers who played at State because the whole team qualified. Individual scores are not on file for 1969, 1973 or Spring 1974, and only some are on file for 1970 and Fall 1974.</p>':''}${hcat==='mvp'?'<p class="sub">MVP means he was named the team’s MVP. An average means he had the lowest varsity average that season.</p>':''}<dl class="hyears${R.slice(from).some(([,l])=>l.length>2)?' big':''}">${R.slice(from).map(([y,l])=>{const A=l.filter(x=>!x.hm),B=l.filter(x=>x.hm);return `<div><dt>${yl(y)}</dt><dd class="pfs">${[...A,...B].map(nm).join('')}</dd></div>`}).join('')}</dl>`}}
    /* list in 1, 2 or 3 columns so it ends near the bottom of the left side */
    const LI=list.split('<li').length-1,nc=LI<=3?1:LI<=6||hcat==='ch'?2:3,r3=Math.ceil(LI/3),r2=Math.ceil(LI/2);
    $('#hhero').innerHTML=`<div class="wrap"><div>${typeof big==='number'?`<div class="rval">${big}</div>`:big}<h2>${esc(ttl)}</h2><p>${esc(sm)}</p></div><div><p class="rk1 hrt">${esc(rt)}</p><ol class="rnext hlist hc${nc}" style="--r3:${r3};--r2:${r2}">${list}</ol></div></div>`;
    $('#hlow').hidden=!low;$('#hlow').innerHTML=low?`<div class="wrap">${low}</div>`:'';
    const hy=$('#hlow .hyears');if(hy&&hy.children.length>10){const n=hy.children.length;[...hy.children].slice(10).forEach(x=>x.hidden=true);hy.insertAdjacentHTML('afterend',`<button type="button" class="hmore">Show all ${n} seasons</button>`);$('#hlow .hmore').onclick=e=>{[...hy.children].forEach(x=>x.hidden=false);e.target.remove()}}};
  app.querySelectorAll('[data-hg]').forEach(b=>b.onclick=()=>{hcat=HGRP[+b.dataset.hg][1][0];draw()});
  draw();
}


/* ---------- media page ---------- */
const ICN='<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(-12 12 12)"><path d="M19.6 6.2h1.6a.8.8 0 0 1 .8.8v11.4a.8.8 0 0 1-.8.8h-1.6z" fill="currentColor"/><rect x="2" y="5.2" width="17.6" height="14" rx="1" fill="currentColor"/><g class="tvd"><text x="3.4" y="9.9" font-size="4.1" textLength="10" lengthAdjust="spacingAndGlyphs" font-weight="700" font-family="Arial,sans-serif" stroke="none">NEWS</text><path d="M15 8.6h2.8M3.6 11.6h14.2M3.6 13.6h6.2M3.6 15.5h6.2M3.6 17.4h6.2M11.6 17.4h6.2" stroke-width=".9" stroke-linecap="round" fill="none"/><rect x="11.6" y="12.9" width="6.2" height="3.4" rx=".3" stroke="none"/></g></g></svg>',ICV='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor" stroke="currentColor"><path d="M10 7.2 7.4 3M14 7.2 16.6 3" stroke-width="1.3" stroke-linecap="round" fill="none"/><circle cx="7.2" cy="2.7" r="1.1" stroke="none"/><circle cx="16.8" cy="2.7" r="1.1" stroke="none"/><rect x="1.5" y="7" width="21" height="13" rx="2.2" stroke="none"/><path d="M5 20h2.2l-.8 2.2H5.6zM16.8 20H19l-.6 2.2h-.8z" stroke="none"/></g><g class="tvd"><path d="M4.3 10.4c.3-1 1.4-1.4 5.2-1.4s4.9.4 5.2 1.4c.4 1.4.4 5.8 0 7.2-.3 1-1.4 1.4-5.2 1.4s-4.9-.4-5.2-1.4c-.4-1.4-.4-5.8 0-7.2z"/><circle cx="19.3" cy="10.6" r="1.35"/><circle cx="19.3" cy="14.1" r="1.35"/><path d="M18 16.8h2.6M18 17.9h2.6M18 19h2.6" stroke-width=".45"/><path d="M16.3 8v12" stroke-width=".5"/></g></svg>';
function mediaPage(yr){
  const V=(D.VID||[]).map(v=>({y:v[0],d:new Date(v[1]),t:v[2].replace(/\s*\b\d\d\.\d\d\.\d\d\b/,'').replace(/,? ?\bBoys Golf\b/,'').trim(),u:v[3],ev:v[4]&&v[4]!=='Other'?v[4]:''})),C=(D.CL||[]).slice().sort((a,b)=>b[0]-a[0]);
  const vy=[...new Set(V.map(v=>v.y))].sort((a,b)=>b-a),ext='target="_blank" rel="noopener"',pgs=n=>`${n} Page${n===1?'':'s'}`;
  const play='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',thumb=y=>TEAMPICS.includes(y)?(y===1974?'1974-fall':y):'';
  const row=v=>`<li><a href="${esc(v.u)}" ${ext}><i class="vpl">${play}</i><span><small>${[v.ev,v.d.toLocaleDateString('en-US',{month:'long',day:'numeric'})].filter(Boolean).map(esc).join(' · ')}</small><b>${esc(v.t)}</b></span></a></li>`;
  const block=(y,i)=>{const L=V.filter(v=>v.y===y).sort((a,b)=>b.d-a.d),c=C.find(c=>c[0]===y);
    return `<section class="${i?'band sbody'+(i%2?'':' alt'):'rhero'} mss" id="my-${y}"><div class="wrap"><div class="mside">${thumb(y)?`<a class="mph" href="#s-${y}" aria-label="See the ${y} season"><img src="assets/team/${thumb(y)}.jpg" alt="${y} team photo" loading="lazy"></a>`:''}<h2><a href="#s-${y}" aria-label="See the ${y} season">${y}</a></h2><p>${L.length} Video${L.length===1?'':'s'}${c?` · ${pgs(c[2])} of Clippings`:''}</p>${c?`<a class="mtog mclip" href="#s-${y}-clips">${ICN}<span>Show newspaper clippings</span></a>`:''}</div><ul class="vlist">${L.map(row).join('')}</ul></div></section>`};
  app.innerHTML=`<section class="rbar"><div class="wrap"><h1>Media</h1><p class="mintro">NCTV17 videos from ${vy[vy.length-1]} to today, and newspaper clippings back to ${C[C.length-1][0]}.</p><div class="rtabs eras mjump" role="group" aria-label="Jump to a season">${vy.map(y=>`<button type="button" data-j="my-${y}">${y}</button>`).join('')}<button type="button" data-j="mnews">Newspapers</button></div></div></section>${vy.map(block).join('')}
<section class="band dark" id="mnews"><div class="wrap"><h2 class="mico mh">${ICN}<span>Newspaper Clippings</span></h2><p class="sub">${C.length} seasons of scanned articles. Pick a season to read its clippings.</p><ul class="ngrid">${C.map(c=>`<li id="mc-${c[0]}"><a href="#s-${c[0]}-clips">${thumb(c[0])?`<img src="assets/team/thumb/${thumb(c[0])}.jpg" alt="${c[0]} Naperville Central boys golf team photo" loading="lazy">`:'<span class="nol"><img src="assets/logo.png" alt="" loading="lazy"></span>'}<b>${c[0]}</b><small>${pgs(c[2])}</small></a></li>`).join('')}</ul></div></section>`+footer();
  const go=(id,sm)=>{const e=document.getElementById(id);if(e)window.scrollTo({top:e.getBoundingClientRect().top+scrollY-(document.querySelector('header')||{offsetHeight:0}).offsetHeight,behavior:sm?'smooth':'auto'})};
  app.querySelectorAll('.mss').forEach((sec,i)=>{if(!i)return;sec.classList.add('cz');const sd=sec.querySelector('.mside');const cb=sd.querySelector('.mclip');sd.insertAdjacentHTML('beforeend','<div class="mbtns"><button type="button" class="mtog mvid">'+ICV+'<span>Show videos</span></button></div>');const tb=sd.querySelector('.mvid');if(cb)sd.querySelector('.mbtns').append(cb);tb.onclick=()=>{const o=sec.classList.toggle('cz');tb.querySelector('span').textContent=o?'Show videos':'Hide videos'}});
  app.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const e=document.getElementById(b.dataset.j);if(e&&e.classList.contains('cz'))e.querySelector('.mvid').click();go(b.dataset.j,1)});
  if(yr){const ms=document.getElementById('my-'+yr);if(ms&&ms.classList.contains('cz'))ms.querySelector('.mvid').click();}
  if(yr){const id=vy.includes(+yr)?'my-'+yr:'mc-'+yr,e=document.getElementById(id);if(e){if(id[1]==='c')e.classList.add('on');setTimeout(()=>go(id[1]==='c'?'mnews':id),0)}}
}

/* ---------- router ---------- */
/* ---------- coach pages ---------- */
const CPH={'Donald Miller':1961,'Cal Grosshuesch':1982,'Jim Caudill':1993,'Bob Sterr':2004,'Barry Baldwin':2026,'Brad Neubauer':2026};
const CBIO={
'Donald Miller':['Coach Miller was the first head coach in program history, leading the Redhawks from the first season in 1956 through 1961.','His teams got better each year at the start. The Redhawks went 0–8 in duals in 1956, then 5–6 in 1957 and 7–4 in 1958. That 1958 season also brought a program first, when Shawn Moore shot 77 at the IHSA District and became the first Redhawk golfer to qualify for State. He was the one individual State qualifier of Miller’s six seasons.','Miller finished as a champion. His 1960 team went 6–2 and won the Little Seven, the first conference title in program history, and the Redhawks won it again in 1961, his last season.','Dual results from 1959 and 1961 aren’t on file, so his record covers four of his six seasons.'],
'Cal Grosshuesch':['Coach Grosshuesch took over as head coach in 1962 and led the Redhawks for 21 seasons, through 1982.','He won conference titles in his first two seasons and finished with six, two in the Little Seven and four straight in the Upstate Eight from 1971 to 1974. His 253 dual wins are the most in program history, and his teams went unbeaten in duals in 1967 (14–0–2), 1970 (13–0–2) and 1972 (18–0).','His teams also made the program’s first seven trips to State, all between 1968 and 1974. When the IHSA moved golf from spring to fall in 1974, his fall team won the Sectional and placed 3rd at State, still the best team finish in program history. He also had two individual State qualifiers, Rick Sanborn in 1963 and Paul Welsh in 1966.','Grosshuesch led the Redhawks through a lot of change, including three conferences, the move to fall golf and the program’s first seasons in the DVC.'],
'Jim Caudill':['Coach Caudill took over as head coach in 1983 and led the Redhawks for 11 seasons, through 1993. His 78.4% dual winning percentage is the best of any head coach in program history.','It didn’t take long for his teams to win. The Redhawks won the DVC in his second season, and The Daily Journal named him its 1984 all-area Coach of the Year. That DVC title was the first of five straight. They added another in 1992, and won the DVC Tournament in 1985, 1987, 1988 and 1992.','After narrowly missing State as a team in 1984 and 1985, the Redhawks broke through in 1986. They went 14–1 in duals, won the Regional and placed 5th at State. They returned in 1988, 1989 and 1990, placing 5th again in 1988. Caudill also had five individual State qualifiers: Curt Haug (1984), Frank Waters (1985), Jeff King (1987) and Scott Persin (1991 and 1992). Persin placed 5th in 1992.'],
'Bob Sterr':['Coach Sterr started coaching with Coach Jim Caudill in 1983, then took over as head coach in 1994 and led the Redhawks for 11 seasons, through 2004. His sons were Redhawk golfers too. Joe played in 1979 and 1980 and earned All-Conference honors in 1980, and Casey played in 1980 and 1981.','Golf was only part of his time at Central. Sterr taught math, coached girls golf and led the boys basketball team for 24 seasons, winning 379 games. He was inducted into the Illinois Basketball Coaches Hall of Fame in 1999.','His golf teams won Regional titles in 1995 and 1999, shared the DVC title in 1999 and won it outright in 2004, his last season. In 2002, the Redhawks won their own Redhawk Open for the first time, won the Sectional and placed 5th at State.','Sterr also had seven individual State qualifiers: Curtis Malm (1995), Greg Burba and Tim Kolar (1997), Matt Atkinson (1998), Mike Baldwin (1998 and 1999) and David Thonn (2004). Malm placed 6th, and Baldwin’s 2nd-place finish in 1999 is the best by any Redhawk golfer.','Coach Barry Baldwin, who coached under him before taking over in 2005, called him “a mentor in every way” in the Daily Herald. Sterr was inducted into the Naperville Central Athletic Hall of Fame in 2015, and the Redhawk Open was later renamed the Bob Sterr Invitational.'],
'Barry Baldwin':['Coach Baldwin joined the program in 1999 as the JV coach under Coach Bob Sterr. He coached the JV team for six seasons before taking over the varsity in 2005.','His first varsity team went 6–1 in duals and finished 2nd in the DVC, led by DVC Player of the Year J.D. Seymour. He went on to coach 22 seasons, the longest tenure of any head coach in program history.','His teams won back-to-back DVC titles in 2022 and 2023, won the Regional in 2020 and reached State in 2017. Four of the program’s five DVC Players of the Year played for him: Seymour, Tommy Dunsire, Joey Cerney and Graeme Cavanagh.','Baldwin had 10 individual State qualifiers, the most of any head coach in program history: Andrew Ondik (2005), Peter Mandich (2011 and 2012), Scott Dunsire (2012 and 2014), Eddie Lieser (2013), Tyler Schettek (2018), Cerney (2022) and Cavanagh (2025 and 2026). Mandich placed 5th in 2012.','The 2026 season was Baldwin’s last as head coach and his 28th with the program.'],
'Brad Neubauer':['Before coming to Naperville Central, Coach Neubauer spent four seasons (2010–2013) as head boys golf coach at Plainfield East High School, the program’s second head coach.','He joined the Redhawks program in 2015 as a JV Assistant Coach. He has worked with Coach Barry Baldwin and Coach Roger Strausberger, and has been on staff for 12 seasons.','In that time, the Redhawks reached State as a team in 2017, won the Regional in 2020 and won back-to-back DVC titles in 2022 and 2023.','He takes over as head coach with the 2027 season and is the sixth head coach in program history.']};
/* Other honors, from newspaper clippings on file */
const CHON={'Jim Caudill':[['Coach of the Year','1984 <small>The Daily Journal All-Area Team</small>']]};
const cSlug=n=>'c-'+slug(n),isHC=n=>PROG.coaches.some(c=>c[0]===n),cLink=n=>isHC(n)?`<a href="#${cSlug(n)}">${esc(n)}</a>`:esc(n);
function coachData(n){
  const t=COACH.find(c=>c[2]===n);if(!t)return null;const ys=[];for(let y=t[0];y<=Math.min(t[1],LAST);y++)ys.push(y);if(!ys.length)return null;
  const S=ys.map(seasonInfo),sm=k=>S.reduce((a,s)=>a+s[k],0),w=sm('w'),l=sm('l'),ti=sm('ti'),rng=y=>y>=t[0]&&y<=t[1],st=PROG.state.filter(x=>rng(x[0]));
  const A=D.A.filter(a=>rng(a[0])),ac=A.filter(a=>a[2]==='All Conference').length,hm=A.filter(a=>/Honorable/.test(a[2])).length;
  const sq=A.filter(a=>a[5]&&!TEAMST.has(a[0]));
  /* golfers: individual State qualifiers, individual titles, Top 10 at State, Player of the Year */
  const G=new Map(),add=(nm,y,h)=>{if(!G.has(nm))G.set(nm,[]);const L=G.get(nm);if(!L.some(x=>x[0]===y&&x[1]===h))L.push([y,h])};
  for(const a of A){const y=a[0];for(const h of honors({yr:y,ac:'',poy:a[3],rw:'',st:a[5],mvp:'',med:a[7],dvc:a[8]==='1st'?'1st':'',reg:a[9]==='1st'?'1st':'',sec:a[10]==='1st'?'1st':''}))if(h.startsWith('State Team')){const p=PROG.top10.find(x=>x[0]===a[1]&&x[2]===y);if(p)add(a[1],y,`${p[1]} at State`)}else add(a[1],y,h.replace(/^State Qualifier \((.+)\)$/,(m,f)=>/^\D/.test(f)&&!/^T-/.test(f)?'State Qualifier':`State Qualifier (${f})`))}
  const low=(c,y)=>list(c,0,y)[0],best=c=>ys.map(y=>low(c,String(y))).filter(Boolean).sort((a,b)=>a.key-b.key)[0];
  return {t,ys,S,w,l,ti,pct:(w+l+ti)?((w+ti/2)/(w+l+ti)*100).toFixed(1)+'%':'–',rec:`${w}–${l}${ti?'–'+ti:''}`,conf:CONF.filter(rng),dvct:DVCT.filter(rng),reg:REGT.filter(rng).flatMap(y=>y===1974?[1974,1974]:[y]),sec:SECT.filter(rng),st,sq,ac,hm,poy:A.filter(a=>a[3]==='Y'),G,best:['t9','t18','r9','r18'].map(best)};
}
function coachPage(sl){
  const i=PROG.coaches.findIndex(c=>slug(c[0])===sl);if(i<0){home();return}
  const c=PROG.coaches[i],n=c[0],d=coachData(n),yl=(a)=>a.map(y=>`<a href="#s-${y}">${y}</a>`).join(', '),span=c[1].replace(/–$/,'–Present');
  const tiles=d?[[d.rec,'Dual Record'],[d.pct,'Dual Winning Percentage'],[d.conf.length,`Conference Title${d.conf.length===1?'':'s'}`],[d.reg.length,`${d.t[1]<1982?'District':d.t[0]<1982?'District':'Regional'} Title${d.reg.length===1?'':'s'}`],[d.st.length,`Team Trip${d.st.length===1?'':'s'} to State`,d.st.length?'Best: '+d.st.slice().sort((a,b)=>parseInt(a[1])-parseInt(b[1]))[0][1]:''],[d.sq.length,`Individual State Qualifier${d.sq.length===1?'':'s'}`]]:[['2027','First Season as Head Coach'],['6th','Head Coach in Program History']];
  const tl=d?[['Conference Titles',yl(d.conf)],['DVC Tournament Titles',yl(d.dvct)],[d.t[0]<1982?'District Titles':'Regional Titles',d.reg.length?[...new Set(d.reg)].map(y=>y===1974?'<a href="#s-1974">Spring 1974, Fall 1974</a>':`<a href="#s-${y}">${y}</a>`).join(', '):''],['Sectional Titles',d.sec.map(y=>`<a href="#s-${y}">${y===1974?'Fall 1974':y}</a>`).join(', ')],['State Teams',d.st.map(x=>`<a href="#s-${x[0]}">${x[3]?x[3]+' ':''}${x[0]}</a> (${esc(x[1])})`).join(', ')],['DVC Players of the Year',d.poy.slice().sort((a,b)=>a[0]-b[0]).map(a=>`${linkName(a[1])} (${a[0]})`).join(', ')],['All-Conference Picks',d.ac?d.ac+(d.hm?` <small>Plus ${d.hm} Honorable Mention${d.hm===1?'':'s'}</small>`:''):''],...(CHON[n]||[])].filter(x=>x[1]):[];
  const fin=(s,ty,half)=>{const t=s.ts.find(t=>t[7]===ty&&t[12]&&(!half||half74(t[2])===half));return t?+t[12]:s.ts.some(t=>t[7]===ty&&(!half||half74(t[2])===half))?-1:null};
  const post=(s,y,half)=>{const o=[],R=y<1982?'District':'Regional',f=(v,l)=>{if(v)o.push(v<0?l:v===1?`<b class="top">${l} Champions</b>`:`${l} ${ord(v)}`)};f(fin(s,'Regional',half),R);f(fin(s,'Sectional',half),'Sectional');const st=PROG.state.find(x=>x[0]===y&&(!half||x[3][0]===half));if(st)o.push(`<b>State ${esc(st[1])}</b>`);return o.map((x,i)=>`<span class="nw">${x}${i<o.length-1?' ·':''}</span>`).join(' ')||'–'};
  const dvf=v=>!v?'–':/^T?-?1st/.test(v)?`<b class="top">${esc(v)}</b>`:esc(v);
  const row=(y,lab,rec,dv,p)=>`<tr><td><a href="#s-${y}">${lab}</a></td><td class="c">${rec||'–'}</td><td class="c">${dvf(dv)}</td><td>${p}</td></tr>`;
  const rows=d?d.ys.slice().reverse().flatMap(y=>{const s=seasonInfo(y);if(y!==1974)return [row(y,y,s.rec,s.dv,post(s,y))];return rows74().map(h=>row(1974,`${h.half} 1974`,h.rec,h.dv,post(s,y,h.half[0])))}).join(''):'';
  const bl=['Low Team Score · 9 Holes','Low Team Score · 18 Holes','Low Round · 9 Holes','Low Round · 18 Holes'];
  const bst=d?d.best.map((o,k)=>o?`<div><b>${esc(o.val)}</b>${o.tp!=null&&!isNaN(o.tp)?`<em class="${o.tp<0?'under':''}">${tp(o.tp,o.d)}</em>`:''}<span>${bl[k]}</span><small>${o.team?'':plink(o.p)+' · '}<a href="#s-${o.yr}">${o.yr}</a>${o.ev?' · '+esc(String(o.ev).split(' · ')[0]):''}</small></div>`:'').join(''):'';
  const gl=d?[...d.G].map(([nm,h])=>[nm,h.sort((a,b)=>a[0]-b[0])]).sort((a,b)=>a[1][0][0]-b[1][0][0]||last(a[0]).localeCompare(last(b[0]))):[];
  const grp=h=>{const m=new Map();for(const [y,t] of h){if(!m.has(y))m.set(y,[]);m.get(y).push(t)}return [...m].map(([y,t])=>`<small>${y} · ${t.map(esc).join(', ')}</small>`).join('')};
  const nb=[PROG.coaches[i-1],PROG.coaches[i+1]];
  app.innerHTML=`<section class="rhero pl cpg"><div class="wrap"><div><a class="back" href="#home" id="cback">Varsity Head Coaches</a><div class="hsw"><div class="hsb"><a class="hsp" href="#s-${CPH[n]}" aria-label="See the ${CPH[n]} season"><img src="assets/heads/${sl}.jpg" alt="Coach ${esc(n)} in the ${CPH[n]} team photo"></a><p>From the Team Yearbook Photo</p></div><div><h1>${esc(n)}</h1><p>Varsity Head Coach ${esc(span)}${d?` <span class="nw csn"><i>· </i>${d.ys.length} Seasons</span>`:''}</p></div></div>${HOFC[n]?`<div class="phof">${hofMedal}<p><b>Athletic Hall of Fame</b><br>Inducted ${HOFC[n]}</p></div>`:''}</div><div class="pst">${tiles.map(t=>`<div><b${String(t[0]).length>6?' class="cw"':''}>${esc(t[0])}</b><span>${esc(t[1])}</span>${t[2]?`<em>${esc(t[2])}</em>`:''}</div>`).join('')}</div></div></section>
<section class="band sbody"><div class="wrap"><div class="${tl.length?'rlow cbio':'rlow one cbio'}"><div><h2>Career Summary</h2>${(CBIO[n]||[]).map(x=>`<p>${esc(x)}</p>`).join('')}</div>${tl.length?`<div><h2>Titles & Honors</h2><dl class="ctl">${tl.map(([k,v])=>`<div><dt>${k==='DVC Players of the Year'&&d.poy.length===1?'DVC Player of the Year':/(Titles|Teams)$/.test(k)&&({C:d.conf,D:/^DVC/.test(k)?d.dvct:d.reg,R:d.reg,S:/^State/.test(k)?d.st:d.sec})[k[0]].length===1?k.slice(0,-1):k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`:''}</div></div></section>
${d?`<section class="band sbody alt"><div class="wrap"><h2>Season by Season</h2><p class="sub">Dual records include only seasons with results on file. Red marks a championship.</p><div class="scroll"><table class="t cst"><thead><tr><th>Season</th><th class="c">Dual Record</th><th class="c">Conference Finish</th><th>Postseason</th></tr></thead><tbody>${rows}</tbody></table></div></div></section>
${bst?`<section class="band dark"><div class="wrap"><h2>Best Scores Under ${esc(n.split(' ').pop())}</h2><div class="cbs">${bst}</div></div></section>`:''}
${gl.length?`<section class="band sbody"><div class="wrap"><h2>Standout Golfers</h2><p class="sub">Individual State qualifiers, individual tournament champions, Top 10 finishers at State and DVC Players of the Year.</p><div class="cgl">${gl.map(([nm,h])=>withFace(nm,`${linkName(nm)}${HOF[nm]?`<a class="cgh" href="#players-hof" title="Athletic Hall of Fame · ${HOF[nm].y}" aria-label="Athletic Hall of Fame, inducted ${HOF[nm].y}">${hofMedal}</a>`:''}${grp(h)}`)).join('')}</div></div></section>`:''}`:''}
<section class="band sbody alt cnv"><div class="wrap">${nb.map((x,k)=>x?`<a class="${k?'cnx':'cpv'}" href="#${cSlug(x[0])}"><small>${k?'Next':'Previous'} Head Coach</small><span class="cnl">${k?`${esc(x[0])} ${TEE}`:`${TEE} ${esc(x[0])}`}</span></a>`:'<span></span>').join('')}</div></section>`+footer();
  const bk=document.getElementById('cback');if(bk)bk.onclick=()=>{toCoaches=1};
}
let toCoaches=0;

function route(){
  if(!D)return;const h=curH();if(h.startsWith('honors')){const sb=h.slice(7);nav('players-'+(!sb?'ac':sb==='st'?'sti':sb),1);return}
  const r=h.startsWith('c-')?'home':h.startsWith('p-')||h.startsWith('players')?'players':h.startsWith('s-')?'seasons':h.startsWith('media')?'media':(h.startsWith('honors')?'honors':['records','players','seasons','honors'].includes(h)?h:'home');
  document.querySelectorAll('.nav [data-r]').forEach(a=>{if(a.dataset.r===r){a.setAttribute('aria-current','page');const n=a.parentNode;n.scrollLeft+=a.getBoundingClientRect().left-n.getBoundingClientRect().left-(n.clientWidth-a.offsetWidth)/2}else a.removeAttribute('aria-current')});
  if(h.startsWith('p-'))player(bySlug[h.slice(2)]);else if(h.startsWith('c-'))coachPage(h.slice(2));else if(h.startsWith('s-'))season(parseInt(h.slice(2)));else if(h==='seasons')seasons();else if(h.startsWith('media'))mediaPage(h.slice(6));else if(h==='records')records();else if(h.startsWith('players')){const sb=h.slice(8);if(sb&&PGRP.some(g=>g.slice(1).some(x=>x[0]===sb))){state.hon=sb;state.q='';state.dec='all'}players()}else home();if(app.querySelector('.hg')){fitArch();if(document.fonts)document.fonts.ready.then(fitArch)}
  window.scrollTo(0,0);if(h==='home'&&toCoaches){const q=document.getElementById('coaches');if(q)window.scrollTo(0,q.getBoundingClientRect().top+scrollY-(document.querySelector('header')||{offsetHeight:0}).offsetHeight)}toCoaches=0;if(/^s-\d+-clips$/.test(h)){const j=()=>{const q=document.getElementById('sclip');if(q&&curH()===h)window.scrollTo(0,q.getBoundingClientRect().top+scrollY-(document.querySelector('header')||{offsetHeight:0}).offsetHeight)};j();setTimeout(j,350);setTimeout(j,1000)}
  const T='Naperville Central Boys Golf';const pl=h.startsWith('p-')?bySlug[h.slice(2)]:h.startsWith('c-')?(x=>x&&{name:'Coach '+x[0]})(PROG.coaches.find(c=>slug(c[0])===h.slice(2))):null;document.title=pl?pl.name+' · '+T:h.startsWith('s-')?parseInt(h.slice(2))+' Season · '+T:{records:'Record Book',players:'Players & Honors',seasons:'Seasons'}[h.startsWith('players')?'players':h]?{records:'Record Book',players:'Players & Honors',seasons:'Seasons'}[h.startsWith('players')?'players':h]+' · '+T:h.startsWith('media')?'Media · '+T:'Naperville Central Boys Golf · History & Records';
}

/* ---------- red page headers on list pages ---------- */

let ARCH=null,archLast=-1;
function archMoments(){
  const M=[],pn=n=>{const p=P.find(x=>x.name===n);return p?plink(p):esc(n)},sc=a=>a.map(([v,d])=>`${v} (${d===0?'E':d>0?'+'+d:String(d).replace('-','−')})`).join(' and '),
    tp=d=>d===0?'E':d>0?'+'+d:String(d).replace('-','−'),ln=(l,[v,d])=>`<span>${l} <b>${v}</b> (${tp(d)})</span>`;
  for(const [y,pl,t,ssn] of PROG.state){const best=pl==='3rd';M.push({y,ssn:ssn||'',h:best?'Third in the State':`${pl} Place at State`,b:best?`The Redhawks placed 3rd as a team at the IHSA State Tournament with a team total of ${t}, still the best team finish in program history. They also won the Sectional title that year, the first in program history.`:`The Redhawks qualified for the IHSA State Tournament as a team and finished ${pl}${ssn?` in the ${ssn.toLowerCase()} season`:''} with a team total of ${t}.`,big:pl,sub:'IHSA State Tournament · Team',lines:`<span>Team Total <b>${t}</b></span>`})}
  M.push({y:2002,h:'Sectional Champions',b:'The Redhawks won the IHSA Sectional title, the second in program history, then placed 5th as a team at State.',big:'1st',sub:'IHSA Sectional · Team',lines:'<span>Then <b>5th</b> at State</span>'});
  for(const [n,pl,y,s] of PROG.top10){const tot=s.reduce((a,x)=>[a[0]+x[0],a[1]+x[1]],[0,0]);M.push({y,ssn:y===1974?'Fall':'',n,h:`${pl} at State`,b:`${pn(n)} finished ${pl} individually at the IHSA State Tournament, shooting ${sc(s)}${s.length>1?` for a two-day total of ${tot[0]} (${tp(tot[1])})`:''}.`,big:pl,sub:'IHSA State Tournament',lines:s.map((x,k)=>ln('Round '+(k+1),x)).join('')+(s.length>1?ln('Two-Day Total',tot):'')})}
  for(const [n,tt,yr,s] of PROG.med){const ys=String(yr).split(' & ').map(Number);ys.forEach((y,i)=>{const sh=ys.length>1?[s[i]]:s;M.push({y,n,h:`${tt.join(' & ')} Champion`,b:`${pn(n)} won the individual IHSA ${tt.join(' and ')} title${tt.length>1?'s':''}${sh.length?` with ${sh.length>1?'rounds of ':'a '}${sc(sh)}`:''}.`,big:'1st',sub:'IHSA '+tt.join(' & '),lines:sh.length?sh.map((x,k)=>ln(sh.length>1?tt[k]||'Round '+(k+1):'Winning Score',x)).join(''):'<span>Winning score not on file</span>'})})}
  for(const a of D.A.filter(a=>a[3]==='Y')){const c=D.C.filter(r=>r[0]===a[0]&&r[1]===0&&D.names[r[2]]===a[1])[0];M.push({y:a[0],n:a[1],h:'DVC Player of the Year',b:`${pn(a[1])} was named DuPage Valley Conference Player of the Year${c&&c[7]?` after averaging ${(c[8]/c[7]).toFixed(2)} for 9 holes${c[11]?` and ${(c[12]/c[11]).toFixed(2)} for 18 holes`:''}`:''}.`,big:'POY',sub:'DuPage Valley Conference',lines:c&&c[7]?`<span>9-Hole Average <b>${(c[8]/c[7]).toFixed(2)}</b></span>${c[11]?`<span>18-Hole Average <b>${(c[12]/c[11]).toFixed(2)}</b></span>`:''}`:'<span>Player of the Year</span>'})}
  const at=e=>{e=String(e).split(' · ')[0];return /^vs\.? /i.test(e)?` against ${esc(e.replace(/^vs\.? /i,''))}`:` at the ${esc(e)}`};
  // team Regional / District titles
  for(const t of D.T.filter(t=>t[1]===0&&t[7]==='Regional'&&+t[12]>=1&&+t[12]<=3)){const y=t[0],pl=+t[12],ssn=/spring/i.test(t[2])?'Spring':/fall/i.test(t[2])?'Fall':'',nm=/District/i.test(t[2])?'District':'Regional';
    const sec=D.T.find(x=>x[0]===y&&x[1]===0&&x[7]==='Sectional'&&(!ssn||new RegExp(ssn,'i').test(x[2]))),sp=sec&&+sec[12],st=PROG.state.find(x=>x[0]===y&&(!ssn||x[3]===ssn)),tot=t[4]?` with a team total of ${t[4]}`:'',ws=sec&&sec[4]?` with a ${sec[4]}`:'';
    if(pl>1&&!sec)continue;const after=st?(pl===1&&sp?` and placed ${st[1]} at State`:`, then placed ${st[1]} at State`):'';
    const won=sp===1?`won the Sectional${ws}`:sp?`finished ${ord(sp)} at the Sectional${ws}`:'';
    const b=pl===1?`The Redhawks won the IHSA ${nm} title as a team${tot}${!sec?', which sent them straight to the State Tournament. There was no Sectional round yet':`, then ${won||'advanced to the Sectional'}${after}`}.`:`The Redhawks finished ${ord(pl)} as a team at the IHSA ${nm}${tot} and advanced to the Sectional, where they ${sp===1?`won the title${ws}`:sp?`finished ${ord(sp)}${ws}`:sec[4]?`shot a team total of ${sec[4]}`:'competed as a team'}${after}.`;
    M.push({y,ssn,h:pl===1?`Team ${nm} Champions`:`${ord(pl)} Place at the ${nm}`,b,big:ord(pl),sub:`IHSA ${nm} · Team`,lines:(t[4]?`<span>${nm} Total <b>${t[4]}</b></span>`:'')+(sec&&sec[4]?`<span>Sectional Total <b>${sec[4]}</b></span>`:'')||'<span>Team totals not on file</span>'})}
  // conference titles
  for(const y of CONF){const si=seasonInfo(y),dvc=DVCCH.includes(y),tt=DVCT.includes(y);M.push({y,h:dvc?'DVC Champions':'Conference Champions',b:`The Redhawks won the ${dvc?'DuPage Valley Conference':'conference'} title${si.crec?` with a ${si.crec} conference record${si.rec?` (${si.rec} in all duals)`:''}`:si.rec?` with a ${si.rec} dual record`:''}${tt?' and also won the DVC Tournament':''}.`,big:'1st',sub:dvc?'DuPage Valley Conference':'Conference',lines:(si.crec?`<span>Conference <b>${si.crec}</b></span>`:'')+(si.rec?`<span>Dual <b>${si.rec}</b></span>`:'')+(tt?'<span><b>DVC Tournament</b> Champions</span>':'')})}
  // individual DVC Tournament champions
  for(const a of D.A.filter(a=>a[8]==='1st')){const pid=D.names.indexOf(a[1]),r=D.R.filter(r=>r[0]===a[0]&&r[2]===pid&&/dvc|conference/i.test(r[3])&&r[5]).sort((x,y)=>x[5]-y[5])[0];M.push({y:a[0],n:a[1],h:'DVC Tournament Champion',b:`${pn(a[1])} won the individual DuPage Valley Conference Tournament title${r?` with a ${r[5]}${r[6]?` (${tp(r[5]-r[6])})`:''}`:''}.`,big:'1st',sub:'DVC Tournament',lines:r?`<span>Winning Score <b>${r[5]}</b>${r[6]?` (${tp(r[5]-r[6])})`:''}</span>`:'<span>Conference Medalist</span>'})}
  // Hall of Fame
  for(const [n,h] of Object.entries(HOF))M.push({y:h.y,n,noS:1,hof:h,h:'Hall of Fame Induction',b:`${pn(n)} was inducted into the Naperville Central Athletic Hall of Fame${h.sp?` for ${h.sp.toLowerCase()}`:''}${h.cl?`, ${h.cl} graduate`:''}.`.replace(', 1975 graduate',' (Class of 1975)').replace(', 1996 graduate',' (Class of 1996)'),lines:''});
  for(const [n,y] of Object.entries(HOFC))M.push({y,n,coach:1,noS:1,hof:{y},h:'Hall of Fame Induction',b:`Head Coach ${cLink(n)} was inducted into the Naperville Central Athletic Hall of Fame.`,lines:''});
  // program records
  for(const [c,lab] of [['r9','Low 9-Hole Score'],['r18','Low 18-Hole Score'],['s9','Season 9-Hole Average'],['s18','Season 18-Hole Average'],['c9','Career 9-Hole Average'],['c18','Career 18-Hole Average'],['t9','Team Low 9-Hole Score'],['t18','Team Low 18-Hole Score'],['ta9','Team Season 9-Hole Average']]){const o=list(c,0,'all')[0];if(!o)continue;const ys=String(o.yr),y=+ys.slice(-4),who=o.team?'The Redhawks':pn(o.p.name),d=o.tp!=null&&!isNaN(o.tp)?` (${Math.abs(o.tp)<0.005?'E':(o.tp>0?'+':'−')+Math.abs(o.tp).toFixed(o.d||0)})`:'';const dm=o.team&&!/Average/.test(lab)?D.T.find(t=>t[1]===0&&t[0]===y&&t[4]===+o.val&&t[8]&&evLabel(t[0],t[2])===o.ev):null,by=dm?Math.abs(dm[8]-dm[4]):0,res=!dm?'':+dm[10]?` Even so, they lost the match ${by===1?'by a single stroke, ':''}${dm[8]}–${dm[4]}.`:+dm[9]?` They won the match, ${dm[4]}–${dm[8]}.`:+dm[11]?` The match ended in a ${dm[4]}–${dm[8]} tie.`:'';M.push({y,yl:ys,n:o.team?null:o.p.name,h:"Program Record",b:`${who} set the program record for ${lab.toLowerCase()} with a ${o.val}${d}${o.ev?at(o.ev):''}${!o.team&&o.n?` over ${o.n} rounds`:''}.`.replace('with a ','with '+(/Average/.test(lab)?'an average of ':'a ')).replace('with an average of a ','with an average of ')+res,big:String(o.val),sub:lab,lines:`<span>Program Record${d?` · To Par <b>${d.replace(/[()\s]/g,'')}</b>`:''}</span>`})}
  // first sub-70 round for each golfer
  const r18=list('r18',0,'all')[0];for(const p of P.filter(p=>p.sub70.length)){const r=[...p.sub70].sort((a,b)=>a[0]-b[0]||a[5]-b[5])[0],d=r[6]!=null?r[5]-r[6]:null;if(r18&&r18.p&&r18.p.name===p.name&&+r18.val===r[5]&&String(r18.yr)===String(r[0]))continue;M.push({y:r[0],n:p.name,h:'Sub-70 Round',b:`${pn(p.name)} shot ${r[5]}${d!=null?` (${tp(d)})`:''}${at(evName(r[3],r[4],r[0]))}, joining the program’s Sub-70 Club.`,big:String(r[5]),sub:'18-Hole Round',lines:`<span>${d!=null?`To Par <b>${tp(d)}</b> · `:''}${esc(evName(r[3],r[4],r[0]))}</span>`})}
  // milestones
  M.push({y:1956,h:'The First Season',b:'The program’s first varsity boys golf season, under head coach Donald Miller.',logo:1,sub:'Program Founded',lines:'<span>Head Coach <b>Donald Miller</b></span>'});
  M.push({y:FIRSTST.y,n:FIRSTST.n,h:'First State Qualifier',b:`${pn(FIRSTST.n)} shot 77 at the IHSA District to become the first golfer in program history to qualify for the State Tournament.`,big:'1st',sub:'State Qualifier in Program History',lines:'<span>IHSA District <b>77</b></span>'});
  M.push({y:1974,ssn:'Fall',h:'Golf Moves to the Fall',b:'The IHSA moved boys golf from spring to fall, so the Redhawks played two full seasons in 1974. They qualified for State in both, placing 12th in the spring and 3rd in the fall, still the program’s best finish.',big:'2',sub:'Seasons in One Year',lines:'<span>Spring <b>12th</b> at State</span><span>Fall <b>3rd</b> at State</span>'});
  /* a stat line whose numbers are already in the sentence is left out, so nothing is said twice */
  const plain=h=>h.replace(/<[^>]+>/g,'').replace(/−/g,'-');
  for(const m of M){if(!m.lines)continue;const bt=plain(m.b);
    m.lines=(m.lines.match(/<span>.*?<\/span>/g)||[]).filter(sp=>{const bs=[...sp.matchAll(/<b>(.*?)<\/b>/g)].map(x=>plain(x[1]));return !bs.length||!bs.every(v=>bt.includes(v))}).join('')}
  return M;
}
/* 13 Trips to State: point at (or slide a finger along) the golf balls to see the year */
function tripPop(){const tl=document.querySelector('.tl');if(!tl||tl.dataset.on)return;tl.dataset.on=1;const pop=tl.querySelector('.tlpop'),dots=[...tl.querySelectorAll('.dot')];let cur=null;
  const show=d=>{if(d===cur)return;if(cur)cur.classList.remove('on');cur=d;pop.hidden=!d;if(!d)return;d.classList.add('on');pop.href=d.getAttribute('href');pop.innerHTML=`<b>${d.dataset.y}</b><span>${d.dataset.p}</span>`;const w=tl.clientWidth,x=d.offsetLeft+d.offsetWidth/2,h=pop.offsetWidth/2,c=Math.max(h-14,Math.min(w-h+14,x));pop.style.left=c+'px';pop.style.setProperty('--ax',(x-c+h)+'px')};
  tl.hidePop=()=>show(null);
  pop.addEventListener('mousedown',e=>e.preventDefault());
  const near=(e,m)=>{let b=null,bd=m;const L=tl.getBoundingClientRect().left;for(const d of dots){const q=Math.abs(e.clientX-L-(d.offsetLeft+d.offsetWidth/2));if(q<bd){bd=q;b=d}}return b};
  const line=e=>{const t=tl.getBoundingClientRect();return e.clientY>t.bottom-30&&e.clientY<t.bottom+24};
  const mv=e=>{if(pop.contains(e.target))return;const t=e.pointerType==='touch';if(t&&!line(e)&&!cur)return;show(line(e)||t?near(e,t?40:22):null);tl.style.cursor=cur?'pointer':''};
  tl.addEventListener('pointermove',mv);tl.addEventListener('pointerdown',e=>{tl.dataset.t=e.pointerType;mv(e)});
  tl.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')show(null)});
  tl.addEventListener('click',e=>{if(pop.contains(e.target))return;if(e.detail===0)return;e.preventDefault();if(tl.dataset.t!=='touch'&&cur&&line(e))nav(cur.getAttribute('href'))});
  dots.forEach(d=>{d.addEventListener('focus',()=>{if(d.matches(':focus-visible'))show(d)});d.addEventListener('blur',()=>{if(cur===d)show(null)})})}
document.addEventListener('pointerdown',e=>{const t=document.querySelector('.tl');if(t&&t.hidePop&&!t.contains(e.target))t.hidePop()});
/* phones: keep these headings on one line */
function fitArch(){document.querySelectorAll('#arch .aplain .rval').forEach(v=>{v.style.removeProperty('font-size');v.style.whiteSpace='nowrap';const w=v.closest('.wrap');if(!w)return;let f=parseFloat(getComputedStyle(v).fontSize);const rg=document.createRange();rg.selectNodeContents(v);const lim=()=>Math.min(w.getBoundingClientRect().right,v.parentElement.getBoundingClientRect().right)+1;while(f>32&&rg.getBoundingClientRect().right>lim()){f-=2;v.style.setProperty('font-size',f+'px','important')}});document.querySelectorAll('.atitle').forEach(t=>{t.style.removeProperty('font-size');if(innerWidth>800)return;const r=document.createRange();r.selectNodeContents(t);const w=r.getBoundingClientRect().width,f=parseFloat(getComputedStyle(t).fontSize);if(w>t.clientWidth)t.style.setProperty('font-size',Math.floor(f*t.clientWidth/w*10)/10-.3+'px','important')})}
addEventListener('resize',fitArch);
function renderArch(el){if(!ARCH)ARCH=archMoments();let i;do{i=Math.floor(Math.random()*ARCH.length)}while(ARCH.length>1&&i===archLast);archLast=i;const m=ARCH[i];const cl=(D.CL||[]).find(c=>c[0]===m.y);
  const yl=m.yl||((m.ssn?m.ssn+' ':'')+m.y),hof=m.hof||(m.n&&HOF[m.n]),pg=m.coach?'<a href="#players-hof">See the Hall of Fame</a>':m.n?`<a href="#p-${slug(m.n)}">${esc(m.n)}’s Player Page</a>`:`<a href="#s-${m.y}">See the ${m.y} Season</a>`;
  const ty=String(m.yl?'':m.y),pf=m.y===1974?(m.ssn==='Spring'?'1974':'1974-fall'):String(m.y),cap=`${yl} Team Photo`,one=!!m.n,who=(m.coach?'Coach ':'')+m.n,hk=one?slug(m.n):'',hasP=!one&&!hof&&TEAMPICS.includes(+m.y);
  const big=String(m.big||''),badge=(one||!hof)&&big&&big!==String(m.y)?`<span class="abadge${big.length>3?' sm':''}"><b>${esc(big)}</b></span>`:'';
  const side=one?`<div class="aprint one"><a class="aphoto" href="${m.coach?'#c-'+hk:'#p-'+hk}" aria-label="${m.coach?`See Coach ${esc(m.n)}’s page`:`See ${esc(m.n)}’s page`}">${(D.HS||{})[hk]||m.coach?`<img src="assets/heads/${hk}.jpg" alt="${esc(who)}">`:headBlank(1)}<i>${esc(who)}</i></a>${badge}${hof?`<span class="ahof">${hofMedal}</span>`:''}</div>`:hasP?`<div class="aprint"><button type="button" class="aphoto" aria-label="View the ${esc(yl)} team photo"><img src="assets/team/${pf}.jpg" alt="${esc(yl)} Naperville Central boys golf team photo"><i>${esc(cap)}</i></button>${badge}</div>`:`<div class="aplain">${hof?`<div class="hbigm">${hofMedal}</div>`:m.logo?`<img class="alogo" src="assets/logo.png" alt="Redhawks Golf logo"><p>${esc(m.sub)}</p>`:`<div class="rval">${esc(big)}</div><p>${esc(m.sub)}</p>`}</div>`;
  el.innerHTML=`<section class="rhero arc"><span class="aghost" aria-hidden="true">${m.y}</span><div class="wrap"><div class="ahead"><p class="atitle">From the Archive</p><button type="button" id="archNext">Tee Up Another ↻</button></div><div class="abody"><p class="ary">${m.noS?esc(yl):`<a href="#s-${m.y}">${esc(yl)}</a>`}</p><h2>${m.hof&&m.noS?`<a href="#players-hof">${m.h}</a>`:m.h}</h2><p class="mtx">${m.b}</p>${m.lines?`<p class="arl">${m.lines}</p>`:''}</div>${side}</div></section>`;
  fitArch();if(document.fonts)document.fonts.ready.then(fitArch);el.querySelector('#archNext').onclick=()=>{renderArch(el);el.querySelector('#archNext').focus({preventScroll:true});if(innerWidth<=800)window.scrollTo({top:el.getBoundingClientRect().top+scrollY-(document.querySelector('header')||{offsetHeight:0}).offsetHeight,behavior:'smooth'})};const ph=el.querySelector('button.aphoto');if(ph)ph.onclick=()=>openPhoto({f:pf,lab:m.y===1974?m.ssn:'',sy:m.y===1974?(m.ssn==='Spring'?'1973–1974':'1974–1975'):(+m.y<1974?(m.y-1)+'–'+m.y:m.y+'–'+(+m.y+1))},m.y)}

function picsFor(y){return PNOTE[y]||[{f:String(y),lab:'',sy:+y<1974?(y-1)+'–'+y:y+'–'+(+y+1)}]}
function openPhoto(p,y){const d=document.createElement('div');d.className='lbox';d.setAttribute('role','dialog');d.setAttribute('aria-label',y+' team photo');const ph=(D.PH||{})[p.f],pl=n=>{const q=bySlug[slug(n.replace(/^Coach /,''))];return q&&!/^Coach /.test(n)?`<a href="#p-${q.slug}">${esc(n)}</a>`:esc(n)};d.innerHTML=`<img src="assets/team/${p.f}.jpg" alt="${y} Naperville Central boys golf ${p.lab?p.lab.toLowerCase()+' ':''}team photo">${ph&&ph.rows?`<div class="lrows">${ph.rows.map(([r,ns])=>`<div><b>${esc(r)}</b> ${ns.map(pl).join(', ')}</div>`).join('')}${ph.note?`<div class="lnote">${esc(ph.note)}</div>`:''}</div>`:''}<p>${y} ${p.lab?p.lab+' ':''}Team Photo${y>=2026?'':` · From the ${p.sy} Naperville Central Yearbook`} · Tap or click anywhere to close</p>`;const close=()=>{d.remove();removeEventListener('keydown',k)};const k=e=>{if(e.key==='Escape')close()};d.onclick=close;addEventListener('keydown',k);document.body.append(d)}
const PNOTE={1974:[{f:'1974',lab:'Spring',sy:'1973–1974'},{f:'1974-fall',lab:'Fall',sy:'1974–1975'}]};
const NOPHOTO={1971:'Team Photo Not Pictured in Yearbook',1972:'Team Photo Not Pictured in Yearbook',1990:'Team Photo Coming Soon'};
/* stand-in headshot: golfer outline for anyone without a photo */
function headBlank(q){return `<svg viewBox="0 0 240 300" ${q?'aria-hidden="true"':'role="img" aria-label="Golfer outline"'}><rect width="240" height="300" fill="#e6e6e1"/><path d="M0 214q60-30 120-20t120-16v122H0z" fill="#c3c8bc"/><path d="M204 232V92" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M204 94l-34 14 34 15z" fill="#C8102E"/><path d="M22 300q2-70 62-82l18-8h36l18 8q60 12 62 82z" fill="#474b43"/><path d="M98 186h44v30q-22 24-44 0z" fill="#6d7268"/><path d="M96 208l24 26-19 16-17-34zM144 208l-24 26 19 16 17-34z" fill="#5d6258"/><ellipse cx="120" cy="150" rx="42" ry="52" fill="#80867a"/><path d="M74 138q-2-54 46-54t46 54q-46-12-92 0z" fill="#2a2d27"/><path d="M76 128q44-14 90 2 26 6 24 14-60-12-114-4z" fill="#1c1e1a"/></svg>`}
/* blank team photo: golfer outlines on a green */
function golfBlank(){
  const g=(x,y,k,c,f)=>`<g transform="translate(${x} ${y}) scale(${f?-k:k} ${k})"><path d="M27-62 41 0q1 4 9 3" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><g fill="${c}"><path d="M-17-76h34l-3 76H3L0-50-3 0h-11z"/><path d="M-13-134h26q13 2 15 15l5 40q1 8-5 9-6 0-7-7l-4-27v34h-34v-34l-4 27q-1 7-7 7-6-1-5-9l5-40q2-13 15-15z"/><rect x="-5" y="-142" width="10" height="11"/><ellipse cy="-153" rx="13" ry="15"/><path d="M-14-156q0-15 14-15t14 13l13 3q2 4-3 4l-38-1z"/></g></g>`;
  return `<svg class="nopp" viewBox="0 0 640 360" role="img" aria-label="Outlines of a golf team standing on a green"><rect width="640" height="360" fill="#e6e6e1"/><circle cx="92" cy="70" r="30" fill="#f6f6f2"/><path d="M0 190q60-46 130-24t140-18 150 16 220-30v226H0z" fill="#cfd1c9"/><g fill="#b3b7ac"><circle cx="30" cy="176" r="26"/><circle cx="62" cy="184" r="20"/><circle cx="612" cy="158" r="28"/><circle cx="580" cy="172" r="20"/></g><path d="M0 226q150-40 330-26t310-14v174H0z" fill="#b9beb1"/><path d="M0 284q160-30 330-24t310-10v110H0z" fill="#a3aa9a"/><ellipse cx="74" cy="262" rx="50" ry="10" fill="#ece8dc"/>
<path d="M566 286V96" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M568 98l58 20-58 22z" fill="#C8102E"/><ellipse cx="566" cy="288" rx="13" ry="4" fill="#2a2d27"/>
${[150,232,314,396,478].map((x,i)=>g(x,290,1.12,'#6d7268',i<2)).join('')}${[190,273,355,437].map((x,i)=>g(x,334,1.12,'#474b43',i<2)).join('')}
<path d="M57 322h18l-6 5-1 23h-4l-1-23z" fill="#C8102E"/><circle cx="66" cy="311" r="12" fill="#fff" stroke="#8b9083"/><g fill="#c3c6bd"><circle cx="62" cy="308" r="1.6"/><circle cx="68" cy="306" r="1.6"/><circle cx="66" cy="312" r="1.6"/><circle cx="72" cy="311" r="1.6"/><circle cx="60" cy="314" r="1.6"/><circle cx="69" cy="317" r="1.6"/></g></svg>`}
const TEAMPICS=[1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026];
function decorate(){
  const ar=app.querySelector('#arch');if(ar&&!ar.firstChild)renderArch(ar);
  const h1=app.querySelector('h1.pt');if(h1&&!h1.closest('.phead')){const sub=h1.nextElementSibling&&h1.nextElementSibling.matches('p.sub')?h1.nextElementSibling:null;const sec=document.createElement('section');sec.className='band phead';const w=document.createElement('div');w.className='wrap';w.append(h1);if(sub)w.append(sub);sec.append(w);app.prepend(sec)}
}
new MutationObserver(()=>decorate()).observe(app,{childList:true});
window.addEventListener('popstate',route);window.addEventListener('hashchange',()=>{const x=location.hash.slice(1);if(x&&RT.test(x))nav(x,1)});
{const tb=document.createElement('button');tb.type='button';tb.className='totop';tb.setAttribute('aria-label','Back to top');tb.innerHTML='<svg class="tutee" width="16" height="34" viewBox="0 0 24 58" aria-hidden="true"><g transform="translate(24 0) rotate(90)" fill="#C8102E"><path d="M1 12 L9 9.6 H36 C43 9.6 46 7.5 49 2.6 Q50 1 52 1 H54.5 Q57 1 57 3.5 V20.5 Q57 23 54.5 23 H52 Q50 23 49 21.4 C46 16.5 43 14.4 36 14.4 H9 Z"/></g></svg>';tb.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});document.body.appendChild(tb);window.addEventListener('scroll',()=>tb.classList.toggle('show',window.scrollY>700),{passive:true})}
fetch('data.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(j=>{D=j;LAST=Math.max(2026,...D.C.map(r=>+r[0]));build();window.__site={P,bySlug,PROG,PGRP,slug,HOF,D};route()}).catch(e=>{app.innerHTML=`<p class="band">The record book couldn't load (${esc(e.message)}). Reload the page to try again.</p>`});
}


(function(){const st=t=>{const v=t.closest('.clv'),k=Math.round(t.scrollLeft/t.clientWidth),n=t.children.length,c=v.querySelector('.clc b');if(!c)return;c.textContent=k+1;v.querySelector('.clp').disabled=k<=0;v.querySelector('.cln').disabled=k>=n-1;v.querySelectorAll('.clth button').forEach((b,i)=>b.classList.toggle('on',i===k))};
const go=(v,k)=>{const t=v.querySelector('.clt');t.scrollTo({left:k*t.clientWidth,behavior:'smooth'})};
document.addEventListener('click',e=>{const b=e.target.closest('.clb,.clth button');if(!b)return;const v=b.closest('.clv'),t=v.querySelector('.clt'),k=Math.round(t.scrollLeft/t.clientWidth);if(b.classList.contains('clp'))go(v,k-1);else if(b.classList.contains('cln'))go(v,k+1);else go(v,[...b.parentNode.children].indexOf(b))});
document.addEventListener('scroll',e=>{if(e.target.classList&&e.target.classList.contains('clt'))st(e.target)},true)})();
