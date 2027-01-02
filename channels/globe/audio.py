"""python3 channels/globe/audio.py <ep_dir> -> build/audio_master.wav  (run after tts.py + timeline.py; replaces their synth sounds)
Recorded CC0 foley/ambience (sfx/) placed per scene + own music played by sampled instruments (fluidsynth FluidR3). setup: apt install fluidsynth fluid-soundfont-gm; pip install mido"""
import json,sys,os,subprocess,re,zlib,numpy as np,soundfile as sf,mido
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
E=sys.argv[1];B=E+'/build';H=os.path.dirname(os.path.abspath(__file__));SR=44100
ep=json.load(open(E+'/episode.json'));tl=json.load(open(B+'/timeline.json'));segs=tl['segs'];TOT=tl['total'];N=int(TOT*SR)+SR
rng=np.random.default_rng(zlib.crc32(ep['title'].encode()));BU=ep.get('bright_until');TB=segs[BU[0]]['s']+BU[1] if BU else 0;TS=next((q['s'] for q in segs if q['scene']=='globe'),0) if segs[0]['scene']=='tease' else 0   # a teaser before the globe has no happy tune
flt=lambda x,t,f:sosfilt(butter(2,f,btype=t,fs=SR,output='sos'),x)
C={}
def load(n):
    if n not in C:
        p=next(f'{H}/sfx/{n}.{e}' for e in('wav','ogg') if os.path.exists(f'{H}/sfx/{n}.{e}'));a,sr=sf.read(p);a=a.mean(1) if a.ndim>1 else a
        if sr!=SR:a=resample_poly(a,SR,sr)
        C[n]=a/(np.abs(a).max()+1e-9)
    return C[n]
fx=np.zeros(N);amb=np.zeros(N)
def put(n,t,g=.5,rate=1.,lp=None,dur=None,fo=.05,bus=None,fi=0):
    a=load(n)
    if rate!=1:a=np.interp(np.arange(0,len(a)-1,rate),np.arange(len(a)),a)
    if dur:a=np.tile(a,int(dur*SR/len(a))+1)[:int(dur*SR)].copy()
    else:a=a.copy()
    if lp:a=flt(a,'low',lp)
    k=min(len(a),int(fo*SR));a[-k:]*=np.linspace(1,0,k)
    if fi:k=min(len(a),int(fi*SR));a[:k]*=np.linspace(0,1,k)
    i=int(max(0,t)*SR);j=min(N,i+len(a))
    if i<N:(fx if bus is None else bus)[i:j]+=g*a[:j-i]
SND=E+'/snd.py';HAS=os.path.exists(SND)
v=lambda n,k=4:f'{n}-0{rng.integers(1,k+1)}'
def steps(n,t0,t1,iv,g=.35,k=4,rate=1.):
    t=t0
    while t<t1:put(v(n,k),t,g*rng.uniform(.8,1.1),rate*rng.uniform(.94,1.06));t+=iv
