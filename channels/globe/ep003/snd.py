# Pompeii 79 AD: lyre, pan flute and frame drum on a sunny street -> taiko and low brass -> bare wind -> lyre theme comes back slowly
MOOD.update(you='day',dog='day2',shake='odd',always='day',nobody='odd',oven='oven',boom='boom',cloud='doom',stones='flee',leave='flee',back='part',pillow='flee',roofs='flee',where='lost',inside='lamp',choice='beat',run='flee',dark='night',bark='hope',dawn='hope',surge='doom',gone='hush',still='ash',dig='wonder',bread='wonder',search='ash')
EPLV=dict(day=.6,day2=.5,odd=.5,oven=.45,boom=.0,doom=1.,flee=.9,part=.6,lost=.55,lamp=.45,beat=.75,night=.5,hope=.6,hush=0.,ash=.5,wonder=.6)
def EPFX(s,a,e,d,c,w):
    W=[q['s'] for q in s['words']];dog=lambda t,g=.4,r=1.1:put('fauna_old_dog-0%d'%rng.integers(1,4),t,g,r,4500,.5)
    if c=='you':
        ambient('nature_park_birds',s,.25);steps('foley_rock_run',a,W[4],.2,.45);dog(a+.35,.28,1.25);dog(a+1.0,.28,1.3);put('nature_closed_hearth',W[4],.6,dur=e-W[4],bus=amb,fi=.1);put('foley_wood_shift-02',W[4]+.1,.35,1.2);put('foley_wood_drop-01',W[8],.5,1.1);put('foley_cloth_sweep-01',W[8]+.15,.2,1.8)
    elif c=='dog':ambient('nature_park_birds',s,.2);[dog(a+.05+k*.5,.34,1.05) for k in range(int(d/.5))]
    elif c=='shake':
        put('nature_thunder',a,.5,.5,200,d,.2,amb,.2);[put(v('foley_wood_rattle',3),a+.1+k*.28,.28,1.3) for k in range(int(d/.28))];[put('motion_pencil_sketch-02',a+.05+k*.22,.4,.7,dur=.2) for k in range(4)];put('foley_break-02',W[3]+.9,.45,1.3)
    elif c=='always':put('nature_closed_hearth',a,.5,dur=d,bus=amb);put('foley_cloth_sweep-02',W[4],.4,1.1)
    elif c=='nobody':
        ambient('nature_park_birds',s,.15);t=W[2];put('nature_thunder',t,.9,.4,160,e-t,.3,amb,.3);[put('foley_bubble-0%d'%(1+k%3),t+.1+k*.3,.55,.35) for k in range(6)];put('arcana_giant-02',t+.1,.35,.5)
    elif c=='oven':put('foley_scrape_ring-01',a+.1,.25,1.3);t=W[2];put('nature_closed_hearth',t,1.,dur=e-t,bus=amb,fi=.1);put('foley_scrape_ring-02',t+.15,.5,.6);put('foley_wood_shift-03',t+.8,.4,.9)
    elif c=='boom':
        ambient('nature_winter_wind',s,.12);t=W[2];put('boom-01',t,1.1,.5);put('boom-03',t+.05,.9,.35);put('arcana_implosion-02',t,.7,.5);put('foley_deep_hit-03',t,1.,.5);put('nature_thunder',t,1.,.6,500,e-t+.3,.3,amb);[put(v('foley_rubble',3),t+.5+k*.3,.5,.7) for k in range(4)]
    elif c=='cloud':ambient('nature_thunder',s,1.,350,.6);put('nature_lista_breakers',a,.5,.4,500,d,bus=amb);t=W[6];put('nature_winter_wind',t,.7,dur=e-t,bus=amb,fi=.3);put('arcana_implosion-01',t,.4,.5)
    elif c in('stones','leave','pillow','roofs','where','run','back','inside','choice'):
        ins=c in('leave','back');ambient('nature_thunder',s,.45,260,.6);n=int(d/(.12 if not ins else .3))
        for k in range(n):put(['foley_rock_walk','foley_dirt_walk','foley_tile_walk'][k%3]+'-0%d'%rng.integers(1,4),a+k*d/n+rng.uniform(0,.05),rng.uniform(.12,.3),rng.uniform(1.2,2.),None if not ins else 1200)
        if c=='stones':put('foley_rock_walk-01',a+.14,.7,1.4);put('foley_rock_walk-02',a+.48,.6,1.6);put('foley_rock_walk-04',a+.64,.6,1.5)
        if c=='leave':put('nature_closed_hearth',a,.5,dur=d,bus=amb);put('foley_cloth_sweep-03',W[2]+.05,.7,1.1);put('foley_swish_wide-01',W[2]+.3,.5)
        if c=='back':put('nature_closed_hearth',a,.8,dur=W[3]-a,bus=amb,fo=.3);put('motion_metal_scrape-02',W[3]+.05,.5,.6,1800,.6);put('foley_steel_close-01',W[3]+.68,1.,.55);put('foley_deep_hit-01',W[3]+.68,.5,.7)
        if c=='pillow':steps('foley_rubble',a+.2,e,.5,.3,3,.9)
        if c=='roofs':t=W[2]+.3;put('foley_splinter-01',t,1.,.6);put('foley_break-01',t+.05,.9,.55);put('boom-02',t+.1,.8,.6);put('foley_rubble-01',t+.3,.8,.6);put('foley_tumble-02',t+.5,.7,.7)
        if c=='where':put('foley_swish_light-02',W[2]+.3,.3,.8)
        if c=='inside':put('creak-01',a+.05,.35,.8)
        if c=='choice':[(put('foley_deep_hit-01',a+.1+k*.62,.8,.55,300),put('foley_deep_hit-01',a+.28+k*.62,.55,.5,300)) for k in range(int(d/.62))]
        if c=='run':steps('foley_rubble',a,e,.19,.45,3,1.2)
    elif c=='dark':ambient('nature_winter_wind',s,.6);steps('foley_dirt_walk',a+.1,e,.52,.5,rate=.8);ambient('nature_thunder',s,.3,200,.5)
    elif c=='bark':ambient('nature_desert_wind',s,.4);dog(W[1]-.02,.95,1.1);dog(W[1]+.42,.8,1.15);dog(W[1]+.85,.8,1.1);steps('foley_dirt_walk',W[1]+.2,e,.14,.4,rate=1.3)
    elif c=='dawn':ambient('nature_desert_wind',s,.4);put('foley_cloth_sweep-01',a+.02,.6,.9);[put('foley_cloth_sweep-02',a+.2+k*.16,.15,2.) for k in range(4)]
    elif c=='surge':put('nature_lista_breakers',a,1.2,.45,900,d+.1,bus=amb,fi=.3);put('nature_auvergne_torrent',a,.8,.4,700,d,bus=amb,fi=.3);put('boom-03',a+.5,.9,.35);put('arcana_giant-04',a+.6,.5,.5);[put(v('foley_rubble',3),a+.5+k*.2,.5,.6) for k in range(int(d/.2)-2)]
    elif c in('gone','still'):ambient('nature_winter_wind',s,.55 if c=='gone' else .35,1800);c=='still' and put('foley_deep_hit-02',W[4],.5,.5)
    elif c=='dig':ambient('nature_park_birds',s,.5);t=W[4];put('foley_dirt_walk-02',t,.4);put('motion_hinge_chirp-01',t+.35,.3,.6);put('creak-02',t+.3,.8,.55);put('motion_metal_scrape-01',t+.4,.4,.5,1500)
    elif c=='bread':ambient('room_hall',s,0.);put('foley_cloth_sweep-02',a+.05,.25,.8);put('city_courtyard_drips',a,.3,dur=d,bus=amb)
    elif c=='search':put('motion_paper_slap-01',a,.4);[put(v('motion_typewriter',3),a+d*.42+k*(d*.4)/13,.38,rng.uniform(.95,1.05)) for k in range(13)]
    else:return False
    return True
