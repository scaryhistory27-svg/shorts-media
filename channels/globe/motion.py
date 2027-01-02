# shots.py ep [picture,...]: motion strips (8 frames, every 3rd) of every shot, cut from the final mp4
import json,re,sys,subprocess,os
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor
ep=sys.argv[1];only=sys.argv[2].split(',') if len(sys.argv)>2 else None
O=ep+'/build/motion';os.makedirs(O,exist_ok=True)
j=json.load(open(ep+'/build/timeline.json'));src=open(ep+'/scenes3.js').read().split('SHOTS')[-1];L=[]
for s in j['segs']:
    m=re.search(r'\n'+s['scene']+r':(\[.*\])',src)
    if not m:continue
    q=re.findall(r"\[(\d+),'(\w+)'",m.group(1));st=[s['s'] if int(a)==0 else s['words'][min(int(a),len(s['words'])-1)]['s']-.05 for a,_ in q]+[s['e']]
    L+=[(p,st[i]+.05,st[i+1]) for i,(a,p) in enumerate(q) if not only or p in only]
def go(a):
    i,(p,t,e)=a;f=int(t*30)+1
    subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{f/30:.4f}','-i',ep+'/out/final.mp4','-vf',"select='not(mod(n,3))',scale=200:-1,tile=8x1",'-frames:v','1',f'{O}/{i}.png'])
with ThreadPoolExecutor(4) as x:list(x.map(go,enumerate(L)))
for g in range(0,len(L),10):
    b=L[g:g+10];im=Image.new('RGB',(3200,356*((len(b)+1)//2)))
    for k,(p,t,e) in enumerate(b):
        a=Image.open(f'{O}/{g+k}.png');ImageDraw.Draw(a).text((6,6),f'{p} {t:.1f} ({e-t:.1f}s)',fill='yellow',stroke_width=2,stroke_fill='black',font_size=22);im.paste(a,((k%2)*1600,k//2*356))
    im.save(f'{O}/p{g//10}.jpg',quality=86);print(f'{O}/p{g//10}.jpg')
