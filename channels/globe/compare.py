import json,sys,subprocess,numpy as np
def load(f,sr=16000):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32),sr
def db(v):return 20*np.log10(max(1e-6,v))
for e in sys.argv[1:]:
    T=json.load(open(e+'/build/timeline.json'));x,sr=load(e+'/out/final.mp4');D=json.load(open(e+'/episode.json'))
    n=sum(len(l['text'].split()) for l in D['lines']);seg=T['segs'];V=load(e+'/voice/v.mp3')[0]
    w=800;r=np.array([np.sqrt((V[i:i+w]**2).mean()) for i in range(0,len(V)-w,w)]);on=r>.02
    F=np.abs(np.fft.rfft(V[:len(V)//4096*4096].reshape(-1,4096)*np.hanning(4096),axis=1)).mean(0);f=np.fft.rfftfreq(4096,1/sr);P=F**2
    b=lambda a,c:10*np.log10(P[(f>=a)&(f<c)].sum()/P[(f>60)&(f<8000)].sum())
    m=np.array([np.sqrt((x[i:i+w]**2).mean()) for i in range(0,len(x)-w,w)])
    print(e,'words/speech-s %.2f words/total-s %.2f'%(n/(on.sum()*.05),n/T['total']),'voice lvl spread dB %.1f'%(db(np.percentile(r[on],95))-db(np.percentile(r[on],20))),'bands <250 %.1f 250-1k %.1f 1-3k %.1f 3-8k %.1f'%(b(60,250),b(250,1000),b(1000,3000),b(3000,8000)),'noise floor %.0f'%db(np.percentile(r,5)),'mix p10 %.0f p50 %.0f p95 %.0f'%tuple(db(np.percentile(m,q)) for q in(10,50,95)))
