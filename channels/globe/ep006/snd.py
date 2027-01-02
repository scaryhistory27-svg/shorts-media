# Portland 1859: the music IS the telegraph - a dot-dash rhythm on pizzicato and woodblock; parlour clarinet waltz -> choir + glass under the red sky -> tremolo sparks -> silence -> the same rhythm comes back alone, then the whole sky sings
MOOD.update(you='wire',tom='wire2',sky='omen',birds='odd',read='odd',wakes='ghost',spark='storm',touch='storm',unplug='fade',click='none',ask='ghost',better='ghost2',runs='skysing',sun='solar',storm='solar2',today='dark',willdo='dark2',search='wireend')
EPLV=dict(wire=.55,wire2=.6,omen=.7,odd=.55,ghost=.6,storm=.85,fade=.3,none=0.,ghost2=.65,skysing=.95,solar=.6,solar2=.95,dark=.6,dark2=.75,wireend=.5)
PT=[1,0,1,1,1,0,1,0,0,1,1,1,0,1,0,0]
def EPFX(s,a,e,d,c,w):
    W=[q['s'] for q in s['words']]
    def key(t0,t1,g=.45,sp=11,r=2.3):
        import math
        for i in range(math.ceil(t0*sp),int(t1*sp)+1):   # exactly the rhythm the hand plays in scenes2.js
            if PT[i%16] and not PT[(i-1)%16]:put('foley_steel_close-01',i/sp+.02,g,r,7000,.07)
    zap=lambda t,g=.5:put('foley_splinter-0%d'%rng.integers(1,4),t,g,rng.uniform(1.8,2.6),9000,.16)
    if c=='you':ambient('city_clockroom',s,.25);key(a,W[2],.5);put('foley_swish_light-01',W[2],.4);put('nature_miguel_wind',W[2],.3,1.2,1500,e-W[2],.2,amb,.1);key(W[2],e,.25,11,2.8)
    elif c=='tom':ambient('city_clockroom',s,.2);key(a+.1,W[5],.5,11,2.);put('foley_wood_shift-02',W[5]+.05,.4);put('foley_wood_shift-03',W[5]+.2,.4)
    elif c=='sky':ambient('nature_winter_wind',s,.3);put('arcana_implosion-01',W[3]-.05,.6,.5,1800);put('nature_thunder',W[3],.5,.45,220,e-W[3],.3,amb,.1)
    elif c=='birds':put('nature_park_birds',a,1.1,1.,None,d,.2,amb,.1);ambient('nature_winter_wind',s,.25)
    elif c=='read':ambient('nature_winter_wind',s,.3);put('motion_page_turn-01',a+.05,.7);put('motion_paper_crush-01',a+.4,.25);put('foley_hinge-01',W[5]+.1,.3,1.1)
    elif c=='wakes':ambient('nature_winter_wind',s,.25);key(a+.28,e,.75,15,2.)
    elif c=='spark':
        for k in range(16):zap(a+k*.1,.55)
        put('arcana_giant-01',a,.35,1.6,fo=.4);put('nature_closed_hearth',W[3]-.1,1.1,1.,None,e-W[3]+.1,.2,amb,.05);put('foley_swish_wide-02',W[3],.7,1.);[put('foley_sheet_hit-0%d'%(1+k%4),W[3]+.2+k*.24,.45,1.2) for k in range(4)]
    elif c=='touch':put('nature_closed_hearth',a,.6,1.,None,d,.2,amb);zap(a+.1,.4);put('foley_wood_run-01',a+.02,.5)
    elif c=='unplug':
        ambient('room_hall',s,.2);[put('foley_bubble-0%d'%(1+k%3),a+.05+k*.2,.35,1.8) for k in range(3)];put('foley_steel_close-02',a+.47,.9,1.2);[zap(a+.48+k*.06,.6) for k in range(4)];put('foley_deep_hit-02',W[5],.5,.5,300)
    elif c=='click':put('foley_steel_close-01',W[0]+.05,1.1,2.,7000,.09);put('foley_steel_close-01',W[1]+.05,1.1,2.,7000,.09);key(W[2]+.05,e,.6)
    elif c in('ask','better'):ambient('nature_winter_wind',s,.25);key(a,e,.4,11,2. if c=='ask' else 2.3)
    elif c=='runs':put('nature_miguel_wind',a,.5,.9,1800,d,.3,amb,.1);key(a,W[4],.4,11,2.8);put('arcana_giant-03',W[4],.4,.8,fo=.8);key(W[4],e,.3,11,3.2)
    elif c=='sun':put('motion_pencil_sketch-02',a+.05,.7,1.,dur=.9);ambient('city_clockroom',s,.25);put('arcana_giant-02',W[4]+.1,.6,.8,fo=.6);put('boom-02',W[4]+.16,.6,.6)
    elif c=='storm':put('nature_closed_hearth',a,.8,.6,900,d,.2,amb,.1);put('nature_miguel_wind',a,.9,.6,1500,d,.3,amb,.2);put('boom-01',a+.9,1.,.6);put('foley_deep_hit-03',a+.92,.8,.5);put('foley_scrape_ring-01',a+.95,.3,.5,2500,1.2,.4)
    elif c=='today':put('city_munich_night',a,.7,1.,None,.9,.4,amb);[put('foley_steel_close-02',a+.42+k*.24,.6,.7+.04*k,2500) for k in range(7)];put('nature_winter_wind',a+.9,.5,1.,None,max(.3,d-.9),.2,amb,.3)
    elif c=='willdo':put('nature_closed_hearth',a,1.,.5,700,d,.3,amb,.1);put('nature_thunder',a,.7,.4,160,d,.3,amb,.1);put('boom-03',W[-1],.6,.5)
    elif c=='search':put('motion_paper_slap-01',a,.4);[put(v('motion_typewriter',3),a+d*.42+k*(d*.4)/14,.38,rng.uniform(.95,1.05)) for k in range(14)]
    else:return False
    return True
