# Boston 1919: an old street waltz (accordion, upright piano) that goes wrong; ticking, low brass and a groaning steel tank
MOOD.update(you='waltz',dad='waltz',tank='big',inside='big',leak='waltz2',candy='waltz2',sister='waltz2',mom='groan',warn='sly',paint='sly',hidden='sly',noon='noon',shake='tick',train='tick',nottrain='hush',burst='chaos',wave='chaos',run='chaos',firehouse='chaos',stairs='chaos2',black='after',thick='after',hold='pull',door='mute',alive='warm',count='lament',bomb='sly',court='slow',knew='truth',search='lament')
EPLV=dict(waltz=.55,big=.6,waltz2=.55,groan=.45,sly=.5,noon=.5,tick=.7,hush=0.,chaos=1.,chaos2=.9,after=.45,pull=.8,mute=0.,warm=.65,lament=.55,slow=.45,truth=.6)
def EPFX(s,a,e,d,c,w):
    W=[q['s'] for q in s['words']]
    if c=='you':
        ambient('nature_park_birds',s,.16);steps('foley_rock_run',a+.05,a+1.35,.26,.45);put('foley_cloth_sweep-02',a+.5,.16,1.3)
        t=W[4];put('nature_normandy_waves',t,.55,dur=e-t,bus=amb,fi=.1);put('city_ferry_lower_aft',t,.35,dur=e-t,bus=amb,lp=300,fi=.1);steps('foley_wood_walk',t+.1,e-.1,.42,.6,rate=.85);put('fauna_crow_caw-02',t+.5,.12,1.6)
    elif c=='tank':ambient('nature_winter_wind',s,.25);put('motion_metal_scrape-01',a+.3,.35,.3,500);put('foley_deep_hit-02',W[6] if len(W)>6 else a+1,.5,.7);[put('foley_mallet-02',W[11]+k*.13,.4,.7+.1*k) for k in range(5)]
    elif c=='inside':ambient('city_courtyard_drips',s,.25);[put('foley_bubble-0%d'%(1+k%3),a+.15+k*.5,.4,.45+.1*(k%3)) for k in range(int(d/.5))];put('foley_ooze-03',a+.6,.6,.5)
    elif c=='leak':ambient('city_courtyard_drips',s,.35);put('foley_ooze-02',a+.1,.6,.8);put('foley_bubble-01',a+.6,.35,1.)
    elif c=='candy':ambient('nature_park_birds',s,.2);put('foley_sticky-01',W[-1]+.45,.35,1.4)
    elif c=='sister':ambient('nature_park_birds',s,.2);[put(v('foley_mud_drop'),a+.15+k*.4,.35,1.1) for k in range(3)];steps('foley_rock_walk',W[3],e-.1,.33,.45);[put('foley_hinge-02',W[3]+k*.5,.1,1.7) for k in range(3)]
    elif c=='mom':ambient('city_clockroom',s,.4);t=W[4] if len(W)>4 else a+1.5;put('foley_wood_rattle-03',W[1],.35,.9);put('motion_metal_scrape-01',t-.1,.95,.33,900);put('foley_sheet_flex-02',t+.15,.8,.35,1200)
    elif c=='warn':ambient('city_clockroom',s,.3);[put(f'foley_sheet_flex-0{1+k%2}',a+.1+k*.35,.3,1.1) for k in range(4)]
    elif c=='paint':put('motion_hammer_low-01',W[2],.45,1.1);t=W[5] if len(W)>5 else w;[put('foley_cloth_sweep-0%d'%(1+k%2),t+.05+k*.4,.6,.9+.25*(k%2)) for k in range(2)]
    elif c=='hidden':ambient('city_factory',s,.1,1200);[put('creak-0%d'%(1+k%3),a+.2+k*.8,.22,1.1) for k in range(2)];[put(v('foley_mud_drop'),a+.4+k*.45,.35) for k in range(4)]
    elif c=='noon':
        put('motion_page_turn-02',a+.1,.6);ambient('nature_park_birds',s,.3);[put('motion_clank-03',W[2]+k*.55,.32,.5,1400) for k in range(3)];put('foley_cloth_sweep-03',W[2]+.5,.25,1.6);put('fauna_old_dog-02',W[4] if len(W)>4 else w,.1,.9,1500)
    elif c=='stairs':ambient('nature_mill_dam',s,.6,1000,.6);steps('foley_wood_run',a,e-.1,.25,.6);put('foley_ooze-01',a+d*.5,.8,.4);put('foley_mud_land-02',a+d*.55,.8,.45);put('foley_bubble-03',a+d*.75,.5,.5)
    elif c=='black':ambient('nature_mill_dam',s,.55,700,.5);put('foley_ooze-03',W[2],.8,.4);put('foley_wood_drop-02',W[2]+.5,.35,.7);put('foley_bubble-02',e-.7,.5,.5)
    elif c=='hold':ambient('nature_winter_wind',s,.3);[(put(v('foley_mud_pull'),a+.1+k*.6,.8,.7),put('foley_ooze-0%d'%(1+k%4),a+.3+k*.6,.4,.7)) for k in range(int(d/.6))]
    elif c=='door':ambient('city_clockroom',s,.6);t=W[3];put('motion_door_latch-03',t-.12,.55);put('creak-02',t,.95,.6);put('nature_winter_wind',t,.45,dur=e-t,bus=amb,fi=.2);steps('foley_mud_walk',t+.7,e,.55,.6,rate=.8)
    elif c=='alive':put('foley_cloth_sweep-01',a+.05,.5,.9);put('foley_cloth_sweep-03',W[2],.3,.9);ambient('city_clockroom',s,.15)
    elif c=='bomb':ambient('city_clockroom',s,.2);[put('foley_spring-01',a+t,.22,2.2) for t in(.25,.95)];put('motion_paper_slap-02',W[4],.9);put('boom-01',W[-1],.35,.8)
    elif c=='knew':ambient('city_clockroom',s,.3);put('motion_page_turn-02',a,.4);[put('motion_pencil_sketch-01',a+.15+k*.17,.5,1.5) for k in range(3)];put('foley_deep_hit-02',a+.65,.7,.8);t=W[5];[put(v('foley_mud_drop'),t+.1+k*.4,.45) for k in range(4)]
    elif c=='search':put('motion_paper_slap-01',a,.4);[put(v('motion_typewriter',3),a+d*.42+k*(d*.4)/20,.38,rng.uniform(.95,1.05)) for k in range(20)]
    else:return False
    return True
