const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 84px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
// FearFiles: The Early Ride — a rideshare arrives before my app finds a driver; he knows my name and has a photo of me asleep.
const ME={top:'#3a5a7a',topD:'#2a4058',pants:'#22222a',hair:'#3a2418'};
const SED='#5a5e66';
function rain(t,k=1,a=0.35){ctx.strokeStyle=`rgba(190,210,235,${a})`;ctx.lineWidth=2;for(let i=0;i<Math.floor(110*k);i++){const r=rnd(i*7+3)();const x=(r*1300+i*37)%1200-60;const y=((t*1400+i*173)%2100)-100;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-10,y+40);ctx.stroke()}}
function streetBg(t,o={}){sky('#05070c','#121826');building(-40,560,300,7,4,0.35,t,1);building(800,480,340,8,4,0.3,t,1);
  ctx.fillStyle='#0c0e14';ctx.fillRect(-100,1180,W+200,800);ctx.fillStyle='#1a1d24';ctx.fillRect(-100,1160,W+200,40);
  const L=life.flicker(t,3)*0.6+0.4;ctx.fillStyle='#22252c';ctx.fillRect(150,560,14,620);ctx.fillRect(150,560,110,12);ell(260,580,30,12,'#d8d0a0');lightCone(260,585,0,620,260,'255,230,170',0.2*L);
  for(let i=0;i<5;i++){ctx.fillStyle=`rgba(255,220,160,${0.05+0.03*Math.sin(t*2+i)})`;ctx.fillRect(100+i*200,1250+(i%2)*60,140,6)}
  fog(t,1000,1300,'170,185,210',0.05)}
function sedan(x,y,s,t,o={}){const{win=0,driver=1,lights=1,dir=-1}=o;ctx.save();ctx.translate(x,y);ctx.scale(s*dir,s);
  if(lights){lightCone(270,-70,-Math.PI/2,600,120,'255,245,210',0.14);glow(270,-70,60,'rgba(255,245,210,A)',0.8);glow(-270,-70,40,'rgba(255,40,40,A)',0.6)}
  ctx.fillStyle=SED;rr(-280,-130,560,105,30);ctx.fill();ctx.beginPath();ctx.moveTo(-170,-128);ctx.lineTo(-100,-225);ctx.lineTo(120,-225);ctx.lineTo(190,-128);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fillRect(-270,-112,540,8);
  ctx.fillStyle='#0b0e14';ctx.beginPath();ctx.moveTo(-150,-133);ctx.lineTo(-92,-210);ctx.lineTo(4,-210);ctx.lineTo(4,-133);ctx.fill();
  ctx.save();ctx.beginPath();ctx.moveTo(16,-133);ctx.lineTo(16,-210);ctx.lineTo(112,-210);ctx.lineTo(170,-133);ctx.clip();ctx.fillStyle='#0b0e14';ctx.fillRect(16,-210,160,80);
  if(driver){glow(70,-170,40,'rgba(120,170,255,A)',0.25);ell(70,-168,22,26,'#c9bfb2');ell(62,-172,5,4,'#111');ell(80,-172,5,4,'#111');ctx.fillStyle='#1a1a1e';ctx.fillRect(48,-146,44,16)}
  ctx.fillStyle='rgba(40,48,60,0.92)';ctx.fillRect(16,-210,160,80*(1-win));ctx.restore();
  ctx.strokeStyle='rgba(0,0,0,0.4)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(10,-128);ctx.lineTo(10,-30);ctx.stroke();
  ctx.fillStyle='#ddd';rr(-60,-58,90,26,4);ctx.fill();ctx.fillStyle='#222';ctx.font='800 18px "JetBrains Mono"';ctx.textAlign='center';ctx.save();ctx.scale(dir,1);ctx.fillText('7KX 214',-15*dir,-39);ctx.restore();
  for(const wx of[-170,170]){ell(wx,-26,50,50,'#08080a');ctx.save();ctx.translate(wx,-26);ctx.rotate(t*(o.spin||0));ell(0,0,22,22,'#3a3c44');ctx.fillStyle='#14161a';ctx.fillRect(-3,-20,6,40);ctx.restore()}
  ctx.restore()}
