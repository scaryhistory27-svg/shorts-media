"""bash channels/globe/voice_act.sh <ep_dir> [lines]   OWN acted voice (Chatterbox, free, local). Writes voice/v.mp3 + voice/turns.json, then run voice.py <ep_dir>.
Every line: 3 takes -> the take with all words clear and the strongest right emotion wins -> loudness by emotion (whisper quiet, scream loud).
Line fields: who = narrator (default) | man | oldman | boss | boy | woman | mother | girl | oldwoman | british | witch    emo = key of EMO    say = text for the voice (write feelings into it: "No... no! Mom!")
lines = "3,7,12" makes only these again (cache in build/act)."""
import sys,os,json,re,difflib,hashlib,warnings,logging;warnings.filterwarnings('ignore');logging.disable(50)
import numpy as np,soundfile as sf,pyworld as pw,torch,subprocess
E=sys.argv[1];W,NW=int(sys.argv[2]),int(sys.argv[3]);ONLY=[int(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 and sys.argv[4] else None;C=E+'/build/act';os.makedirs(C,exist_ok=True);REF='/tmp/voice_refs';SR=24000;TAKES=3
#        exaggeration, cfg (lower = freer, slower), temperature, loudness dB, whisper 0-1, wanted pitch move in semitones against the calm voice
EMO={'calm':(.45,.5,.7,-20,0,0),'warm':(.6,.4,.75,-21,0,0),'curious':(.8,.4,.8,-19.5,0,3),'happy':(.95,.4,.8,-18,0,5),'excited':(1.1,.35,.85,-16.5,0,8),'proud':(.9,.4,.8,-17.5,0,3),'quick':(.75,.6,.8,-18.5,0,2),
 'tense':(.7,.35,.75,-21.5,0,0),'dread':(.85,.25,.75,-23,0,-3),'hush':(.6,.25,.7,-25,.35,-3),'whisper':(.6,.3,.7,-26,1,-2),'sad':(.75,.25,.75,-23,0,-2),'cry':(1.25,.25,.85,-20,0,4),'panic':(1.35,.4,.9,-15.5,0,9),'shout':(1.4,.35,.9,-14,0,10),
 'angry':(1.2,.4,.85,-15.5,0,5),'cold':(.35,.5,.65,-20.5,0,-2)}
def whisper(x,b):
    x=x.astype(np.float64);f0,t=pw.harvest(x,SR,f0_floor=55,f0_ceil=520);sp=pw.cheaptrick(x,f0,t,SR);ap=pw.d4c(x,f0,t,SR);fr=np.linspace(0,1,ap.shape[1])[None]
    if b>=1:f0[:]=0;ap[:]=1;sp=sp*(.2+2.4*fr)
    else:ap=np.clip(ap+b*np.clip(fr*2.5,0,1)*(1-ap),0,1)
    return pw.synthesize(f0,sp.copy(order='C'),ap.copy(order='C'),SR)
def trim(x):
    r=np.array([np.sqrt((x[i:i+240]**2).mean()) for i in range(0,max(1,len(x)-240),120)]);on=np.where(r>max(.004,r.max()*.03))[0];return x[max(0,on[0]*120-480):on[-1]*120+240+1700]
def stat(x):
    f,_=pw.harvest(x.astype(np.float64),SR,f0_floor=55,f0_ceil=520);f=f[f>0]
    return (float(np.median(f)),float(np.std(12*np.log2(f/np.median(f))))) if len(f)>5 else (100,0)
n=lambda s:re.sub(r"[^a-z0-9 ]",'',s.lower().replace('’','')).split()
def main():
    L=json.load(open(E+'/episode.json'))['lines'];J=[i for i in range(len(L)) if (not ONLY or i in ONLY)];J=sorted(J,key=lambda i:-len(L[i]['text']))[W::NW]
    torch.set_num_threads(max(1,4//NW));import sherpa_onnx,glob
    from chatterbox.tts import ChatterboxTTS
    m=ChatterboxTTS.from_local('/opt/cbm/base','cpu');base=m.conds;D='/tmp/asr/sherpa-onnx-whisper-base.en/';g=lambda p:glob.glob(D+p)[0]
    R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=g('*encoder.int8.onnx'),decoder=g('*decoder.int8.onnx'),tokens=g('*tokens.txt'),num_threads=max(1,4//NW));cache={}
    for i in J:
        l=L[i];who=l.get('who','narrator');ex,cf,tp,db,wh,pm=EMO[l.get('emo','calm')];txt=re.sub('[“”"]','',l.get('say',l['text'])).replace('’',"'");key=hashlib.md5(json.dumps([who,l.get('emo'),txt]).encode()).hexdigest()[:10];out=f'{C}/{i:02d}.wav';kf=out+'.key'
        if not ONLY and os.path.exists(out) and os.path.exists(kf) and open(kf).read()==key:continue
        if who=='narrator':m.conds=base;mid=108
        else:
            if who not in cache:m.prepare_conditionals(f'{REF}/{who}.wav',exaggeration=ex);cache[who]=(m.conds,stat(sf.read(f'{REF}/{who}.wav')[0])[0])
            m.conds,mid=cache[who]
        best=None
        for k in range(TAKES+2):
            torch.manual_seed(1000*i+k+(77 if ONLY else 0));x=trim(m.generate(txt,exaggeration=ex,cfg_weight=cf,temperature=tp)[0].numpy());s=R.create_stream();s.accept_waveform(SR,np.concatenate([np.zeros(6000,np.float32),x.astype(np.float32),np.zeros(6000,np.float32)]));R.decode_stream(s)
            q=difflib.SequenceMatcher(None,n(txt),n(s.result.text)).ratio();md,sd=stat(x);mv=12*np.log2(md/mid);rate=len(x)/SR/max(1,len(n(txt)));sc=q*12+min(sd,9)*.35-abs(mv-pm)*.22-max(0,rate-.75)*6
            if best is None or sc>best[0]:best=(sc,x,q,md,sd)
            if k>=TAKES-1 and best[2]>=.85:break
        sc,x,q,md,sd=best
        if wh:x=whisper(x,wh)
        a=x[np.abs(x)>.01];x=x*10**(db/20)/max(1e-4,np.sqrt((a**2).mean()) if len(a) else 1);p=np.abs(x).max()
        if p>.9:x=np.tanh(x/p*1.35)/np.tanh(1.35)*.9
        sf.write(out,x,SR);open(kf,'w').write(key);print(f'{i:2d} {who} {l.get("emo","calm")} words {q:.2f} pitch {md:.0f} move {sd:.1f} {len(x)/SR:.1f}s: {txt}',flush=True)
if __name__=='__main__':main()
