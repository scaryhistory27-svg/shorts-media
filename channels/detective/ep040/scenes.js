const Y='#ffd23a',PINK='#ff5fa8',CY='#5fd4ff';
const BENNY={coat:'#ff7a2a',hair:'#6a3a1e',skin:'#f0c29a',iris:'#3a6a9a',pants:'#2a3a5a'};
const DOC={coat:'#f2f4f6',hair:'#2a2a2a',skin:'#c99a78',glasses:true,tie:'#2a6a9a'};
const talkNow=(seg,t)=>{const w=seg.words;return t>=w[0].s&&t<=w[w.length-1].s+0.3?1:0};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
const PATH=[[0,-520],[4,-430],[8,-330],[14,-265],[60,-215],[85,-190],[40,-150],[-60,-120],[60,-90],[-60,-60],[60,-30],[-40,0],[-120,-10],[-130,-120],[0,-140],[130,-120],[130,40],[40,70],[0,130]];
const PK=[0,0.05,0.1,0.15,0.3,0.35,0.42,0.48,0.54,0.6,0.66,0.72,0.77,0.82,0.86,0.9,0.95,0.98,1];
function along(k){k=clamp(k,0,1);let i=0;while(i<PK.length-2&&PK[i+1]<k)i++;const f=(k-PK[i])/Math.max(1e-6,PK[i+1]-PK[i]);return[lerp(PATH[i][0],PATH[i+1][0],f),lerp(PATH[i][1],PATH[i+1][1],f)]}
function xray(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  glow(0,-200,520,'rgba(95,212,255,A)',0.18);ctx.fillStyle='rgba(95,212,255,0.10)';ctx.strokeStyle='rgba(150,230,255,0.75)';ctx.lineWidth=5;
  ctx.beginPath();ctx.arc(0,-600,105,0,7);ctx.fill();ctx.stroke();rr(-48,-505,96,70,20);ctx.fill();rr(-200,-445,400,600,120);ctx.fill();ctx.stroke();
  // ribs + spine (soft)
  ctx.strokeStyle='rgba(220,245,255,0.25)';ctx.lineWidth=8;for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(0,-380+i*38,150-i*8,26,0,Math.PI*0.05,Math.PI*0.95);ctx.stroke()}ctx.beginPath();ctx.moveTo(0,-440);ctx.lineTo(0,120);ctx.stroke();
  // esophagus
  ctx.strokeStyle='rgba(255,170,190,0.7)';ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-520);ctx.quadraticCurveTo(8,-380,14,-262);ctx.stroke();
  // stomach
  const sq=o.squeeze?Math.sin(t*6)*6:0;ctx.fillStyle='rgba(255,140,160,0.55)';ctx.beginPath();ctx.ellipse(62,-205,100+sq,70-sq*0.5,0.35,0,7);ctx.fill();ctx.strokeStyle='rgba(255,200,210,0.9)';ctx.lineWidth=5;ctx.stroke();
  if(o.acid)for(let i=0;i<9;i++){const a=t*2+i*0.7;ell(62+Math.cos(a)*60,-200+Math.sin(a*1.3)*35,8,8,'rgba(170,255,120,0.75)')}
  // small intestine (zig-zag tube) + large intestine (frame)
  ctx.strokeStyle='rgba(255,190,150,0.7)';ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(85,-190);[[40,-150],[-60,-120],[60,-90],[-60,-60],[60,-30],[-40,0]].forEach(p=>ctx.lineTo(p[0],p[1]+(o.squeeze?Math.sin(t*5+p[1])*3:0)));ctx.stroke();
  ctx.strokeStyle='rgba(230,160,110,0.75)';ctx.lineWidth=30;ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-120,-10);ctx.lineTo(-130,-120);ctx.lineTo(0,-140);ctx.lineTo(130,-120);ctx.lineTo(130,40);ctx.lineTo(40,70);ctx.lineTo(0,130);ctx.stroke();
  // gum
  if(o.k!=null){const [gx,gy]=along(o.k);glow(gx,gy,70,'rgba(255,95,168,A)',0.8);sph(gx,gy,o.gr||24,PINK)}
  ctx.restore()}
function meter(lab,val,t,col=PINK){ctx.save();const x=660,y=480;rr(x,y,380,120,24);ctx.fillStyle='rgba(8,16,30,0.82)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#9fb8cc';ctx.font='800 26px "JetBrains Mono"';ctx.textAlign='left';ctx.fillText(lab,x+22,y+44);
  ctx.fillStyle=col;ctx.font='900 40px Inter';ctx.fillText(val,x+22,y+96);ell(x+350,y+30,8,8,Math.floor(t*2)%2?col:'#333');ctx.restore()}
