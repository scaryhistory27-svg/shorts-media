// IT'S HAPPENING TO YOU #08 — stranded in a blizzard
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
function sign3(x,y,w,h,lines,t){box3(x,y,w,h,14,'#e8e0cc',{dx:-0.3,dy:-0.4});ctx.fillStyle='#2a2620';ctx.textAlign='center';let yy=y+18;lines.forEach(([txt,size,col])=>{yy+=size+12;ctx.fillStyle=col||'#2a2620';ctx.font=`900 ${size}px "JetBrains Mono"`;ctx.fillText(txt,x+w/2,yy)})}



function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(10,16,28,0)');g.addColorStop(1,'rgba(10,16,28,0.7)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function storm(t,white=0.3,dark=1){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,dark?'#141c2c':'#8a9ab0');g.addColorStop(1,dark?'#3a4a62':'#cfd8e4');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#e4ecf4';ctx.beginPath();ctx.moveTo(-200,1100);for(let x=-200;x<=W+200;x+=60)ctx.lineTo(x,1080+Math.sin(x*0.01)*30);ctx.lineTo(W+200,H+200);ctx.lineTo(-200,H+200);ctx.fill();capShade()}
function flakes(t,n=90,sp=1){ctx.save();for(let i=0;i<n;i++){const x=((i*97+t*260*sp)%1400)-160,y=((i*151+t*140*sp+Math.sin(i)*40)%2000)-40;ctx.globalAlpha=0.5+0.5*((i%5)/5);ell(x,y,2+i%4,2+i%4,'#fff')}ctx.restore()}
function whiteout(a){ctx.fillStyle=`rgba(235,242,250,${a})`;ctx.fillRect(-200,-200,W+400,H+400)}
function suv(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);box3(-240,-90,480,130,60,'#2a5a8a',{dx:-0.2,dy:-0.3});box3(-170,-190,330,110,50,'#24507a',{dx:-0.2,dy:-0.3});ctx.fillStyle='rgba(170,210,240,0.6)';ctx.fillRect(-150,-178,130,84);ctx.fillRect(-2,-178,140,84);
  if(o.benny){ctx.save();ctx.beginPath();ctx.rect(-150,-178,130,84);ctx.clip();toon(-85,70,0.55,t,{...BENNY,look:0.2,brow:o.brow||'sad',eyes:'wide'});ctx.restore()}
  if(o.lights){glow(230,-40,160,'rgba(255,240,180,A)',0.5);ell(230,-40,18,14,'#fff6c8')}
  if(o.flag){ctx.strokeStyle='#999';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(120,-190);ctx.lineTo(150,-380);ctx.stroke();ctx.fillStyle='#ff2a2a';ctx.beginPath();ctx.moveTo(150,-380);for(let i=0;i<=6;i++)ctx.lineTo(150+i*22,-370+Math.sin(t*9+i)*12+i*2);for(let i=6;i>=0;i--)ctx.lineTo(150+i*22,-320+Math.sin(t*9+i)*12+i*2);ctx.fill()}
  ctx.fillStyle='#eef4fa';ctx.beginPath();ctx.moveTo(-300,40);ctx.quadraticCurveTo(-120,-40-(o.snow||0),0,10);ctx.quadraticCurveTo(140,-30-(o.snow||0),300,40);ctx.lineTo(300,120);ctx.lineTo(-300,120);ctx.fill();
  ctx.fillStyle='#eef4fa';rr(-170,-215,330,30,14);ctx.fill();ctx.restore()}
