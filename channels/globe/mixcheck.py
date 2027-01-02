"""python3 mixcheck.py <ep>   Are the words still clear in the FINISHED mix (voice + music + effects)? Speech recognition of build/audio_master.wav line by line."""
import sys,json,re,difflib,glob,subprocess,numpy as np,sherpa_onnx
E=sys.argv[1];D='/tmp/asr/sherpa-onnx-whisper-base.en/';g=lambda p:glob.glob(D+p)[0]
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=g('*encoder.int8.onnx'),decoder=g('*decoder.int8.onnx'),tokens=g('*tokens.txt'),num_threads=2)
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',E+'/build/audio_master.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
n=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower().replace('’','')).split();q=[]
for s,l in zip(json.load(open(E+'/build/timeline.json'))['segs'],json.load(open(E+'/episode.json'))['lines']):
    a=x[max(0,int((s['s']-.1)*16000)):int((s['s']+s['d']+.35)*16000)];b=(0,'')
    for p in(1600,8000):
        z=np.zeros(p,np.float32);t=R.create_stream();t.accept_waveform(16000,np.concatenate([z,a,z]));R.decode_stream(t);h=t.result.text.strip();b=max(b,(difflib.SequenceMatcher(None,n(l['text']),n(h)).ratio(),h))
    q.append(b[0])
    if b[0]<.9:print(f"{s['scene']:8} {b[0]:.2f} {l['text']} -> {b[1]}")
print('mix clarity %.2f'%np.mean(q))
