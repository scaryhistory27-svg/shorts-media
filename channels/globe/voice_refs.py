"""Makes the own character voices (synthetic Kokoro blends, nobody's real voice) used as references by voice_act.py -> /tmp/voice_refs/<who>.wav"""
import os,sys,numpy as np,soundfile as sf
O='/tmp/voice_refs';os.makedirs(O,exist_ok=True);sys.argv=['x','/tmp/_vr']
import voice_local as v
T="Oh, I never thought I would see this! Look at it. Look how beautiful it is... But tell me, is it really safe? I don't know. I just don't know!"
for w,(b,semi) in v.WHO.items():
    p=f'{O}/{w}.wav'
    if w=='narrator' or os.path.exists(p):continue
    a,_=v.k.create(T,voice=v.style(b),speed=1.0,lang='en-us');e=(1,0,1.5,0,0,None);sf.write(p,v.act(a,e,semi,w),24000);print(w)