def EPMUS():
    P={0:(45,108,50),1:(115,84,80),2:(71,96,64),3:(9,80,76),4:(48,94,64),5:(52,104,64),6:(42,116,58),7:(43,112,64),8:(44,104,64),9:(46,92,72),10:(47,112,64),11:(92,80,64),12:(60,100,54)}  # pizzicato woodblock clarinet glockenspiel strings choir cello contrabass tremolo harp timpani glasspad horn
    n=[];q=2/11;end=min(TE,TOT)-.4;t=math_t0(TB+.3,q);k=int(round(t/q));end_k=0
    R=[45,41,48,43];H=[(60,64,69),(60,65,69),(60,64,67),(59,62,67)];mel=[76,0,0,79,0,0,81,0,79,0,76,0,72,0,0,0,74,0,0,76,0,0,77,0,76,0,74,0,71,0,0,0]
    while t<end:
        m=mood(t+.02);b=k%8;i=k%16;B=k//8;r=R[B%4];h=H[B%4];on=PT[(k*2)%16]
        if m in('wire','wire2','wireend'):
            if on:n.append((0,h[k%3],t,q,94));n.append((1,76,t,q*.5,60))
            if b==0:n.append((7,r-12,t,q*3,84));
            if b%2==0:n.append((9,(r,)[0]+[0,7,12,16 if B%4 else 15][b//2],t,q*3,70))
            z=mel[k%32]
            if z and m!='wireend':n.append((2,z,t,q*2.4,92));m=='wire2' and n.append((12,z-12,t,q*2.4,66))
        if m=='omen':
            if b==0:[n.append((5,z,t,q*8.5,104)) for z in((57,60,64) if B%2==0 else (56,60,63))];n.append((7,33-(B%2),t,q*8.5,108));n.append((10,33,t,q*3,100))
            if b%2==0:n.append((3,[88,92,93,96][(k//2)%4],t,q*3,64))
        if m=='odd':
            if b in(0,3,6):n.append((0,[57,60,63][b//3],t,q,96))
            if b==0:n.append((11,68,t,q*8,84));n.append((5,57+B%2,t,q*8,70))
            if on and b%2==1:n.append((3,[93,92,88,87][(k//2)%4],t,q*2,72))
        if m in('ghost','ghost2'):
            if on:n.append((0,45 if m=='ghost' else h[0]-12,t,q,104));n.append((1,70,t,q*.5,70))
            if b==0:n.append((11,57,t,q*9,90));n.append((11,63 if m=='ghost' else 64,t,q*9,80));n.append((7,33,t,q*8,84))
            if m=='ghost2' and b in(0,4):n.append((6,[69,67,65,64][(k//4)%4]-12,t,q*4.2,92))
        if m=='storm':
            n.append((6,[45,45,51,45,50,45,48,46][b],t,q*.9,112));b%4==0 and n.append((10,33,t,q*2,116))
            if b%4==0:[n.append((8,z+(B%2),t,q*4,104)) for z in(69,72,75)]
            on and n.append((3,93,t,q,84))
        if m=='fade' and b==0:n.append((8,69,t,q*6,54));n.append((7,33,t,q*6,70))
        if m in('skysing','solar','solar2'):
            if b==0:
                [n.append((5,z+(12 if m=='skysing' else 0),t,q*8.4,112 if m!='solar' else 84)) for z in h];n.append((7,r-12,t,q*8.4,110));m!='solar' and [n.append((4,z,t,q*8.4,106)) for z in h]
            if m!='solar2':b%2==0 and n.append((9,h[(k//2)%3]+12,t,q*4,84))
            if m=='skysing' and on:n.append((3,h[k%3]+24,t,q*2,78));n.append((0,h[k%3],t,q,90))
            if m=='solar2':n.append((6,r+[0,0,7,0,8,0,7,3][b],t,q*.9,110));b%4==0 and n.append((10,r-12 if r>43 else 33,t,q*3,116));b==0 and n.append((12,h[1],t,q*6,104));b==4 and n.append((12,h[2],t,q*4,104))
        if m in('dark','dark2'):
            if b==0:n.append((7,28+5,t,q*9,110));n.append((8,68+B%2,t,q*8,78));m=='dark2' and [n.append((5,z,t,q*8.4,100)) for z in(57,60,63)]
            if b in(0,4):n.append((6,[45,48,47,44][(k//4)%4],t,q*4.3,100))
            if on:n.append((1,64,t,q*.5,54))
        t+=q;k+=1
    return n,P
def math_t0(t,q):
    import math
    return math.ceil(t/q)*q
