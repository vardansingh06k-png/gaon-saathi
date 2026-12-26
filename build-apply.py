# data/apply/ और data/kaise/ बनाना: python3 -I build-apply.py S.csv w
# S.csv: huggingface.co/datasets/siva0072/indian-government-schemes-2025 (myScheme का डेटा, CC BY 4.0)
import csv,collections,re,json,html,os,sys
from urllib.parse import urlparse
csv.field_size_limit(10**9)
r=list(csv.DictReader(open(sys.argv[1],encoding='utf-8-sig')))
U=re.compile(r'(?:https?://|www\.)[^\s"\'<>\)\]”“’,]+',re.I);F=re.compile(r'\.(pdf|docx?|xlsx?|jpe?g|png|zip)($|\?|#)|ViewDoc|/uploads?/|library_file',re.I)
BAD=re.compile(r'google\.com|tally\.so|^\d+\.|dummy|careerguide|govtschemes|amazonaws|incontact|scholarship-gov|cmaay|salesforce|doi\.uk\.org|localhost|apphost|youtube|bit\.ly|facebook|wikipedia',re.I)
CDN=re.compile(r's3waas|^uk\.gov\.in$|cdn',re.I)
allh=collections.Counter()
for x in r:
  for u in U.findall((x['application_process']or'')+' '+x['apply_url']):allh[urlparse(u if u[:4].lower()=='http' else 'http://'+u).netloc.lower()]+=1
P=[(r'saral',"https://saralharyana.gov.in/",'Haryana'),(r'i-?khedut',"https://ikhedut.gujarat.gov.in/",'Gujarat'),(r'investor facilitation',"https://ifp.gujarat.gov.in/",'Gujarat'),(r'national scholarships? portal|\bNSP\b',"https://scholarships.gov.in/",''),(r'suneethi',"https://suneethi.sjd.kerala.gov.in/",'Kerala'),(r'digital gujarat',"https://www.digitalgujarat.gov.in/",'Gujarat'),(r'samaj ?kalyan portal',"https://esamajkalyan.gujarat.gov.in/",'Gujarat'),(r'shilpa ?sathi|silpa ?sathi',"https://silpasathi.wb.gov.in/",'West'),(r'seva sindhu',"https://sevasindhu.karnataka.gov.in/",'Karnataka'),(r'chhattisgarh labour department',"https://cglabour.nic.in/",'Chhattisgarh'),(r'servicesplus',"https://serviceonline.gov.in/",''),(r'kutir portal',"https://e-kutir.gujarat.gov.in/",'Gujarat'),(r'\bSSO\b|rajsso',"https://sso.rajasthan.gov.in/",'Rajasthan'),(r'kalyan portal',"https://ekalyan.cgg.gov.in/",'Jharkhand'),(r'dbocwwb',"https://dbocwwb.delhi.gov.in/",'Delhi'),(r'apuni sarkar',"https://eservices.uk.gov.in/",'Uttarakhand'),(r'umang',"https://web.umang.gov.in/",''),(r'maha ?dbt',"https://mahadbt.maharashtra.gov.in/",'Maharashtra'),(r'dbt portal',"https://dbtagriculture.bihar.gov.in/",'Bihar'),(r'mptaas',"https://www.tribal.mp.gov.in/MPTAAS",'Madhya'),(r'startup india',"https://www.startupindia.gov.in/",'')]
def ab(u):
  u=u.strip().rstrip('.;:_*/ ')+('/' if u.rstrip('.;:_* ').endswith('/') else '')
  return u if u[:4].lower()=='http' else 'http://'+u
def ok(u):
  h=urlparse(u).netloc.lower().rstrip('.');return re.match(r'^[a-z0-9.\-:]+\.[a-z0-9\-]{2,}(:\d+)?$',h) and not BAD.search(h)