def EPMUS():
    P={0:(46,112,50),1:(75,92,76),2:(117,118,60),3:(116,122,64),4:(48,96,64),5:(57,100,60),6:(43,108,64),7:(15,84,84),8:(52,84,64),10:(54,80,44)}  # harp panflute tom taiko strings trombone bass dulcimer choir tambourine
    n=[];q=.21;end=min(TE,TOT)-.4;t=TB+.35;k=0
    # E phrygian dominant tune, 7/8
    mel=[76,0,77,80,0,77,76, 74,0,76,77,0,76,74, 72,0,74,76,0,74,72, 71,0,68,71,0,0,0];slow=[76,77,80,77,76,74,72,71]
    while t<end:
        m=mood(t+.02);b=k%7;B=k//7;root=[40,41,38,40][B%4]
        if m in('day','day2'):
            if b in(0,2,4):n.append((0,root+12,t,q*2,92 if b==0 else 70))
            n.append((0,[64,68,71,76,71,68,64][b]+(0 if B%4!=1 else 1),t,q*1.5,60))
            z=mel[k%28]
            if z and m=='day':n.append((1,z,t,q*1.9,92))
            if z and m=='day2':n.append((7,z,t,q*1.5,86))
            if b in(0,3,5):n.append((2,45 if b==0 else 52,t,.3,86));n.append((10,62,t+q/2,.1,70))
        if m in('odd','oven'):
            if b==0:n.append((6,28+12,t,q*7,92));n.append((4,64,t,q*7,58));n.append((4,65,t+q*3,q*4,52))
            if m=='oven':n.append((7,[88,89,92,89,88,86,85][b],t,q,62))
            elif b in(0,3):n.append((2,41,t,.4,88))
        if m in('doom','flee'):
            n.append((3,[36,0,43,36,0,43,43][b] or 36,t,.4,122 if b in(0,3) else 84));n.append((6,28+(1 if b>4 else 0)+12,t,q*.7,110));n.append((4,64+[0,1,4,1,0,1,4][(b+B)%7],t,q*.8,92))
            if b in(0,3,5):n.append((2,48-b,t,.3,112))
            if b==0:
                n.append((5,[40,41,44,41][B%4],t,q*(6.5 if m=='doom' else 2.5),122));m=='doom' and [n.append((8,z,t,q*7,110)) for z in[(64,68,71),(65,69,72),(64,67,70),(65,68,74)][B%4]]
            if m=='flee' and b==3:n.append((0,slow[B%8]+12,t,q*3,84))
        if m in('part','lost','hope'):
            if b==0:n.append((4,52,t,q*7,70));n.append((4,[59,60,57,59][B%4],t,q*7,64))
            if b in(0,3):n.append((1 if m!='part' else 0,slow[(k//3)%8],t,q*3.4,92));
            if m=='hope':n.append((0,[64,68,71,76,80,76,71][b],t,q*3,66))
        if m=='lamp':
            if b==0:n.append((8,52,t,q*7,80));n.append((8,53,t+q*3,q*4,70));n.append((6,40,t,q*7,80))
        if m=='beat':
            if b in(0,1,3,5):n.append((3,36,t,.4,112));
            if b==0:n.append((4,76,t,q*7,70));n.append((4,77,t,q*7,66))
        if m in('night','ash'):
            if b==0:n.append((6,40,t,q*7,78));n.append((1,slow[(B*2)%8]-12,t,q*6.5,84))
            if m=='ash' and b in(0,4):n.append((0,slow[(k//4)%8]-12,t,q*4,74))
        if m=='wonder':
            n.append((0,[52,59,64,68,71,68,64][b],t,q*3,70))
            if b in(0,4):n.append((1,slow[(k//4)%8],t,q*4,88))
            if b==0:n.append((4,64,t,q*7,62));n.append((4,71,t,q*7,58))
        t+=q;k+=1
    return n,P
