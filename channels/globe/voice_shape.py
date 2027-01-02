"""/opt/cb/bin/python voice_shape.py <in.wav> <out.wav> [range] [slow]   Makes the own narrator closer to the delivery of videos 1-4 (owner 2027-01-02):
wider intonation (pitch range x around the line's own median) and a calmer pace, in ONE pitch-synchronous pass (praat), no robot sound."""
import sys,numpy as np,parselmouth as pm
from parselmouth.praat import call
def shape(x,sr,rng=1.3,slow=1.15,semi=0):
    s=pm.Sound(x.astype(np.float64),sr);p=s.to_pitch(.01,60,420);f=p.selected_array['frequency'];f=f[f>0]
    if len(f)<10:return x
    m=float(np.median(f));M=call(s,'To Manipulation',.01,60,420);T=call(M,'Extract pitch tier')
    call(T,'Formula',f'{m*2**(semi/12)}*exp(max(-0.55,min(0.8,ln(self/{m})*{rng})))');call([T,M],'Replace pitch tier')
    D=call('Create DurationTier','d',0,s.duration);call(D,'Add point',s.duration/2,slow);call([D,M],'Replace duration tier')
    return call(M,'Get resynthesis (overlap-add)').values[0]
def rough(x,sr,grit=.2,body=.94,drive=.5):
    """hard, rough voice without any echo (owner 2027-01-02): bigger chest (formants x body), every second pulse of the vocal cords weaker = gravel, a little saturation"""
    s=pm.Sound(np.asarray(x,np.float64),sr);f=s.to_pitch(.01,50,420).selected_array['frequency'];f=f[f>0]
    if len(f)<10:return x
    s=call(s,'Change gender',50,420,body,0,1,1);y=s.values[0];P=call(s,'To PointProcess (periodic, cc)',50,420);n=call(P,'Get number of points');t=np.arange(len(y))/sr
    p=np.array([call(P,'Get time from index',i+1) for i in range(n)])
    if n>4:
        k=np.interp(t,p,np.arange(n));d=np.interp(t,p[1:],np.diff(p))<.022;r=np.random.default_rng(3);w=np.interp(t,p,.75+.5*r.random(n));y=y*(1+grit*np.cos(np.pi*k)*w*d)
    m=np.abs(y).max()+1e-9;z=y/m;h=np.tanh(z*4)/np.tanh(4);return (z*(1-drive*.45)+h*drive*.45)*m
if __name__=='__main__':
    import soundfile as sf;x,sr=sf.read(sys.argv[1]);a=[float(v) for v in sys.argv[3:]];sf.write(sys.argv[2],shape(x,sr,*a),sr)
