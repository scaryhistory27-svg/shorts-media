// IT'S HAPPENING TO YOU #03 — buried alive in an avalanche (format v3)
// WHAT HAPPENS IF #01 — swallowed gum (format v2: pseudo-3D toolkit lib.js, host Benny, X-ray cutaway, status meter)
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

const SNOW='#e8f0f8';
function mountain(t,o={}){layer(4,()=>{const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,o.dark?'#1a2438':'#6a9ad0');g.addColorStop(1,o.dark?'#3a4a64':'#cfe2f4');ctx.fillStyle=g;ctx.fillRect(-300,-300,W+600,H+600);
    ctx.fillStyle='#b8c8dc';ctx.beginPath();ctx.moveTo(-300,900);ctx.lineTo(200,380);ctx.lineTo(480,700);ctx.lineTo(760,300);ctx.lineTo(1400,950);ctx.lineTo(1400,H+300);ctx.lineTo(-300,H+300);ctx.fill();
    ctx.fillStyle='#f4f8fc';ctx.beginPath();ctx.moveTo(150,440);ctx.lineTo(200,380);ctx.lineTo(260,450);ctx.fill();ctx.beginPath();ctx.moveTo(700,360);ctx.lineTo(760,300);ctx.lineTo(830,370);ctx.fill()},1);
  layer(1.6,()=>{ctx.fillStyle=SNOW;ctx.beginPath();ctx.moveTo(-300,1500);ctx.lineTo(1400,700);ctx.lineTo(1400,H+300);ctx.lineTo(-300,H+300);ctx.fill();for(let i=0;i<6;i++){const x=120+i*180,y=1440-i*85;ctx.fillStyle='#2a4a3a';ctx.beginPath();ctx.moveTo(x,y-120);ctx.lineTo(x-40,y);ctx.lineTo(x+40,y);ctx.fill()}})}
function slide(t,k){ctx.save();ctx.globalAlpha=0.95;for(let i=0;i<26;i++){const x=lerp(1300,-200,k)+((i*97)%600)-100,y=lerp(500,1300,k)+((i*53)%500)-200+Math.sin(t*6+i)*20;ell(x,y,90+(i%4)*30,60+(i%3)*20,i%2?'#ffffff':'#dfe8f2')}ctx.restore()}
function snowSection(t,o={}){const sg=ctx.createLinearGradient(0,400,0,H);sg.addColorStop(0,'#b8c8da');sg.addColorStop(1,'#4a5a74');ctx.fillStyle=sg;ctx.fillRect(-200,-200,W+400,H+400);for(let i=0;i<220;i++){const x=(i*137)%W,y=200+(i*251)%1700;ell(x,y,3+(i%4),2+(i%3),'rgba(255,255,255,0.7)')}
  const g=ctx.createLinearGradient(0,0,0,500);g.addColorStop(0,'#7aa6d8');g.addColorStop(1,'#cfdbe8');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,o.surf??380);ctx.fillStyle='#f4f8fc';ctx.fillRect(-200,(o.surf??380)-20,W+400,30);
  // buried Benny (lying, one arm up)
  ctx.save();ctx.translate(760,980);ctx.rotate(-1.25);toon(0,0,1.0,t,{...BENNY,look:0,brow:'sad',eyes:'wide',armR:-2.6});ctx.restore();ctx.fillStyle='rgba(225,235,245,0.38)';ctx.fillRect(-200,(o.surf??380)+10,W+400,H);
  if(o.pocket){glow(390,820,90,'rgba(150,220,255,A)',0.6+0.2*Math.sin(t*2));}
  if(o.fade)ctx.fillStyle=`rgba(10,20,40,${o.fade})`,ctx.fillRect(-200,-200,W+400,H+400)}
