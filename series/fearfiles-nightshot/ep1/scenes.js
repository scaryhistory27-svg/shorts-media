const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 96px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 36px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
// FearFiles: The 3:14 Photo — a phone keeps taking photos of me asleep at 3:14, even locked in a drawer.
const ME={top:'#6a5030',topD:'#523c22',pants:'#1e1e26'};
// top-down photo of me asleep (drawn in a -160..160 x -300..300 box); o.close = closer framing, o.hand = grey hand at edge
function topPhoto(t,o={}){const z=o.close?1.9:1;ctx.fillStyle='#1c1812';ctx.fillRect(-200,-340,400,680);
  ctx.save();ctx.scale(z,z);ctx.translate(0,o.close?120:0);
  ctx.fillStyle='#3a3226';ctx.fillRect(-150,-230,300,460);ctx.fillStyle='#e8e0d0';rr(-120,-210,240,90,24);ctx.fill();
  ctx.fillStyle='#4a5a7a';rr(-130,-110,260,320,30);ctx.fill();ctx.fillStyle='rgba(0,0,0,0.15)';for(let i=0;i<4;i++)ctx.fillRect(-130,-60+i*70,260,8);
  ell(0,-160,40,46,'#c99a78');ctx.fillStyle='#2a1a12';ctx.beginPath();ctx.ellipse(0,-180,42,34,0,0,7);ctx.fill();ell(-14,-136,8,2.5,'#2a1a12');ell(14,-136,8,2.5,'#2a1a12');ell(0,-118,6,3,'#8a5a48');ctx.restore();
  glow(0,-60,300,'rgba(255,255,255,A)',0.12);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fillRect(-200,-340,400,680);
  if(o.hand){ctx.save();ctx.translate(230,150);ctx.rotate(-0.25);ctx.lineCap='round';ctx.strokeStyle='#9a9e96';
    ctx.fillStyle='#9a9e96';ctx.beginPath();ctx.ellipse(0,0,70,52,0,0,7);ctx.fill();ctx.fillRect(0,-40,140,80);
    for(let i=0;i<4;i++){const y=-36+i*24;ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(-40,y);ctx.quadraticCurveTo(-120,y-20+i*6,-190+i*10,y+10+i*4);ctx.stroke();ctx.fillStyle='#2a2622';ell(-192+i*10,y+10+i*4,7,5,'#2a2622')}
    ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(-20,40);ctx.quadraticCurveTo(-70,90,-110,80);ctx.stroke();
    ctx.strokeStyle='rgba(0,0,0,0.25)';ctx.lineWidth=3;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-100,-40+i*24);ctx.lineTo(-96,-30+i*24);ctx.stroke()}ctx.restore()}
  ctx.fillStyle='#fff';ctx.font='700 22px Inter';ctx.textAlign='left';ctx.fillText('03:14',-180,310)}
