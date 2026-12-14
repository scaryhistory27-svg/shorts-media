const endCard=(seg,t)=>{const last=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>last+0.9){const a=ease(clamp((t-last-0.9)/0.5,0,1));ctx.fillStyle=`rgba(0,0,0,${0.93*a})`;ctx.fillRect(-100,-100,W+200,H+200);ctx.globalAlpha=a;ctx.textAlign='center';ctx.font='900 84px Inter';ctx.fillStyle=C.red;ctx.shadowColor=C.red;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}};
// FearFiles: The List — my smart fridge adds items I never wrote; the fridge camera shows a gray hand from the floor at 3 AM; the last item is my name.
const ME={top:'#3a5a7a',topD:'#2a4260',pants:'#2a2a34',hair:'#3a2418'};
function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
function kitchen(t,o={}){const night=o.night;const g=ctx.createLinearGradient(0,200,0,1300);g.addColorStop(0,night?'#141a22':'#4a5560');g.addColorStop(1,night?'#0c1016':'#2e363e');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  // window
  ctx.save();ctx.beginPath();ctx.rect(90,420,300,330);ctx.clip();const s=ctx.createLinearGradient(0,420,0,750);s.addColorStop(0,night?'#05070f':'#9ab8d0');s.addColorStop(1,night?'#141c2e':'#d8e4ea');ctx.fillStyle=s;ctx.fillRect(90,420,300,330);if(night){stars(t,0.6);ell(300,500,34,34,'#e8e4d0')}ctx.fillStyle=night?'#0a0c12':'#5a7060';ctx.beginPath();ctx.moveTo(90,700);ctx.lineTo(180,640+life.sway(t,4));ctx.lineTo(260,690);ctx.lineTo(390,650);ctx.lineTo(390,750);ctx.lineTo(90,750);ctx.fill();ctx.restore();
  ctx.strokeStyle=night?'#2a3038':'#c8ccd0';ctx.lineWidth=16;ctx.strokeRect(90,420,300,330);ctx.beginPath();ctx.moveTo(240,420);ctx.lineTo(240,750);ctx.stroke();
  // counter + cabinets
  ctx.fillStyle=night?'#1a1e26':'#6a5a4a';ctx.fillRect(-100,880,620,330);ctx.fillStyle=night?'#2a2e36':'#c8c0b4';ctx.fillRect(-100,860,640,30);ctx.strokeStyle=night?'#12151c':'#4a3e34';ctx.lineWidth=5;for(let x=0;x<520;x+=170)ctx.strokeRect(x+10,910,150,280);
  ctx.fillStyle=night?'#1a1e26':'#6a5a4a';ctx.fillRect(-100,180,560,200);for(let x=-90;x<440;x+=180)ctx.strokeRect(x,190,170,180);
  // floor tiles
  ctx.fillStyle=night?'#10141a':'#8a8278';ctx.fillRect(-100,1210,W+200,800);ctx.strokeStyle=night?'#1c222a':'#a49a8e';ctx.lineWidth=3;for(let i=-6;i<12;i++){ctx.beginPath();ctx.moveTo(540+i*60,1210);ctx.lineTo(540+i*220,1920);ctx.stroke()}for(const y of[1260,1340,1450,1600,1800]){ctx.beginPath();ctx.moveTo(-100,y);ctx.lineTo(W+100,y);ctx.stroke()}
  if(night)fog(t,1100,1300,'150,170,200',0.04);}