function timerBox(txt){ctx.save();ctx.font='900 58px "JetBrains Mono"';ctx.textAlign='center';const w=ctx.measureText(txt).width+60;rr(540-w/2,1120,w,96,30);ctx.fillStyle='rgba(8,16,30,0.85)';ctx.fill();ctx.strokeStyle=Y;ctx.lineWidth=4;ctx.stroke();ctx.fillStyle=Y;ctx.fillText(txt,540,1188);ctx.restore()}
function labBg(t){ctx.fillStyle='#071222';ctx.fillRect(-200,-200,W+400,H+400);ctx.strokeStyle='rgba(95,212,255,0.08)';ctx.lineWidth=2;for(let i=-2;i<14;i++){ctx.beginPath();ctx.moveTo(i*90+((t*20)%90),0);ctx.lineTo(i*90+((t*20)%90),H);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*150);ctx.lineTo(W,i*150);ctx.stroke()}}
function kitchen(t){layer(3,()=>{room3(t,{wall:'#e8d9c0',floor:'#a8875a',back:[220,420,860,1060]});box3(240,820,600,240,60,'#c8d4dc',{dx:0,dy:-0.4});ctx.fillStyle='#8aa8bc';ctx.fillRect(260,840,560,30);ctx.fillStyle='#6a8aa0';ctx.fillRect(300,520,200,200);ctx.fillStyle='#bfe4ff';ctx.fillRect(310,530,180,180)},1.5);layer(1.6,()=>pendant(540,300,t))}
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.6){const k=t-last-0.6,a=ease(clamp(k/0.4,0,1));ctx.fillStyle=`rgba(6,12,24,${0.86*a})`;ctx.fillRect(-200,-200,W+400,H+400);
  ctx.save();ctx.globalAlpha=a;ctx.textAlign='center';const sc=lerp(1.6,1,ease(clamp(k/0.3,0,1)));ctx.translate(540,860);ctx.scale(sc,sc);ctx.font='900 92px Inter';ctx.fillStyle=Y;ctx.shadowColor=Y;ctx.shadowBlur=30;ctx.fillText(TL.endTitle,0,0);ctx.restore();
  ctx.save();ctx.globalAlpha=ease(clamp((k-0.5)/0.4,0,1));ctx.textAlign='center';ctx.font='800 44px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,960);ctx.font='800 36px "JetBrains Mono"';ctx.fillStyle=CY;ctx.fillText('+ SUBSCRIBE TO SURVIVE THE NEXT ONE',540,1060);ctx.restore()}};
function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(6,8,14,0)');g.addColorStop(1,'rgba(6,8,14,0.75)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k*s,k*s);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}

function phone911(x,y,t,txt){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111';rr(-110,-200,220,400,34);ctx.fill();ctx.fillStyle='#0b2a18';rr(-96,-180,192,360,24);ctx.fill();ctx.fillStyle='#5fd46a';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText(txt,0,-60);
  ctx.font='800 24px "JetBrains Mono"';ctx.fillStyle='#bfe';ctx.fillText('CALLING'+'.'.repeat(1+Math.floor(t*2)%3),0,0);ell(0,110,38,38,'#e84040');glow(0,0,240,'rgba(95,212,106,A)',0.15+0.1*Math.sin(t*5));ctx.restore()}
// IT'S HAPPENING TO YOU #37 — locked inside a car trunk
const SK='#f0c29a',GL='#c8ff5a';
function trunkIn(t,o={}){ctx.fillStyle='#040507';ctx.fillRect(-200,-200,W+400,H+400);const a=o.amb??0.5;dolly(t,8,4);layer(2,()=>{
  ctx.fillStyle=`rgba(40,48,64,${a})`;ctx.fillRect(220,640,640,460);ctx.fillStyle=`rgba(26,30,40,${a})`;ctx.beginPath();ctx.moveTo(220,1100);ctx.lineTo(860,1100);ctx.lineTo(1080,1330);ctx.lineTo(0,1330);ctx.fill();ctx.fillStyle=`rgba(20,24,32,${a})`;ctx.beginPath();ctx.moveTo(220,640);ctx.lineTo(860,640);ctx.lineTo(1080,420);ctx.lineTo(0,420);ctx.fill();
  ctx.strokeStyle=`rgba(90,100,120,${a})`;ctx.lineWidth=4;for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(260+i*110,1110);ctx.lineTo(80+i*190,1320);ctx.stroke()}
  if(o.glow!==0){const g=o.glow??0.6;glow(820,780,140+60*g,'rgba(200,255,90,A)',0.25+0.35*g*(0.8+0.2*Math.sin(t*3)));ctx.fillStyle=GL;rr(790,760,60,20,8);ctx.fill();ctx.fillRect(815,770,10,50)}})}
