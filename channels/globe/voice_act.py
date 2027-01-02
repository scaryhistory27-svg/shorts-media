"""bash channels/globe/voice_act.sh <ep_dir> [lines]   OWN narrator = "voice 2", chosen by the owner 2027-01-02 (Chatterbox, free, local; reference voices/narrator.wav is synthetic).
Like the sample he chose: 2-3 neighbouring lines are read in one go, calm storyteller, feelings only slightly stronger or softer; no whisper effect, no stretching, no shouting.
Line fields: who = narrator (default) | man | oldman | boss | boy | woman | mother | girl | oldwoman | british | witch    emo = key of EMO    say = text for the voice
lines = "3,7" makes the groups with these lines again (cache in build/act)."""
import sys,os,json,re,difflib,hashlib,warnings,logging;warnings.filterwarnings('ignore');logging.disable(50)
import numpy as np,soundfile as sf,pyworld as pw,torch
HERE=os.path.dirname(os.path.abspath(__file__));E=sys.argv[1];W,NW=int(sys.argv[2]),int(sys.argv[3]);ONLY=[int(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 and sys.argv[4] else None;C=E+'/build/act';os.makedirs(C,exist_ok=True);SR=24000
SOFT=(.5,-1.5);MID=(.55,0);LIVE=(.68,2)      # exaggeration, loudness dB
EMO={k:SOFT for k in('dread','hush','whisper','sad','tense','cold')}|{k:MID for k in('calm','warm','curious','cry','quick')}|{k:LIVE for k in('happy','excited','proud','panic','shout','angry')}
say=lambda l:re.sub('[“”"]','',l.get('say',l['text'])).replace('’',"'").strip();n=lambda s:re.sub(r"[^a-z0-9 ]",'',s.lower().replace('’','')).split()
def groups(L):
    G=[]
    for i,l in enumerate(L):
        k=(l.get('who','narrator'),EMO[l.get('emo','calm')])
        if G and L[i-1]['scene']!='land' and G[-1][0]==k and len(G[-1][1])<3 and sum(len(say(L[j]).split()) for j in G[-1][1])+len(say(l).split())<=24:G[-1][1].append(i)
        else:G.append((k,[i]))
    return G
def trim(x):
    w=np.where(np.abs(x)>.01)[0];return x[max(0,w[0]-500):w[-1]+1700] if len(w) else x[:2400]
def split(x,T):
    """cut a passage at the real pauses next to where every line should end"""
    r=np.sqrt(np.convolve(x**2,np.ones(480)/480,'same'))[::240];q=r<max(.006,r.max()*.04);P=[];a=None
    for i,v in enumerate(list(q)+[False]):
        if v and a is None:a=i
        if not v and a is not None:
            if i-a>=10:P.append(((a+i)/2,i-a))
            a=None
    c=np.cumsum([len(t) for t in T]);cut=[0]
    for e in c[:-1]:
        t=e/c[-1]*len(r);o=[p for p in P if p[0]*240>cut[-1]+4000 and abs(p[0]-t)<len(r)*.16]
        if not o:return None
        cut.append(int(max(o,key=lambda p:min(p[1],50)-abs(p[0]-t)*.35)[0]*240))
    cut.append(len(x));return [trim(x[a:b]) for a,b in zip(cut,cut[1:])]
def main():
    L=json.load(open(E+'/episode.json'))['lines'];J=[g for g in groups(L) if not ONLY or set(g[1])&set(ONLY)];J=sorted(J,key=lambda g:-sum(len(say(L[i])) for i in g[1]))[W::NW]
    torch.set_num_threads(max(1,4//NW));import sherpa_onnx,glob
    from chatterbox.tts import ChatterboxTTS
    m=ChatterboxTTS.from_local('/opt/cbm/base','cpu');D='/tmp/asr/sherpa-onnx-whisper-base.en/';g=lambda p:glob.glob(D+p)[0];V={}
    R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=g('*encoder.int8.onnx'),decoder=g('*decoder.int8.onnx'),tokens=g('*tokens.txt'),num_threads=max(1,4//NW))
    def q(x,t):
        s=R.create_stream();z=np.zeros(6000,np.float32);s.accept_waveform(SR,np.concatenate([z,x.astype(np.float32),z]));R.decode_stream(s);return difflib.SequenceMatcher(None,n(t),n(s.result.text)).ratio()
    def make(who,ids,ex,db):
        T=[say(L[i]) for i in ids];best=None
        for k in range(4):
            torch.manual_seed(40+1000*ids[0]+k+(77 if ONLY else 0));x=m.generate(' '.join(T),exaggeration=ex,cfg_weight=.25,temperature=.75)[0].numpy();P=split(x,T) if len(T)>1 else [trim(x)]
            if P is None:continue
            a=min(q(p,t) for p,t in zip(P,T));f,_=pw.dio(x.astype(np.float64),SR,f0_floor=55,f0_ceil=400);f=f[f>0];md=float(np.median(f)) if len(f) else 83;mv=float(np.std(12*np.log2(f/md))) if len(f) else 0;rate=sum(map(len,P))/SR/sum(len(t.split()) for t in T)
            sc=a*12+min(mv,8)*.6-(abs(12*np.log2(md/83))*.25 if who=='narrator' else 0)-max(0,rate-.6)*6-max(0,.3-rate)*30
            if best is None or sc>best[0]:best=(sc,P,a,md,mv)
            if k>=1 and best[2]>=.85 and best[4]>=3.8:break
        return best
    for (who,(ex,db)),ids in J:
        key=hashlib.md5(json.dumps(['c',who,ex,[say(L[i]) for i in ids]]).encode()).hexdigest()[:10];kf=f'{C}/{ids[0]:02d}.key'
        if not ONLY and os.path.exists(kf) and open(kf).read()==key and all(os.path.exists(f'{C}/{i:02d}.wav') for i in ids):continue
        if who not in V:m.prepare_conditionals(HERE+'/voices/narrator_low.wav' if who=='narrator' else f'/tmp/voice_refs/{who}.wav',exaggeration=.55);V[who]=m.conds
        m.conds=V[who];b=make(who,ids,ex,db)
        if b is None or (b[2]<.7 and len(ids)>1):
            B=[make(who,[i],ex,db) for i in ids];b=(0,[c[1][0] for c in B],min(c[2] for c in B),B[0][3],B[0][4])
        P=b[1];al=np.concatenate(P);al=al[np.abs(al)>.01];gn=.1*10**(db/20)/np.sqrt((al**2).mean())
        for i,p in zip(ids,P):sf.write(f'{C}/{i:02d}.wav',np.clip(p*gn,-.95,.95),SR)
        open(kf,'w').write(key);print(f'{ids} {who} words {b[2]:.2f} pitch {b[3]:.0f} move {b[4]:.1f} {sum(map(len,P))/SR:.1f}s: '+' / '.join(say(L[i]) for i in ids),flush=True)
if __name__=='__main__':main()