function fridge(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const op=o.open||0;
  // body
  ctx.fillStyle='#8a929a';rr(-170,-760,340,760,18);ctx.fill();
  if(op>0){ctx.fillStyle='#e8f0f4';ctx.fillRect(-160,-750,320,740);glow(0,-560,260,'rgba(220,240,255,A)',0.5*op);ctx.fillStyle='#b8c4cc';for(const yy of[-560,-400,-240])ctx.fillRect(-160,yy,320,8);
    const full=o.full??1;const items=[[-120,-600,'#f4f4f4',50,80],[-50,-610,'#e8b84a',60,70],[40,-590,'#c84a3a',80,50],[-110,-450,'#6aa84a',90,60],[20,-440,'#f0e0b0',100,55],[-100,-290,'#e0e0e0',70,50],[30,-300,'#8a5a3a',90,60]];items.forEach((it,i)=>{if(i/items.length<full){ctx.fillStyle=it[2];rr(it[0],it[1],it[3],it[4],8);ctx.fill()}});
    ctx.save();ctx.translate(170,-760);ctx.scale(1-op*0.85,1);ctx.fillStyle='#9aa2aa';rr(-340,0,340,760,18);ctx.fill();ctx.restore()}
  else{ctx.strokeStyle='#5a6268';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-170,-500);ctx.lineTo(170,-500);ctx.stroke();ctx.fillStyle='#c8d0d4';rr(130,-460,14,200,7);ctx.fill();rr(130,-740,14,180,7);ctx.fill();
    const on=o.screenOn??1;ctx.fillStyle=on?'#0e1a24':'#202428';rr(-120,-720,200,150,10);ctx.fill();if(on){glow(-20,-645,190,'rgba(90,200,255,A)',0.22*on);ctx.fillStyle='#5ad0ff';ctx.font='800 18px Inter';ctx.textAlign='left';ctx.fillText('LIST',-104,-694);ctx.fillStyle='#cfefff';ctx.font='600 15px Inter';const L=o.lines||['Milk','Eggs','Bread'];L.slice(-5).forEach((w,i)=>ctx.fillText('· '+w,-104,-672+i*20))}}
  if(o.fingers){const a=o.fingers;ctx.fillStyle=`rgba(150,156,160,${a})`;for(let i=0;i<4;i++){rr(-150+i*22,-30-((i%2)*8),14,60,7);ctx.fill()}}
  ctx.restore()}
// big list panel (close-up of the fridge screen)
function listPanel(t,items,o={}){ctx.fillStyle='#07090c';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#7a828a';rr(90,300,900,1220,40);ctx.fill();ctx.fillStyle=o.off?'#121416':'#0c1822';rr(150,360,780,1000,24);ctx.fill();
  const fl=o.flick?life.flicker(t*1.3):1;glow(540,820,560,'rgba(70,190,255,A)',0.18*fl);ctx.globalAlpha=fl;ctx.fillStyle='#5ad0ff';ctx.font='900 54px Inter';ctx.textAlign='left';ctx.fillText('SHOPPING LIST',200,450);ctx.fillStyle='#2a4a5a';ctx.fillRect(200,476,680,4);
  items.forEach((it,i)=>{const y=560+i*92;const txt=typeof it==='string'?it:it.t;const col=it.c||'#d8f2ff';ctx.strokeStyle='#5ad0ff';ctx.lineWidth=4;ctx.strokeRect(210,y-40,40,40);ctx.fillStyle=col;ctx.font=(it.c?'900 ':'700 ')+(it.big===1?'110px':'52px')+' Inter';if(it.big===1){ctx.globalAlpha=1;ctx.shadowColor='#ff2a2a';ctx.shadowBlur=40}let s=txt;if(it.type!=null){s=txt.slice(0,Math.floor(txt.length*clamp(it.type,0,1)));}ctx.fillText(s,280,y+(it.big===1?30:-4));ctx.shadowBlur=0;if(it.type!=null&&it.type<1.05&&Math.sin(t*12)>0){const w=ctx.measureText(s).width;ctx.fillRect(284+w,y-46,6,52)}});
  ctx.globalAlpha=1;ctx.fillStyle='#3a4248';ctx.font='700 26px Inter';ctx.textAlign='center';ctx.fillText(o.foot||'SYNCED · SMARTCHILL',540,1320)}
