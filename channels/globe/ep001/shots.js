// extra close-up pictures + shot list. Reference pace (owner's 2 videos): 30 fps, a NEW picture every ~1.4-2 s, hard cuts, slow steady push-in, something always alive in frame.
(()=>{const{x,INK,SK,TAU,clamp,lerp,ease,rnd,P,E,D,L,T,dot,soft,rect,glow,grade,DUSK,NOON,NIGHT,limb,sky,bricks,win,tank,cobbles,molasses,face}=G,S=SCENES;
// detailed hand: wrist at 0,0, fingers go up. curl 0..1
function hand(a,b,s,rot,{col=SK,sleeve='#4f5d6b',cuff='#3d4853',curl=0,flip=1,len=700}={}){x.save();x.translate(a,b);x.rotate(rot);x.scale(s*flip,s);D([[-64,len],[-50,60],[50,60],[64,len]],sleeve,{lw:9});D(rect(-60,34,120,46),cuff,{lw:8});D([[-36,40],[-54,-50],[-50,-110],[50,-110],[52,-40],[36,40]],col,{lw:8});limb([44,-20],[86,-54],[84,-100+curl*30],26,col);for(let i=0;i<4;i++){const q=-38+i*26,l=[78,98,102,84][i]*(1-curl*.5);limb([q,-100],[q+(i-1.5)*5,-100-l*.5],[q+(i-1.5)*9+curl*14,-100-l],21,col);L([[q-7,-104],[q+6,-104]],3,'rgba(30,22,18,.5)')}x.restore()}
const bigPail=(a,b,s,t)=>{x.save();x.translate(a,b);x.scale(s,s);D([[-150,0],[150,0],[112,300],[-112,300]],'#77807f',{lw:8});for(const y of[70,230])L([[-142+y*.12,y],[142-y*.12,y]],5);D(E(0,0,150,40,34),'#565f5e',{lw:8});x.save();x.clip(P(E(0,0,140,34,34)));soft(0,8,140,32,'#2e1a0c');for(let i=0;i<3;i++){const k=(t*.8+i/3)%1;x.strokeStyle=`rgba(226,160,80,${.7*(1-k)})`;x.lineWidth=5;x.beginPath();x.ellipse(0,6,130*k,30*k,0,0,TAU);x.stroke()}x.restore();x.restore()};
const steel=(col='#6e7a77',leak)=>{x.fillStyle=col;x.fillRect(-900,-900,2900,3700);for(let r=-1;r<7;r++){const y=r*330+120;L([[-900,y],[2000,y]],7);for(let a=-880;a<2000;a+=92){dot(a,y+34,11,INK);dot(a-2,y+31,7.5,col);dot(a-4,y+28,3,'rgba(255,240,210,.5)')}for(let a=-700+(r%2)*330;a<2000;a+=660)L([[a,y],[a,y+330]],5)}};
// POV: your hands hold the pail under the leak
S.hands={draw({t}){steel();D([[505,-300],[565,-300],[560,700],[552,930],[528,930],[514,700]],'#2a1a0e',{lw:8,sh:0,warm:.25});L([[548,-280],[546,860]],9,'rgba(255,205,130,.4)');const b=Math.sin(t*2.1)*5+Math.sin(t*3.7)*2;bigPail(540,1150+b,1.5,t);{const yb=1146+b,q=[];for(let i=0;i<=26;i++){const k=i/26,c=Math.max(0,k-.62)/.38;q.push([541+Math.sin(t*9-k*7)*30*c*c,lerp(905,yb-16,k)+(c>0?Math.cos(t*9-k*7)*5*c:0)])}for(const[w0,c]of[[22,'#1b1714'],[13,'#3a2110']])for(let i=0;i<26;i++){x.lineCap='round';x.lineWidth=w0*(1-.45*i/26);x.strokeStyle=c;x.beginPath();x.moveTo(...q[i]);x.lineTo(...q[i+1]);x.stroke()}for(let k=3;k>=0;k--){const a=t*9-k*1.7;D(E(541+Math.sin(a)*13,yb-3-k*7,40-k*8,11-k*1.6,16),'#3a2110',{lw:5,sh:0,warm:.35})}}
 hand(255,1510+b,1.45,.42,{col:'#8a3a32',curl:.55,flip:-1});hand(825,1510+b,1.45,-.42,{col:'#8a3a32',curl:.55});grade(...DUSK);glow(1060,300,1200,'255,170,80',.8,'overlay')}};
// finger dips, a thick string stretches
S.finger={draw({t,lt}){x.fillStyle='#6b5d4c';x.fillRect(-900,-900,2900,3700);cobbles(-200,'#85775f','#5d5345');bigPail(480,980,2.1,t);const k=.5-.5*Math.cos(lt*2.6),y=960-k*330;if(k>.04){const w=30*(1-k*.75);L([[552,y+26],[546+Math.sin(t*3)*5,lerp(y,985,.5)],[540,985]],w+9);L([[552,y+26],[546+Math.sin(t*3)*5,lerp(y,985,.5)],[540,985]],w,'#3a2110');L([[556,y+30],[548,970]],5,'rgba(255,205,130,.5)')}
 x.save();x.translate(560,y);x.rotate(-.55);limb([0,0],[20,-70],[26,-150],46,'#c0b5a2');soft(0,4,26,26,'#3a2110');D([[-34,-130],[110,-150],[150,-330],[-10,-330]],'#c0b5a2',{lw:9});for(let i=0;i<3;i++)limb([62+i*34,-170],[78+i*34,-110],[52+i*30,-92],36,'#c0b5a2');D(rect(-20,-380,180,70),'#63383f',{lw:9});D([[-26,-370],[166,-370],[230,-1200],[-60,-1200]],'#7a4a52',{lw:9});x.restore();grade(...DUSK);glow(900,300,1200,'255,175,90',.85,'overlay')}};
// steel at night: seams strain, drops squeeze out
S.groan={draw({t,lt}){const b=Math.sin(lt*3.4);x.save();x.translate(540,960);x.scale(1+.012*b,1);x.translate(-540,-960);steel('#64716f');x.restore();const r=rnd(7);for(let i=0;i<6;i++){const a=110+i*172,y=780,l=(60+r()*260)*clamp(lt*.9+.25);D([[a-12,y],[a+12,y],[a+13,y+l],[a,y+l+34],[a-13,y+l]],'#2a1a0e',{lw:6,sh:0,warm:.25});L([[a+4,y+14],[a+4,y+l-8]],4,'rgba(255,205,130,.35)');G.drop(a,y+l+22,2400,t+r()*2,1.05+r()*.3,13,2400)}
 L([[40,780],[300,772+b*5],[540,784-b*6],[800,774+b*5],[1040,780]],15+4*b,'#120a06');for(let i=0;i<3;i++){const k=(lt*.9+i/3)%1;x.strokeStyle=`rgba(220,230,245,${.35*(1-k)})`;x.lineWidth=7;x.beginPath();x.ellipse(540,780,200+k*620,80+k*300,0,0,TAU);x.stroke()}grade(...NIGHT);glow(840,200,1000,'190,210,245',.55,'overlay')}};
// wide brush covers the leak
S.brush={draw({t,lt}){steel();for(const a of[250,540,830])D([[a-15,100],[a+15,100],[a+14,1180],[a,1230],[a-14,1180]],'#2a1a0e',{lw:6,sh:0,warm:.25});const k=lt*1.15,row=Math.floor(k),f=ease(k-row),y0=260+row*330,lx=row%2?lerp(1150,-60,f):lerp(-60,1150,f);x.save();const p=new Path2D();p.rect(-900,-900,2900,y0-160+900);if(row%2)p.rect(lx,y0-165,2000,330);else p.rect(-900,y0-165,lx+900,330);x.clip(p);steel('#5f3f28');for(let i=0;i<26;i++)L([[-200,i*64-60],[1300,i*64-50+(i%3)*9]],5,'rgba(25,14,6,.16)');x.restore();
 x.save();x.translate(lx,y0);x.rotate(row%2?-.35:.35);D([[-70,-160],[70,-160],[80,150],[-80,150]],'#4a3020',{lw:9});for(let i=0;i<7;i++)L([[-62+i*21,-130],[-66+i*22,140]],4);D(rect(-84,-190,168,60),'#8f8a80',{lw:8});D([[-34,-190],[34,-190],[26,-430],[-26,-430]],'#8a6a42',{lw:8});x.restore();hand(lx+(row%2?-130:130),y0-395,1.5,Math.PI+(row%2?-.35:.35),{curl:.8,sleeve:'#6b5d48',cuff:'#5a4e3c',len:1200});for(let i=0;i<5;i++){const q=(t*1.1+i*.21)%1;D(E(lx-70+i*35,y0+160+q*q*800,8,14,10),'#5f3f28',{lw:4,sh:0,warm:0})}grade(...DUSK);glow(1060,400,1200,'255,170,80',.75,'overlay')}};
// tear-off calendar in the sun
S.calendar={draw({t,lt}){x.fillStyle='#a08f76';x.fillRect(-900,-900,2900,3700);for(let i=-6;i<16;i++)L([[i*120,-300],[i*120,2200]],4,'rgba(30,22,18,.18)');x.save();x.translate(540,860);x.rotate(Math.sin(t*1.8)*.02);D(rect(-330,-460,660,860),'#efe3c4',{lw:12,sh:.16});D(rect(-330,-460,660,190),'#a3281f',{lw:12});T('JANUARY',0,-325,112,'#efe3c4','center',0);T('15',0,110,430,INK,'center',0);T('1919',0,310,120,'#8a2c26','center',0);for(const a of[-180,180]){D(rect(a-16,-520,32,110),'#8f8a80',{lw:7})}
 const k=ease((lt-.05)*1.9);if(k<1){x.save();x.translate(0,-270);x.transform(1,0,-k*.5,1-k*1.7,0,0);x.globalAlpha=1-Math.max(0,k-.8)*5;D(rect(-330,0,660,670),'#e2d4b0',{lw:10,sh:.3});T('14',0,380,430,INK,'center',0);x.restore();x.globalAlpha=1}x.restore();x.save();x.globalAlpha=.16;x.fillStyle='#fff2c0';x.beginPath();x.moveTo(1300,-100);x.lineTo(-100,900+Math.sin(t)*20);x.lineTo(-100,1500+Math.sin(t)*20);x.lineTo(1300,400);x.fill();x.restore();grade('#dbe0dc','#fff6e2','#dccfbe');glow(1000,100,1300,'255,210,130',.6,'overlay')}};
// two hands clasp, street rushing behind
S.clasp={draw({t,lt}){sky('#8fa0a0','#e0cda4',1900);for(let i=0;i<9;i++){const a=((i*260-t*1300)%2340+2340)%2340-500;D(rect(a,200+(i%3)*90,190,900),['#8a5a45','#75604c','#6b4a3c'][i%3],{lw:7})}cobbles(1100);for(let i=0;i<12;i++){const a=((i*230-t*2600)%2700+2700)%2700-700;L([[a,1160+i*62],[a+300,1160+i*62]],8,'rgba(30,22,16,.4)')}
 const k=ease(lt/.32),b=Math.sin(t*11)*12,g=(1-k)*360;x.save();x.translate(540,900+b);x.rotate(Math.sin(t*5.5)*.04);
 D([[-900,-130],[-210-g,-96],[-210-g,96],[-900,150]],'#4f5d6b',{lw:10});D(rect(-236-g,-104,60,208),'#3d4853',{lw:9});D([[900,-50],[220+g,-74],[220+g,74],[900,110]],'#7a4a52',{lw:10});D(rect(186+g,-82,54,164),'#63383f',{lw:9});
 D([[196+g,-58],[60+g,-74],[-40+g,-52],[-60+g,10],[-20+g,62],[196+g,58]],'#c0b5a2',{lw:9});D([[-190-g,-76],[-60-g,-96],[40-g,-70],[60-g,0],[30-g,70],[-190-g,74]],'#8a3a32',{lw:9});for(let i=0;i<4;i++)limb([20-g,-56+i*38],[84-g+i%2*6,-58+i*38],[lerp(80,110,k)-g,-44+i*36],34,'#8a3a32');limb([150+g,-60],[70+g,-116],[lerp(40,-4,k)+g,-84],30,'#c0b5a2');x.restore();grade(...NOON);glow(1100,200,1300,'255,200,130',.7,'overlay')}};
// clock in the dark room
S.midnight={draw({t,lt}){x.fillStyle='#75675c';x.fillRect(-900,-900,2900,3700);for(let i=-9;i<20;i++)L([[i*90,-300],[i*90,2200]],3,'rgba(30,22,18,.22)');D([[300,420],[540,240],[780,420],[780,1380],[300,1380]],'#5a3d2a',{lw:12});D(rect(360,1000,360,330),'#2a1d14',{lw:8});const q=Math.sin(t*3.1)*.3;x.save();x.translate(540,960);x.rotate(q);L([[0,0],[0,240]],11,'#c9a75a');D(E(0,270,52,52,26),'#c9a75a',{lw:8});x.restore();G.face(540,690,190,(1+.55)/12*TAU,.55*TAU+lt*.03);D(rect(120,1500,840,40),'#4a3122',{lw:9});const f=Math.sin(t*5)*4;D(rect(842,1370,50,130),'#efe3c4',{lw:7});D([[848,1300+f],[867,1345],[848,1372],[829,1345]].map(([a,b])=>[a+19,b]),'#ffc65a',{lw:5,sh:0,warm:0});grade(...NIGHT);glow(867,1330,900,'255,175,90',1,'overlay');glow(867,1330,260,'255,190,110',.5)}};
// [first word index, picture, camera from, camera to] - same picture name = same running scene, other framing
const W=[540,960,1];
window.SHOTS={
you:[[0,'you',W],[3,'you',[480,1120,1.75]]],
dad:[[0,'dad',W],[4,'dad',[600,930,1.75]]],
tank:[[0,'tank',W],[6,'tank',[690,820,2]],[9,'tank',[690,420,1.45]]],
inside:[[0,'inside',W],[3,'inside',[520,860,1.9]]],
leak:[[0,'leak',[570,760,1.75]],[3,'hands',W]],
kids:[[0,'kids',W],[4,'finger',W],[7,'kids',[520,1330,1.7]]],
sister:[[0,'sister',W],[3,'sister',[600,1170,1.75]]],
mom:[[0,'mom',W],[3,'mom',[430,960,1.75]],[6,'groan',W]],
office:[[0,'office',[330,1090,1.5]],[2,'office',[780,960,1.7]]],
paint:[[0,'office',[790,900,2]],[4,'brush',W],[7,'paint',W]],
hidden:[[0,'hidden',W],[3,'hidden',[330,640,1.8]]],
noon:[[0,'calendar',W],[2,'noon',[540,600,1.7]],[4,'noon',W]],
shake:[[0,'shake',W],[3,'shake',[640,1330,1.8]]],
train:[[0,'train',[560,1230,1.6]],[3,'train',[540,760,1.15]]],
nottrain:[[0,'nottrain',[420,760,1.5]],[3,'nottrain',[400,1200,1.8]]],
burst:[[0,'burst',[800,650,1.5]],[2,'burst',[760,900,1.02]]],
wave:[[0,'wave',W],[3,'wave',[430,930,1.35]],[5,'wave',[690,1270,1.5]]],
firehouse:[[0,'firehouse',W],[4,'firehouse',[700,840,1.3]]],
run:[[0,'clasp',W],[5,'run',W]],
stairs:[[0,'stairs',W],[3,'stairs',[650,900,1.45]],[4,'stairs',W,0,1]],
thick:[[0,'thick',[330,800,1.6]],[4,'thick',[700,1260,1.55]]],
rescue:[[0,'rescue',W],[4,'rescue',[440,1010,1.7]]],
home:[[0,'midnight',W],[3,'home',W],[7,'home',[560,880,1.75]],[10,'home',[560,1470,1.7]]],
count:[[0,'count',[430,1060,1.9]],[2,'count',W]],
bomb:[[0,'bomb',W],[3,'bomb',[400,760,1.6]]],
court:[[0,'court',[320,680,1.75]],[4,'court',[700,960,1.3]]],
knew:[[0,'knew',[350,860,1.42]],[4,'knew',[750,980,1.65]]],
search:[[0,'search',[540,860,1.15]],[3,'search',W]]};
})();
