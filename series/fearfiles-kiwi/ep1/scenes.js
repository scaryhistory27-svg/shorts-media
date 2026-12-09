const ME={top:'#3e5a4a',topD:'#2e463a',pants:'#22222a'};
const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 96px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
// FearFiles: Kiwi — a grey parrot copies a voice nobody in the house has; it comes from the attic.
// parrot: grey body, red tail; head tilt; beak open when talking
function parrot(x,y,s,t,o={}){const {tilt=0,talk=0,eyes=1,dir=1,flap=0}=o;glow(x,y-80*s,170*s,'rgba(180,190,220,A)',0.18);ctx.save();ctx.translate(x,y);ctx.scale(s*dir,s);
  const br=1+0.025*Math.sin(t*3.2);ctx.fillStyle='#9aa0a8';ell(0,-70,48*br,78,'#8d939c');ell(-6,-60,34,62,'#a9afb7');
  ctx.fillStyle='#b8262c';ctx.beginPath();ctx.moveTo(-20,0);ctx.lineTo(-48,60);ctx.lineTo(-4,58);ctx.lineTo(10,0);ctx.fill();
  const wf=flap?Math.sin(t*22)*30:0;ctx.fillStyle='#6f757e';ctx.save();ctx.translate(-30,-100);ctx.rotate(-0.2-wf*0.02);ell(-6,40,26,62,'#6f757e');ctx.restore();
  ctx.save();ctx.translate(6,-150);ctx.rotate(tilt+Math.sin(t*1.3)*0.05);ell(0,0,40,38,'#c4c9d0');ell(14,4,16,14,'#eef0f2');
  ell(16,2,6*eyes,6*eyes,'#f2e8b0');ell(17,2,2.6,4*eyes,'#111');
  ctx.fillStyle='#1c1c20';ctx.beginPath();ctx.moveTo(34,-6);ctx.quadraticCurveTo(62,4,44,30);ctx.lineTo(36,14);ctx.fill();
  const m=talk?Math.abs(Math.sin(t*16))*10:0;ctx.beginPath();ctx.moveTo(34,16+m*0.3);ctx.lineTo(48,22+m);ctx.lineTo(32,26+m);ctx.fill();ctx.restore();
  ctx.strokeStyle='#5a4a3a';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-14,4);ctx.lineTo(-18,22);ctx.moveTo(12,4);ctx.lineTo(16,22);ctx.stroke();ctx.restore()}
function cage(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#b49a62';ctx.lineWidth=5;for(let i=0;i<=10;i++){const xx=-180+i*36;ctx.beginPath();ctx.moveTo(xx,-120);ctx.lineTo(xx,300);ctx.stroke()}
  ctx.beginPath();ctx.ellipse(0,-120,180,90,0,Math.PI,0);ctx.stroke();ctx.lineWidth=10;ctx.strokeRect(-185,296,370,20);ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-150,200);ctx.lineTo(150,200);ctx.stroke();ctx.restore()}
// living room with an attic hatch in the ceiling (hatch ajar = hidden clue)
function lroom(t,o={}){const {night=1,hatch=0.15,hatchGlow=0}=o;const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,night?'#0c0e15':'#3b3f4c');g.addColorStop(1,night?'#17141b':'#4d4a50');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  ctx.fillStyle=night?'#100f15':'#2e2f38';ctx.beginPath();ctx.moveTo(-100,-100);ctx.lineTo(1180,-100);ctx.lineTo(960,560);ctx.lineTo(120,560);ctx.fill();
  ctx.fillStyle=night?'#1c1820':'#5a4c44';ctx.beginPath();ctx.moveTo(-100,1240);ctx.lineTo(1180,1240);ctx.lineTo(1180,2100);ctx.lineTo(-100,2100);ctx.fill();
  // hatch
  ctx.fillStyle='#050406';ctx.beginPath();ctx.moveTo(420,420);ctx.lineTo(660,420);ctx.lineTo(690,500);ctx.lineTo(390,500);ctx.fill();ctx.fillStyle=night?'#221e27':'#45434d';ctx.save();ctx.translate(390,500);ctx.rotate(-hatch*0.5);ctx.fillRect(0,-80,300,80);ctx.restore();
  if(hatchGlow)glow(540,460,180,'rgba(255,60,50,A)',hatchGlow);
  ctx.fillStyle=night?'#151a28':'#7d93b4';ctx.fillRect(760,480,240,320);ctx.strokeStyle='#2c2630';ctx.lineWidth=12;ctx.strokeRect(760,480,240,320);if(night)glow(880,640,240,'rgba(140,170,230,A)',0.1)}