function thermo(x,y,v,t){ctx.save();ctx.translate(x,y);rr(-40,-320,80,360,40);ctx.fillStyle='rgba(8,16,30,0.85)';ctx.fill();ctx.strokeStyle=CY;ctx.lineWidth=5;ctx.stroke();ell(0,40,60,60,CY);ctx.fillStyle=CY;ctx.fillRect(-18,-300+260*(1-v),36,300-260*(1-v));ctx.restore()}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k,k);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}
function exhaust(x,y,t,k){ctx.save();ctx.translate(x,y);box3(-260,-140,520,140,60,'#2a5a8a',{dx:-0.2,dy:-0.3});ctx.fillStyle='#ff3a30';ctx.fillRect(-230,-120,80,40);ctx.fillRect(150,-120,80,40);cap3(120,10,220,10,26,'#555');ell(222,10,22,22,'#111');
  ctx.fillStyle='#eef4fa';ctx.beginPath();ctx.ellipse(220,30,lerp(140,40,k),lerp(90,20,k),0,0,7);ctx.fill();if(k>0.8)for(let i=0;i<5;i++){const a=(t*1.2+i*0.3)%1;ell(240+a*120,0-a*80,20+a*30,20+a*30,`rgba(220,220,230,${0.5*(1-a)})`)}ctx.restore()}
