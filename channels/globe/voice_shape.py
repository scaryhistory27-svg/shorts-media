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
if __name__=='__main__':
    import soundfile as sf;x,sr=sf.read(sys.argv[1]);a=[float(v) for v in sys.argv[3:]];sf.write(sys.argv[2],shape(x,sr,*a),sr)