function lying(t,o={}){ctx.save();ctx.translate((o.x??470)+250,o.y??1160);ctx.rotate(-1.5+(o.shake?Math.sin(t*30)*0.04:0));toon(0,0,(o.s??0.78)*1.25,t,{...BENNY,look:o.look??0.3,brow:o.brow||'sad',eyes:o.eyes,armR:o.armR,armL:o.armL});ctx.restore();ctx.fillStyle='rgba(4,5,7,0.25)';ctx.fillRect(-200,-200,W+400,H+400)}
function carRear(t,o={}){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#1a2240');g.addColorStop(1,'#d08a5a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#3a3a40';ctx.fillRect(-200,1180,W+400,800);ctx.fillStyle='#2a2e3a';ctx.fillRect(-200,700,W+400,480);ctx.fillStyle='#5a4a40';ctx.fillRect(-200,760,300,420);
  box3(170,760,740,330,50,'#8a1e24',{dx:-0.2,dy:-0.3});ell(260,1100,80,80,'#111');ell(820,1100,80,80,'#111');ctx.fillStyle='#1a1a20';rr(330,960,420,90,12);ctx.fill();for(const x of[200,820]){ctx.fillStyle=o.tail&&x===820?'#2a0a0a':'#e8282a';rr(x,800,60,120,10);ctx.fill();if(!(o.tail&&x===820))glow(x+30,860,60,'rgba(255,40,40,A)',0.4)}
  if(o.hand){const w=Math.sin(t*8)*20;ell(850+w,860,40,34,SK);ctx.fillStyle=BENNY.coat;rr(780,840,70,40,16);ctx.fill()}
  const k=o.lid??0;ctx.save();ctx.translate(540,760);ctx.scale(1,lerp(1,-0.6,k));ctx.fillStyle='#a2262c';ctx.beginPath();ctx.moveTo(-370,0);ctx.lineTo(370,0);ctx.lineTo(330,180);ctx.lineTo(-330,180);ctx.fill();ctx.restore();if(k>0.3){glow(540,820,300*k,'rgba(255,230,180,A)',0.2*k)}}