def ambient(n,s,g,lp=None,rate=1.):put(n,s['s']-.15,g,rate,lp,s['e']-s['s']+.3,.25,amb,.2)
MOOD=dict(you='calm',dad='calm',tank='calm',inside='calm',leak='uneasy',kids='calm',sister='calm',mom='uneasy',office='uneasy',paint='uneasy',hidden='uneasy',noon='calm',shake='tense',train='tense',nottrain='tense',burst='chaos',wave='chaos',firehouse='chaos',run='chaos',stairs='tense',thick='sad',rescue='sad',home='sad',count='sad',bomb='uneasy',court='uneasy',knew='uneasy',search='sad',again='calm',globe='bright',city='bright',sub='bright',land='bright')
if HAS:exec(open(SND).read())   # per-episode sound script: EPFX(s,a,e,d,c,w)->True if handled, EPMUS()->(notes,programs), MOOD/LV updates
for s in segs:
    a,e,d,c=s['s'],s['e'],s['e']-s['s'],s['scene'];w=s['words'][-1]['s']
    if HAS and EPFX(s,a,e,d,c,w):continue
    if c=='globe':
        ambient('nature_park_birds',s,.35)
        put('nature_miguel_wind',a,.34,1.5,1400,dur=next(q['s'] for q in segs if q['scene']=='land')+.62-a,bus=amb,fi=.2,fo=1.6)   # one continuous spin that slows down into the landing
    elif c=='city':ambient('nature_park_birds',s,.35);put(v('foley_wood_drop'),a+.22,.3,1.7);put('foley_cloth_sweep-02',a+.3,.16,1.8)   # pin hops city to city
    elif c=='sub':ambient('nature_park_birds',s,.35);put('nature_miguel_wind',a,.3,1.5,1400,dur=d,bus=amb);put('foley_cloth_sweep-01',a,.3,1.7);put('foley_mallet-02',a+1.05,.55,1.3);put('foley_spring-01',a+1.07,.35,1.4)
    elif c=='land':
        if BU:
            put('nature_park_birds',a,.35,dur=TB-a,bus=amb);put('foley_cloth_sweep-01',a+.32,.3,1.6);put('foley_mallet-01',a+.62,.7,.9);put('foley_deep_hit-02',a+.62,.5)
            put('boom-02',TB,.9,.7);put('foley_deep_hit-03',TB,.7,.6);put('arcana_implosion-01',TB-.12,.5,.6);put('nature_winter_wind',TB,.5,dur=e-TB,bus=amb,fi=.4,lp=2500)
    elif c=='you':ambient('city_munich_night',s,.3);steps('foley_rock_walk',a+.05,a+1.15,.33,.5);put('fauna_old_dog-02',a+1.5,.10,.9,1500)
    elif c=='sister':ambient('city_munich_night',s,.25);steps('foley_rock_run',a,e-.1,.285,.42);[put('foley_hinge-02',a+k*.57,.09,1.7) for k in range(int(d/.57))]
    elif c=='dad':ambient('nature_normandy_waves',s,.5);put('city_ferry_lower_aft',a,.3,dur=d,bus=amb,lp=300,fi=.3);steps('foley_wood_walk',a+.1,e-.1,.42,.6,rate=.85);put('foley_wood_shift-02',a+.6,.35,.8);put('fauna_crow_caw-02',a+1.2,.10,1.6)
    elif c in('leak','kids','tank','inside'):
        ambient('city_courtyard_drips',s,.35)
        for k in range(int(d/.55)):put(v('foley_mud_drop'),a+.3+k*.55,.42,rng.uniform(.9,1.2))
        put('foley_bubble-01',a+d*.45,.3,.7);put('foley_ooze-03',a+d*.7,.35,.8)
    elif c=='mom':
        ambient('city_clockroom',s,.45);put('nature_winter_wind',a,.18,dur=d,bus=amb,lp=1200,fi=.3);put('motion_metal_scrape-01',w+.05,.75,.36,900);put('foley_sheet_flex-02',w+.1,.7,.35,1200);put('foley_wood_rattle-03',w+.55,.45,.9);put('foley_wood_rattle-01',w+.95,.35,.9)
    elif c=='office':ambient('city_clockroom',s,.35);[put(f'foley_sheet_flex-0{1+k%2}',a+.1+k*.35,.28,1.1) for k in range(6)];put('motion_paper_slap-01',w+.5,.5)
    elif c in('paint','hidden'):ambient('city_factory',s,.12,1200);[put('foley_cloth_sweep-0%d'%(1+k%2),a+k*.33,.42,.9+.25*(k%2)) for k in range(int(d/.33))];[put(v('foley_mud_drop'),a+.5+k*.7,.3) for k in range(int(d/.7))]
    elif c in('burst','shake','nottrain'):
        put('nature_thunder',a,.6,.6,220,d,.2,amb,.2)
        if c!='burst':
            for k in range(int(d/.16)):put(v(['foley_rubble','foley_wood_rattle'][k%2],3),a+k*.16,.12+.25*k*.16/d,rng.uniform(.9,1.3))
            if c=='nottrain':put('motion_metal_scrape-03',a+d*.45,.7,.35,900);put('foley_sheet_flex-01',a+d*.7,.8,.4)
        if c=='burst':
            b=a+d*.35;put('foley_splinter-01',a+.15,.6,.6);put('foley_sheet_flex-01',a+.35,.9,.5);put('foley_break-01',b-.05,1.,.6);put('motion_hammer_low-01',b,1.,.6);put('boom-01',b,1.1,.55);put('boom-03',b+.1,.8,.4);put('foley_sheet_hit-01',b+.25,.8,.5);put('motion_clank-02',b+.55,.6,.6);put('motion_clank-01',b+.9,.5,.7)
            put('nature_auvergne_torrent',b,1.,.6,1500,e-b,.1,amb,.15);put('foley_mud_land-01',b+.3,.8,.5);put('foley_mud_land-03',b+.6,.8,.5)
    elif c in('wave','run','firehouse'):
        ambient('nature_auvergne_torrent',s,1.,1600,.55);put('nature_lista_breakers',a,.7,.6,dur=d,bus=amb,lp=900)
        if c=='run':steps('foley_tile_run',a,e-.3,.2125,.5)
        if c=='firehouse':
            b=a+.62;put('boom-01',b,.95,.6);put('foley_break-01',b+.03,.9,.6);put('foley_splinter-01',b+.2,.7,.6);put('foley_mud_land-01',b,.9,.45);put('foley_rubble-01',b+.55,.7,.7)
        for k in range(int(d/.3)):n,q=[('foley_wood_drop',4),('foley_rubble',3),('foley_topple',3),('foley_splinter',3),('foley_tumble',4)][rng.integers(5)];put(v(n,q),a+k*.3+rng.uniform(0,.15),.35,rng.uniform(.6,.9))
    elif c=='rescue':ambient('nature_winter_wind',s,.3);[(put(v('foley_mud_pull'),a+.15+k*.6,.75,.7),put(v('foley_mud_walk'),a+.45+k*.6,.6,.75),put('foley_ooze-0%d'%(1+k%4),a+.3+k*.6,.35,.7)) for k in range(int(d/.6))];put('foley_hinge-01',a+1,.15,.8)
    elif c=='home':ambient('city_clockroom',s,.25);q=s['words'][3]['s'] if len(s['words'])>6 else a;put('creak-02',q,.9,.55);put('motion_door_latch-03',q-.1,.4);steps('foley_mud_walk',q+.3,a+d*.58,.63,.65,rate=.8);[put(v('foley_mud_drop'),a+d*.6+k*.45,.4) for k in range(int(d*.4/.45))]
    elif c=='noon':ambient('nature_park_birds',s,.3);[put('motion_clank-03',a+.1+k*.62,.22,.5,1400) for k in range(3)];put('fauna_old_dog-02',a+2.1,.1,.9,1500)
    elif c=='train':ambient('city_newark_rail',s,.95);[put('foley_steel_close-0%d'%(1+k%2),a+k*.21,.4,.6) for k in range(int(d/.21))]
    elif c=='stairs':
        ambient('nature_mill_dam',s,.5,1000,.6);steps('foley_wood_run',a,a+d*.42,.2326,.55);put('foley_ooze-01',a+d*.5,.8,.4);put('foley_mud_land-02',a+d*.55,.8,.45);put('foley_bubble-03',a+d*.75,.5,.5)
    elif c=='thick':ambient('nature_winter_wind',s,.75);[(put('foley_sticky-0%d'%(1+k%4),a+.4+k*.95,.7,.6),put('foley_mud_pull-04',a+.75+k*.95,.7,.55)) for k in range(int(d/.95))]
    elif c=='count':ambient('nature_normandy_waves',s,.4,900);ambient('nature_winter_wind',s,.25)
    elif c=='bomb':ambient('city_clockroom',s,.25);put('motion_paper_slap-02',a+.28,.8);put('motion_page_turn-01',a,.5);put('motion_pencil_sketch-02',a+.9,.25)
    elif c=='court':
        ambient('city_clockroom',s,.45);[put('foley_mallet-01',a+k/1.5,.75,.55) for k in range(int(d*1.5)+1)];[put(v('motion_paper_slap',4),a+k*d/8.5,.28,1.1) for k in range(1,7)]
    elif c=='knew':ambient('city_clockroom',s,.3);put('motion_page_turn-02',a,.4);put('motion_pencil_sketch-01',a+.35,.55,1.4);put('foley_deep_hit-02',a+.65,.6,.8)
    elif c=='search':[put(v('motion_typewriter',3),a+d*.42+k*(d*.4)/20,.38,rng.uniform(.95,1.05)) for k in range(20)]
    elif c=='again':ambient('nature_park_birds',s,.35);put('foley_cloth_sweep-02',a,.4,.9);put('nature_miguel_wind',a,.3,1.5,1400,dur=d,bus=amb,fi=.3)
