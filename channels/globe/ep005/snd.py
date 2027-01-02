# Pennsylvania 1981: porch guitar + banjo + harmonica -> low drone under the street -> silence, drop -> pounding cello rescue -> lonely harmonica over an empty road
MOOD.update(you='porch',snow='porch',veg='porch2',lucky='warmoff',coal='drone',gas='creep',val='lullaby',open='hang',root='pound',help='pound',steam='fog',cousin='chase',air='after',leave='empty',five='empty',still='drone2',search='porchsad')
EPLV=dict(porch=.55,porch2=.6,warmoff=.45,drone=.6,creep=.55,lullaby=.5,hang=.35,pound=.85,fog=.5,chase=.9,after=.55,empty=.65,drone2=.7,porchsad=.5)
def EPFX(s,a,e,d,c,w):
    W=[q['s'] for q in s['words']]
    burn=lambda t0,t1,g=.5:(put('nature_closed_hearth',t0,g,.8,None,t1-t0,.2,amb,.15),put('nature_thunder',t0,g*.6,.5,160,t1-t0,.3,amb,.2))
    if c=='you':ambient('nature_winter_wind',s,.22);[put(v('foley_mud_walk'),a+k*.36,.5,1.25) for k in range(int((W[4]-a)/.36)+1)];put('foley_cloth_sweep-02',W[4]+.15,.5);put('foley_cloth_sweep-03',W[4]+.55,.4,1.2)
    elif c=='snow':ambient('nature_winter_wind',s,.5);put('fauna_old_dog-02',a+.8,.12,.9,1500);put('foley_swish_light-01',W[5],.4)
    elif c=='veg':ambient('nature_park_birds',s,.2);put('foley_mud_pull-01',a+.15,.8);put('foley_mud_drop-02',a+.55,.5);put('foley_cloth_sweep-01',a+.3,.3)
    elif c=='lucky':ambient('nature_winter_wind',s,.3);put('nature_closed_hearth',a,.2,.6,500,d,.2,amb)
    elif c=='coal':put('foley_deep_hit-02',a,.6,.6);ambient('nature_winter_wind',s,.2);burn(W[3]-.1,e,.9);put('arcana_implosion-01',W[3]-.05,.45,.6,1500)
    elif c=='gas':ambient('nature_winter_wind',s,.25);put('motion_metal_scrape-01',a+.1,.45,1.3,3000,.7);put('foley_water_drop-01',a+.9,.6);put('foley_bubble-02',W[5],.5,.8);put('foley_bubble-01',W[5]+.4,.5,.9);put('foley_bubble-03',W[5]+.8,.5,1.1)
    elif c=='val':ambient('nature_winter_wind',s,.25);put('motion_paper_slap-01',a+.1,.4);put('arcana_implosion-02',W[2],.2,.6,900)
    elif c=='open':
        t=W[3];ambient('nature_winter_wind',s,.3);[put(v('foley_dirt_walk'),a+.05+k*.42,.5) for k in range(int((t-a)/.42))]
        put('foley_splinter-02',t,.6,.8);put('foley_rubble-01',t+.28,1.,.8);put('boom-02',t+.3,.9,.7);put('foley_deep_hit-03',t+.32,.9,.6);put('foley_swish_wide-01',t+.55,.7,.7);put('foley_rubble-02',t+.7,.6,.7)
    elif c=='root':burn(a,e,.7);put('creak-01',a+.02,.9,.9);put('foley_wood_shift-01',a+.05,.8,.8);put('creak-02',a+.8,.6,1.1);[put(v('foley_mud_drop'),a+.3+k*.37,.4,.8) for k in range(5)];put('nature_miguel_wind',W[5],.6,.6,900,e-W[5],.2,amb,.1)
    elif c=='help':burn(a,e,.7);[put('foley_rubble-0%d'%(1+k%3),a+.3+k*.8,.3,1.2) for k in range(2)];put('creak-02',a+.5,.5,1.)
    elif c=='steam':put('nature_mill_dam',a,.5,1.5,None,d,.3,amb,.05);put('foley_deep_hit-01',W[3],.5,.5,300)
    elif c=='cousin':
        ambient('nature_winter_wind',s,.3);[put(v('foley_dirt_walk'),a+.04+k*.2,.75,1.15) for k in range(int((W[4]-a)/.2))]
        for k in range(3):put('foley_cloth_sweep-0%d'%(1+k),W[4]+k*.42,.6,.8);put('foley_mud_pull-0%d'%(1+k),W[4]+.08+k*.42,.6,.9)
    elif c=='air':ambient('nature_winter_wind',s,.35);t=W[5]+.12;iv=.2
    elif c=='leave':ambient('nature_winter_wind',s,.5);put('motion_hammer_low-01',a+.12,.9);put('motion_hammer_low-02',a+.5,.7);[put('foley_topple-0%d'%(1+k%3),W[5]+.1+k*.27,.4,.9) for k in range(5)]
    elif c=='five':put('city_munich_night',a,.5,1.,None,W[5]-a,.1,amb);put('nature_winter_wind',W[5]-.1,.7,1.,None,e-W[5]+.1,.2,amb,.1);put('boom-03',W[5]+.02,.6,.6)
    elif c=='still':ambient('nature_winter_wind',s,.5);put('fauna_crow_caw-01',a+.5,.3,.8);burn(W[5]-.1,e,1.);put('arcana_implosion-01',W[5],.5,.5,1500)
    elif c=='search':put('motion_paper_slap-01',a,.4);[put(v('motion_typewriter',3),a+d*.42+k*(d*.4)/9,.38,rng.uniform(.95,1.05)) for k in range(9)]
    else:return False
    if c=='air':
        while t<e-.05:put('foley_steel_close-01',t,.4,2.2,6000,.05);t+=iv;iv=max(.07,iv*.9)
    return True