function phoneScreen(t,mode){ctx.fillStyle='#0e1420';ctx.fillRect(-180,-370,360,740);ctx.strokeStyle='#1e2a3e';ctx.lineWidth=3;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(-180,-300+i*80);ctx.lineTo(180,-260+i*70);ctx.stroke();ctx.beginPath();ctx.moveTo(-140+i*50,-370);ctx.lineTo(-100+i*40,370);ctx.stroke()}
  ell(0,40,14,14,'#3aa0ff');glow(0,40,50,'rgba(60,160,255,A)',0.4);
  ctx.fillStyle='#f2f2f4';rr(-170,150,340,210,26);ctx.fill();ctx.textAlign='center';
  if(mode==='find'){ctx.fillStyle='#14161c';ctx.font='900 30px Inter';ctx.fillText('Finding your driver',0,220);ctx.strokeStyle='#3a6ad0';ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,290,30,t*5,t*5+4.2);ctx.stroke()}
  else{ctx.fillStyle='#14161c';ctx.font='900 30px Inter';ctx.fillText('Driver found',0,205);ctx.font='600 24px Inter';ctx.fillStyle='#555';ctx.fillText('Grey sedan · 7KX 214',0,245);ctx.fillStyle='#d23a3a';ctx.font='900 34px Inter';ctx.fillText('Arriving in 2 min',0,300);
    const k=(t*0.15)%1;ctx.save();ctx.translate(0,40+lerp(260,70,k));ctx.fillStyle='#fff';rr(-14,-20,28,40,8);ctx.fill();ctx.restore()}}
function interior(t,o={}){ctx.fillStyle='#05060a';ctx.fillRect(-100,-100,W+200,H+200);
  const wg=ctx.createLinearGradient(0,420,0,900);wg.addColorStop(0,'#0e1422');wg.addColorStop(1,'#1a2030');ctx.fillStyle=wg;ctx.beginPath();ctx.moveTo(60,440);ctx.lineTo(1020,440);ctx.lineTo(1060,900);ctx.lineTo(20,900);ctx.fill();
  for(let i=0;i<6;i++){const p=((t*0.5+i/6)%1);const x=lerp(540,-200+(i%2)*1480,p);const y=lerp(640,560,p);glow(x,y,20+p*60,`rgba(255,${200-i*10},140,A)`,0.5*(1-p))}
  ctx.save();ctx.beginPath();ctx.moveTo(60,440);ctx.lineTo(1020,440);ctx.lineTo(1060,900);ctx.lineTo(20,900);ctx.clip();rain(t,0.5,0.25);const wa=Math.sin(t*2.4)*1.1;ctx.strokeStyle='#08090c';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(300,900);ctx.lineTo(300+Math.cos(-1.57+wa)*520,900+Math.sin(-1.57+wa)*520);ctx.stroke();ctx.restore();
  ctx.fillStyle='#101218';ctx.fillRect(-100,880,W+200,320);ctx.fillStyle='#181b22';rr(-40,900,1160,80,30);ctx.fill();
  ctx.fillStyle='#0a1420';rr(600,930,200,120,12);ctx.fill();ctx.strokeStyle='#3aa0ff';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(620,1030);ctx.lineTo(680,990);ctx.lineTo(720,1000);ctx.lineTo(780,950);ctx.stroke();ell(780,950,8,8,'#d23a3a');
  if(o.photo!==0){ctx.save();ctx.translate(880,950);ctx.rotate(0.12+Math.sin(t*1.3)*0.03);ctx.fillStyle='#eee8da';ctx.fillRect(-40,-46,80,92);ctx.fillStyle='#1c2030';ctx.fillRect(-32,-38,64,62);ell(-6,-4,18,8,'#3a4a6a');ell(14,-8,8,7,'#c9a88a');ctx.restore()}
  ctx.fillStyle='#2a2a30';rr(450,360,180,60,12);ctx.fill();ctx.fillStyle='#0c0e14';rr(460,368,160,44,8);ctx.fill();
  if(o.mirrorEyes){ell(510,392,14,6,'#e8dcc8');ell(570,392,14,6,'#e8dcc8');ell(510,392,5,5,'#111');ell(570,392,5,5,'#111')}
  ctx.fillStyle='#0a0a0d';rr(60,1060,380,620,60);ctx.fill();rr(640,1060,380,620,60);ctx.fill();
  const hx=o.turn?lerp(820,780,o.turn):830;ctx.save();ctx.translate(hx,980);if(o.turn)ctx.scale(1.35,1.35);glow(0,-10,150,'rgba(120,150,210,A)',0.12);ctx.fillStyle='#14161c';rr(-130,40,260,300,50);ctx.fill();ell(0,0,95,110,'#0d0e12');
  if(o.turn){const k=o.turn;glow(-60*k,10,90,'rgba(150,180,255,A)',0.15*k);ctx.globalAlpha=k;ell(-70,-10,30,58,'#b8ad9e');ell(-78,-24,7,5,'#111');ctx.strokeStyle='#3a2a2a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(-80,18,16,0.2,1.5);ctx.stroke();ctx.globalAlpha=1}
  ctx.restore();
  ctx.fillStyle='#16181e';ctx.fillRect(660,1150,340,24)}
function face(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);glow(0,0,260,'rgba(90,140,255,A)',0.18);ell(0,0,140,170,'#c4b8a8');ctx.fillStyle='#16141a';ctx.beginPath();ctx.ellipse(0,-120,150,90,0,Math.PI,0);ctx.fill();
  const bl=(Math.sin(t*0.9)>0.97)?0.1:1;ell(-55,-20,30,14*bl,'#1a1418');ell(55,-20,30,14*bl,'#1a1418');ell(-55,-20,8,8*bl,'#e8e0d0');ell(55,-20,8,8*bl,'#e8e0d0');
  ctx.strokeStyle='#5a3a3a';ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,50,50+(o.smile||0)*10,0.25,Math.PI-0.25);ctx.stroke();
  const sh=ctx.createLinearGradient(-140,0,140,0);sh.addColorStop(0,'rgba(0,0,0,0.6)');sh.addColorStop(0.5,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,0.5)');ctx.fillStyle=sh;ctx.fillRect(-150,-180,300,360);ctx.restore()}
