# New Jersey 1917: a merry one-step on an upright piano with clarinet -> celesta + theremin glow waltz -> broken music box, ticking watches -> solo cello -> strings that do not give up
MOOD.update(you='rag',job='rag',glow='glow',shine='glowup',lips='sly',ldp='clock',safe='hang',course='rag2',lamp='lull',hair='glow',teeth='glowup',years='box',pull='ill',never='ill',chair='cello',remember='hush',masks='ill',harvard='pulse',perfect='rag2',changed='ill',court='march',oath='cello',speak='rise',bones='glow',still='glow',search='box')
EPLV=dict(rag=.55,rag2=.5,glow=.55,glowup=.65,sly=.5,clock=.6,hang=.35,lull=.45,box=.5,ill=.55,cello=.65,hush=0.,pulse=.6,march=.65,rise=.85)
def EPFX(s,a,e,d,c,w):
    W=[q['s'] for q in s['words']]
    tick=lambda t0,t1,iv=.25,g=.35,r=1.6:[put('motion_hinge_chirp-01' if 0 else 'foley_steel_close-0%d'%(1+k%2),t0+k*iv,g,r*(1. if k%2 else 1.15),6000,.05) for k in range(int((t1-t0)/iv))]
    if c=='you':
        ambient('city_courtyard_drips',s,.08);steps('foley_tile_walk',a,W[2],.19,.4);put('motion_paper_slap-01',W[2]+.05,.5);put('motion_page_turn-01',W[2]+.25,.4);ambient('room_hall',s,.2)
    elif c=='job':
        [put('motion_pencil_sketch-02',a+.08+k*.33,.45,1.3,dur=.25) for k in range(3)];tick(W[2],W[6],.25,.25,2.);t=W[6];put('nature_thunder',t,.7,.6,400,e-t,.3,amb);put('boom-03',t+.15,.35,.4);tick(t,e,.25,.5)
    elif c=='glow':put('foley_steel_close-01',a+.2,.7,1.8);put('arcana_giant-03',a+.25,.25,1.7,fo=.5);tick(a+.4,e,.25,.22);ambient('nature_winter_wind',s,.15)
    elif c=='shine':steps('foley_wood_walk' if 0 else 'foley_tile_walk',a,e,.21,.4);[put('foley_cloth_sweep-0%d'%(1+k%3),a+.1+k*.42,.25,1.4) for k in range(5)]
    elif c=='lips':ambient('room_hall',s,.2);put('foley_cloth_sweep-02',a+.05,.3);put('foley_swish_light-02',W[2]+.15,.5,1.7);put('foley_bubble-01',W[6]+.05,.3,1.9)
    elif c=='ldp':
        put('foley_bubble-02',W[0]+.1,.6,2.1);put('foley_bubble-01',W[1]+.14,.8,1.1);put('motion_pencil_sketch-02',W[2]+.1,.7,1.1,dur=.35);t=W[3];iv=.17;k=0
        while t<e-.1:put(['foley_bubble-02','foley_bubble-01','motion_pencil_sketch-02'][k%3],t,.45,[2.1,1.2,1.5][k%3],dur=.16);t+=iv;iv=max(.085,iv*.965);k+=1
    elif c=='safe':tick(a,e,.5,.3);put('foley_cloth_sweep-01',a+.1,.2)
    elif c=='course':put('foley_cloth_sweep-03',a+.05,.35);put('foley_swish_wide-01',W[2],.45,1.2);put('foley_wood_drop-01',W[2]+.15,.5,1.5)
    elif c=='lamp':ambient('nature_closed_hearth',s,.12);put('creak-02',a+.1,.25,1.2);put('foley_steel_close-02',W[3]+.28,.9,1.9);put('arcana_giant-03',W[3]+.34,.22,1.5,fo=.5)
    elif c=='hair':ambient('nature_winter_wind',s,.18);put('foley_cloth_sweep-01',a+.1,.3,1.2);put('foley_cloth_sweep-02',W[3]+.05,.5,.8);put('foley_cloth_sweep-03',W[3]+.6,.4,.9)
    elif c=='teeth':ambient('nature_winter_wind',s,.18);put('arcana_implosion-02',W[1]+.5,.35,.9,3000);put('boom-02',W[2],.35,.4)
    elif c=='years':[put('motion_page_turn-0%d'%(1+k%2),a+.02+k*.17,.6,1.2) for k in range(5)];put('foley_deep_hit-02',W[3]+.1,.4,.6);put('foley_deep_hit-02',W[7]+.05,.5,.55)
    elif c=='pull':ambient('room_hall',s,.2);put('motion_metal_scrape-01',a+.15,.35,1.5,3000,.5);put('foley_splinter-01',a+.72,.6,1.5,dur=.3);[put('foley_scrape_ring-0%d'%(1+k%2),W[5]+t,.9,2.2,dur=.5) for k,t in enumerate((.2,.72,1.22))]
    elif c=='never':tick(a,e,.5,.3);put('foley_scrape_ring-01',e-.35,.35,2.3,dur=.4)
    elif c=='chair':ambient('nature_winter_wind',s,.45);put('creak-01',a+.15,.6,.75);put('foley_cloth_sweep-02',W[4]+.05,.4,.8)
    elif c=='remember':put('arcana_implosion-01',a,.5,.6,1500,d);[put('foley_deep_hit-01',a+.1+k*.6,.7,.5,300) for k in range(2)]
    elif c=='masks':ambient('room_hall',s,.3);put('nature_winter_wind',a,.5,.7,700,d,bus=amb);[put('foley_bubble-0%d'%(1+k%3),a+.1+k*.3,.4,.7) for k in range(5)];put('foley_scrape_ring-02',a+.4,.35,1.6)
    elif c=='harvard':put('motion_pencil_sketch-02',a+.05,.6,1.2,dur=.8);put('motion_paper_slap-01',W[3]+.05,.9)
    elif c=='perfect':[put('motion_hammer-01' if 0 else 'foley_steel_close-02',a+.15+k*.37,.45,.9) for k in range(5)]
    elif c=='changed':[put('motion_pencil_sketch-02',a+.03+k*.11,.8,.9,dur=.14) for k in range(4)];put('foley_deep_hit-03',a+.82,.9,.8);put('foley_wood_drop-01',a+.82,.8,.7)
    elif c=='court':ambient('city_courtyard_drips',s,.1);ambient('nature_winter_wind',s,.3);steps('foley_rock_walk',a,e,.46,.5,rate=.9)
    elif c=='oath':ambient('room_hall',s,.3);put('foley_wood_drop-02' if 0 else 'foley_wood_drop-01',a+.05,.7,.7);put('foley_cloth_sweep-03',W[3]+.1,.5,.7);put('foley_cloth_sweep-01',W[3]+1.0,.5,.7)
    elif c=='speak':ambient('room_hall',s,.3);put('motion_paper_slap-01',W[3]+.15,.8,.9);put('motion_page_turn-02',W[3]+.4,.5)
    elif c=='bones':ambient('nature_winter_wind',s,.25);[put('foley_wood_rattle-0%d'%(1+k%3),a+.1+k*.5,.2,1.6) for k in range(3)];t=W[6];iv=.16
    elif c=='still':ambient('nature_winter_wind',s,.5);put(v('fauna_crow_caw',3),a+.1,.25,.8);put('boom-03',W[2],.4,.3)
    elif c=='search':put('motion_paper_slap-01',a,.4);[put(v('motion_typewriter',3),a+d*.42+k*(d*.4)/12,.38,rng.uniform(.95,1.05)) for k in range(12)]
    else:return False
    if c=='bones':
        while t<e-.05:put('foley_steel_close-01',t,.35,1.9,6000,.05);t+=iv;iv=max(.05,iv*.93)
    return True
