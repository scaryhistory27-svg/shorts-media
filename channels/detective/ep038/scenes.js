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

// IT'S HAPPENING TO YOU #35 — locked out on a snowy balcony at night
const SK='#f0c29a',NB={coat:'#4a8a5a',hair:'#d8c8a0',skin:'#c99a78',iris:'#3a3a3a',pants:'#3a3a4a',hairStyle:'bun'};
function snow(t,n=90,sp=1,wind=0){ctx.fillStyle='rgba(235,242,255,0.85)';for(let i=0;i<n;i++){const z=0.5+(i%4)*0.25,y=((i*211+t*140*z*sp)%2100)-100,x=((i*137+Math.sin(t*0.8+i)*30+t*wind*z*300)%1300+1300)%1300-110;ell(x,y,3.5*z,3.5*z,'rgba(235,242,255,0.85)')}}
function nightSky(t){const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#05081a');g.addColorStop(1,'#1a2440');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400)}
function city(t,y0=980){for(let i=0;i<40;i++){const x=600+((i*97)%560),y=y0+((i*53)%260);const c=i%3?'rgba(255,200,120,A)':'rgba(140,190,255,A)';glow(x,y,26,c,0.35+0.15*Math.sin(t*2+i))}}
function slideDoor(x,y,w,h,t,o={}){ctx.fillStyle='#2a2e38';ctx.fillRect(x-14,y-14,w+28,h+14);const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#c88a4a');g.addColorStop(1,'#7a4a2a');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
  ctx.fillStyle='#5a3424';rr(x+30,y+h-170,w*0.6,120,30);ctx.fill();ell(x+w-70,y+120,40,40,'#ffe0a0');glow(x+w-70,y+120,180,'rgba(255,210,140,A)',0.5);ctx.fillStyle='#3a2a20';ctx.fillRect(x+w-74,y+150,8,h-200);
  if(o.nb)toon(x+w*0.55,y+h-10,0.85,t,{...NB,look:0.2,brow:'raised',armR:1.6});
  const op=o.open||0,px=x+w/2+op*w*0.48;ctx.fillStyle='rgba(150,190,230,0.22)';ctx.fillRect(px,y,w/2,h);ctx.strokeStyle='#454a58';ctx.lineWidth=10;ctx.strokeRect(px,y,w/2,h);ctx.strokeRect(x,y,w,h);
  ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(px+30,y+40);ctx.lineTo(px+90,y+200);ctx.stroke();ctx.fillStyle='#9aa0b0';rr(px+18,y+h*0.45,16,90,8);ctx.fill();
  if(o.lock){ctx.save();ctx.translate(px+26,y+h*0.45-60);ctx.strokeStyle='#ff5a5a';ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,-6,16,Math.PI,0);ctx.stroke();ctx.fillStyle='#ff5a5a';rr(-22,-6,44,34,8);ctx.fill();glow(0,4,70,'rgba(255,80,80,A)',0.3+0.2*Math.sin(t*6));ctx.restore()}}
function railing(t,y=1120){ctx.strokeStyle='#5a6070';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(640,y-150);ctx.lineTo(1300,y-40);ctx.stroke();ctx.lineWidth=8;for(let i=0;i<9;i++){const x=650+i*70;ctx.beginPath();ctx.moveTo(x,y-148+i*11.5);ctx.lineTo(x,y+20+i*6);ctx.stroke()}ctx.fillStyle='rgba(240,248,255,0.9)';ctx.beginPath();ctx.moveTo(640,y-160);ctx.lineTo(1300,y-50);ctx.lineTo(1300,y-40);ctx.lineTo(640,y-148);ctx.fill()}
function balcony(t,o={}){dolly(t,14,6);nightSky(t);layer(4,()=>{city(t);ctx.fillStyle='#0e1426';for(let i=0;i<5;i++)ctx.fillRect(660+i*90,820+(i%2)*60,70,400)});
  layer(1.6,()=>{ctx.fillStyle='#2a2430';ctx.fillRect(-200,260,860,900);ctx.fillStyle='#33303c';for(let r=0;r<18;r++)for(let c=0;c<9;c++)ctx.fillRect(-200+c*100+(r%2)*50,270+r*50,92,42);slideDoor(110,520,460,600,t,o);
   ctx.fillStyle='#e8eef8';ctx.beginPath();ctx.moveTo(-200,1120);ctx.lineTo(1300,1120);ctx.lineTo(1300,1500);ctx.lineTo(-200,1500);ctx.fill();ctx.fillStyle='#c8d2e4';ctx.fillRect(-200,1112,1500,12);railing(t)})}
