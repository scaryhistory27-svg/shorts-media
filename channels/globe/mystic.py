"""Mystical story music (owner 2027-01-02: "when the story is told, let the voice become more mystical, and the music too"). Used by audio.py for every episode with "mystic" in episode.json.
episode.json "mystic": {"root":45,"bpm":66,"scale":"harm|phryg|dor","lead":GM program,"sparkle":GM program,"map":{scene:tier}}   new root, scale, lead, sparkle, motif (seeded by the title) in every video.
tiers: wonder (gentle, strange) | eerie | dread | rush | sorrow | reveal (big) | hush"""
SC=dict(harm=[0,2,3,5,7,8,11],phryg=[0,1,3,5,7,8,10],dor=[0,2,3,5,7,9,10])
LV=dict(wonder=.62,eerie=.62,dread=.72,rush=.9,sorrow=.66,reveal=.95,hush=.34)
def score(t0,t1,tier,cfg,rng):
    R=cfg.get('root',45);S=SC[cfg.get('scale','harm')];q=60/cfg.get('bpm',66)/2;n=[]
    d=lambda k,o=0:R+12*o+12*(k//7)+S[k%7]                       # scale degree -> note
    CH=[(0,2,4),(5,7,9),(1,3,5) if cfg.get('scale')=='phryg' else (3,5,7),(0,2,4) if cfg.get('scale')=='dor' else (4,6,8)]
    mot=[int(x) for x in rng.choice([0,1,2,4,5,6,7],6)];mot[0]=4;mot[-1]=0;mot=mot[:3]+[None]+mot[3:]+[None]  # the little theme of this video
    P={0:(cfg.get('sparkle',8),100,82),1:(46,92,46),2:(92,92,64),3:(52,106,64),4:(43,116,64),5:(42,112,54),6:(44,98,70),7:(47,118,64),8:(cfg.get('lead',77),100,58),10:(14,92,64),11:(94,84,64),12:(116,112,64),13:(48,104,64),14:(53,100,72)}
    P={k:v for k,v in P.items()};t=t0;k=0
    while t<t1:
        m=tier(t+.02);b=k%8;B=k//8;c=CH[B%4];bar=q*8
        if m=='wonder':
            if b==0:n+=[(2,d(c[0],1),t,bar*1.1,82),(4,d(c[0]),t,bar*1.1,84)]+[(14,d(x,1),t,bar*1.05,58) for x in c]
            n.append((1,d(c[[0,1,2,1,0,2,1,2][b]],1+(b in(2,5))),t,q*4,66 if b else 80))
            z=mot[b]
            if z is not None:n.append((0,d(z,2+(B%2)),t+q*.02,q*3.5,84 if b==0 else 70))
        elif m=='eerie':
            if b==0:n+=[(2,d(0,1),t,bar*1.1,92),(11,d(4,1)+(B%2),t,bar*1.1,84),(4,d(0),t,bar*1.1,96),(14,d(2,2)-(B%2),t,bar*1.05,60)]
            if b in(1,4,6):n.append((0,d(mot[(b+B)%7] or 1,3)+(1 if b==6 else 0),t,q*4,66))
            if b==4:n.append((6,d(7,1)+1,t,q*4.2,48))
        elif m=='dread':
            if b==0:n+=[(4,d(0)-12 if R>40 else d(0),t,bar*1.1,116),(11,d(0,1)+6,t,bar*1.1,72)]+[(3,x,t,bar*1.08,92) for x in(d(0,1),d(0,1)+1,d(4,1))]
            if b in(0,1,4,5):n.append((7,R-12 if R>44 else R,t,q,112 if b in(0,4) else 78))      # heartbeat
            if b in(3,7):n.append((0,d(1,3),t,q*3,58))
        elif m=='rush':
            for h in(0,.5):n.append((5,d([0,0,1,0,4,0,2,1][b])+(12 if h else 0),t+h*q,q*.46,112 if h==0 else 88))
            if b in(0,3,6):n.append((12,38,t,q,118 if b==0 else 96))
            if b in(0,4):n.append((7,R-12 if R>44 else R,t,q*3,112))
            if b in(0,4):n+=[(3,d(x,1)+(1 if b==4 and x==c[1] else 0),t,q*3.6,112) for x in c]+[(6,d(c[2],1),t,q*4,92)]
            if b%2==1:n.append((0,d(mot[b] or 0,2),t,q*1.5,70))
        elif m=='sorrow':
            if b==0:n+=[(13,d(x,1)-12*(x==c[2]),t,bar*1.1,70) for x in c]+[(4,d(c[0]),t,bar*1.1,92),(14,d(c[1],1),t,bar*1.05,76)]
            z=mot[b]
            if z is not None and b%2==0:n.append((8,d(z,1),t,q*2.5,96))
            if b%2==0:n.append((1,d(c[(b//2)%3],1),t,q*4,64))
            if b==7:n.append((0,d(4,3),t,q*4,54))
        elif m=='reveal':
            if b==0:n+=[(3,d(x,1),t,bar*1.08,118) for x in c]+[(13,d(x,1),t,bar*1.08,106) for x in c]+[(4,d(c[0])-12 if R>40 else d(c[0]),t,bar*1.1,120),(10,d(c[0],2),t,bar,96),(7,R-12 if R>44 else R,t,q*4,122)]
            n.append((1,d(c[b%3],1+b//3%2),t,q*3,88))
            z=mot[b]
            if z is not None:n+=[(0,d(z,2),t,q*3,92),(14,d(z,1),t,q*2.4,90)]
        elif m=='hush' and b==0:n+=[(11,d(4,1)+1,t,bar,66),(2,d(0,1),t,bar,60)]
        t+=q;k+=1
    return n,P
