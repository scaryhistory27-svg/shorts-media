import sys,soundfile as sf
sys.path.insert(0,'/home/user/shorts-media/channels/globe');sys.argv=['x','/tmp/_vr']
import voice_local as v
T="Listen to me... because this really happened. Nobody believed her! They laughed, and they laughed, until that morning. And then? Silence. Oh, I still get chills when I think about it."
for n,b,sp in(('deep','am_onyx',.92),('warm','am_michael',.97),('brit','bm_george',.95),('woman','af_heart',.97)):
    a,sr=v.k.create(T,voice=b,speed=sp,lang='en-gb' if n=='brit' else 'en-us');sf.write(f'/tmp/claude-0/s/477078295321/scratchpad/pick/ref_{n}.wav',a,sr);print(n,len(a)/sr)