function shiver(t,a=3){return Math.sin(t*47)*a}
function breath(x,y,t){for(let i=0;i<3;i++){const k=((t*0.9+i/3)%1);ctx.fillStyle=`rgba(230,240,255,${0.35*(1-k)})`;ctx.beginPath();ctx.arc(x+k*60,y-k*50,18+k*40,0,7);ctx.fill()}}
function body(t,k){labBg(t);ctx.save();ctx.translate(540,900);const hot='rgba(255,90,60,0.85)',cool=`rgba(${Math.round(lerp(255,70,k))},${Math.round(lerp(150,160,k))},${Math.round(lerp(60,255,k))},0.9)`;
  ctx.fillStyle=hot;ctx.beginPath();ctx.arc(0,-330,70,0,7);ctx.fill();rr(-110,-250,220,330,60);ctx.fill();glow(0,-120,260,'rgba(255,90,60,A)',0.35);
  ctx.fillStyle=cool;rr(-190,-240,70,300,35);ctx.fill();rr(120,-240,70,300,35);ctx.fill();rr(-95,90,80,330,35);ctx.fill();rr(15,90,80,330,35);ctx.fill();ell(-155,90,42,42,cool);ell(155,90,42,42,cool);
  ctx.fillStyle='#fff';for(let i=0;i<10;i++){const f=((t*0.7+i/10)%1),sd=i%2?1:-1;ell(sd*lerp(155,40,f),lerp(80,-150,f),9,9,'rgba(255,255,255,0.9)')}
  ctx.font='900 44px Inter';ctx.textAlign='center';ctx.fillStyle='#ff7a5a';ctx.fillText('CORE 98°F',0,-470);ctx.fillStyle='#8ac8ff';ctx.fillText('HANDS '+Math.round(lerp(88,68,k))+'°F',0,560);ctx.restore()}
function overRail(t,lt){nightSky(t);city(t,700);ctx.fillStyle='#232030';ctx.fillRect(-200,1180,900,800);ctx.fillStyle='#e8eef8';ctx.fillRect(-200,1180,900,26);ctx.strokeStyle='#5a6070';ctx.lineWidth=12;for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(i*100-100,1060);ctx.lineTo(i*100-100,1180);ctx.stroke()}
  ctx.fillStyle='#2a2430';ctx.fillRect(-200,250,900,700);ctx.fillStyle='#e8eef8';ctx.fillRect(-200,930,940,30);ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(-200,935);ctx.lineTo(740,935);ctx.stroke();
  toon(330,935,0.75,t,{...BENNY,look:0.5,brow:'sad',armR:lerp(0.4,2.2,ease(clamp(lt/1.5,0,1))),armL:0.5});
  ctx.setLineDash([22,18]);ctx.strokeStyle='#ffd23a';ctx.lineWidth=8;const k=ease(clamp((lt-0.4)/1.2,0,1));ctx.beginPath();ctx.moveTo(560,930);ctx.quadraticCurveTo(720,1000,lerp(560,420,k),lerp(930,1160,k));ctx.stroke();ctx.setLineDash([])}
function iceRail(t,lt){nightSky(t);city(t,900);ctx.save();ctx.translate(540,860);ctx.rotate(-0.08);ctx.fillStyle='#5a6070';rr(-700,-40,1400,80,40);ctx.fill();ctx.fillStyle='rgba(200,235,255,0.75)';rr(-700,-46,1400,40,20);ctx.fill();
  for(let i=0;i<14;i++){const x=-650+i*100,l=40+(i*37)%70;ctx.fillStyle='rgba(200,235,255,0.8)';ctx.beginPath();ctx.moveTo(x-12,30);ctx.lineTo(x+12,30);ctx.lineTo(x,30+l+Math.sin(t*2+i)*4);ctx.fill()}
  const sl=lt>1.2?ease(clamp((lt-1.2)/0.6,0,1)):0;ctx.translate(-120+sl*260,-20+sl*120);ctx.rotate(sl*0.6);ctx.fillStyle='#b8c8e8';rr(-90,-60,180,110,46);ctx.fill();for(let i=0;i<4;i++){rr(-80+i*44,-100,36,80,18);ctx.fill()}ctx.fillStyle='#ff7a2a';rr(-260,-40,180,90,30);ctx.fill();ctx.restore();
  if(lt>1.2&&Math.floor(t*6)%2){ctx.fillStyle='rgba(255,40,40,0.12)';ctx.fillRect(-200,-200,W+400,H+400)}snow(t,50)}
