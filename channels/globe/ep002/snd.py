# Strasbourg 1518: stomps locked to the dance beat (BT, global time, same as scenes.js) + lute / fiddle / pipe / drum
BT=.46
FALL_HIT=.88  # = ST.FALL.hit in scenes.js
MOOD.update(tease='ob2',cant='ob1',take='sad',you='calm',bake='calm',hungry='uneasy',step='thin',dance='mute',nomusic='mute',husband='ob1',drop='ob1',rise='ob1',feet='ob2',thirty='ob2',tap='mute',hold='ob1',doctor='uneasy',cure='uneasy',build='fest0',band='fest',crowd='wild',faces='wild',mytap='night',ban='stopped',wagon='sad',shrine='holy',stops='holy',home='calm',count='uneasy',why='uneasy',empty='sad',search='sad')
EPLV=dict(thin=.25,mute=0.,ob1=.62,ob2=.8,fest0=.6,fest=.95,wild=1.,night=.4,stopped=0.,holy=.5)
def beats(a,e,T=BT):
    k=int(np.ceil(a/T-1e-6))
    while k*T<e:yield k,k*T;k+=1
def stomp(a,e,g=.6,n='foley_rock_run',rate=.8):
    for k,t in beats(a,e):put(v(n),t,g*rng.uniform(.85,1.1),rate*rng.uniform(.94,1.06));put('foley_cloth_sweep-0%d'%(1+k%3),t+.18,.13*g/.6,1.5)
def crowdst(a,e,m,g=.3):
    for _ in range(int((e-a)*m)):put(v(['foley_rock_run','foley_dirt_walk','foley_tile_run'][rng.integers(3)]),rng.uniform(a,e-.1),g*rng.uniform(.5,1),rng.uniform(.65,1.05))
def EPFX(s,a,e,d,c,w):
    W=[q['s'] for q in s['words']]
    if c=='tease':crowdst(a,e,30,.35);stomp(a,e,.8);put('foley_deep_hit-02',a,.6,.8)
    elif c=='cant':stomp(a,e,.55)
    elif c=='you':ambient('nature_park_birds',s,.2);steps('foley_rock_walk',a+.05,a+1.2,.3,.45);[put('foley_hinge-02',a+k*.6,.08,1.6) for k in range(2)]
    elif c=='bake':put('foley_wood_shift-01',a+.2,.35,.9);put('foley_wood_shift-02',a+1.1,.3,.8);put('nature_winter_wind',W[4],.5,dur=e-W[4],bus=amb,lp=1600,fi=.3);put('fauna_crow_caw-01',W[4]+.35,.28);ambient('city_factory',s,.1,700)
    elif c=='hungry':ambient('city_munich_night',s,.25);put('fauna_old_dog-02',a+2.,.08,.9,1500);put('foley_cloth_sweep-02',W[3],.2)
    elif c=='step':ambient('nature_park_birds',s,.35);put('creak-02',a+.15,.5,.8);put('motion_door_latch-03',a+.1,.35);steps('foley_rock_walk',a+.75,e-.5,.42,.45)
    elif c in('dance','nomusic'):ambient('city_munich_night',s,.18);stomp(a,e,.85 if c=='dance' else .7)
    elif c=='husband':stomp(a,e,.5)
    elif c=='drop':F=a+d*.56;stomp(a,F,.5);put('foley_cloth_sweep-01',F+.05,.35);put('foley_heavy_drop-02',F+.33,.5,1.);put('foley_heavy_drop-01',F+FALL_HIT,1.,.75)
    elif c=='rise':put('foley_cloth_sweep-03',a+.1,.35);put('foley_cloth_sweep-02',a+.5,.3);stomp(a+1.05,e,.5);ambient('nature_park_birds',s,.2)
    elif c=='feet':stomp(a,e,.85,'foley_tile_run',.75);put('foley_splinter-02',a+.6,.3,1.3)
    elif c=='thirty':stomp(a,e,.5);crowdst(a,e,16)
    elif c=='tap':ambient('city_clockroom',s,.25);[put('foley_wood_walk-0%d'%(1+k%4),t,.95,.95) for k,t in beats(W[4],e)]
    elif c=='hold':stomp(a,e,.6,'foley_wood_run',.8);put('creak-03',a+.9,.3,.9)
    elif c=='doctor':ambient('city_clockroom',s,.3);put('motion_page_turn-02',a+.1,.4);[put('foley_deep_hit-02',W[3]+k*.5,.5,.8) for k in range(2)]
    elif c=='cure':put('motion_paper_slap-01',a+.1,.35);put('foley_mallet-01',W[2]+.50,.9,.7)
    elif c=='build':ambient('city_munich_night',s,.2);[put('foley_mallet-0%d'%(1+k%2),a+.1+k*.294,.5,rng.uniform(.95,1.2)) for k in range(int(d/.294))];put('foley_wood_drop-02',a+.8,.4)
    elif c=='band':ambient('city_munich_night',s,.2);[put('foley_mallet-0%d'%(1+k%2),a+.1+k*.294,.5,rng.uniform(.95,1.2)) for k in range(int((W[6]-a)/.294))];crowdst(W[6],e,8,.2)
    elif c=='crowd':crowdst(a,e,46,.34);stomp(a,e,.5)
    elif c=='faces':crowdst(a,e,26,.26);stomp(a,e,.45)
    elif c=='mytap':ambient('nature_winter_wind',s,.3);[put('foley_wood_walk-0%d'%(1+k%4),t,.8,1.15) for k,t in beats(W[2],e)];put('creak-01',a+.2,.35,.8)
    elif c=='ban':[put('foley_mallet-01',a+.33+k*.4545,.9,.8) for k in range(2)];put('foley_heavy_drop-02',W[4]+.66,.8,1.1);put('foley_wood_rattle-02',W[4]+.72,.5);ambient('nature_winter_wind',s,.3)
    elif c in('wagon','take'):ambient('nature_winter_wind',s,.3);[put('foley_wood_rattle-0%d'%(1+k%3),a+k*.38,.26,rng.uniform(.75,.95)) for k in range(int(d/.38))];[put('creak-0%d'%(1+k%3),a+.2+k*.9,.28,.75) for k in range(int(d/.9))]
    elif c=='shrine':ambient('nature_winter_wind',s,.2);[put(v('foley_tile_walk'),t,.45,.85) for k,t in beats(a,e)]
    elif c=='stops':
        t=a;k=0
        while t<a+1.2:put(v('foley_tile_walk'),t,.5*(1-(t-a)/1.5),.85);t+=.25+.1*k;k+=1
        ambient('nature_winter_wind',s,.25)
    elif c=='home':ambient('nature_park_birds',s,.3);put('foley_wood_shift-02',a+.3,.3)
    elif c=='count':ambient('city_clockroom',s,.35);put('motion_page_turn-01',a,.5);[put('motion_pencil_sketch-0%d'%(1+k%2),W[3]+k*.55,.4,1.2) for k in range(3)]
    elif c=='why':put('nature_thunder',W[2],.9,1.,1200,W[4]-W[2]+.3,.2,amb);put('boom-01',W[2],.5,.8);put('fauna_crow_caw-02',W[2]+.3,.2);[put('foley_deep_hit-02',W[4]+k*.42,.5,.85) for k in range(3)]
    elif c=='empty':ambient('nature_winter_wind',s,.5)
    else:return False
    return True