const SCN={
  hook:(lt,p,t)=>{trunkIn(t,{glow:0.15});lying(t,{eyes:'wide',brow:'raised',look:0.2});meter('LIGHT','0%',t,'#ff5a5a');capShade()},
  lid:(lt,p,t)=>{const k=ease(clamp((lt-0.6)/0.9,0,1));carRear(t,{lid:1-k});if(k<0.6)toon(540,1180,1,t,{...BENNY,look:-0.2,armR:2.0,armL:1.8});if(k>0.95){ctx.fillStyle='rgba(0,0,0,0.6)';ctx.fillRect(-200,-200,W+400,H+400)}meter('TRUNK','LATCHED',t,'#ff5a5a');capShade()},
  tight:(lt,p,t)=>{trunkIn(t,{glow:0.2});lying(t,{x:500,y:1130,s:0.9,eyes:'wide',armL:1.4});ctx.strokeStyle=Y;ctx.lineWidth=6;ctx.setLineDash([16,12]);ctx.beginPath();ctx.moveTo(230,1250);ctx.lineTo(850,1250);ctx.stroke();ctx.setLineDash([]);meter('SPACE','~3 FT',t,Y);capShade()},
  panic:(lt,p,t)=>{trunkIn(t,{glow:0.2});lying(t,{eyes:'wide',shake:1});heartbeat(t,0.3);meter('HEART RATE',Math.round(lerp(90,140,ease(clamp(lt/1.6,0,1))))+' BPM',t,'#ff5a5a');capShade()},
  mistake:(lt,p,t)=>{trunkIn(t,{glow:0.2});lying(t,{eyes:'narrow',brow:'angry',shake:1,armR:Math.abs(Math.sin(t*9))*2});if(Math.floor(t*6)%2){ctx.fillStyle='rgba(255,40,40,0.08)';ctx.fillRect(-200,-200,W+400,H+400)}if(lt>1.6)bigX(540,900,1.1,t);meter('OXYGEN','BURNING',t,'#ff5a5a');capShade()},
  air:(lt,p,t)=>{labBg(t);ctx.strokeStyle='#5fd4ff';ctx.lineWidth=10;rr(200,700,680,400,40);ctx.stroke();ctx.fillStyle='#fff';ctx.font='900 44px Inter';ctx.textAlign='center';ctx.fillText('TRUNK SEAMS',540,660);for(let i=0;i<12;i++){const k=((t*0.6+i/12)%1),side=i%3;const x=side===0?lerp(150,320,k):side===1?lerp(930,760,k):540+(i-6)*40,y=side===2?lerp(640,820,k):700+(i*37)%380;ell(x,y,10,10,`rgba(140,230,255,${1-k})`)}meter('AIR','LEAKS IN',t,'#5fd46a');capShade()},
  breathe:(lt,p,t)=>{trunkIn(t,{glow:0.3,amb:0.4});lying(t,{eyes:'closed',brow:'neutral'});const ph=(lt%8)/8,inn=ph<0.5,r=inn?lerp(60,170,ph*2):lerp(170,60,(ph-0.5)*2);ctx.strokeStyle='#5fd4ff';ctx.lineWidth=10;ctx.beginPath();ctx.arc(540,820,r,0,7);ctx.stroke();timerBox((inn?'IN ':'OUT ')+(1+Math.floor((ph%0.5)*8)));meter('STEP 1','SLOW DOWN',t,'#5fd46a');capShade()},
  glow:(lt,p,t)=>{trunkIn(t,{glow:lerp(0.3,1,ease(clamp(lt/1.5,0,1)))});lying(t,{look:0.7,eyes:'wide',brow:'raised'});meter('REQUIRED SINCE','2002',t,Y);capShade()},
  handle:(lt,p,t)=>{ctx.fillStyle='#030405';ctx.fillRect(-200,-200,W+400,H+400);glow(540,820,420,'rgba(200,255,90,A)',0.4+0.1*Math.sin(t*3));ctx.fillStyle=GL;rr(380,720,320,90,30);ctx.fill();rr(500,780,80,320,30);ctx.fill();ctx.fillStyle='#4a6a1a';ctx.font='900 40px Inter';ctx.textAlign='center';ctx.fillText('PULL',540,780);const k=ease(clamp(lt/1.8,0,1));ell(lerp(1100,720,k),lerp(1250,900,k),70,56,'#c8a080');meter('STEP 2','FIND THE GLOW',t,'#5fd46a');capShade()},
  cable:(lt,p,t)=>{ctx.fillStyle='#08090c';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#14161c';ctx.fillRect(100,600,880,600);const k=ease(clamp(lt/1.6,0,1));ctx.strokeStyle='#d8d8d8';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(200,1000);ctx.quadraticCurveTo(540,900+Math.sin(t*2)*10,880,1000);ctx.stroke();ctx.fillStyle='#2a2a34';ctx.save();ctx.translate(100,600);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(880,0);ctx.lineTo(880,600-k*420);ctx.quadraticCurveTo(440,700-k*500,0,600-k*420);ctx.fill();ctx.restore();ell(lerp(900,600,k),lerp(800,960,k),64,50,'#c8a080');meter('OLDER CAR?','FIND THE CABLE',t,Y);capShade()},
  seat:(lt,p,t)=>{trunkIn(t,{glow:0,amb:0.6});const k=ease(clamp((lt-0.4)/1.6,0,1));ctx.save();ctx.translate(540,1100);ctx.scale(1,lerp(1,0.15,k));ctx.fillStyle='#3a3e4a';rr(-300,-440,600,440,30);ctx.fill();ctx.restore();if(k>0.2){glow(540,800,400*k,'rgba(255,220,170,A)',0.3*k)}lying(t,{x:380,y:1200,armR:2.2,armL:2.0,eyes:'wide'});meter('STEP 3','PUSH THE SEATS',t,'#5fd46a');capShade()},
  taillight:(lt,p,t)=>{carRear(t,{tail:lt>1,hand:lt>1.4});if(lt<1&&Math.floor(t*8)%2){ctx.save();ctx.translate((Math.random()-0.5)*10,0);ctx.restore()}meter('LAST RESORT','TAILLIGHT',t,'#ff5a5a');capShade()},
  open:(lt,p,t)=>{const k=ease(clamp((lt-0.6)/1,0,1));carRear(t,{lid:k});if(k>0.5)toon(540,1000,0.8,t,{...BENNY,look:0,brow:'raised',eyes:'wide',armR:2.6,armL:2.6});meter('TIME INSIDE','4 MIN',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{carRear(t,{lid:1});toon(240,1240,1.05,t,{...BENNY,look:0.2,brow:'raised',talk:talkNow(seg,t)});endCard(seg,t)}
};
const CAM={hook:[1.1,1.0],lid:[1.0,1.05],tight:[1.0,1.05],panic:[1.0,1.06],mistake:[1.0,1.05],air:[1.0,1.04],breathe:[1.0,1.03],glow:[1.0,1.08],handle:[1.0,1.06],cable:[1.0,1.05],seat:[1.0,1.05],taillight:[1.0,1.06],open:[1.0,1.04],ask:[1.05,1.0]};