function screen(t,draw,o={}){ctx.fillStyle='#08080a';ctx.fillRect(-172,-362,344,724);ctx.fillStyle='#fff';ctx.font='700 24px Inter';ctx.textAlign='center';ctx.fillText(o.head||'Photos',0,-285);draw()}
function bedroom(t,o={}){const L=o.light??0.5;ctx.fillStyle='#0d0a08';ctx.fillRect(-100,-100,W+200,H+200);
  const g=ctx.createLinearGradient(0,200,0,1300);g.addColorStop(0,L>0.4?'#2e2620':'#15110e');g.addColorStop(1,'#120e0b');ctx.fillStyle=g;ctx.fillRect(-100,200,W+200,1100);
  ctx.fillStyle='#1e1610';ctx.fillRect(-100,1300,W+200,800);
  ctx.fillStyle='rgba(255,255,255,0.03)';for(let i=0;i<9;i++)ctx.fillRect(-100+i*140+Math.sin(t*0.3)*5,200,6,1100);
  // ceiling corner shadow
  ctx.fillStyle='#070504';ctx.beginPath();ctx.moveTo(-100,200);ctx.lineTo(1180,200);ctx.lineTo(1180,260);ctx.lineTo(-100,300);ctx.fill();
  // door right
  ctx.fillStyle=o.flash?'#fff8e8':'#2a1e16';ctx.fillRect(820,520,240,780);ctx.strokeStyle='#120c08';ctx.lineWidth=10;ctx.strokeRect(820,520,240,780);ell(845,920,10,10,'#b09050');
  // bed
  ctx.fillStyle='#3a2e22';rr(60,1100,640,200,20);ctx.fill();ctx.fillStyle='#e6ddc8';rr(80,1040,200,90,30);ctx.fill();ctx.fillStyle='#4a5a7a';rr(240,1060,450,120,40);ctx.fill();
  if(o.sleeper){const b=Math.sin(t*1.2)*3;ell(180,1040+b,46,40,'#c99a78');ctx.fillStyle='#2a1a12';ctx.beginPath();ctx.arc(180,1026+b,46,Math.PI,2*Math.PI);ctx.fill()}
  // nightstand + lamp
  ctx.fillStyle='#2c2016';rr(720,1080,150,220,10);ctx.fill();if(o.lamp!==0){glow(790,960,260,'rgba(255,190,110,A)',0.35*L*life.flicker(t*0.3));ctx.fillStyle='#d8a060';ctx.beginPath();ctx.moveTo(750,960);ctx.lineTo(830,960);ctx.lineTo(815,910);ctx.lineTo(765,910);ctx.fill();ctx.fillStyle='#555';ctx.fillRect(786,960,8,120)}
  if(o.phoneOn){ctx.fillStyle='#101014';rr(750,1066,90,18,6);ctx.fill()}
  lightCone(790,960,0,380,240,'255,200,130',0.06*L);heartbeat(t,o.hb||0)}
