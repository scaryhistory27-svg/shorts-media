"""python3 channels/globe/voice_local.py <ep_dir>   OWN free acted voice (no paid service). Writes voice/v.mp3 + voice/turns.json; then run voice.py <ep_dir> as usual.
Kokoro speaks every phrase, WORLD then acts it: intonation range, pitch, loudness, breath, whisper.
Line fields: who = narrator (default) | man | oldman | boss | boy | woman | mother | girl | oldwoman | british | witch    emo = one of EMO below
             emos = list, one emotion per phrase (phrases end with . ? ! ...)   say = other spelling for the pronunciation"""
import json,sys,re,os,subprocess,numpy as np,soundfile as sf,pyworld as pw
from kokoro_onnx import Kokoro
E=sys.argv[1];V=E+'/voice';os.makedirs(V,exist_ok=True);os.makedirs(E+'/build',exist_ok=True);M=os.environ.get('KOKORO_DIR','/tmp/kokoro');SR=24000
k=Kokoro(M+'/kokoro.onnx',M+'/voices.bin')
WHO={'narrator':('am_michael:.7,am_fenrir:.3',0),'man':('am_puck:.7,am_eric:.3',0),'oldman':('am_onyx:.6,bm_lewis:.4',-1),'boss':('bm_george:.6,am_onyx:.4',-.5),'boy':('am_puck:.5,af_sky:.5',3),
 'woman':('af_bella',0),'mother':('af_heart:.6,af_sarah:.4',-.5),'girl':('af_sky:.6,af_heart:.4',2),'oldwoman':('af_kore:.5,bf_emma:.5',-2),'british':('bm_fable',0),'witch':('af_nicole:.5,bf_alice:.5',-2)}
#        speed, pitch (semitones), intonation range, loudness dB, breath 0-1, style blend
EMO={'calm':(.98,-1.2,1.3,0,0,None),'warm':(.96,0,1.4,-1,.05,None),'excited':(1.12,5,1.7,2,0,'am_puck:.25'),'happy':(1.08,4,1.65,1,0,None),'curious':(1.0,2.8,1.75,0,0,None),
 'tense':(.94,-2.6,1.15,-1,.12,None),'dread':(.82,-4.6,.95,-2,.2,None),'whisper':(.88,-.5,.8,-5,1,None),'hush':(.88,-3.6,1.1,-3.5,.4,None),'panic':(1.2,7,1.6,3,.08,'am_fenrir:.3'),'shout':(1.08,7.5,1.5,4,0,'am_fenrir:.35'),
 'sad':(.86,-3,1.0,-2,.15,None),'cry':(.9,2.5,1.5,-1,.3,None),'cold':(.95,-3,.8,0,0,None),'angry':(1.06,2.2,1.6,3,.05,'am_fenrir:.3'),'proud':(.97,1.5,1.6,1.5,0,None),'quick':(1.16,1.8,1.4,1,0,None)}
def style(b,add=None):
    P=[(n,float(w)) for n,w in ((p.split(':')+['1'])[:2] for p in b.split(','))]
    s=sum(w*k.get_voice_style(n) for n,w in P)/sum(w for _,w in P)
    if add:n,w=add.split(':');s=s*(1-float(w))+float(w)*k.get_voice_style(n)
    return s
def act(a,e,semi,who):
    sp,pi,rg,db,br,_=e;pi*=1 if who=='narrator' else .55;x=a.astype(np.float64);f0,t=pw.harvest(x,SR,f0_floor=55,f0_ceil=520);f0=pw.stonemask(x,f0,t,SR);sp_=pw.cheaptrick(x,f0,t,SR);ap=pw.d4c(x,f0,t,SR);v=f0>0
    if v.sum()<5:return a
    m=np.exp(np.log(f0[v]).mean());tot=pi+semi;g=f0.copy();g[v]=m*(f0[v]/m)**rg*2**(tot/12)
    if e is EMO['cry']:g[v]*=2**(.35*np.sin(2*np.pi*6.2*t[v])/12)
    if semi:   # other throat size: move the formants a little
        w=2**(semi*.35/12);n=sp_.shape[1];ix=np.arange(n)/w;sp_=np.stack([np.interp(ix,np.arange(n),r) for r in sp_]).copy(order='C')
    fr=np.linspace(0,1,ap.shape[1])
    if br>=1:g[:]=0;ap[:]=1;sp_=sp_*(.25+2.2*fr)[None]
    elif br:ap=np.clip(ap+br*np.clip(fr*2.5,0,1)[None]*(1-ap),0,1)
    y=pw.synthesize(g,sp_.copy(order='C'),ap.copy(order='C'),SR);y=y[:len(a)]
    r=lambda q:np.sqrt((q[np.abs(q)>.01]**2).mean()) if (np.abs(q)>.01).any() else 1e-3
    return np.clip(y*(r(a)/r(y))*10**(db/20),-1,1)*.8
def main():
    EP=json.load(open(E+'/episode.json'));out=[];T=[];n=0
    for i,l in enumerate(EP['lines']):
        who,semi=WHO[l.get('who','narrator')];txt=re.sub('[“”"]','',l.get('say',l['text']));G=[g.strip() for g in re.findall(r'.+?(?:\.\.\.|[.?!…]+(?=\s|$)|$)',txt) if g.strip()];em=l.get('emos') or [l.get('emo','calm')]*len(G);line=[]
        for j,g in enumerate(G):
            e=EMO[em[min(j,len(em)-1)]];a,sr=k.create(g,voice=style(who,e[5] if l.get('who','narrator')=='narrator' else None),speed=e[0]*(1+.03*((i*7+j*3)%3-1)),lang=l.get('lang','en-gb' if l.get('who')=='british' else 'en-us'))
            ix=np.where(np.abs(a)>.01)[0];a=a[max(0,ix[0]-360):ix[-1]+900];y=act(a,e,semi,who);f=180;y[:f]*=np.linspace(0,1,f);y[-f*2:]*=np.linspace(1,0,f*2)
            if j:line.append(np.zeros(int(SR*.3)))
            line.append(y)
        y=np.concatenate([np.zeros(int(SR*.1))]+line+[np.zeros(int(SR*.15))]);T.append({'startSeconds':n/SR,'durationSeconds':len(y)/SR});out.append(y);n+=len(y);print(i,l.get('who','narrator'),em,round(len(y)/SR,2),l['text'])
    sf.write(V+'/_r.wav',np.concatenate(out),SR);subprocess.run(['ffmpeg','-v','error','-y','-i',V+'/_r.wav','-af','highpass=f=65,equalizer=f=150:t=q:w=1:g=2,equalizer=f=3300:t=q:w=1.3:g=2.5,acompressor=threshold=0.12:ratio=2.2:attack=6:release=120:makeup=1.6','-b:a','192k',V+'/v.mp3'],check=True);os.remove(V+'/_r.wav')
    json.dump(T,open(V+'/turns.json','w'));print('total',round(n/SR,1),'s')
if __name__=='__main__':main()