def EPMUS():
    P={0:(21,84,48),1:(3,100,74),2:(71,92,58),3:(43,112,64),4:(47,118,64),5:(58,108,56),6:(44,92,70),7:(40,100,56),8:(48,96,64),9:(0,80,64),10:(115,92,80)}  # accordion honkytonk clarinet contrabass timpani tuba tremolo violin strings - woodblock
    n=[];q=.36;end=min(TE,TOT)-.4;t=TB+.35;k=0
    mel=[76,0,74,72,0,69, 71,0,72,68,0,64, 69,0,71,72,0,76, 74,0,71,69,0,0];ch=[(45,57,60,64),(40,56,59,64),(41,57,60,65),(40,56,59,62)]
    hit={s['s'] for s in segs if s['scene']=='burst'}
    while t<end:
        m=mood(t+.02);c=ch[(k//6)%4];b=k%3;up=0
        if m in('waltz','waltz2','big'):
            if b==0:n.append((3,c[0]-(0 if m!='big' else 12),t,q*1.6,96))
            else:[n.append((1,z,t,q*.6,66)) for z in c[1:]]
            z=mel[k%24]
            if z and m!='big':n.append((0 if m=='waltz' else 2,z,t,q*1.9,88))
            if m=='waltz2' and b==0:n.append((1,z+12 if z else 81,t,q,64))
            if m=='big' and k%6==0:n.append((5,c[0]-12+12,t,q*5.5,84));n.append((8,c[1],t,q*6,70));n.append((8,c[2],t,q*6,66))
        if m=='groan' and k%6==0:n.append((3,33,t,q*6,96));n.append((6,57,t,q*6,64));n.append((6,58,t+q*3,q*3,60))
        if m=='sly':
            n.append((3,[45,0,48,0,44,0][k%6] or 40,t,q*.5,92 if k%2==0 else 50))
            z=[69,68,0,64,65,0,63,64,0,60,59,0][k%12]
            if z:n.append((2,z-12,t,q*.7,86))
            if b==2:n.append((10,70,t+q/2,.1,60))
        if m=='noon':
            if b==0:n.append((3,45,t,q*1.4,70))
            z=mel[k%24]
            if z:n.append((1,z+12,t,q*2,70))
        if m=='tick':
            for i in range(2):n.append((10,76-5*(i%2),t+i*q/2,.1,96))
            n.append((6,45+min(12,(k%18)//2),t,q,88));n.append((6,46+min(12,(k%18)//2),t,q,72));n.append((3,33,t,q*.6,100))
        if m in('chaos','chaos2'):
            for i in range(4):n.append((3,33+(1 if i==3 else 0),t+i*q/4,q*.2,112));n.append((6,69+[0,1,3,1][(i+k)%4],t+i*q/4,q*.25,96))
            n.append((4,33 if k%2==0 else 40,t,.5,124));n.append((4,33,t+q/2,.4,96))
            if k%3==0:n.append((5,[33,34,32,33][(k//3)%4],t,q*2.7,122));[n.append((8,z,t,q*3,104)) for z in[(57,60,64),(58,61,64),(56,60,63),(57,61,66)][(k//3)%4]]
            if m=='chaos2':n.append((8,69+(k%9),t,q,92))
        if m=='after' and k%6==0:n.append((3,33,t,q*6,92));n.append((7,[76,75,72,71][(k//6)%4],t,q*6,70));n.append((8,45,t,q*6,60))
        if m=='pull':
            n.append((3,33,t,q*.6,104));n.append((4,33,t,.4,90 if k%2==0 else 60));n.append((6,57+(k%12)//2,t,q,90))
        if m=='warm':
            if k%3==0:[n.append((8,z,t,q*3.2,92)) for z in[(53,60,65,69),(55,60,64,72),(57,60,65,76),(55,59,62,74)][(k//3)%4]]
            n.append((7,[72,0,76,77,0,76,79,0,77,76,0,72][k%12] or 72,t,q*1.5,92))
        if m in('lament','slow'):
            if b==0:n.append((1,c[0],t,q*3,66))
            z=mel[(k//2)%24]
            if m=='lament' and z and k%2==0:n.append((7,z,t,q*2.4,84))
            if m=='slow' and b==0:n.append((10,64,t,.1,64));n.append((2,c[2],t,q*3,62))
        if m=='truth':
            if b==0:n.append((3,33,t,q*3,104));n.append((5,33+(k//3)%2,t,q*2.6,96));n.append((6,[57,58,60,61][(k//3)%4],t,q*3,88))
            n.append((10,70,t,.1,70))
        t+=q;k+=1
    for h in hit:n+=[(4,33,h+.5,1.5,127),(5,28,h+.5,1.8,124)]
    return n,P
