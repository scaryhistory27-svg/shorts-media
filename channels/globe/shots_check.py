import json,re,sys,os
EP=sys.argv[1] if len(sys.argv)>1 else 'ep001'
t=json.load(open(EP+'/build/timeline.json'))['segs'];js=open(next(EP+f for f in('/shots.js','/scenes3.js','/scenes2.js') if os.path.exists(EP+f) and 'window.SHOTS' in open(EP+f).read())).read();js=js[js.index('window.SHOTS'):];o=[];g=[]
for s in t:
    m=re.search(r'^'+s['scene']+r':\[(.*)\],?\};?$|^'+s['scene']+r':\[(.*)\],$',js,re.M)
    c=[int(a) for a in re.findall(r"\[(\d+),'",m.group(0))] if m else [0]
    a=[s['s'] if i==0 else s['words'][i]['s']-.05 for i in c]+[s['e']]
    for i in range(len(c)):g.append((round(a[i+1]-a[i],2),s['scene'],i));o.append(round(a[i]+(a[i+1]-a[i])*.6,2))
import statistics as st
print(','.join(map(str,o)));print('shots',len(g),'median',st.median(x[0] for x in g),'min',sorted(g)[:8],'max',sorted(g)[-6:],file=sys.stderr)