function facade(t,lt){nightSky(t);dolly(t,10,4);snow(t,60,0.8);layer(1.2,()=>{ctx.fillStyle='#262230';ctx.fillRect(80,300,920,1300);for(let r=0;r<5;r++)for(let c=0;c<3;c++){const x=130+c*300,y=360+r*240,lit=(r*3+c)%4===1||(r===1&&c===2&&lt>2);ctx.fillStyle=lit?'#e8b060':'#121624';ctx.fillRect(x,y,200,150);if(lit)glow(x+100,y+75,150,'rgba(255,190,110,A)',0.3);ctx.fillStyle='#5a6070';ctx.fillRect(x-20,y+170,240,10)}
   if(lt>2)toon(130+600+100,360+240+150,0.32,t,{...NB,look:-0.6,armR:1.9});toon(130+300+100,360+480+170,0.36,t,{...BENNY,look:-0.3,armR:2.4+Math.sin(t*9)*0.5});
   const a=2.4+Math.sin(t*9)*0.5,hx=430+Math.sin(a)*0.36*100,hy=840+170-0.36*240+Math.cos(a)*0.36*100;ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.ellipse(hx+10,hy-20,34,18,Math.sin(t*9),0,7);ctx.fill();glow(hx,hy-20,90,'rgba(255,220,60,A)',0.5)})}