function stand(x,y){ctx.fillStyle='#2a2228';ctx.fillRect(x-10,y,20,360);ctx.fillRect(x-110,y+350,220,22)}
function nv(t){ctx.fillStyle='rgba(40,255,90,0.10)';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='rgba(0,0,0,0.25)';for(let yy=0;yy<H;yy+=6)ctx.fillRect(0,yy,W,2);ctx.font='700 40px Inter';ctx.fillStyle='#d8ffd8';ctx.textAlign='left';ctx.fillText('CAM 1  ● REC',90,440);ctx.textAlign='right';const s=Math.floor(t)%60;ctx.fillText('03:12:'+String(s).padStart(2,'0'),990,440)}
const SCN={
  hook:(lt,p,t)=>{ctx.fillStyle='#07070a';ctx.fillRect(-100,-100,W+200,H+200);glow(540,900,420,'rgba(120,130,170,A)',0.16);parrot(540,1240,2.6,t,{tilt:0.35,talk:lt>0.3&&lt<2.4});heartbeat(t,0.15)},
  cage:(lt,p,t)=>{lroom(t,{night:0,hatch:0.12});stand(540,1000);cage(540,700,1,t);const k=ease(clamp(lt/1.5,0,1));parrot(lerp(470,560,k),900,1,t,{tilt:Math.sin(t*1.5)*0.3,flap:lt<0.8});walker(880,1240,1.2,t,Object.assign({speed:0,look:-1},ME))},
  copy:(lt,p,t)=>{lroom(t,{night:0,hatch:0.12});stand(300,1000);cage(300,700,1,t);parrot(300,900,1,t,{talk:1,tilt:0.2});const i=Math.floor(lt/1.1)%3;ctx.font='900 120px Inter';ctx.textAlign='center';ctx.fillText(['📟','📱','😂'][i],760,900+Math.sin(t*8)*10);ctx.font='900 56px Inter';ctx.fillStyle='#fff';ctx.fillText(['BEEP','RING','HA HA'][i],760,1030)},
  word:(lt,p,t)=>{lroom(t,{night:1,hatch:0.18});stand(540,1000);cage(540,700,1,t);parrot(540,900,1,t,{talk:lt>0.8,tilt:-0.3});lightCone(540,560,0,900,300,'255,200,140',0.06*life.flicker(t));fog(t,1100,1240,'70,60,90',0.05)},
  hungry:(lt,p,t)=>{ctx.fillStyle='#08080b';ctx.fillRect(-100,-100,W+200,H+200);const z=1+0.3*ease(clamp(lt/3,0,1));ctx.save();ctx.translate(540,1000);ctx.scale(z,z);ctx.translate(-540,-1000);parrot(540,1300,2.2,t,{talk:1,tilt:0.5});ctx.restore();ctx.font='italic 900 90px Inter';ctx.textAlign='center';ctx.fillStyle=`rgba(220,60,60,${0.4+0.3*Math.sin(t*3)})`;ctx.fillText('"hungry"',540,560)},
  nobody:(lt,p,t)=>{lroom(t,{night:0,hatch:0.12});ctx.fillStyle='#3b3340';rr(160,1180,760,200,40);ctx.fill();const k=ease(clamp(lt/1.6,0,1));walker(lerp(-80,420,k),1240,1.3,t,Object.assign({speed:k<1?0.8:0,look:1},ME));walker(700,1240,1.2,t,{speed:0,look:-1,top:'#7a4a5a',topD:'#5c3644',hair:'#3a2418',pants:'#2a2a38'})},
  camera:(lt,p,t)=>{lroom(t,{night:1,hatch:0.2});stand(300,1000);cage(300,700,1,t);parrot(300,900,1,t,{eyes:0.2});ctx.fillStyle='#222';ctx.fillRect(760,1100,12,300);ctx.fillRect(700,1390,130,14);ctx.fillStyle='#111';rr(706,1000,120,100,14);ctx.fill();ell(766,1050,30,30,'#2a3a50');if(Math.sin(t*6)>0)ell(810,1015,8,8,C.red);const k=ease(clamp(lt/1.4,0,1));walker(lerp(1150,900,k),1240,1.2,t,Object.assign({speed:k<1?0.7:0,look:-1,dir:-1,reach:k},ME))},
  cam:(lt,p,t)=>{lroom(t,{night:1,hatch:0.25});stand(540,1000);cage(540,700,1,t);const k=jerky(clamp(lt/2,0,1),6,2);parrot(540,900,1,t,{tilt:-0.6*k,eyes:1});nv(t)},
  listen:(lt,p,t)=>{lroom(t,{night:1,hatch:0.25});stand(540,1000);cage(540,700,1,t);parrot(540,900,1,t,{talk:lt<1.2,tilt:-0.7+Math.sin(t*2)*0.1});nv(t);heartbeat(t,0.3)},
  hatch:(lt,p,t)=>{lroom(t,{night:1,hatch:0.25+0.25*ease(clamp(lt/2,0,1)),hatchGlow:0.08});const k=jerky(clamp((lt-0.6)/2,0,1),8,3);ctx.lineCap='round';ctx.strokeStyle='#050506';ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(520,500);ctx.lineTo(520+k*30,500+k*180);ctx.stroke();for(let i=0;i<4;i++){ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(520+k*30,500+k*180);ctx.lineTo(500+k*30+i*14,530+k*180);ctx.stroke()}nv(t);heartbeat(t,0.45)},
  voice:(lt,p,t)=>{lroom(t,{night:1,hatch:0.5,hatchGlow:0.12});ell(500,482,8,5,'#e8e0d0');ell(560,482,8,5,'#e8e0d0');walker(540,1250,1.5,t,Object.assign({speed:0,look:0,scared:0.9},ME));nv(t)},
  last:(lt,p,t,d,seg)=>{lroom(t,{night:0,hatch:0.5});stand(540,1000);cage(540,700,1,t);parrot(540,900,1,t,{talk:lt<1.6,tilt:0.4});const k=ease(clamp(lt/1.6,0,1));walker(lerp(1150,860,k),1240,1.2,t,Object.assign({speed:k<1?0.7:0,look:-1,dir:-1,scared:k},ME));heartbeat(t,0.3);endCard(seg,t)},
};
const CAM={hook:[1.12,1.0],cage:[1.0,1.06],copy:[1.0,1.05],word:[1.0,1.1],hungry:[1.0,1.08],nobody:[1.0,1.05],camera:[1.0,1.06],cam:[1.0,1.12],listen:[1.05,1.18],hatch:[1.0,1.2],voice:[1.0,1.12],last:[1.0,1.06]};