const SCN={
  hook:(lt,p,t,d,seg)=>{dolly(t,40,0);storm(t);suv(540,1040,1.35,t,{benny:true,snow:60+lt*8,lights:Math.floor(t*1.5)%2});flakes(t,100,1.4);whiteout(0.12);meter('OUTSIDE','-10°F',t,CY);timerBox('6:40 PM');grade(0.02,0.4);endCard(seg,t)},
  road:(lt,p,t)=>{storm(t);suv(lerp(300,560,ease(clamp(lt/2,0,1))),1060,1.0,t,{lights:1});flakes(t,140,2.2);whiteout(0.25+0.3*clamp(lt/2.5,0,1));meter('VISIBILITY','< 10 FT',t,'#ff5a5a')},
  cold:(lt,p,t)=>{storm(t);flakes(t,80,1);thermo(540,900,clamp(0.5-lt*0.15,0.1,1),t);ctx.fillStyle='#fff';ctx.font='900 120px Inter';ctx.textAlign='center';ctx.shadowColor=CY;ctx.shadowBlur=30;ctx.fillText('-10°F',540,1200);ctx.shadowBlur=0;meter('FROSTBITE','~30 MIN',t,'#ff5a5a');timerBox('6:52 PM')},
  mistake:(lt,p,t)=>{storm(t);suv(300,1060,0.9,t,{snow:80});const k=clamp(lt/2.5,0,1);toon(lerp(460,820,k),1170,0.8,t,{...BENNY,walk:1.2,look:0.5,brow:'sad'});flakes(t,140,2);whiteout(0.2);if(lt>2)bigX(540,680,1,t);meter('PLAN','WALK?',t,'#ff5a5a')},
  lost:(lt,p,t)=>{storm(t,0,0);suv(260,1050,0.8,t,{snow:80});whiteout(0.55+0.15*Math.sin(t));toon(820+Math.sin(t*1.3)*40,1150,0.6,t,{...BENNY,walk:0.7,dir:Math.sin(t*0.9)>0?1:-1,brow:'sad'});flakes(t,180,2.4);meter('CAR','LOST ✗',t,'#ff5a5a')},
  stay:(lt,p,t)=>{storm(t);suv(540,1050,1.3,t,{benny:true,brow:'raised',snow:70});flakes(t,90,1);meter('SHELTER','CAR ✓',t,'#aaff78');timerBox('7:10 PM')},
  pipe:(lt,p,t)=>{storm(t);exhaust(500,1120,t,ease(clamp(lt/2.5,0,1)));toon(lerp(980,880,clamp(lt,0,1)),1230,0.9,t,{...BENNY,look:-0.6,armR:-1.0,brow:'angry'});flakes(t,80,1);meter('EXHAUST',lt>2.4?'CLEAR ✓':'BLOCKED',t,lt>2.4?'#aaff78':'#ff5a5a')},
  why:(lt,p,t)=>{ctx.fillStyle='#0c121c';ctx.fillRect(-200,-200,W+400,H+400);suv(540,1000,1.6,t,{benny:true});ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<8;i++){const a=clamp(lt/2,0,1);const x=200+((i*120+t*60)%700),y=820+Math.sin(t+i)*60;const g=ctx.createRadialGradient(x,y,10,x,y,160);g.addColorStop(0,`rgba(120,255,150,${0.3*a})`);g.addColorStop(1,'rgba(120,255,150,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,160,0,7);ctx.fill()}ctx.restore();meter('CO','RISING ✗',t,'#ff5a5a')},
  engine:(lt,p,t)=>{ctx.fillStyle='#0c121c';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#1c2430';rr(80,760,920,360,60);ctx.fill();ell(330,940,120,120,'#0a0e14');ell(750,940,120,120,'#0a0e14');ctx.strokeStyle='#ff9a3a';ctx.lineWidth=8;const a=-2.4+Math.sin(t*2)*0.1+1.2;ctx.beginPath();ctx.moveTo(330,940);ctx.lineTo(330+Math.cos(a)*90,940+Math.sin(a)*90);ctx.stroke();ctx.strokeStyle=CY;ctx.beginPath();ctx.moveTo(750,940);ctx.lineTo(750+Math.cos(-1.2)*90,940+Math.sin(-1.2)*90);ctx.stroke();const s=Math.max(0,600-Math.floor(lt*60));timerBox(Math.floor(s/60)+':'+String(s%60).padStart(2,'0'));ctx.fillStyle='rgba(170,210,240,0.3)';ctx.fillRect(80,420,920,300);ctx.fillStyle='#0c121c';ctx.fillRect(80,420,920,24);flakes(t,40,0.6);meter('WINDOW','CRACKED ✓',t,'#aaff78')},
  flag:(lt,p,t)=>{storm(t);suv(520,1060,1.25,t,{flag:1,snow:90});flakes(t,100,1.2);meter('SIGNAL','RED CLOTH ✓',t,'#aaff78');timerBox('9:30 PM')},
  move:(lt,p,t)=>{labBg(t);toon(540,1320,1.3,t,{...BENNY,look:0,brow:'angry',armR:Math.sin(t*6)*1.2-1,armL:-Math.sin(t*6)*1.2-1});const b=Math.abs(Math.sin(t*8));glow(560,1080,110,'rgba(255,60,60,A)',0.5+0.3*b);meter('BODY HEAT','HOLDING',t,Y);heartbeat(t,0.4);timerBox('1:20 AM')},
  dawn:(lt,p,t)=>{const g=ctx.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#3a4a7a');g.addColorStop(1,'#ffb07a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#eef2f8';ctx.fillRect(-200,1080,W+400,H);capShade();suv(420,1060,1.0,t,{flag:1,snow:90});const k=clamp(lt/2.5,0,1);ctx.save();ctx.translate(lerp(1250,860,k),1040);box3(-150,-160,300,160,50,'#ffb020',{dx:-0.2,dy:-0.3});ctx.fillStyle='#555';ctx.fillRect(-230,-40,80,60);glow(-160,-100,140,'rgba(255,200,80,A)',0.6*(Math.floor(t*3)%2));ctx.restore();meter('RESCUE','FOUND ✓',t,'#aaff78')},
  ask:(lt,p,t,d,seg)=>{const g=ctx.createLinearGradient(0,0,0,1100);g.addColorStop(0,'#3a4a7a');g.addColorStop(1,'#ffb07a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#eef2f8';ctx.fillRect(-200,1080,W+400,H);capShade();suv(270,1060,0.8,t,{flag:1,snow:90});toon(680,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.04,0.2);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],road:[1.0,1.06],cold:[1.0,1.05],mistake:[1.0,1.05],lost:[1.0,1.08],stay:[1.0,1.05],pipe:[1.0,1.06],why:[1.0,1.06],engine:[1.0,1.05],flag:[1.0,1.06],move:[1.0,1.05],dawn:[1.0,1.05],ask:[1.05,1.0]};