def EPMUS():
    n=[];P={0:(24,112,50),1:(110,92,74),2:(74,100,56),3:(109,74,64),4:(116,112,64),5:(42,96,60),6:(52,96,64),7:(10,92,76),8:(48,90,64)}   # lute fiddle recorder bagpipe taiko cello choir musicbox strings
    jig=[69,72,76,74,72,71, 69,71,72,71,68,64, 69,72,76,77,76,74, 72,71,68,69,69,64];bass=[45,45,52,40]
    end=min(TE,TOT)-.4;k=int(np.ceil((TB+.35)/BT));S=BT/3
    while k*BT<end:
        t=k*BT;m=mood(t+.02);b=bass[(k//2)%4];J=[jig[(k*3+i)%24] for i in range(3)];acc=k%2==0
        if m=='calm':
            n.append((0,[45,52,57,60,53,57,60,64,43,50,55,59,52,56,59,64][k%16]+(0),t,1.4,72));n.append((0,[69,72,71,76,72,69,67,71][k%8],t+BT/2,1.1,54))
            if k%8==0:n.append((5,[45,41,43,40][(k//8)%4],t,BT*8,56))
        if m in('uneasy','thin'):
            n.append((0,b+12*(k%2),t,.5,70 if m=='uneasy' else 46))
            if k%4==0:n.append((1,[57,58,57,56][(k//4)%4],t,BT*4,58));n.append((5,45,t,BT*4,62))
        if m in('ob1','ob2','fest0','fest','wild'):
            h=dict(ob1=0,ob2=1,fest0=2,fest=3,wild=4)[m]
            for i,q in enumerate(J):n.append((1,q,t+i*S,S*.8,(88 if i==0 else 70)+h*4))
            n.append((5,b,t,BT*.8,92));n.append((4,41 if acc else 48,t,.3,70+h*12))
            if h>=1:n.append((4,55,t+2*S,.2,62+h*8))
            if h>=2:
                for i,q in enumerate(J):n.append((0,q-12,t+i*S,S,70))
            if h>=3:
                for i,q in enumerate(J):n.append((2,q+12,t+i*S,S*.85,98))
                if k%4==0:n.append((3,45,t,BT*4,80));n.append((3,52,t,BT*4,74))
            if h>=4:
                for i,q in enumerate(J):n.append((2,q+13,t+i*S+.012,S*.8,66))
                n.append((8,[57,58][(k//2)%2],t,BT,88));n.append((8,63,t,BT,76));n.append((4,36,t,.4,122))
        if m=='night':
            n.append((7,J[0]+12,t,1.2,76));n.append((7,J[2]+12,t+BT*.66,1.,54))
            if k%4==0:n.append((1,56,t,BT*4,40))
        if m=='sad':
            n.append((0,[45,52,57,60,41,48,53,57][k%8],t,1.4,66))
            if k%4==0:n.append((1,[72,69,68,64][(k//4)%4],t,BT*4,74));n.append((5,[45,41,40,40][(k//4)%4],t,BT*4,66))
        if m=='holy' and k%4==0:
            for q in[(57,60,64),(53,57,60),(55,59,62),(52,56,59)][(k//4)%4]:n.append((6,q,t,BT*4.2,84))
        k+=1
    return n,P