function flashFx(lt,at){const a=clamp(1-(lt-at)/0.5,0,1);if(lt>at&&a>0){ctx.fillStyle=`rgba(255,255,255,${0.85*a})`;ctx.fillRect(-100,-100,W+200,H+200)}}
const SCN={
  hook:(lt,p,t)=>{ctx.fillStyle='#050403';ctx.fillRect(-100,-100,W+200,H+200);glow(540,900,600,'rgba(255,200,140,A)',0.08);const z=1+0.08*lt;phone(540,860,1.25*z,0.02*Math.sin(t),()=>screen(t,()=>{ctx.save();ctx.translate(0,20);topPhoto(t);ctx.restore()},{head:'Today · 3:14 AM'}));heartbeat(t,0.15)},
  gallery:(lt,p,t)=>{ctx.fillStyle='#050403';ctx.fillRect(-100,-100,W+200,H+200);const sc=lt*60;phone(540,860,1.25,0,()=>screen(t,()=>{for(let i=0;i<12;i++){const x=-110+(i%3)*110,y=-240+Math.floor(i/3)*150-sc%150;ctx.save();ctx.translate(x,y);ctx.scale(0.25,0.2);topPhoto(t);ctx.restore()}ctx.fillStyle='#ff4d4f';ctx.font='800 22px Inter';ctx.fillText('3:14 AM · 3:14 AM · 3:14 AM',0,330)},{head:'Recents'}))},
  angle:(lt,p,t)=>{bedroom(t,{sleeper:1,light:0.3});const k=ease(clamp(lt/2,0,1));ctx.strokeStyle='rgba(255,77,79,0.55)';ctx.setLineDash([16,12]);ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(60,260);ctx.lineTo(lerp(60,180,k),lerp(260,1000,k));ctx.stroke();ctx.setLineDash([]);ell(60,260,18,18,'rgba(255,77,79,0.8)');glow(60,260,80,'rgba(255,77,79,A)',0.3)},
  nightstand:(lt,p,t)=>{bedroom(t,{light:0.8,phoneOn:1});const k=ease(clamp(lt/1.8,0,1));walker(lerp(1150,660,k),1300,1.15,t,Object.assign({speed:k<1?1.3:0,look:-1,dir:-1,reach:k>=1?1:0},ME))},
  drawer:(lt,p,t)=>{ctx.fillStyle='#16120e';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#5a4632';ctx.fillRect(-100,900,W+200,500);const op=1-ease(clamp((lt-0.6)/1,0,1));ctx.fillStyle='#3a2c1e';rr(220,980,640,200,10);ctx.fill();ctx.fillStyle='#2a1e14';ctx.fillRect(240,1000+0,600,op*180);
    ctx.fillStyle='#101014';rr(470,1010+op*60,140,50,8);ctx.fill();ell(540,1120,24,24,'#c9a85a');const kk=ease(clamp((lt-1.4)/0.6,0,1));ctx.save();ctx.translate(540,1120);ctx.rotate(kk*Math.PI/2);ctx.fillStyle='#e0c070';ctx.fillRect(-4,-40,8,40);ctx.restore();
    walker(860,1400,1.1,t,Object.assign({speed:0,look:-1,dir:-1,reach:1},ME))},
  flash:(lt,p,t)=>{bedroom(t,{sleeper:1,light:0,lamp:0,flash:lt>1.2&&lt<1.6,hb:0.35});flashFx(lt,1.2);ctx.fillStyle='#fff';ctx.font='800 40px "JetBrains Mono"';ctx.textAlign='right';ctx.fillText('03:14',1020,330)},
  morning:(lt,p,t)=>{ctx.fillStyle='#1e1a14';ctx.fillRect(-100,-100,W+200,H+200);glow(800,400,500,'rgba(255,230,180,A)',0.2);ctx.fillStyle='#5a4632';ctx.fillRect(-100,900,W+200,500);ctx.fillStyle='#3a2c1e';rr(220,980,640,200,10);ctx.fill();ell(540,1120,24,24,'#c9a85a');ctx.fillStyle='#e0c070';ctx.fillRect(536,1080,8,40);
    const k=ease(clamp(lt/1.4,0,1));walker(lerp(1100,860,k),1400,1.1,t,Object.assign({speed:k<1?1.2:0,look:-1,dir:-1,scared:k>=1?0.5:0},ME));heartbeat(t,0.25)},
  closer:(lt,p,t)=>{ctx.fillStyle='#050403';ctx.fillRect(-100,-100,W+200,H+200);const sw=ease(clamp(lt/0.8,0,1));phone(540,860,1.25,0,()=>screen(t,()=>{ctx.save();ctx.translate((1-sw)*340,20);topPhoto(t,{close:1});ctx.restore();ctx.save();ctx.translate(-sw*340,20);topPhoto(t);ctx.restore()},{head:'Today · 3:14 AM'}));heartbeat(t,0.3)},
  pillow:(lt,p,t)=>{ctx.fillStyle='#050403';ctx.fillRect(-100,-100,W+200,H+200);const z=1+0.25*ease(clamp(lt/2,0,1));phone(540,860,1.25*z,0,()=>screen(t,()=>{ctx.save();ctx.translate(0,20);topPhoto(t,{close:1});ctx.restore()},{head:'Today · 3:14 AM'}));heartbeat(t,0.4)},
  hand:(lt,p,t)=>{ctx.fillStyle='#050403';ctx.fillRect(-100,-100,W+200,H+200);const z=1.25+0.2*ease(clamp(lt/2.4,0,1));ctx.save();ctx.translate(-90*ease(clamp(lt/2.4,0,1)),-60*ease(clamp(lt/2.4,0,1)));phone(540,860,z,0,()=>screen(t,()=>{ctx.save();ctx.translate(0,20);topPhoto(t,{close:1,hand:1});ctx.restore()},{head:'Today · 3:14 AM'}));ctx.restore();heartbeat(t,0.5)},
  last:(lt,p,t,d,seg)=>{bedroom(t,{light:0.15,lamp:0,hb:0.4});const b=Math.sin(t*1.2)*2;ctx.fillStyle='#c99a78';ell(180,1010+b,46,44,'#c99a78');ctx.fillStyle='#2a1a12';ctx.beginPath();ctx.arc(180,996,46,Math.PI,2*Math.PI);ctx.fill();ell(196,1006,5,6,'#fff');ell(197,1006,2.5,3,'#000');
    ctx.fillStyle='#fff';ctx.font='800 40px "JetBrains Mono"';ctx.textAlign='right';ctx.fillText(lt>2.6?'03:14':'03:13',1020,330);
    const last=seg.words[seg.words.length-1].s;flashFx(t,last);endCard(seg,t)},
};
const CAM={hook:[1.1,1.0],gallery:[1.0,1.04],angle:[1.0,1.06],nightstand:[1.0,1.05],drawer:[1.0,1.08],flash:[1.0,1.06],morning:[1.0,1.05],closer:[1.0,1.05],pillow:[1.0,1.06],hand:[1.0,1.08],last:[1.0,1.08]};