def txt(s,m=1100):
  s=html.unescape(html.unescape(s));s=re.sub(r'(?i)<br\s*/?>|</(p|li|tr|div|h\d)>','\n',s);s=re.sub(r'<[^>]+>',' ',s);s=re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',s)
  s=re.sub(r'\*{2,}|_{2,}|`','',s);s=re.sub(r'[\u2028\u2029\u200b\ufeff]','',s);s=re.sub(r'\[(Online|Offline)[^\]]*\]\s*',r'\n\1:\n',s,flags=re.I)
  s=re.sub(r'(?<=[a-z.)])\s*(?=(?:Step|STEP)[\s\-:]*\d+)','\n',s)
  L=[re.sub(r'[ \t\u00a0]+',' ',re.sub(r'^[\s>#]+','',l)).strip() for l in s.split('\n')];L=[l for l in L if l and not re.match(r'^[•\-*|:\s]+$',l)]
  if len([l for l in L if re.match(r'(On|Off)line:$',l,re.I)])==1:L=[l for l in L if not re.match(r'(On|Off)line:$',l,re.I)]
  s='\n'.join(L)
  if len(s)>m:s=s[:max(s.rfind(' ',0,m),s.rfind('\n',0,m))].rstrip()+' …'
  return s
out=collections.defaultdict(dict);how=collections.Counter();uc=collections.Counter();ex=collections.defaultdict(list)
for x in r:
  if not re.match(r'^[\w\-.]+$',x['slug']):continue
  p=x['application_process'] or '';p='' if p.strip()=='null' else p
  low=p.lower();on='[online' in low;i=low.find('[online');seg=p[i:] if on else p
  if on and low.find('[offline',i)>0:seg=p[i:low.find('[offline',i)]
  us=[ab(u) for u in U.findall(seg)];us=[u for u in us if ok(u)];a=x['apply_url'].strip();a=ab(a) if a[:4].lower()=='http' else ''
  a=a if a and ok(a) else ''
  o={};k=''
  if on:
    pg=[u for u in us if not F.search(u)]
    m=next((v for q,v,st in P if x['state'].startswith(st) and re.search(q,seg,re.I)),None)
    if pg:o['a']=pg[0];k='1 url in steps'
    elif m:o['a']=m;k='2 named portal'
    elif a and not F.search(a):o['a']=a;k='3 official page'
    elif a and not CDN.search(urlparse(a).netloc):o['a']=urlparse(a).scheme+'://'+urlparse(a).netloc+'/';k='4 dept home'
    else:k='5 online, no link'
  else:k='offline with link' if a else 'offline no link'
  if 'a' in o:
    u=urlparse(o['a'])
    if re.search(r'track|status|contact|awardlibrary|/forms?$',o['a'],re.I) or '%27' in o['a']:o['a']=u.scheme+'://'+u.netloc+'/'
  if a and a!=o.get('a'):o['f']=a
  t=txt(p)
  if t:o['t']=t
  how[k]+=1;ex[k].append((x['slug'],o.get('a')))
  if 'a' in o:uc[o['a']]+=1
  out[x['state']][x['slug']]=o
print(how,len(uc));print([ (v,allh[urlparse(v).netloc]) for q,v,s in P])
print(uc.most_common(60))
if len(sys.argv)>2:
  D='data/';tot=[0,0]
  for sub in('apply','kaise'):os.makedirs(D+sub,exist_ok=True)
  for s,v in out.items():
    f=re.sub('[^a-z]+','-',s.lower())+'.js'
    A={k:[o.get('a',''),o.get('f','')] if o.get('f') else [o.get('a','')] for k,o in v.items() if o.get('a') or o.get('f')};K={k:o['t'] for k,o in v.items() if o.get('t')}
    for n,(sub,fn,d) in enumerate((('apply','GS_APPLY',A),('kaise','GS_KAISE',K))):
      j=fn+'('+json.dumps(d,ensure_ascii=False,separators=(',',':'))+');\n';open(D+sub+'/'+f,'w').write(j);tot[n]+=len(j.encode())
  print(tot)
