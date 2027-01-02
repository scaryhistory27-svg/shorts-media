"""python3 channels/globe/check_voice.py <ep_dir> [model_dir]   Speech recognition of the finished voice, line by line: shows words that came out unclear.
Model (free): https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2"""
import sys,json,re,subprocess,difflib,numpy as np,glob,sherpa_onnx
E=sys.argv[1];D=sys.argv[2] if len(sys.argv)>2 else '/tmp/asr/sherpa-onnx-whisper-base.en';g=lambda p:glob.glob(D+'/'+p)[0]
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=g('*encoder.int8.onnx'),decoder=g('*decoder.int8.onnx'),tokens=g('*tokens.txt'),num_threads=4)
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',E+'/voice/v.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
n=lambda s:re.sub(r"[^a-z0-9 ]",'',s.lower().replace('’','')).split();bad=0
for i,(t,l) in enumerate(zip(json.load(open(E+'/voice/turns.json')),json.load(open(E+'/episode.json'))['lines'])):
    a=x[int(t['startSeconds']*16000):int((t['startSeconds']+t['durationSeconds'])*16000)];q=-1
    for pad in(4000,9000,1600,16000,0):     # the recogniser sometimes loops ("the the the") on very short clips: listen again with other silence around it
        s=R.create_stream();z=np.zeros(pad,np.float32);s.accept_waveform(16000,np.concatenate([z,a,z]));R.decode_stream(s);h=s.result.text.strip();v=difflib.SequenceMatcher(None,n(l['text']),n(h)).ratio()
        if v>q:q,heard=v,h
        if q>=.95:break
    if q<.95:bad+=1;print(f'{i:2d} {q:.2f} {l.get("emo","")}: "{l["text"]}" -> heard "{heard}"')
print('lines to look at:',bad)
