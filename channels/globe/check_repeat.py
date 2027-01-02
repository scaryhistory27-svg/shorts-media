"""python3 channels/globe/check_repeat.py <epNNN>   Exit 1 if the story repeats an earlier one.
Compares episode.json + globe.json with EVERY other epNNN folder and with log.json. Needs episode.json "event" = {name, place, year, kind, key_object, also:[other names]}."""
import json,sys,re,glob,os,difflib
R=os.path.dirname(os.path.abspath(__file__));me=sys.argv[1].rstrip('/').split('/')[-1];bad=[];warn=[]
n=lambda s:re.sub(r'[^a-z0-9 ]','',(s or '').lower().replace('#shorts','')).strip()
W=lambda s:{w for w in n(s).split() if len(w)>3 and w not in {'this','that','your','with','from','great','year','have','been','plague','flood','fire','disaster'}}
def load(e):
    d=json.load(open(f'{R}/{e}/episode.json'));g=f'{R}/{e}/globe.json';L=[l['text'] for l in d['lines']]
    return dict(ev=d.get('event') or {},title=(d.get('youtube') or {}).get('title',''),search=next((l for l in L if 'search' in l.lower()),''),lines=[n(l) for l in L if len(l)>24],
      cities={n(l['text']) for l in d['lines'] if l['scene']=='city'},story=' '.join(L),comment=(d.get('youtube') or {}).get('first_comment',''))
A=load(me);ev=A['ev']
for k in('name','place','year','kind','key_object'):
    if not ev.get(k):bad.append(f'episode.json event.{k} is missing')
names=[ev.get('name','')]+ev.get('also',[]);done=[]
eps=sorted(os.path.basename(os.path.dirname(p)) for p in glob.glob(R+'/ep[0-9][0-9][0-9]/episode.json'));prev=[e for e in eps if e!=me]
GEN={'where will you be born this time','so where will you be born next','subscribe to find out'}
for e in prev:
    B=load(e);b=B['ev'];bn=[b.get('name','')]+b.get('also',[]);done.append(f"{e}: {b.get('name')} ({b.get('place')}, {b.get('year')})")
    if any(x and y and (n(x)==n(y) or len(W(x)&W(y))>=2) for x in names for y in bn):bad.append(f'{e}: same event ({b.get("name")})')
    if ev.get('place') and n(ev['place'])==n(b.get('place')):bad.append(f'{e}: same place ({b.get("place")})')
    if difflib.SequenceMatcher(None,n(A['title']),n(B['title'])).ratio()>.8:bad.append(f'{e}: title too close: {B["title"]}')
    if n(A['comment']) and n(A['comment'])==n(B['comment']):bad.append(f'{e}: same first comment')
    for l in A['lines']:
        if l not in GEN and any(difflib.SequenceMatcher(None,l,m).ratio()>.85 for m in B['lines'] if m not in GEN):bad.append(f'{e}: same line: "{l}"')
    if A['cities']&B['cities']:bad.append(f'{e}: same opening city: {A["cities"]&B["cities"]}')
    if ev.get('key_object') and n(ev['key_object'])==n(b.get('key_object')):bad.append(f'{e}: same key object')
for e in prev[-3:]:
    if ev.get('kind') and n(ev['kind'])==n(load(e)['ev'].get('kind')):bad.append(f'{e}: same kind of event within the last 3 videos ({ev["kind"]})')
print('ALREADY MADE, never again:');[print('  ',d) for d in done]
print('FAIL\n  '+'\n  '.join(dict.fromkeys(bad)) if bad else 'PASS: new story');sys.exit(bool(bad))