def EPMUS():
    P={0:(3,112,58),1:(71,92,80),2:(32,108,64),3:(8,104,50),4:(48,92,64),5:(78,72,76),6:(42,118,60),7:(10,96,70),8:(89,80,64),10:(56,70,90),11:(43,104,64)}  # honkytonk clarinet bass celesta strings whistle cello musicbox pad mutedtrumpet contrabass
    n=[];q=.2;end=min(TE,TOT)-.4;t=TB+.35;k=0
    rag=[72,76,79,0,81,79,0,76, 77,0,74,77,0,74,71,0, 72,76,79,0,84,83,0,81, 79,0,74,76,72,0,0,0];wal=[76,0,79,83,0,79,78,0,74,71,0,0,76,0,79,84,0,83,79,0,76,78,0,0];box=[76,75,76,71,74,72,69,0,64,69,72,0];cel=[57,64,60,59,57,56,52,57]
    while t<end:
        m=mood(t+.02);b=k%8;B=k//8
        if m in('rag','rag2'):
            dn=-3 if m=='rag2' else 0;R=[48,43,48,43][B%4]+dn;Ch=[(60,64,67),(59,62,65),(60,64,69),(59,62,67)][B%4]
            if b in(0,4):n.append((2,R-(5 if b==4 else 0),t,q*1.5,108));n.append((0,R,t,q,88))
            if b in(2,6):[n.append((0,z+dn,t,q*.7,74)) for z in Ch]
            z=rag[k%32]
            if z:n.append((0,z+dn,t,q*1.1,98));n.append((1 if m=='rag' else 10,z+dn,t,q*1.2,84))
        if m in('glow','glowup','lull'):
            b3=k%12//2;B3=k//12;R=[40,43,45,38][B3%4]
            if k%12==0:n.append((8,R+24,t,q*12,76));n.append((8,R+31,t,q*12,66));n.append((11,R-4+4,t,q*11,64))
            z=wal[k%24]
            if z:n.append((3,z+12,t,q*4,92 if m!='lull' else 68))
            if k%2==0:n.append((3,[64,71,76,79,76,71][b3],t,q*3,58))
            if m=='glowup' and z:n.append((5,z+12,t,q*2.2,84));
            if m=='glowup' and k%4==0:n.append((4,z or 71,t,q*4,76))
        if m=='sly':
            if b in(0,3,6):n.append((2,[40,43,45,46][(k//2)%4],t,q*.9,100))
            if b in(2,7):n.append((10,[63,64][b//7],t,q*.6,78))
        if m=='clock':
            n.append((3,[88,83][k%2],t,q*.5,84));b%2==0 and n.append((2,40+(k//2)%5,t,q*.8,98));b==0 and n.append((4,64+B%3,t,q*8,70))
        if m=='hang' and b in(0,4):n.append((8,63,t,q*5,76));n.append((8,64,t,q*5,70))
        if m in('box','ill'):
            z=box[(k//2)%12] if k%2==0 else 0
            if z:n.append((7,z+12-(1 if m=='ill' and (k//2)%5==3 else 0),t+(.03 if m=='ill' else 0),q*3,90))
            if b==0:n.append((11,33 if B%2==0 else 32,t,q*8,92 if m=='ill' else 64))
            if m=='ill' and b==0:n.append((4,69,t,q*8,62));n.append((4,70,t,q*8,58))
        if m=='cello' and b in(0,4):n.append((6,cel[(k//4)%8],t,q*4.4,104));b==0 and n.append((8,45,t,q*8,62))
        if m=='pulse':n.append((6,[45,52,45,53,45,52,45,56][b],t,q*.8,98));b==0 and n.append((4,69+B%3,t,q*8,82))
        if m in('march','rise'):
            n.append((11,33,t,q*1.2,104)) if b in(0,4) else None;n.append((6,[45,52,57,52,48,52,57,52][b],t,q*1.1,94))
            if b in(0,4):
                C=[(57,60,64),(53,57,60),(55,60,64),(55,59,62)][(k//8)%4] if m=='march' else [(60,64,69),(60,65,69),(60,64,67),(59,62,67)][(k//8)%4]
                [n.append((4,z+(12 if m=='rise' else 0),t,q*4.2,92 if m=='march' else 108)) for z in C]
        t+=q;k+=1
    return n,P