// fridge camera photo (inside view looking out at dark kitchen)
function camShot(t,o={}){ctx.fillStyle='#050608';ctx.fillRect(-100,-100,W+200,H+200);ctx.save();ctx.beginPath();ctx.rect(60,300,960,1180);ctx.clip();
  const g=ctx.createRadialGradient(540,900,50,540,900,800);g.addColorStop(0,'#2a3a3a');g.addColorStop(1,'#060a0a');ctx.fillStyle=g;ctx.fillRect(60,300,960,1180);
  // kitchen seen from inside the fridge (wide-angle): floor, island, window
  ctx.fillStyle='#0e1616';ctx.fillRect(60,1080,960,400);ctx.strokeStyle='#1c2a2a';ctx.lineWidth=3;for(let i=-5;i<6;i++){ctx.beginPath();ctx.moveTo(540+i*40,1080);ctx.lineTo(540+i*260,1480);ctx.stroke()}
  ctx.fillStyle='#142020';ctx.fillRect(300,860,480,220);ctx.fillStyle='#1c2a2a';ctx.fillRect(280,840,520,30);ctx.fillStyle='#0a1414';ctx.fillRect(700,450,200,240);glow(800,560,140,'rgba(140,200,200,A)',0.12);
  // shelf edge & light spill
  lightCone(540,300,Math.PI/2,1200,700,'200,255,240',0.07);
  if(o.fn)o.fn();
  // night-vision grain lines
  ctx.globalAlpha=0.08;ctx.fillStyle='#9ff';for(let y=300;y<1480;y+=6)ctx.fillRect(60,y+((t*60)%6),960,1);ctx.globalAlpha=1;
  // fisheye vignette
  const v=ctx.createRadialGradient(540,890,380,540,890,820);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,0.9)');ctx.fillStyle=v;ctx.fillRect(60,300,960,1180);ctx.restore();
  ctx.strokeStyle='#2a3434';ctx.lineWidth=6;ctx.strokeRect(60,300,960,1180);
  ctx.fillStyle='#9ff0e0';ctx.font='700 30px monospace';ctx.textAlign='left';ctx.fillText('FRIDGE CAM',90,350);ctx.textAlign='right';ctx.fillText(o.ts||'03:12:04',990,350);ctx.textAlign='left';ctx.fillStyle=Math.sin(t*6)>0?'#ff4d4f':'#6a1a1a';ell(100,1440,10,10,ctx.fillStyle);ctx.fillStyle='#9ff0e0';ctx.fillText('DOOR OPEN',120,1450)}
function grayArm(x0,y0,x1,y1,k,t){const x=lerp(x0,x1,k),y=lerp(y0,y1,k);ctx.strokeStyle='#8a9090';ctx.lineWidth=64;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo((x0+x)/2+60,(y0+y)/2,x,y);ctx.stroke();glow(x,y,160,'rgba(200,230,230,A)',0.15);ctx.fillStyle='#9aa2a2';ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(y-y0,x-x0)-Math.PI/2);ctx.scale(1.6,1.6);ell(0,20,36,40,'#9aa2a2');for(let i=0;i<4;i++){ctx.fillStyle='#9aa2a2';rr(-30+i*18,40,12,90+Math.sin(t*3+i)*8,6);ctx.fill()}ctx.restore()}
function lensFace(t,z,smile){const s=z;ctx.save();ctx.translate(540,900+Math.sin(t*1.3)*6);ctx.scale(s,s);glow(0,0,420,'rgba(180,220,220,A)',0.18);ell(0,0,300,360,'#7e8888');ell(-30,-40,280,330,'#8e9898');
  const bl=(Math.sin(t*0.9)>0.96)?0.1:1;for(const ex of[-110,110]){ell(ex,-60,62,46*bl,'#0a0c0c');ell(ex+(smile?8:0),-60,16,14*bl,'#e8f0e0')}
  ctx.strokeStyle='#1a1e1e';ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();if(smile){ctx.moveTo(-170,120);ctx.quadraticCurveTo(0,250,170,120)}else{ctx.moveTo(-90,150);ctx.lineTo(90,150)}ctx.stroke();
  if(smile){ctx.fillStyle='#d8dcd0';for(let i=-5;i<=5;i++){const x=i*28,y=120+(1-(i*i)/30)*95;rr(x-10,y-26,20,30,4);ctx.fill()}}
  // pressed-on-glass smudge
  ctx.globalAlpha=0.25;ell(0,40,330,380,'#c8d8d8');ctx.globalAlpha=1;ctx.restore()}