const SCN={
  hook:(lt,p,t,d,seg)=>{snowSection(t,{pocket:true,fade:0.25});meter('OXYGEN','100%',t,CY);timerBox('00:00');grade(0.02,0.4);endCard(seg,t)},
  ski:(lt,p,t)=>{dolly(t,40,0);mountain(t);layer(1,()=>{const k=ease(clamp(lt/3,0,1));toon(lerp(200,620,k),lerp(1320,1140,k),1.0,t,{...BENNY,look:k>0.6?-0.8:0.4,brow:k>0.6?'sad':'neutral',eyes:k>0.6?'wide':undefined,walk:0.6});slide(t,clamp((lt-1.5)/2,0,1)*0.5)});grade(0.02,0.25)},
  swim:(lt,p,t,d,seg)=>{const two=nth(seg)===1;dolly(t,30,0);mountain(t,{dark:two});layer(1,()=>{slide(t,0.5+lt*0.1);const sw=Math.sin(t*8);toon(540,1180+sw*20,1.0,t,{...BENNY,look:sw*0.5,brow:'sad',eyes:'wide',armR:-1.8+sw,armL:-1.8-sw})});meter(two?'MOST PEOPLE':'MOVE',two?'FREEZE ✗':'SWIM UP ↑',t,two?'#ff5a5a':'#aaff78');grade(0.02,0.35)},
  hand:(lt,p,t)=>{snowSection(t,{surf:380+lt*20});const k=ease(clamp(lt/1,0,1));ctx.strokeStyle='#ffd23a';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(470,740);ctx.lineTo(470,740-k*200);ctx.stroke();ctx.beginPath();ctx.moveTo(440,580);ctx.lineTo(470,540);ctx.lineTo(500,580);ctx.stroke();meter('ARM','UP ↑',t,'#aaff78')},
  pocket:(lt,p,t)=>{snowSection(t,{pocket:true});evidence(390,830,110,t);meter('AIR POCKET','✓',t,CY)},
  set:(lt,p,t)=>{snowSection(t,{pocket:true,fade:clamp(lt/2,0,1)*0.45});ctx.fillStyle='rgba(255,255,255,0.12)';for(let i=0;i<14;i++)ctx.fillRect(0,200+i*120,W,6);meter('SNOW','LIKE CONCRETE',t,'#ff5a5a');timerBox('01:00')},
  stuck:(lt,p,t)=>{snowSection(t,{pocket:true,fade:0.4});const sh=Math.sin(t*30)*3;ctx.save();ctx.translate(sh,0);ctx.restore();meter('MOVEMENT','0%',t,'#ff5a5a');timerBox('02:00')},
  heart:(lt,p,t)=>{labBg(t);xray(540,1080,1.0,t,{});const b=Math.abs(Math.sin(t*8));glow(560,730,120+b*40,'rgba(255,60,60,A)',0.6+0.3*b);ell(560,730,40+b*8,44+b*8,'#ff4a4a');meter('HEART','160 BPM',t,'#ff5a5a');heartbeat(t,0.5)},
  calm:(lt,p,t)=>{labBg(t);xray(540,1080,1.0,t,{});const b=Math.abs(Math.sin(t*3.5));glow(560,730,100,'rgba(255,120,120,A)',0.4);ell(560,730,36+b*4,40+b*4,'#ff7a7a');ell(500,800,lerp(60,70,Math.sin(t*1.2)*0.5+0.5),80,'rgba(150,220,255,0.35)');ell(620,800,lerp(60,70,Math.sin(t*1.2)*0.5+0.5),80,'rgba(150,220,255,0.35)');meter('OXYGEN','SAVING…',t,CY);timerBox('05:00')},
  myth:(lt,p,t)=>{labBg(t);ctx.save();ctx.textAlign='center';ctx.font='900 110px Inter';ctx.fillStyle='#fff';ctx.fillText('SPIT TRICK?',540,760);ctx.translate(540,730);ctx.rotate(-0.1);ctx.strokeStyle='#ff4a4a';ctx.lineWidth=22;ctx.globalAlpha=ease(clamp((lt-0.5)/0.4,0,1));ctx.beginPath();ctx.moveTo(-430,30);ctx.lineTo(430,-30);ctx.stroke();ctx.restore();toon(540,1310,1.0,t,{...BENNY,look:0,brow:'neutral'})},
  beacon:(lt,p,t)=>{snowSection(t,{pocket:true,fade:0.2});for(let i=0;i<4;i++){const r=((t*160+i*90)%360);ctx.strokeStyle=`rgba(255,210,58,${1-r/360})`;ctx.lineWidth=6;ctx.beginPath();ctx.arc(520,880,r,Math.PI*1.1,Math.PI*1.9);ctx.stroke()}meter('FOUND IN 15 MIN','93% LIVE',t,'#aaff78');timerBox('09:00')},
  dig:(lt,p,t)=>{snowSection(t,{pocket:true,surf:560});for(let i=0;i<2;i++){const x=380+i*320;toon(x,560,0.7,t,{coat:i?'#2a6ad8':'#d82a4a',hat:'cap',look:i?-0.4:0.4,skin:'#e0b494'});}const k=Math.abs(Math.sin(t*4));ctx.fillStyle='#8a8f99';ctx.fillRect(540,540+k*60,16,160);ctx.fillStyle='#c9d2dc';rr(512,680+k*60,72,60,10);ctx.fill();for(let i=0;i<8;i++)ell(520+i*10,680+k*60-(i%3)*20,6,6,'#fff');timerBox('12:00')},
  ask:(lt,p,t,d,seg)=>{dolly(t,30,0);mountain(t);layer(1,()=>toon(540,1300,1.2,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'}));grade(0.02,0.25);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],ski:[1.0,1.06],swim:[1.0,1.06],hand:[1.0,1.06],pocket:[1.0,1.08],set:[1.0,1.04],stuck:[1.0,1.08],heart:[1.0,1.06],calm:[1.06,1.0],myth:[1.0,1.04],beacon:[1.0,1.05],dig:[1.0,1.06],ask:[1.05,1.0]};
