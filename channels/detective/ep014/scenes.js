// IT'S HAPPENING TO YOU #11 — choking, home alone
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



function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(10,10,14,0)');g.addColorStop(1,'rgba(10,10,14,0.7)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function kit(t){layer(3,()=>{room3(t,{wall:'#3a3430',floor:'#4a3a2a',ceil:'#1a1614',back:[200,420,880,1040]});box3(560,820,360,220,60,'#6a6a72',{dx:-0.3,dy:-0.4});ctx.fillStyle='#2a2a30';ctx.fillRect(240,520,200,220);ctx.fillStyle='rgba(120,150,200,0.25)';ctx.fillRect(250,530,180,200)},1.5);layer(1.6,()=>pendant(540,300,t));capShade()}
function table(t){box3(160,1060,560,40,60,'#6a4a2a',{dx:-0.3,dy:-0.4});ctx.fillStyle='#f2f0ea';ell(360,1050,90,26,'#f2f0ea');ell(360,1046,50,14,'#8a4a2a')}
function chair(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);box3(-90,-320,180,40,30,'#5a3a22',{dx:-0.3,dy:-0.4});ctx.fillStyle='#5a3a22';ctx.fillRect(-80,-280,20,280);ctx.fillRect(60,-280,20,280);box3(-100,-120,200,30,60,'#6a4a2a',{dx:-0.3,dy:-0.4});ctx.restore()}
function throat(x,y,s,t,block){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(95,212,255,0.10)';ctx.strokeStyle='rgba(150,230,255,0.75)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,-300,150,0,7);ctx.fill();ctx.stroke();rr(-60,-160,120,260,30);ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(255,170,190,0.8)';ctx.lineWidth=30;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-260);ctx.lineTo(0,80);ctx.stroke();if(block){glow(0,-80,80,'rgba(255,90,90,A)',0.6+0.3*Math.sin(t*6));ell(0,-80,32,26,'#8a4a2a')}else{for(let i=0;i<5;i++){const f=(t*1.5+i/5)%1;ell(0,-250+f*320,8,8,`rgba(150,230,255,${1-f})`)}}ctx.restore()}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k,k);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}
function fistIcon(x,y,s,t,k){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,0,90,80,'#f0c29a');for(let i=0;i<4;i++)ell(-50+i*34,-60,22,22,'#e8b48a');if(k>0){ctx.save();ctx.globalAlpha=k;ell(40,40,90,70,'#e0aa82');ctx.restore()}ctx.restore()}
const SCN={
  hook:(lt,p,t,d,seg)=>{dolly(t,30,0);kit(t);table(t);const sh=Math.sin(t*20)*3;toon(620+sh,1260,1.15,t,{...BENNY,look:0,brow:'sad',eyes:'wide',armR:-2.6,armL:-2.6});meter('AIR','0%',t,'#ff5a5a');timerBox('7:12 PM');grade(0.06,0.3);endCard(seg,t)},
  steak:(lt,p,t)=>{labBg(t);throat(540,1060,1.4,t,true);meter('AIRWAY','BLOCKED',t,'#ff5a5a')},
  silent:(lt,p,t)=>{kit(t);const sh=Math.sin(t*18)*4;toon(540+sh,1260,1.2,t,{...BENNY,look:0,brow:'sad',eyes:'wide',armR:-2.6,armL:-2.6});ctx.fillStyle='rgba(255,90,90,0.9)';ctx.font='900 70px Inter';ctx.textAlign='center';if(Math.floor(t*2)%2)ctx.fillText('✗ VOICE',540,520);meter('COUGH','NONE',t,'#ff5a5a');timerBox('0:10')},
  mistake:(lt,p,t)=>{kit(t);table(t);const k=clamp(lt/2.5,0,1);toon(lerp(300,820,k),1250,1.0,t,{...BENNY,walk:1.6,brow:'sad',eyes:'wide',armR:-2.4});if(lt>1.6)bigX(540,640,1,t);meter('PANIC','BURNS AIR',t,'#ff5a5a')},
  call:(lt,p,t)=>{kit(t);toon(520,1260,1.15,t,{...BENNY,look:0.2,armR:-1.4,brow:'sad'});phone(640,900,0.35,0.15,()=>{ctx.fillStyle='#0a3a1a';ctx.fillRect(-172,-362,344,724);ctx.fillStyle='#7aff9a';ctx.font='900 110px Inter';ctx.textAlign='center';ctx.fillText('911',0,0);ctx.font='800 34px Inter';ctx.fillText('LINE OPEN',0,90)});meter('STEP 1','CALL 911',t,'#aaff78')},
  fist:(lt,p,t)=>{labBg(t);xray(540,1100,1.0,t,{});fistIcon(540,940,0.6,t,0);ctx.strokeStyle=Y;ctx.lineWidth=5;ctx.setLineDash([10,8]);ctx.beginPath();ctx.arc(540,940,90,0,7);ctx.stroke();ctx.setLineDash([]);meter('STEP 2','ABOVE NAVEL',t,Y)},
  grab:(lt,p,t)=>{labBg(t);fistIcon(540,820,1.6,t,ease(clamp(lt/1,0,1)));meter('STEP 3','WRAP IT',t,Y)},
  chair:(lt,p,t)=>{kit(t);chair(700,1240,1.3);const k=clamp(lt/2,0,1);toon(lerp(300,520,k),1260,1.1,t,{...BENNY,walk:k<1?1:0,brow:'angry'});meter('STEP 4','CHAIR BACK',t,'#aaff78')},
  thrust:(lt,p,t)=>{kit(t);chair(660,1240,1.3);const th=Math.max(0,Math.sin(t*5));ctx.save();ctx.translate(540+th*30,1260);ctx.rotate(0.35+th*0.1);toon(0,0,1.1,t,{...BENNY,brow:'angry',armR:-0.6,armL:-0.6});ctx.restore();ctx.fillStyle=Y;ctx.font='900 90px Inter';ctx.textAlign='center';ctx.fillText('↗',760,820);meter('PUSH','IN + UP',t,Y)},
  heart:(lt,p,t)=>{labBg(t);xray(540,1080,1.0,t,{});const b=Math.abs(Math.sin(t*8));glow(560,730,120,'rgba(255,60,60,A)',0.6+0.3*b);ell(560,730,40+b*8,44+b*8,'#ff4a4a');meter('HEART','150 BPM',t,'#ff5a5a');heartbeat(t,0.5)},
  free:(lt,p,t)=>{labBg(t);throat(540,1060,1.4,t,lt<0.6);if(lt>0.4){const k=clamp((lt-0.4)/0.8,0,1);ell(540+k*200,980-k*500,32,26,'#8a4a2a')}meter('AIRWAY',lt>0.6?'CLEAR ✓':'…',t,'#aaff78')},
  doctor:(lt,p,t)=>{kit(t);toon(540,1260,1.15,t,{...BENNY,look:0,brow:'raised'});ctx.fillStyle='#fff';rr(700,560,260,180,24);ctx.fill();ctx.fillStyle='#ff3a3a';ctx.fillRect(810,590,40,120);ctx.fillRect(770,630,120,40);meter('NEXT','SEE A DOCTOR',t,CY)},
  ask:(lt,p,t,d,seg)=>{kit(t);toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.04,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],steak:[1.0,1.06],silent:[1.0,1.06],mistake:[1.0,1.05],call:[1.0,1.05],fist:[1.0,1.05],grab:[1.0,1.05],chair:[1.0,1.05],thrust:[1.0,1.04],heart:[1.0,1.06],free:[1.0,1.05],doctor:[1.0,1.05],ask:[1.05,1.0]};