const SCN={
  hook:(lt,p,t)=>{listPanel(t,['Milk','Eggs','Bread',{t:'Night snacks',c:'#ff6a6a',type:clamp(0.25+lt/1.4,0,1.2)}]);heartbeat(t,0.12)},
  screen:(lt,p,t)=>{kitchen(t);fridge(700,1220,1.25,t,{lines:['Milk','Eggs','Bread','Night snacks'],fingers:(lt>1.2&&lt<1.7)?0.9:0});walker(lerp(1180,980,clamp(lt/1.5,0,1)),1440,2.0,t,Object.assign({speed:lt<1.5?1.1:0,dir:-1,look:-0.6},ME))},
  alone:(lt,p,t)=>{kitchen(t);fridge(760,1220,1.2,t,{lines:['Milk','Eggs','Bread','Night snacks']});const k=clamp(lt/2,0,1);walker(lerp(260,420,k),1440,2.0,t,Object.assign({speed:k<1?1.0:0,dir:1,look:lt>2?0.5:0},ME));ctx.fillStyle='#e8e4dc';rr(170,780,60,80,8);ctx.fill();ctx.fillStyle='#4a2a1a';ctx.fillRect(176,790,48,20)},
  empty:(lt,p,t)=>{kitchen(t);const o=ease(clamp(lt/0.9,0,1));fridge(640,1220,1.25,t,{open:o,full:0.45});const k=clamp((lt-1)/1.5,0,1);walker(lerp(300,180,k),1440,2.0,t,Object.assign({speed:k>0&&k<1?1.2:0,dir:1,look:0.4,scared:k},ME))},
  app:(lt,p,t)=>{kitchen(t);fridge(820,1220,1.1,t,{});ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(-100,-100,W+200,H+200);const v=lt<0.6?Math.sin(t*60)*0.02:0;phone(470,850,1.4,v,()=>{ctx.fillStyle='#0c1218';ctx.fillRect(-172,-362,344,724);ctx.fillStyle='#5ad0ff';ctx.font='900 24px Inter';ctx.textAlign='center';ctx.fillText('FRIDGE CAM',0,-300);for(let i=0;i<3;i++){const yy=-250+i*170;ctx.fillStyle='#14222a';rr(-150,yy,300,150,12);ctx.fill();ctx.fillStyle='#2a3a3a';rr(-140,yy+10,130,130,8);ctx.fill();ctx.fillStyle='#cfefff';ctx.font='700 20px Inter';ctx.textAlign='left';ctx.fillText(['3:12 AM','3:13 AM','3:14 AM'][i],0,yy+60);ctx.fillStyle='#ff6a6a';ctx.fillText('Door opened',0,yy+92)}});walker(900,1500,1.9,t,Object.assign({speed:0,dir:-1,look:-0.3,reach:0.6},ME))},
  shot1:(lt,p,t)=>{camShot(t,{ts:'03:12:0'+Math.floor(lt%10)})},
  hand:(lt,p,t)=>{const k=jerky(clamp(lt/2.6,0,1),8,3);camShot(t,{ts:'03:13:1'+Math.floor(lt%10),fn:()=>grayArm(640,1560,540,760,k,t)});heartbeat(t,0.3)},
  face:(lt,p,t)=>{const z=lerp(0.4,1.05,ease(clamp(lt/0.5,0,1)));camShot(t,{ts:'03:14:00',fn:()=>lensFace(t,z,false)});heartbeat(t,0.4)},
  smile:(lt,p,t)=>{camShot(t,{ts:'03:14:01',fn:()=>lensFace(t,1.1+lt*0.03,true)});heartbeat(t,0.45)},
  unplug:(lt,p,t)=>{kitchen(t,{night:true});const k=clamp(lt/1.2,0,1);fridge(460,1220,1.2,t,{lines:['Milk','Eggs','Bread','Night snacks'],screenOn:1});ctx.strokeStyle='#1a1a1a';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(640,1200);ctx.quadraticCurveTo(700,1300,lerp(740,800,k),lerp(1150,1250,k));ctx.stroke();ctx.fillStyle='#ddd';rr(720,1120,60,80,8);ctx.fill();walker(lerp(800,880,k),1460,2.0,t,Object.assign({speed:0,dir:-1,look:-0.5,reach:1-k*0.5,scared:k},ME));heartbeat(t,0.3)},
  typing:(lt,p,t)=>{listPanel(t,['Milk','Eggs','Bread','Night snacks',{t:'',c:'#ff6a6a',type:1}],{flick:true,foot:'POWER: DISCONNECTED'});heartbeat(t,0.35)},
  name:(lt,p,t,d,seg)=>{listPanel(t,['Milk','Eggs','Bread','Night snacks',{t:'Alex',c:'#ff3a3a',big:1,type:clamp(lt/0.6,0,1.2)}],{flick:true,foot:'POWER: DISCONNECTED'});heartbeat(t,0.5);endCard(seg,t)}
};
const CAM={hook:[1.08,1.0],screen:[1.0,1.05],alone:[1.0,1.04],empty:[1.0,1.06],app:[1.0,1.05],shot1:[1.0,1.06],hand:[1.0,1.08],face:[1.0,1.04],smile:[1.04,1.1],unplug:[1.0,1.05],typing:[1.0,1.08],name:[1.05,1.12]};