def EPMUS():
    P={0:(24,104,50),1:(105,92,78),2:(22,96,64),3:(32,104,64),4:(48,92,64),5:(89,84,64),6:(42,118,60),7:(43,112,64),8:(10,84,76),9:(44,96,64),10:(47,112,64),11:(110,92,46)}  # guitar banjo harmonica bass strings pad cello contrabass musicbox tremolo timpani fiddle
    n=[];q=.21;end=min(TE,TOT)-.4;t=TB+.3;k=0
    pick=[0,2,1,2,3,2,1,2];C=[(55,59,62,67),(52,55,59,64),(60,64,67,72),(50,57,62,66)];mel=[74,0,76,79,0,76,74,0,71,0,74,0,67,0,0,0,76,0,79,81,0,79,76,0,74,0,71,0,69,0,0,0]
    sad=[74,0,0,76,0,0,71,0,0,0,0,0,67,0,0,69,0,0,71,0,0,0,0,0]
    while t<end:
        m=mood(t+.02);b=k%8;B=k//8;c=C[B%4]
        if m in('porch','porch2','porchsad','lullaby'):
            n.append((0,c[pick[b]],t,q*2.4,92 if b in(0,4) else 74))
            if b in(0,4) and m!='lullaby':n.append((3,c[0]-12 if b==0 else c[2]-24,t,q*3,92))
            if m=='porch2' and b in(1,2,3,5,7):n.append((1,c[(b*3)%4]+12,t,q*.9,80))
            z=mel[k%32]
            if z and m in('porch','porch2'):n.append((2 if B//4%2==0 else 11,z,t,q*2,82))
            if m=='lullaby' and b%4==0:n.append((8,[83,79,76,78][(k//4)%4],t,q*4,80))
            if m=='porchsad' and z:n.append((2,z-12,t,q*3,66))
        if m=='warmoff':
            if b%2==0:n.append((0,c[pick[b]],t,q*3,70))
            if b==0:n.append((5,54,t,q*8,70))
        if m in('drone','drone2','creep'):
            if b==0:n.append((7,28,t,q*9,112));n.append((5,40,t,q*9,90));n.append((9,59 if B%2 else 58,t,q*8,70))
            if b in(0,1):n.append((10,28,t,q*2,90 if b==0 else 66))
            if m=='creep' and b in(2,5,7):n.append((0,[40,46,45][b//3],t,q,88))
            if m=='drone2' and b in(0,4):n.append((2,[67,66,64,59][(k//4)%4],t,q*4.3,84));
        if m=='hang' and b%4==0:n.append((9,70,t,q*4.1,60));n.append((9,71,t,q*4.1,56))
        if m in('pound','chase'):
            n.append((6,[40,40,47,40,46,40,45,43][b],t,q*.9,108));b%4==0 and n.append((10,28,t,q*2,112));b%4==0 and n.append((7,28,t,q*2,104))
            if b%4==0:[n.append((9 if m=='pound' else 4,z+(1 if m=='pound' and B%2 else 0),t,q*4,92)) for z in((64,67,71) if B%2==0 else (64,67,70))]
            if m=='chase' and b%2==0:n.append((11,[76,79,83,81,79,78,76,71][(k//2)%8],t,q*1.8,92))
        if m=='fog' and b==0:n.append((5,64,t,q*9,80));n.append((5,70,t,q*9,70));n.append((8,82,t,q*6,76));n.append((8,76,t+q*3,q*6,60))
        if m=='after' and b in(0,4):n.append((6,[52,55,54,47][(k//4)%4],t,q*4.4,100));b==0 and n.append((7,28,t,q*8,96))
        if m=='empty':
            z=sad[k%24]
            if z:n.append((2,z,t,q*3.4,96))
            if k%6==0:n.append((6,[43,40,48,50][(k//6)%4],t,q*6.3,90));n.append((4,[62,59,64,57][(k//6)%4],t,q*6.3,72))
            if k%3==0:n.append((0,c[(k//3)%4],t,q*4,70))
        t+=q;k+=1
    return n,P