const SCN={
  hook:(lt,p,t)=>{streetBg(t);const k=ease(clamp(lt/2.2,0,1));sedan(lerp(1500,760,k),1230,1.1,t,{win:0,driver:0,spin:k<1?-8:0});rain(t,1);ctx.fillStyle='rgba(0,0,0,0.35)';ctx.fillRect(-100,-100,W+200,H+200);phone(360,830,0.95,-0.06,()=>phoneScreen(t,'find'));heartbeat(t,0.12)},
  curb:(lt,p,t)=>{streetBg(t);walker(300,1260,2.3,t,Object.assign({speed:0,dir:1,look:0},ME));glow(380,1000,40,'rgba(120,180,255,A)',0.5);ctx.fillStyle='#0e1420';rr(366,975,30,50,6);ctx.fill();rain(t,1)},
  pullup:(lt,p,t)=>{streetBg(t);const k=ease(clamp(lt/2.4,0,1));sedan(lerp(1500,700,k),1250,1.05,t,{win:clamp((lt-2.6)/1.2,0,1),spin:k<1?-8:0});walker(220,1260,2.3,t,Object.assign({speed:0,dir:1,look:lt>1?1:0},ME));rain(t,1)},
  name:(lt,p,t)=>{ctx.fillStyle='#06070b';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle=SED;ctx.fillRect(-100,1080,W+200,300);ctx.fillStyle='#0b0e14';rr(80,380,920,720,40);ctx.fill();face(560,780,1.25,t,{smile:clamp(lt/2,0,1)});ctx.fillStyle='rgba(40,48,60,0.0)';rain(t,1,0.3);if(lt>0.4&&lt<2.4){ctx.fillStyle='#f2f2f4';rr(230,420,230,90,30);ctx.fill();ctx.fillStyle='#14161c';ctx.font='900 44px Inter';ctx.textAlign='center';ctx.fillText('"Maya?"',345,480)}},
  getin:(lt,p,t)=>{streetBg(t);sedan(640,1250,1.05,t,{win:1});const k=ease(clamp(lt/2.2,0,1));if(k<0.98)walker(lerp(200,560,k),1260,2.3,t,Object.assign({speed:1.2,dir:1},ME));else{ctx.fillStyle='rgba(255,230,180,0.15)';ctx.fillRect(560,1030,200,190)}rain(t,1)},
  drive:(lt,p,t)=>{interior(t,{})},
  dash:(lt,p,t)=>{ctx.save();const z=1+0.5*ease(clamp(lt/2.5,0,1));ctx.translate(880,950);ctx.scale(z,z);ctx.translate(-880,-950);interior(t,{});ctx.restore();ctx.fillStyle='rgba(0,0,0,0.25)';ctx.fillRect(-100,-100,W+200,H+200);glow(880,950,140,'rgba(255,240,200,A)',0.15)},
  photo:(lt,p,t)=>{ctx.fillStyle='#08090d';ctx.fillRect(-100,-100,W+200,H+200);const z=1+0.12*ease(clamp(lt/3,0,1));ctx.save();ctx.translate(540,850);ctx.scale(z,z);ctx.rotate(-0.05);ctx.fillStyle='#eee8da';ctx.fillRect(-330,-380,660,760);ctx.fillStyle='#141826';ctx.fillRect(-290,-340,580,560);
    ctx.fillStyle='#1e2540';ctx.fillRect(-290,40,580,180);ctx.fillStyle='#2a3458';rr(-270,-20,540,120,20);ctx.fill();ell(-160,-10,70,46,'#dcd6cc');ell(-150,-30,48,40,'#c9a88a');ctx.fillStyle='#3a2418';ctx.beginPath();ctx.ellipse(-150,-52,52,30,0,Math.PI,0);ctx.fill();ctx.strokeStyle='#2a1a14';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-168,-30);ctx.lineTo(-156,-30);ctx.stroke();
    ctx.fillStyle='rgba(20,24,40,0.9)';ctx.fillRect(140,-300,110,170);if(lt>1.5){ell(195,-240,10,4,'rgba(220,210,190,0.7)')}
    ctx.fillStyle='#2a2a4a';ctx.font='italic 700 40px Inter';ctx.textAlign='center';ctx.fillText('Maya',0,320);ctx.restore();heartbeat(t,0.3)},
  app:(lt,p,t)=>{interior(t,{});ctx.fillStyle='rgba(0,0,0,0.55)';ctx.fillRect(-100,-100,W+200,H+200);phone(540,820,0.95,0.04,()=>phoneScreen(t,'found'))},
  rear:(lt,p,t)=>{ctx.fillStyle='#05060a';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#0c1018';rr(140,440,800,520,90);ctx.fill();ctx.save();rr(140,440,800,520,90);ctx.clip();rain(t,0.7,0.25);const k=ease(clamp(lt/3,0,1));const sp=lerp(60,220,k);glow(540-sp,760,50+k*80,'rgba(255,250,220,A)',0.9);glow(540+sp,760,50+k*80,'rgba(255,250,220,A)',0.9);ctx.fillStyle=`rgba(255,250,220,${0.15*k})`;ctx.fillRect(140,440,800,520);ctx.restore();
    ctx.fillStyle='#0d0e12';rr(100,980,880,240,40);ctx.fill();const sh=Math.sin(t*20)*3*k;ctx.save();ctx.translate(540+sh,1080);glow(0,-40,200,'rgba(255,250,220,A)',0.12*k);ctx.fillStyle='#1c2a3e';rr(-150,40,300,200,60);ctx.fill();ell(0,-20,90,105,'#3a2418');ell(-86,-10,14,22,'#c9a88a');ctx.restore()},
  mirror:(lt,p,t)=>{ctx.fillStyle='#05060a';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#1e1e24';ctx.fillRect(520,300,40,140);ctx.fillStyle='#2a2a30';rr(110,430,860,300,40);ctx.fill();ctx.save();rr(130,450,820,260,30);ctx.clip();ctx.fillStyle='#0a0c12';ctx.fillRect(130,450,820,260);face(540,650,1.3,t,{smile:1});ctx.restore();
    ctx.fillStyle='rgba(255,255,255,0.05)';ctx.beginPath();ctx.moveTo(150,460);ctx.lineTo(360,460);ctx.lineTo(220,700);ctx.lineTo(150,700);ctx.fill();heartbeat(t,0.4)},
  early:(lt,p,t,d,seg)=>{interior(t,{turn:ease(clamp(lt/2.6,0,1)),mirrorEyes:1});endCard(seg,t)}
};
const CAM={hook:[1.0,1.05],curb:[1.0,1.05],pullup:[1.0,1.04],name:[1.0,1.08],getin:[1.0,1.04],drive:[1.0,1.05],dash:[1.0,1.0],photo:[1.0,1.0],app:[1.0,1.05],rear:[1.0,1.06],mirror:[1.0,1.1],early:[1.0,1.06]};
