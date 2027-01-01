(()=>{const{x,INK,TAU,clamp,lerp,ease,rnd,seed,P,E,D,L,T,dot,soft,rect,glow,grade,DUSK,NOON,NIGHT,at,you,sister,kid,sky,bricks,win,tank,cobbles,lamp,lampGlow,rail,molasses,debris}=G;
const S=window.SCENES={};
// ---- globe ----
function pin(a,b,s,dropY=0){x.save();x.translate(a,b+dropY);x.scale(s,s);soft(0,4-dropY/s,22,7,'rgba(0,0,0,.4)');D([[0,0],[-30,-58],[-34,-86],[-18,-116],[0,-122],[18,-116],[34,-86],[30,-58]],'#c8352c');dot(0,-82,13,'#efe3c4');x.restore()}
function space(){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#141b29');g.addColorStop(1,'#2d3340');x.fillStyle=g;x.fillRect(-900,-900,2900,3700);const r=rnd(4);for(let i=0;i<150;i++)dot(r()*1400-160,r()*2100-90,1+r()*2.6,`rgba(255,240,210,${.2+r()*.6})`)}
// bright, happy opening: sunny sky, rays, clouds, balloon, plane, confetti
function cloud(a,b,s){x.save();x.translate(a,b);x.scale(s,s);x.beginPath();for(const[c,d,r]of[[-70,10,42],[-20,-18,56],[44,-6,48],[88,14,34]]){x.moveTo(c+r,d);x.arc(c,d,r,0,TAU)}x.rect(-72,8,162,42);x.lineWidth=12;x.strokeStyle=INK;x.stroke();x.fillStyle='#fff';x.fill();x.restore()}
function sunny(t){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#1e9bff');g.addColorStop(.55,'#8fe3ff');g.addColorStop(1,'#ffe27a');x.fillStyle=g;x.fillRect(-900,-900,2900,3700);x.save();x.translate(540,880);x.rotate(t*.25);x.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<14;i++){x.rotate(TAU/14);x.beginPath();x.moveTo(0,0);x.lineTo(-150,-1700);x.lineTo(150,-1700);x.fill()}x.restore();
 for(const[a,b,s,v]of[[100,300,1.3,40],[820,200,1,60],[900,1560,1.5,-50],[120,1660,1.2,-35]])cloud(((a+t*v+400)%1700+1700)%1700-300,b,s)}
function happy(t){const by=430+Math.sin(t*2)*18;x.save();x.translate(945,by-170);x.rotate(Math.sin(t*1.7)*.06);L([[-26,62],[-16,104]],4);L([[26,62],[16,104]],4);D(rect(-20,102,40,30),'#c9853d',{lw:5,sh:0,warm:0});D(E(0,0,72,76,30),'#ff4d5e',{lw:7,sh:0,warm:0});D(E(0,0,30,75,20),'#ffd23f',{lw:5,sh:0,warm:0});x.restore();
 const a=t*1.5+2.6,px=540+Math.cos(a)*500,py=880+Math.sin(a)*470;x.save();x.translate(px,py);x.rotate(Math.atan2(Math.cos(a)*470,-Math.sin(a)*500));for(let i=1;i<7;i++)dot(-60-i*34,Math.sin(i+t*6)*3,13-i*1.5,`rgba(255,255,255,${.9-i*.12})`);D([[-54,-10],[-74,-42],[-50,-42],[-26,-16],[40,-16],[62,0],[40,15],[-46,15]],'#fff',{lw:6,sh:0,warm:0});D([[-8,2],[-34,46],[-8,46],[24,2]],'#ff4d5e',{lw:5,sh:0,warm:0});for(let i=0;i<4;i++)dot(-18+i*17,-5,4,'#1e9bff');x.restore();
 const r=rnd(21);for(let i=0;i<34;i++){const c=['#ff4d5e','#ffd23f','#5fd35a','#b66bff','#fff','#ff9f43'][i%6],u=r()*1080,v=((r()*2000+t*(120+r()*160))%2000+2000)%2000-40;x.save();x.translate(u+Math.sin(t*3+i)*24,v);x.rotate(t*3+i);x.fillStyle=c;x.fillRect(-9,-5,18,10);x.restore()}}
const tag=(s,y,k,c)=>{x.save();x.translate(540,y);x.scale(k,k);T(s,0,0,92,c);x.restore()};
// ONE continuous spin that never stops before the story's place: passes under the ALWAYS visible pin over a few cities (owner 2027-01-01), then brakes on PLACE
const PLACE={lon:-71.06,lat:42.36},CITIES=[[139.69,35.68],[72.88,19.08],[12.5,41.9]],STOP=.62,W=170,PY=815,OFF=9.35; // PY = screen y of the pin tip, OFF = tilt that puts a place under it
let KEYS=null;const keys=()=>{if(KEYS)return KEYS;const s=TLJ.segs,c=s.filter(q=>q.scene==='city').map((q,i)=>({t:q.s+.22,lo:CITIES[i][0],la:CITIES[i][1],v:-34})),l=s.find(q=>q.scene==='land');c.push({t:l.s+STOP,lo:PLACE.lon,la:PLACE.lat,v:0});const a=c[0];c.unshift({t:a.t-1,lo:a.lo+104,la:24,v:-W});return KEYS=c};
const spin=t=>{const K=keys(),n=K.length-1;if(t<=K[0].t)return[K[0].lo-W*(t-K[0].t),K[0].la-OFF];if(t>=K[n].t)return[K[n].lo,K[n].la-OFF];let i=0;while(t>K[i+1].t)i++;const a=K[i],b=K[i+1],h=b.t-a.t,u=(t-a.t)/h,u2=u*u,u3=u2*u;return[(2*u3-3*u2+1)*a.lo+(u3-2*u2+u)*h*a.v+(3*u2-2*u3)*b.lo+(u3-u2)*h*b.v,lerp(a.la,b.la,u*u*(3-2*u))-OFF]};
const earth=(tt,dark,t)=>{const[lo,la]=spin(tt);return EARTH3.draw(540,880,400,lo,la,{dark,cl:t*1.2})};
// pin: hovers while the globe races, hops city to city, lands hard on the story's place
function marker(t,sc=1.3){const K=keys(),n=K.length-1;let y=-46+Math.sin(t*7)*8;if(t>=K[n].t)y=0;else if(t>K[1].t){let i=1;while(t>K[i+1].t)i++;const u=(t-K[i].t)/(K[i+1].t-K[i].t);y=-(i===n-1?190:80)*4*u*(1-u)}else if(t>K[0].t+.55)y*=1-Math.pow((t-K[0].t-.55)/.45,2);
 for(let i=1;i<n;i++){const k=(t-K[i].t)/.45;if(k>0&&k<1){x.strokeStyle=`rgba(255,255,255,${1-k})`;x.lineWidth=7;x.beginPath();x.ellipse(540,PY,14+k*85,6+k*32,0,0,TAU);x.stroke()}}pin(540,PY,sc,y)}
function cityDots(pr){for(const[lo,la]of CITIES){const q=pr(lo,la);if(q[2]>.12){dot(q[0],q[1],11,INK);dot(q[0],q[1],7,'#ffd23f')}}}
const world=t=>{sunny(t);cityDots(earth(t,0,t));happy(t);marker(t)};
S.globe={vig:0,cam:[[0,[540,960,1],[540,960,1]]],still:1,draw({t}){world(t)}};S.city=S.globe;
const DR=1.02; // seconds into "land" when the colour dies (on the word 1919)
S.land={vig:0,still:1,cam:[[0,[540,960,1],[540,960,1]],[.3,[540,960,1],[540,812,2.5]]],draw({lt,t}){
 const ring=(pr,c)=>{const q=pr(PLACE.lon,PLACE.lat);marker(t,lerp(1.3,.62,ease((lt-1)/1.5)));const k=clamp((lt-STOP)/.5);if(k>0&&k<1){x.strokeStyle=`rgba(${c},${1-k})`;x.lineWidth=9;x.beginPath();x.ellipse(q[0],q[1],20+k*150,8+k*54,0,0,TAU);x.stroke()}return q};
 sunny(t);const e0=earth(t,0,t);happy(t);const q=ring(e0,'255,255,255');
 if(lt>DR){const k=Math.pow(clamp((lt-DR)/.75),1.6),R=k*1500+8,n=46,p=[];for(let i=0;i<n;i++){const a=i/n*TAU;p.push([q[0]+Math.cos(a)*R*(1+.10*Math.sin(a*7+lt*9)+.05*Math.sin(a*13-lt*12)),q[1]+Math.sin(a)*R*(1+.10*Math.sin(a*5-lt*8)+.05*Math.sin(a*17))])}const path=P(p,true,10);x.save();x.clip(path);space();ring(earth(t,1,t),'255,90,70');x.restore();if(k<1){x.strokeStyle='#0d0d12';x.lineWidth=16;x.stroke(path)}}}};
// ---- street with tank ----
function street(o={}){sky(o.day?'#8fa0a0':'#5f7078',o.day?'#e0cda4':'#c0a987');for(const a of[-60,1120]){x.fillStyle='rgba(60,70,72,.45)';x.fillRect(a,420,14,600);x.fillRect(a-70,420,190,12)}
 if(!o.noTank)tank(480,330,650,680,o.tank);bricks([[-500,1010],[-500,250],[330,210],[350,1010]],'#8a5a45');win(-180,470,130,170);win(90,455,130,170);win(90,730,130,170,0);win(-180,730,130,170,1);
 bricks([[1180,1010],[1190,300],[1900,260],[1900,1010]],'#7a5748',9);win(1260,470,130,170);cobbles(1000);}
S.you={label:'BOSTON · 1919',cam:[[0,[560,960,1.02],[520,960,1.1]],[.55,[470,960,1.9],[470,950,2.05]]],draw({t,lt,u}){street({tank:{}});lamp(930,1330,640);const v=clamp(lt/1.35),a=lerp(110,470,1-(1-v)*(1-v)),w=v<1;at(a,1560,1.05,you,{walk:w?G.gait(a-110,1.05,you):null,amp:clamp((1-v)*3.2),look:w?.7:.1,brow:-4,browUp:w?0:4});grade(...DUSK);lampGlow(930,1330,640);glow(155,540,300,'255,160,70',.45);glow(-115,540,300,'255,160,70',.4)}};
// ---- kids collecting molasses ----
S.leak={cam:[[0,[560,760,1.5],[560,900,1.35]],[.3,[540,960,1],[540,960,1.07]],[.68,[380,1190,1.9],[380,1180,2.05]]],draw({t,lt}){sky('#5f7078','#c0a987');tank(-260,-420,1500,1480,{n:8});cobbles(1040);
 for(const[a,o]of[[380,0],[760,.5]]){D([[a-14,300],[a+14,300],[a+11,1120],[a+3,1150],[a-8,1120]],'#2a1a0e',{lw:5,sh:0,warm:.25});L([[a+4,320],[a+5,1090]],4,'rgba(255,215,150,.4)');G.drop(a+2,1146,1420,t+o,.95,12);}
 soft(570,1420,420,40,'rgba(30,18,8,.55)');const b=Math.sin(t*3)*6;
 at(300,1500,1.15,sister,{armR:[72,-196+b*.5],armL:[10,-215+b*.5],look:.5,lookY:-.5,mouth:-16,w:80});at(700,1520,1.1,kid,{armR:[56,-190],armL:[6,-200],look:.4,lookY:-.6,w:80});at(960,1540,1.05,kid,{flip:1,hat:1,col:'#6b5a70',hc:'#8a7a5a',w:80,bs:1.7});grade(...DUSK);glow(1060,500,1100,'255,170,80',.85,'overlay');glow(1120,640,520,'255,165,75',.3)}};
// ---- burst ----
S.burst={jolt:u=>u>.35?10*Math.exp(-(u-.35)*7):0,cam:[[0,[700,660,1.9],[720,650,2.05]],[.35,[620,850,1.05],[620,900,1.15]]],draw({u,t,lt}){street({day:1,tank:{paint:1,leaks:0}});const k=clamp(u/.35);seed(9);const q=[[735,330]];for(let i=1;i<12;i++)q.push([735+((i%2)*2-1)*(14+i*3)+i*3,330+i*56]);const n=2+Math.floor(k*10);L(q.slice(0,n),7+k*14,'#160c05',5);
 if(u>.35){const v=ease((u-.35)/.5),w=60+v*900;const sp=[],L0=760,bt=1010+v*360,top=330,n=22;const side=(k,i)=>{const q=i/n;return[L0+k*(w*.22+(w*.78)*Math.pow(q,2.1)+Math.sin(q*9+t*9+k)*10*(.4+q)),lerp(top,bt,q)]};
  for(let i=0;i<=n;i++)sp.push(side(-1,i));for(let i=1;i<24;i++){const q=i/24,l=side(-1,n)[0],r=side(1,n)[0];sp.push([lerp(l,r,q),bt+Math.sin(q*Math.PI)*90+Math.sin(q*21+t*11)*24])}for(let i=n;i>=0;i--)sp.push(side(1,i));
  D(sp,'#3a2413',{lw:9,sh:.35,warm:.35,j:4});for(let k=-4;k<=4;k++){const q=[];for(let i=0;i<=12;i++){const h=i/12;q.push([L0+k/4.6*(w*.2+w*.74*Math.pow(h,2.1))+Math.sin(h*8+k+t*8)*8,lerp(top+20,bt+30,h)])}x.globalAlpha=.34;L(q,k%2?9:5,k%2?'#a5682c':'#dd9c4c',3);x.globalAlpha=1}
  for(const s of[-1,1]){x.save();x.translate(760+s*(160+v*420),520+v*v*420);x.rotate(s*v*1.5);D([[-130,-170],[130,-150],[120,160],[-120,180]],'#5f3f28',{lw:8});for(let i=-3;i<4;i++)dot(i*34,-120,4,'#1b1410');x.restore()}
  const r=rnd(6);for(let i=0;i<40;i++){const a=r()*TAU,d=v*(200+r()*800);D(E(750+Math.cos(a)*d,620+Math.sin(a)*d*.8+v*v*300,6+r()*20,6+r()*16,10),'#2a1a0e',{lw:3,sh:0,warm:.3})}}
 grade(...NOON);glow(1000,100,1300,'255,200,130',.6,'overlay')}};
// ---- run from the wave ----
function crest(front,t){// wave comes from the left toward the right; front = leading x
 const p=[[-1500,2200],[-1500,600]];for(let a=-1500;a<front-420;a+=60)p.push([a,600+Math.sin(a*.01+t*5)*34+Math.sin(a*.027-t*7)*18]);
 const B=(a,b,c,d,n)=>{for(let i=0;i<=n;i++){const u=i/n,v=1-u;p.push([v*v*v*a[0]+3*v*v*u*b[0]+3*v*u*u*c[0]+u*u*u*d[0]+Math.sin(i*2.1+t*9)*7,v*v*v*a[1]+3*v*v*u*b[1]+3*v*u*u*c[1]+u*u*u*d[1]+Math.cos(i*1.7+t*8)*7])}};
 B([front-400,600],[front-200,440],[front+90,520],[front+130,820],12);B([front+130,820],[front+120,900],[front+60,930],[front+30,860],5);B([front+30,860],[front-10,760],[front-120,800],[front-130,980],7);B([front-130,980],[front-130,1300],[front+20,1500],[front+190,1640],12);p.push([front+150,1720],[front+60,2200]);D(p,'#3a2413',{lw:10,sh:.25,warm:.38,j:4});
 for(let k=0;k<6;k++){const q=[];for(let i=0;i<=14;i++){const v=i/14;q.push([front-190-k*105+Math.sin(v*3.1)*-60+Math.sin(v*5+k+t*4)*14+v*v*(230-k*12),590+k*22+v*(930-k*30)])}x.globalAlpha=.4-k*.05;L(q,k%2?6:11,k%2?'#e0a355':'#a5682c',4);x.globalAlpha=1}
 const r=rnd(12);for(let i=0;i<13;i++){const a=front-120-r()*900,b=600+r()*850+Math.sin(t*6+i)*22;x.save();x.translate(a,b);x.rotate(r()*6+t*(1+r()*2));const w=70+r()*120;D(rect(-w/2,-11,w,22),['#7d6240','#5a432c','#8a5a45'][i%3],{lw:5});x.restore()}
 for(let i=0;i<16;i++){const f=(t*1.6+r())%1,a=front+20+f*150*r(),b=760+r()*760+f*f*190-60*f;D(E(a,b,5+r()*13,5+r()*11,9),'#2a1a0e',{lw:3,sh:0,warm:.3})}}
S.run={shake:()=>7,cam:[[0,[560,960,1],[540,960,1.05]],[.5,[680,1240,1.65],[700,1230,1.8]]],draw({t,lt,u}){const off=-(lt*900)%1100;sky('#8fa0a0','#e0cda4');for(let k=-1;k<4;k++){const a=off+k*1100;bricks([[a,1060],[a,230],[a+520,230],[a+520,1060]],'#8a5a45',3);win(a+80,400,130,170);win(a+310,400,130,170,0);win(a+80,700,130,170,0);win(a+310,700,130,170);bricks([[a+520,1060],[a+520,360],[a+1100,360],[a+1100,1060]],'#75604c',8);win(a+620,500,130,170,0);win(a+850,500,130,170);D(rect(a+720,790,170,270),'#3a2c22')}cobbles(1050);x.save();x.globalAlpha=.5;for(let i=0;i<9;i++){const a=((i*260-lt*1900)%2300+2300)%2300-500;L([[a,1180+i*57],[a+170,1180+i*57]],5,'rgba(30,22,16,.55)')}x.restore();
 const ph=lt*13;crest(360+u*110,t);at(880,1600,1.0,sister,{walk:ph+1,pail:0,open:1,mouth:0,look:-.9,brow:-14,armL:[-112,-235],armR:[110,-250],e:1.15,iris2:.4,rot:.07,w:80});at(660,1620,1.02,you,{walk:ph,open:1.1,brow:-14,look:-.8,e:1.15,iris2:.4,armR:[150,-250],armL:[-130,-260],rot:.09});grade(...NOON);glow(1150,300,1200,'255,200,130',.7,'overlay')}};
window.GLOBE={earth,world,sunny,happy,crest,STOP,street};
})();
// faster cutting for the "dynamic" variant
SCENES.leak.camB=[[0,[560,760,1.7],[560,820,1.7]],[.22,[540,960,1],[540,960,1]],[.48,[330,1180,2.1],[330,1180,2.1]],[.74,[620,1130,1.45],[620,1130,1.45]]];
SCENES.run.camB=[[0,[560,960,1],[540,960,1]],[.28,[660,1180,2.1],[660,1180,2.1]],[.52,[330,900,1.6],[330,900,1.6]],[.74,[640,1100,1.15],[640,1100,1.15]]];
