"""episode.json "dyn":1 keeps the loudness of the acting (voice_act.py).
python3 channels/globe/voice.py <ep_dir>  -> build/lNN.wav + durs.json + align.json from ONE acted voice file (run instead of tts.py, before timeline.py)
<ep>/voice/v.mp3 + <ep>/voice/turns.json (list of {startSeconds,durationSeconds}, one turn per line of episode.json) come from vidIQ vidiq_voiceover_generate(dialogue).
Line field pitch = semitones up (child voices). Line field maxp = longest pause kept between phrases (default .24 s). Words are timed inside the real phrases (split at pauses), not guessed over the whole line."""
import json,sys,re,subprocess,numpy as np,soundfile as sf
E=sys.argv[1];V=E+'/voice';B=E+'/build';SR=24000
subprocess.run(['ffmpeg','-v','error','-y','-i',V+'/v.mp3','-ac','1','-ar',str(SR),V+'/v.wav'],check=True)
x,_=sf.read(V+'/v.wav');T=json.load(open(V+'/turns.json'));EP=json.load(open(E+'/episode.json'));L=EP['lines'];assert len(T)==len(L),(len(T),len(L))
H=120;durs=[];AL=[];ref=None
def voiced(a,gap):
    r=np.array([np.sqrt((a[i:i+480]**2).mean()) for i in range(0,max(1,len(a)-480),H)]);on=np.where(r>max(.0035,r.max()*.035))[0];out=[[on[0],on[0]]]
    for i in on[1:]:
        if (i-out[-1][1])*H/SR>gap:out.append([i,i])
        else:out[-1][1]=i
    return [(max(0,a_*H-360),min(len(a),b_*H+480+720)) for a_,b_ in out]
for i,(t,l) in enumerate(zip(T,L)):
    TP=l.get('tempo',EP.get('tempo',1))
    a=x[int(t['startSeconds']*SR):int((t['startSeconds']+t['durationSeconds'])*SR)];ws=l['text'].split();G=[[]]
    for w in ws:
        G[-1].append(w)
        if re.search(r'[.?!,…]$',w):G.append([])
    G=[g for g in G if g];s=voiced(a,.11)
    while len(s)<len(G):   # actor ran phrases together: join the shortest comma phrase with its neighbour
        k=min([j for j in range(len(G)-1) if G[j][-1].endswith(',')] or range(len(G)-1),key=lambda j:min(len(' '.join(G[j])),len(' '.join(G[j+1]))));G[k]+=G.pop(k+1)
    gaps=sorted(range(1,len(s)),key=lambda k:s[k][0]-s[k-1][1],reverse=True)[:len(G)-1];cut=[0]+sorted(gaps)+[len(s)]
    if len(cut)-1<len(G):print('  ! line',i,'fewer pauses than phrases',l['text'])
    ph=[(s[p][0],s[q-1][1]) for p,q in zip(cut,cut[1:])];out=[];wt=[];n=0
    while len(ph)<len(G):G[-2]+=G[-1];G.pop()
    for k,((p,q),g) in enumerate(zip(ph,G)):
        if k:
            z=min(max(0,(p-ph[k-1][1])),int(l.get('maxp',.24)*SR));out.append(np.zeros(z));n+=z
        c=a[p:q].copy();f=120;c[:f]*=np.linspace(0,1,f);c[-f*3:]*=np.linspace(1,0,f*3);ln=[len(re.sub(r'\W','',w))+1.3 for w in g];cu=n/SR+.015
        for w,y in zip(g,ln):wt.append(round(float(cu),3));cu+=y/sum(ln)*((q-p)/SR-.05)
        out.append(c);n+=len(c)
    o=np.concatenate(out)
    if l.get('pitch'):   # child voice: raise the pitch, keep the length
        k=2**(l['pitch']/12);sf.write(V+'/_t.wav',o,SR);subprocess.run(['ffmpeg','-v','error','-y','-i',V+'/_t.wav','-af',f'asetrate={int(SR*k)},aresample={SR},atempo={1/k:.5f}',V+'/_u.wav'],check=True);o,_=sf.read(V+'/_u.wav')
    if TP!=1:
        sf.write(V+'/_t.wav',o,SR);subprocess.run(['ffmpeg','-v','error','-y','-i',V+'/_t.wav','-af','atempo=%g'%TP,'-ar',str(SR),V+'/_u.wav'],check=True);o,_=sf.read(V+'/_u.wav');wt=[w/TP for w in wt]
    # bring lines closer together in loudness but keep whispers quieter than shouts
    r=20*np.log10(np.sqrt((o[np.abs(o)>.01]**2).mean()) if (np.abs(o)>.01).any() else 1e-3);o=o*(1 if EP.get('dyn') else 10**(((-20-r)*.6)/20));o=np.tanh(o*1.0)
    sf.write(f'{B}/l{i:02d}.wav',o,SR);durs.append(len(o)/SR);AL.append(wt);print(i,round(len(o)/SR,2),l['scene'],l['text'],wt)
json.dump([[round(float(min(1,np.sqrt((sf.read(f'{B}/l{i:02d}.wav')[0][int(k*SR/30):int((k+1.6)*SR/30)]**2).mean())*6)),2) for k in range(int(d*30))] for i,d in enumerate(durs)],open(B+'/mouth.json','w'))   # loudness per video frame = mouth opening
json.dump(durs,open(B+'/durs.json','w'));json.dump(AL,open(B+'/align.json','w'));print('sum',sum(durs))