function windStreaks(t){ctx.strokeStyle='rgba(220,235,255,0.35)';ctx.lineWidth=4;for(let i=0;i<14;i++){const y=380+(i*97)%900,x=((t*1400+i*260)%1600)-300;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+120,y-20,x+260,y);ctx.stroke()}}
const SCN={
  hook:(lt,p,t)=>{balcony(t,{lock:1});snow(t);toon(470+Math.sin(t*7)*8,1180,0.95,t,{...BENNY,look:-0.7,brow:'raised',eyes:'wide',armR:2.1+Math.sin(t*7)*0.15});meter('OUTSIDE','10°F',t,CY);capShade()},
  door:(lt,p,t)=>{ctx.save();ctx.translate(-560,-300);ctx.scale(2,2);slideDoor(110,420,460,600,t,{lock:1});ctx.restore();const pull=Math.max(0,Math.sin(t*8))*30;ell(530-pull,830,70,56,SK);ctx.fillStyle='#ff7a2a';rr(560-pull,780,300,110,40);ctx.fill();snow(t,60);meter('DOOR','LOCKED',t,'#ff5a5a');capShade()},
  cold:(lt,p,t)=>{balcony(t);snow(t,110);const x=540+shiver(t,4);toon(x,1560,1.55,t,{...BENNY,look:0.1,brow:'sad',eyes:'wide',armL:0.9,armR:0.9});breath(x+40,1560-1.55*330,t);meter('SHIVERING','STARTED',t,CY);capShade()},
  core:(lt,p,t)=>{body(t,ease(clamp(lt/2.8,0,1)));meter('BLOOD FLOW','TO THE CORE',t,'#ff7a5a');capShade()},
  mistake:(lt,p,t)=>{overRail(t,lt);snow(t,60);if(lt>1.6)bigX(470,1060,1.1,t);meter('DON\'T','CLIMB DOWN',t,'#ff5a5a');capShade()},
  why:(lt,p,t)=>{iceRail(t,lt);meter('GRIP','SLIPPING',t,'#ff5a5a');capShade()},
  move:(lt,p,t)=>{balcony(t);snow(t);toon(380+shiver(t,2),1180,0.95,t,{...BENNY,look:0.05,brow:'raised',armL:0.3+Math.abs(Math.sin(t*5))*0.3,armR:-0.3-Math.abs(Math.sin(t*5+1))*0.3});meter('STEP 1','STAY PUT',t,'#5fd46a');capShade()},
  phone:(lt,p,t)=>{balcony(t);ctx.fillStyle='rgba(4,8,16,0.55)';ctx.fillRect(-200,-200,W+400,H+400);phone911(540,860,t,'911');snow(t,70);ell(420,1030,60,48,SK);meter('STEP 2','CALL 911',t,'#5fd46a');capShade()},
  bang:(lt,p,t)=>{balcony(t,{lock:1});snow(t);const hit=Math.abs(Math.sin(t*6));toon(520,1180,0.95,t,{...BENNY,look:-0.7,brow:'raised',talk:1,armR:1.6+hit*0.7});for(let i=0;i<3;i++){const k=((t*1.5+i/3)%1);ctx.strokeStyle=`rgba(255,255,255,${0.6*(1-k)})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(390,800,40+k*160,0,7);ctx.stroke()}meter('NO PHONE?','MAKE NOISE',t,Y);capShade()},
  signal:(lt,p,t)=>{facade(t,lt);meter('STEP 3','GET SEEN',t,'#5fd46a');capShade()},
  wind:(lt,p,t)=>{balcony(t);snow(t,110,1,1.6);windStreaks(t);const k=ease(clamp(lt/1.8,0,1));const x=lerp(560,170,k);if(k<1)toon(x,1180,0.95,t,{...BENNY,walk:1.2,dir:-1,brow:'sad'});else{ctx.save();ctx.translate(x,1180);ctx.scale(1,0.78);toon(0,0,0.95,t,{...BENNY,look:0.3,brow:'sad',armL:1.1,armR:1.1});ctx.restore()}meter('WIND CHILL','-7°F',t,'#ff5a5a');capShade()},
  heat:(lt,p,t)=>{balcony(t);snow(t,80);const x=360+shiver(t,2);toon(x,1600,1.6,t,{...BENNY,look:0.1,brow:'sad',eyes:'narrow',armL:1.25,armR:1.25});const k=ease(clamp(lt/1.2,0,1));ctx.fillStyle='#ff7a2a';rr(x-90,lerp(1300,1160,k),180,72,34);ctx.fill();meter('BODY HEAT','HOLDING',t,'#5fd46a');capShade()},
  ground:(lt,p,t)=>{balcony(t);snow(t,70);const m=ease(clamp((lt-1.4)/0.8,0,1));toon(300,1250,0.9,t,{...BENNY,look:0.2,brow:m>0.5?'raised':'sad',armL:1.1,armR:1.1});ctx.fillStyle='#e8eef8';ctx.fillRect(140,1150,330,140);
   if(m>0){ctx.fillStyle='#8a5a3a';rr(lerp(-300,150,m),1170,320,70,16);ctx.fill()}for(let i=0;i<6;i++){const k=((t*(m>0.9?0.5:1.8)+i/6)%1);ctx.fillStyle=`rgba(120,190,255,${0.8*(1-k)})`;ctx.beginPath();ctx.moveTo(220+i*45,1200+k*150);ctx.lineTo(240+i*45,1200+k*150);ctx.lineTo(230+i*45,1230+k*150);ctx.fill()}meter('HEAT LOSS',m>0.9?'SLOWED':'×25 WET',t,m>0.9?'#5fd46a':'#ff5a5a');capShade()},
  stop:(lt,p,t)=>{const o=ease(clamp((lt-0.8)/1.4,0,1));balcony(t,{open:o,nb:o>0.3});glow(340,820,500*o,'rgba(255,200,120,A)',0.35*o);snow(t,60);toon(720,1180,0.95,t,{...BENNY,look:-0.6,brow:'raised',eyes:o>0.5?'wide':'narrow',armR:o>0.5?1.2:0.2});meter('TIME OUTSIDE','6 MIN',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{nightSky(t);ctx.fillStyle='#7a4a2a';ctx.fillRect(-200,-200,W+400,H+400);glow(800,500,500,'rgba(255,200,130,A)',0.5);ctx.fillStyle='#5a3424';rr(80,1050,920,260,60);ctx.fill();toon(540,1190,1.05,t,{...BENNY,look:-0.1,brow:'raised',talk:talkNow(seg,t)});ctx.fillStyle='#4a6a9a';rr(330,880,420,330,90);ctx.fill();endCard(seg,t)}
};
const CAM={hook:[1.08,1.0],door:[1.0,1.06],cold:[1.0,1.05],core:[1.0,1.04],mistake:[1.0,1.06],why:[1.0,1.06],move:[1.0,1.04],phone:[1.0,1.06],bang:[1.0,1.05],signal:[1.0,1.08],wind:[1.0,1.04],heat:[1.0,1.05],ground:[1.0,1.04],stop:[1.0,1.04],ask:[1.05,1.0]};
function phone911(x,y,t,txt){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111';rr(-110,-200,220,400,34);ctx.fill();ctx.fillStyle='#0b2a18';rr(-96,-180,192,360,24);ctx.fill();ctx.fillStyle='#5fd46a';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText(txt,0,-60);
  ctx.font='800 24px "JetBrains Mono"';ctx.fillStyle='#bfe';ctx.fillText('CALLING'+'.'.repeat(1+Math.floor(t*2)%3),0,0);ell(0,110,38,38,'#e84040');glow(0,0,240,'rgba(95,212,106,A)',0.15+0.1*Math.sin(t*5));ctx.restore()}
