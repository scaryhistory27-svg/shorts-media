// It's Happening To You #22: your car stalled on the train tracks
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



function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(6,8,14,0)');g.addColorStop(1,'rgba(6,8,14,0.75)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k*s,k*s);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}
function night(t){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#060a14');g.addColorStop(1,'#1a2030');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);for(let i=0;i<40;i++)ell((i*233)%1080,(i*97)%600,1.5,1.5,'rgba(255,255,255,0.4)')}
function tracks(t,y=1000){ctx.fillStyle='#26262c';ctx.beginPath();ctx.moveTo(-200,y-80);ctx.lineTo(1280,y-80);ctx.lineTo(1280,y+120);ctx.lineTo(-200,y+120);ctx.fill();ctx.fillStyle='#4a3a2a';for(let i=-2;i<24;i++)ctx.fillRect(i*60-((CAMX.x||0)%60),y-60,26,160);ctx.fillStyle='#9aa0aa';ctx.fillRect(-200,y-30,1480,12);ctx.fillRect(-200,y+60,1480,12)}
function crossing(x,y,t,on=1,gate=1){ctx.fillStyle='#d8d8dc';ctx.fillRect(x-8,y-420,16,420);ctx.save();ctx.translate(x,y-380);ctx.rotate(0.6);ctx.fillRect(-90,-10,180,20);ctx.rotate(-1.2);ctx.fillRect(-90,-10,180,20);ctx.restore();const a=Math.sin(t*8)>0;[[-40,a],[40,!a]].forEach(([dx,l])=>{ell(x+dx,y-300,22,22,'#111');if(on&&l){ell(x+dx,y-300,18,18,'#ff3a3a');glow(x+dx,y-300,90,'rgba(255,60,60,A)',0.6)}});
  ctx.save();ctx.translate(x+10,y-200);ctx.rotate(-Math.PI/2*(1-gate));for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#d8d8dc':'#e83a3a';ctx.fillRect(i*80,-10,80,20)}ctx.restore()}
function myCar(x,y,s,t,shake=0){ctx.save();ctx.translate(x+(Math.random()-0.5)*shake,y);ctx.scale(s,s);box3(-220,-130,440,100,40,'#3a6ab0',{dx:-0.3,dy:-0.4});ctx.fillStyle='#2a5aa0';ctx.beginPath();ctx.moveTo(-140,-130);ctx.lineTo(-90,-210);ctx.lineTo(90,-210);ctx.lineTo(150,-130);ctx.fill();ctx.fillStyle='#9ad0f0';ctx.beginPath();ctx.moveTo(-120,-135);ctx.lineTo(-80,-200);ctx.lineTo(80,-200);ctx.lineTo(130,-135);ctx.fill();ell(-140,-30,40,40,'#111');ell(140,-30,40,40,'#111');ell(-140,-30,15,15,'#888');ell(140,-30,15,15,'#888');ctx.restore()}
function train(x,y,s,t,lit=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(lit){godRays(0,-200,Math.PI*0.5,900,260,'255,240,200',0.3);glow(0,-200,180,'rgba(255,245,210,A)',0.85)}ctx.fillStyle='#2a2a30';rr(-220,-460,440,460,30);ctx.fill();ctx.fillStyle='#f2c81a';ctx.fillRect(-220,-120,440,40);ctx.fillStyle='#10141c';rr(-170,-420,340,150,16);ctx.fill();ell(0,-200,40,40,'#fff8e0');ell(-150,-60,24,24,'#ffe8a0');ell(150,-60,24,24,'#ffe8a0');ctx.restore()}
function blueSign(x,y,t){ctx.fillStyle='#1a4ab0';rr(x-220,y-120,440,240,18);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=6;rr(x-220,y-120,440,240,18);ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='800 30px Inter';ctx.fillText('REPORT EMERGENCY',x,y-60);ctx.fillText('OR PROBLEM',x,y-22);ctx.font='900 44px "JetBrains Mono"';ctx.fillText('1-800-XXX-XXXX',x,y+40);ctx.font='700 28px Inter';ctx.fillText('CROSSING ID 123 456A',x,y+90)}
function scene(t,o={}){dolly(t,24,0);night(t);layer(2,()=>{tracks(t,1000);crossing(860,1080,t,o.lights??1,o.gate??1)})}
const SCN={
  hook:(lt,p,t)=>{scene(t,{gate:clamp(lt/2,0,1)});myCar(470,1050,1.0,t,1);toon(470,1250,0.9,t,{...BENNY,look:0.6,brow:'sad'});timerBox('9:14 PM');meter('CAR','STALLED',t,'#ff5a5a');capShade()},
  gates:(lt,p,t)=>{scene(t,{gate:clamp(lt/1.5,0,1)});myCar(470,1050,1.0,t);meter('GATES','DOWN',t,'#ff5a5a');capShade()},
  key:(lt,p,t)=>{ctx.fillStyle='#10141c';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#2a2e38';ell(540,820,300,300,'#2a2e38');ell(540,820,220,220,'#10141c');ctx.save();ctx.translate(780,1000);ctx.rotate(Math.sin(t*14)*0.4);ctx.fillStyle='#c8c8d0';ctx.fillRect(-10,-80,20,80);ell(0,-100,34,34,'#c8c8d0');ctx.restore();glow(540,820,200,'rgba(255,60,60,A)',0.15+0.15*(Math.sin(t*8)>0));meter('MOST PEOPLE','KEEP TRYING',t,Y)},
  mistake:(lt,p,t)=>{scene(t);myCar(470,1050,1.0,t);if(lt>0.4)bigX(470,820,1.1,t);meter('YOUR CAR?','FORGET IT',t,'#ff5a5a');capShade()},
  mile:(lt,p,t)=>{night(t);tracks(t,1000);const k=clamp(lt/3,0,1);train(lerp(160,420,k),1000,lerp(0.3,0.55,k),t);ctx.strokeStyle=Y;ctx.lineWidth=6;ctx.setLineDash([20,16]);ctx.beginPath();ctx.moveTo(160,700);ctx.lineTo(940,700);ctx.stroke();ctx.setLineDash([]);timerBox('STOP: 1 MILE+');meter('TRAIN','CAN\'T STOP',t,'#ff5a5a')},
  driver:(lt,p,t)=>{night(t);tracks(t,1100);train(540,1100,lerp(1.0,1.3,clamp(lt/3,0,1)),t);meter('THE ENGINEER','SEES YOU',t,Y)},
  out:(lt,p,t)=>{scene(t);myCar(470,1050,1.0,t);const k=clamp(lt/2,0,1);toon(lerp(470,640,k),1260,0.95,t,{...BENNY,walk:k<1?1.4:0,look:0.4});const b=Math.abs(Math.sin(t*7));meter('HEART','160 BPM ↑',t,'#ff5a5a');capShade()},
  run:(lt,p,t)=>{night(t);ctx.fillStyle='#1e2a20';ctx.fillRect(-200,1100,W+400,800);tracks(t,860);myCar(540,900,0.7,t);train(130,880,0.45,t);ctx.strokeStyle='#aaff78';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(560,1000);ctx.lineTo(320,1220);ctx.stroke();ctx.fillStyle='#aaff78';ctx.beginPath();ctx.moveTo(300,1250);ctx.lineTo(310,1190);ctx.lineTo(350,1220);ctx.fill();const k=clamp(lt/2.5,0,1);toon(lerp(560,330,k),lerp(1000,1180,k)+60,0.6,t,{...BENNY,walk:1.6,dir:-1,look:-0.5});meter('RUN','TOWARD TRAIN ↖',t,'#aaff78')},
  debris:(lt,p,t)=>{night(t);ctx.fillStyle='#1e2a20';ctx.fillRect(-200,1100,W+400,800);tracks(t,860);const k=clamp(lt/2.5,0,1);for(let i=0;i<10;i++){const a=-0.2+i*0.05;box3(540+k*(500+i*40),880-k*(80+i*20)+k*k*120,30,24,10,'#3a6ab0',{dx:-0.3,dy:-0.4})}glow(560,880,140,'rgba(255,230,180,A)',0.4*(1-k));ctx.strokeStyle='#ff5a5a';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(620,700);ctx.lineTo(960,700);ctx.stroke();ctx.fillStyle='#ff5a5a';ctx.beginPath();ctx.moveTo(990,700);ctx.lineTo(950,680);ctx.lineTo(950,720);ctx.fill();meter('DEBRIS','FLIES FORWARD',t,'#ff5a5a')},
  safe:(lt,p,t)=>{night(t);ctx.fillStyle='#1e2a20';ctx.fillRect(-200,1100,W+400,800);tracks(t,860);toon(320,1220,0.65,t,{...BENNY,look:0.6});ctx.fillStyle='rgba(170,255,120,0.12)';ell(320,1200,160,60,'rgba(170,255,120,0.15)');meter('YOU','OUT OF THE PATH ✓',t,'#aaff78')},
  sign:(lt,p,t)=>{night(t);ctx.fillStyle='#d8d8dc';ctx.fillRect(532,820,16,500);blueSign(540,700,t);glow(540,700,300,'rgba(95,180,255,A)',0.15);meter('FIND','BLUE SIGN',t,CY)},
  call:(lt,p,t,d,seg)=>{ctx.fillStyle='#0a0c14';ctx.fillRect(-200,-200,W+400,H+400);toon(380,1260,1.05,t,{...BENNY,look:0.6,armR:-2.0,talk:talkNow(seg,t)});phone(720,760,0.7,0.1,()=>{ctx.fillStyle='#0a1a24';ctx.fillRect(-180,-380,360,760);ctx.fillStyle='#5fd4ff';ctx.font='900 46px Inter';ctx.textAlign='center';ctx.fillText('RAILROAD',0,-60);ctx.fillText('+ 911',0,20)});meter('CALL','RAILROAD ✓',t,'#aaff78')},
  ask:(lt,p,t,d,seg)=>{ctx.fillStyle='#1a1e28';ctx.fillRect(-200,-200,W+400,H+400);toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.04,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],gates:[1.0,1.05],key:[1.0,1.08],mistake:[1.0,1.05],mile:[1.0,1.05],driver:[1.0,1.1],out:[1.0,1.05],run:[1.0,1.04],debris:[1.0,1.05],safe:[1.0,1.05],sign:[1.0,1.06],call:[1.0,1.05],ask:[1.05,1.0]};