# ---------- music: real sampled instruments ----------
def midi(notes,progs,name,gain):
    m=mido.MidiFile(ticks_per_beat=1000);tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=1000000));ev=[]
    for ch,(p,vol,pan) in progs.items():ev+= [(0,0,mido.Message('program_change',channel=ch,program=p)),(0,0,mido.Message('control_change',channel=ch,control=7,value=vol)),(0,0,mido.Message('control_change',channel=ch,control=10,value=pan)),(0,0,mido.Message('control_change',channel=ch,control=91,value=70))]
    for ch,n,t,d,ve in notes:
        if t<0:continue
        ev+=[(int(t*1000),2,mido.Message('note_on',channel=ch,note=int(n),velocity=int(np.clip(ve,1,127)))),(int((t+d)*1000),1,mido.Message('note_off',channel=ch,note=int(n)))]
    ev.sort(key=lambda q:(q[0],q[1]));l=0
    for t,_,q in ev:tr.append(q.copy(time=t-l));l=t
    m.save(f'{B}/{name}.mid');subprocess.run(['fluidsynth','-ni','-q','-g',str(gain),'-r',str(SR),'-R','1','-F',f'{B}/{name}.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',f'{B}/{name}.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    a,_=sf.read(f'{B}/{name}.wav');a=a.mean(1);a=np.pad(a,(0,max(0,N-len(a))))[:N];return a/(np.abs(a).max()+1e-9)
mus=np.zeros(N);TE=next((q['s'] for q in segs if q['scene']=='again'),TOT+9)
if BU: # sunny travel tune: plucked guitar strum, marimba, whistle, pizzicato bass, claps
    n=[];bt=60/126;ch=[(60,64,67),(65,69,72),(67,71,74),(60,64,67)];mel=[79,76,79,84,81,79,77,81,83,79,74,79,84,83,79,76];k=0
    for t,Z in((TS,TB),(TE+.15,TOT)):
     while t<Z-.05:
         c=ch[(k//4)%4];n.append((3,c[0]-24+(7 if k%2 else 0),t,bt*.8,98))
         for o,ve in((0,72),(.5,58),(.75,66)):
             for i,q in enumerate(c):n.append((0,q,t+bt*o+i*.009,bt*.4,ve))
         n.append((1,c[k%3]+12,t,bt*.5,92));n.append((1,c[(k+1)%3]+12,t+bt/2,bt*.4,74));n.append((2,mel[k%16],t,bt*.9,88))
         n.append((9,36 if k%2==0 else 39,t,.1,88));n.append((9,70,t+bt/2,.1,70));t+=bt;k+=1
    h=midi(n,{0:(24,100,50),1:(12,104,78),2:(78,74,60),3:(32,112,64),9:(0,92,64)},'happy',.7);cut=int(TB*SR)
    sl=int(.28*SR);src=h[cut-sl:cut+2].copy();pos=np.cumsum(np.linspace(1,.05,sl));h[cut-sl:cut]=np.interp(np.clip(pos,0,sl),np.arange(len(src)),src)*np.linspace(1,.3,sl);h[cut:int(min(TE,TOT)*SR)]=0;mus+=h*.62   # tape-stop on the drop
n=[];prog=[(45,52,57,60),(41,53,57,60),(38,50,53,57),(40,52,56,59)];t=TB+.35 if BU else 0;k=0;bar=2.4
mood=lambda t:next((MOOD.get(s['scene'],'calm') for s in segs if t<s['e']),'sad')
while t<min(TE,TOT)-.6:
    c=prog[k%4];m=mood(t+.3);n.append((1,c[0],t,bar*1.05,74 if m!='chaos' else 110))          # cello drone
    if m in('calm','sad'):
        for i,q in enumerate([c[1]+12,c[3]+12,c[2]+12,c[3]+12]):n.append((0,q,t+i*bar/4+rng.uniform(0,.02),bar*.7,58-6*(i%2)))
        if m=='sad':n.append((2,[72,69,65,68][k%4],t,bar*1.0,66))                                    # solo viola-like line
        elif k%2==0:n.append((0,[76,72,77,71][k%4],t+bar*.5,bar,50))
    if m=='uneasy':
        for i in range(8):n.append((4,c[0]+(12 if i%4==0 else 0)+(1 if i==6 else 0),t+i*bar/8,.16,78 if i%4==0 else 60))  # pizzicato heartbeat
        n.append((3,c[2]+12,t,bar,52));n.append((3,c[2]+13,t+bar*.5,bar*.5,46));n.append((6,[88,87,84,83][k%4],t+bar*.25,bar*.6,54))
    if m in('tense','chaos'):
        lo=m=='chaos'
        for i in range(16 if lo else 12):q=bar/(16 if lo else 12);n.append((7,c[0]-(0 if i%3 else 12),t+i*q,q*.8,118 if i%4==0 else 92));n.append((7,c[1]+(1 if i%4==3 else 0),t+i*q,q*.8,84))
        for q in(c[1]+12,c[2]+12,c[2]+13 if lo else c[3]+12):n.append((3,q,t,bar,100 if lo else 64))
        for i in range(8 if lo else 4):n.append((5,36+(7 if i%4==3 else 0),t+i*bar/(8 if lo else 4),.5,124 if i%2==0 else 98))
        if lo:n.append((8,c[0]+12,t,bar,112))
    t+=bar;k+=1
for s in segs:
    if s['scene'] in('burst',):n+= [(5,36,s['s']+(s['e']-s['s'])*.35,1.5,127),(8,33,s['s']+(s['e']-s['s'])*.35,2.,120)]
DP={0:(0,96,58),1:(42,92,70),2:(41,84,54),3:(44,80,64),4:(45,96,48),5:(116,112,64),6:(10,74,84),7:(48,96,64),8:(58,92,64)}
MY=ep.get('mystic')   # mystical story music + voice, see mystic.py
if MY:
    import mystic;TI=lambda t:next((MY['map'].get(q_['scene'],'wonder') for q_ in segs if t<q_['e']),'sorrow');n,DP=mystic.score(TB+.3 if BU else 0,min(TE,TOT)-.4,TI,MY,np.random.default_rng(zlib.crc32(ep['title'].encode())))
elif HAS:n,DP=EPMUS()
dk=midi(n,DP,'dark',.6);f_=np.ones(N);z=int(TE*SR);f_[z:]=0;f_[max(0,z-SR//2):z]*=np.linspace(1,0,len(f_[max(0,z-SR//2):z]));dk*=f_
LV=dict(calm=.5,uneasy=.5,tense=.75,chaos=1.,sad=.55,bright=.4)
if HAS:LV.update(EPLV)
if MY:
    LV=mystic.LV;mood=TI;r_=np.random.default_rng(5);h_=r_.normal(0,1,int(4.5*SR))*np.exp(-np.arange(int(4.5*SR))/SR/1.25);h_=flt(h_,'low',2600);h_/=np.sqrt((h_**2).sum());dk=dk+.55*fftconvolve(dk,h_)[:N];dk*=f_   # long dark hall around the music
# level every mood to the same programme loudness, then apply LV
pw=np.sqrt(fftconvolve(dk**2,np.ones(SR)/SR,'same').clip(1e-9));tg=np.array([LV[mood(i/10)] for i in range(int(N/SR*10)+1)]);env=np.interp(np.arange(N)/SR*10,np.arange(len(tg)),np.convolve(np.pad(tg,4,'edge'),np.ones(9)/9,'valid'))
mus+=np.tanh(dk*env*.16/np.maximum(pw,.02))*.95*(MY.get('level',1.7) if MY else 1)
# ---------- mix ----------
vt=np.zeros(N)
for i,s in enumerate(segs):
    a,sr=sf.read(f'{B}/l{i:02d}.wav');a=resample_poly(a,147,80) if sr==24000 else a;j=int(s['s']*SR);vt[j:j+len(a)]+=a[:N-j]
if MY:   # the narrator stands in a dark hall: clean voice in front, a soft low shadow and a long tail behind it (opening and ending stay dry)
    wet=np.zeros(N);SK=('globe','city','land','again','sub','search')
    for s_ in segs:
        if s_['scene'] not in SK:a_,b_=int(s_['s']*SR),int(s_['e']*SR);wet[a_:b_]=vt[a_:b_]
    lv_=np.sqrt((vt[np.abs(vt)>.01]**2).mean());rev=flt(flt(fftconvolve(wet,np.concatenate([np.zeros(int(.055*SR)),h_]))[:N],'high',220),'low',3200)
    sh=np.zeros(N)
    for d_,g_ in((.011,.6),(.19,.34),(.38,.2)):sh[int(d_*SR):]+=g_*flt(wet,'low',1500)[:N-int(d_*SR)]
    mr=np.sqrt((rev[np.abs(wet)>.01]**2).mean());vt_dry=vt.copy();vt=vt+rev*(lv_*MY.get('hall',.26)/mr)+sh*MY.get('shadow',.22)
ir=load('room_hall');fx=fx+.22*fftconvolve(fx,ir/np.sqrt((ir**2).sum()))[:N]
vt/=np.abs(vt).max();ve=fftconvolve(np.abs(vt),np.ones(int(.2*SR))/(.2*SR),'same');ve=np.clip(ve/ve.max()*3,0,1)
if ep.get('dyn'):   # acted voice: music and effects step back further under quiet lines, so a whisper is heard
    q=np.ones(N)
    for i,s_ in enumerate(segs):
        j,e_=int(s_['s']*SR),min(N,int(s_['s']*SR)+int(sf.info(f'{B}/l{i:02d}.wav').duration*SR));x_=vt[j:e_];x_=x_[np.abs(x_)>.004];q[j:e_]=np.clip((np.sqrt((x_**2).mean()) if len(x_) else .1)/.16,.3,1)
    w_=int(.25*SR);q=np.convolve(np.pad(q,w_,'edge')[::100],np.ones(2*w_//100)/(2*w_//100),'same');q=np.interp(np.arange(N),np.arange(len(q))*100-w_,q);ve=np.clip(ve*2.5,0,1);fx,amb,mus=[z_*(q if z_.ndim==1 else q[:,None]) for z_ in(fx,amb,mus)]
MD=.58 if MY else .72
mix=vt*.95+np.tanh(fx)*ep.get('fx_gain',.42)*(1-.78*ve)+np.tanh(amb)*ep.get('amb_gain',.30)*(1-.72*ve)+mus*ep.get('mus_gain',.40)*(1-MD*ve)
mix=mix[:int(TOT*SR)];k=int(.5*SR);mix[-k:]*=np.linspace(1,0,k);mix/=np.abs(mix).max()/.95;sf.write(f'{B}/mix.wav',mix.astype(np.float32),SR)
lu=lambda p:float(re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-nostats','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
g=-14-lu(f'{B}/mix.wav')
for _ in range(4):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{B}/mix.wav','-af',f'volume={g:.2f}dB,alimiter=limit=0.7:attack=2:release=60:level=false','-ar','48000',f'{B}/audio_master.wav'],check=True);I=lu(f'{B}/audio_master.wav')
    if abs(I+14)<.25:break
    g+=-14-I
rms=lambda q,m:20*np.log10(np.sqrt((q[m]**2).mean())+1e-9);sp=ve[:len(mix)]>.35
bg=(mix*0+ (np.tanh(fx)*.42*(1-.78*ve)+np.tanh(amb)*.30*(1-.72*ve)+mus*ep.get('mus_gain',.40)*(1-MD*ve))[:len(mix)]);print('LUFS',I,'| voice vs background while speaking: %.1f dB'%(rms(vt[:len(mix)]*.95,sp)-rms(bg,sp)))
for s in segs:
    a,b=int(s['s']*SR),int(s['e']*SR);q=lambda z:20*np.log10(np.sqrt((z[a:b]**2).mean())+1e-9);print(f"{s['scene']:8} voice {q(vt*.95):6.1f} music {q(mus*ep.get('mus_gain',.40)*(1-MD*ve)):6.1f} fx {q(np.tanh(fx)*.42*(1-.78*ve)):6.1f} amb {q(np.tanh(amb)*.30*(1-.72*ve)):6.1f}")
