"""/opt/cb/bin/python voice_mix.py <ep_dir>   build/act/NN.wav -> voice/v.mp3 + turns.json, brought to the delivery of videos 1-4:
the low slow voice comes from the model itself (voices/narrator_low.wav), here only a tiny slowdown and clear highs."""
import json,sys,os,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample
E=sys.argv[1];EP=json.load(open(E+'/episode.json'));L=EP['lines'];MY=bool(EP.get('mystic'));V=EP.get('voice_rough',{});RATE=3.4;o=[];T=[];n=0;os.makedirs(E+'/voice',exist_ok=True)
def speech(x,w=480):
    r=np.array([np.sqrt((x[i:i+w]**2).mean()) for i in range(0,len(x)-w,w)]);return float((r>.06*r.max()).sum()*w/24000) if len(r) else 0
for i,l in enumerate(L):
    x,_=sf.read(f'{E}/build/act/{i:02d}.wav');who=l.get('who','narrator');sp=speech(x);k=len((l.get('say') or l['text']).split())/max(.2,sp)
    f=float(np.clip(RATE/k,.94,1)) if who=='narrator' else 1   # only a small tape-like slowdown (voice gets a touch lower); NO stretching, pitch tricks or echo: they sounded like a robot (owner 2027-01-02)
    y=resample(x,int(len(x)/f)) if f<1 else x.copy()
    if who=='narrator':m=np.abs(y).max()+1e-9;y=(y/m*.8+.2*np.tanh(y/m*3)/np.tanh(3))*m   # a little natural grit
    print(f'{i:2d} {who:9s} {k:.1f} w/s x{f:.2f} {l["text"][:50]}')
    y=np.concatenate([np.zeros(2400),y,np.zeros(3600)]);T.append({'startSeconds':n/24000,'durationSeconds':len(y)/24000});o.append(y);n+=len(y)
z=np.concatenate(o);z=z/max(1,np.abs(z).max()/.9);R=E+'/voice/_r.wav';sf.write(R,z,24000)
subprocess.run(['ffmpeg','-v','error','-y','-i',R,'-af','highpass=f=60,treble=g=10:f=2800:w=0.7,deesser=i=0.25,acompressor=threshold=0.15:ratio=2:attack=8:release=120,alimiter=limit=0.9','-b:a','192k',E+'/voice/v.mp3'],check=True);os.remove(R);json.dump(T,open(E+'/voice/turns.json','w'));print('voice total',round(n/24000,1))
