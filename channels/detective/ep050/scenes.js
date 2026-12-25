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
function bar(x,y,w,h,v,col,txt){rr(x,y,w,h,h/2);ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fill();rr(x,y,Math.max(h,w*v),h,h/2);ctx.fillStyle=col;ctx.fill();ctx.font='800 34px Inter';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(txt,x,y-16)}
// IT'S HAPPENING TO YOU #40 — a live power line falls across your car
function stormRoad(t,o={}){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#0a0f1c');g.addColorStop(1,'#26304a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);
  layer(1,()=>{ctx.fillStyle='#0c1220';for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(-100+i*150,1000);ctx.lineTo(-40+i*150,640+(i%3)*60);ctx.lineTo(20+i*150,1000);ctx.fill()}});
  ctx.fillStyle='#1c2230';ctx.fillRect(-200,980,W+400,900);ctx.fillStyle='rgba(120,140,180,0.25)';for(let i=0;i<6;i++)ctx.fillRect(-200+((i*260+t*0)%1500),1240,140,10);
  if(Math.sin(t*0.9)>0.97){ctx.fillStyle='rgba(220,230,255,0.25)';ctx.fillRect(-200,-200,W+400,H+400)}
  ctx.strokeStyle='rgba(170,190,230,0.35)';ctx.lineWidth=2;for(let i=0;i<70;i++){const x=(i*73+t*240)%1300-100,y=(i*131+t*900)%1900;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-8,y+34);ctx.stroke()}
  if(o.rings){for(let i=0;i<4;i++){const r=((t*120+i*110)%440)+80;ctx.strokeStyle=`rgba(120,200,255,${0.5*(1-r/520)})`;ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(o.rx||540,1180,r,r*0.25,0,0,7);ctx.stroke()}}
  grade(0.05,0.35)}
function pole(x,y,t,tilt){ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.fillStyle='#4a3a2a';ctx.fillRect(-16,-700,32,700);ctx.fillRect(-90,-660,180,18);ctx.restore()}
function sparks(x,y,t,n=14){for(let i=0;i<n;i++){const a=(i*2.4+t*9)%6.28,r=((t*300+i*37)%90);ctx.strokeStyle=`rgba(255,${200+i*3},120,${1-r/90})`;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r*0.4,y+Math.sin(a)*r*0.4);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r-10);ctx.stroke()}glow(x,y,160,'rgba(255,220,140,A)',0.5*(0.6+0.4*Math.sin(t*30)))}
function car(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);shadow(0,10,330,40);box3(-320,-150,640,140,60,o.col||'#3a6aa8',{dx:0,dy:-0.4});ctx.fillStyle=o.col||'#3a6aa8';ctx.beginPath();ctx.moveTo(-190,-150);ctx.lineTo(-120,-270);ctx.lineTo(140,-270);ctx.lineTo(220,-150);ctx.fill();ctx.fillStyle='#1a2a3e';ctx.beginPath();ctx.moveTo(-165,-158);ctx.lineTo(-110,-255);ctx.lineTo(10,-255);ctx.lineTo(10,-158);ctx.fill();ctx.beginPath();ctx.moveTo(26,-158);ctx.lineTo(26,-255);ctx.lineTo(130,-255);ctx.lineTo(196,-158);ctx.fill();
  if(o.benny){ctx.save();ctx.beginPath();ctx.rect(-160,-255,170,97);ctx.clip();toon(-70,40,0.62,t,{...BENNY,eyes:o.eyes||'wide',brow:o.brow||'raised',look:o.look||0.3,armL:o.armL||0.4,armR:o.armR||0.4});ctx.restore()}
  for(const wx of[-200,200]){ell(wx,-10,62,62,'#111');ell(wx,-10,28,28,'#666')}ell(305,-95,18,12,'rgba(255,240,190,0.95)');glow(330,-95,220,'rgba(255,240,190,A)',0.25);if(o.fire){for(let i=0;i<10;i++){const k=(t*1.6+i/10)%1;ell(-260+i*20,-170-k*160,26*(1-k)+8,34*(1-k)+8,`rgba(255,${120+i*10},40,${0.8*(1-k)})`)}glow(-180,-220,300,'rgba(255,120,40,A)',0.5)}ctx.restore()}
function wireOnCar(t,x0,y0){ctx.strokeStyle='#050505';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(700,780,560,1010);ctx.quadraticCurveTo(450,1200,120,1230);ctx.stroke();sparks(120,1230,t,10);sparks(560,1010,t+0.5,8)}
function body(t,k){labBg(t);ctx.save();ctx.translate(540,1100);toon(0,0,1.5,t,{...BENNY,eyes:'wide',brow:'raised',armL:0.3,armR:0.3});ctx.restore();ctx.strokeStyle='#ffe05a';ctx.lineWidth=10;ctx.shadowColor='#ffe05a';ctx.shadowBlur=30;ctx.beginPath();const pts=[[700,520],[600,620],[640,760],[560,900],[600,1040],[520,1180],[560,1320]];const n=Math.floor(k*pts.length);pts.slice(0,Math.max(2,n)).forEach((p,i)=>i?ctx.lineTo(p[0]+Math.sin(t*40+i)*8,p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.shadowBlur=0}
function walkerB(x,y,s,t,o){toon(x,y,s,t,Object.assign({},BENNY,o))}
function label(x,y,txt,col,sz){ctx.save();ctx.font=`900 ${sz}px Inter`;ctx.textAlign="center";ctx.fillStyle=col;ctx.shadowColor="rgba(0,0,0,0.8)";ctx.shadowBlur=12;ctx.fillText(txt,x,y);ctx.restore()}
// #47 — smoke under your hotel room door at night (NFPA / USFA hotel fire safety)
function hotel(t,o={}){const sm=o.smoke||0;layer(3,()=>{room3(t,{wall:'#2e3448',floor:'#4a3a46',back:[220,360,860,1040]})});
  ctx.fillStyle='#5a4030';rr(430,520,220,520,6);ctx.fill();ell(620,790,10,10,'#d9b030');ctx.fillStyle='#d8d0c0';ctx.font='900 30px Inter';ctx.textAlign='center';ctx.fillText('1214',540,590);
  ctx.fillStyle='#e8e2d8';rr(80,1000,330,140,16);ctx.fill();ctx.fillStyle='#b8c4d8';rr(60,960,370,60,20);ctx.fill();
  ctx.fillStyle='#0c1424';ctx.fillRect(760,440,200,300);ctx.fillStyle='rgba(255,210,140,0.5)';for(let i=0;i<6;i++)ctx.fillRect(780+(i%3)*60,470+Math.floor(i/3)*120,30,40);
  if(sm>0){for(let i=0;i<9;i++){const f=(t*0.25+i/9)%1;ell(540+(i-4)*70+Math.sin(t+i)*20,1035-f*520,60+f*160,24+f*60,`rgba(60,60,66,${0.5*sm*(1-f)})`)}ctx.fillStyle=`rgba(40,40,46,${0.4*sm})`;ctx.fillRect(-100,-100,W+200,420+sm*200)}
  if(o.towel){ctx.fillStyle='#f2f2f2';rr(420,1020,240,30,10);ctx.fill()}}
function corridor(t,o={}){ctx.fillStyle='#14121a';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#262230';ctx.beginPath();ctx.moveTo(-100,-100);ctx.lineTo(420,500);ctx.lineTo(420,940);ctx.lineTo(-100,1400);ctx.fill();ctx.beginPath();ctx.moveTo(W+100,-100);ctx.lineTo(660,500);ctx.lineTo(660,940);ctx.lineTo(W+100,1400);ctx.fill();
  ctx.fillStyle='#2c2a24';ctx.beginPath();ctx.moveTo(-100,1400);ctx.lineTo(420,940);ctx.lineTo(660,940);ctx.lineTo(W+100,1400);ctx.lineTo(W+100,H+100);ctx.lineTo(-100,H+100);ctx.fill();
  [[150,700],[290,620],[790,620],[930,700]].forEach(([x,y],i)=>{ctx.fillStyle='#4a3628';ctx.fillRect(x-40,y-130,80,260);ctx.fillStyle='#fff';ctx.font='900 26px Inter';ctx.textAlign='center';ctx.fillText(String(o.count&&i<o.count?i+1:''),x,y-150)});
  ctx.fillStyle='#1fa84a';rr(470,540,140,60,8);ctx.fill();ctx.fillStyle='#fff';ctx.font='900 34px Inter';ctx.textAlign='center';ctx.fillText('EXIT',540,583);glow(540,570,120,'rgba(60,220,110,A)',0.4);
  for(let i=0;i<10;i++){const f=(t*0.2+i/10)%1;ell(540+Math.sin(i*2+t)*300,200+f*500,220,90,`rgba(70,70,76,${0.5*(1-f*0.6)})`)}}
const SCN={
  hook:(lt,p,t)=>{hotel(t,{smoke:0.8});walkerB(250,1460,1.3,t,{eyes:'wide',brow:'raised',look:1});clock('3:12',880,330,52,'#ff3a3a',t,'AM');heartbeat(t,0.3);capShade()},
  alarm:(lt,p,t)=>{hotel(t,{smoke:0.5});const on=Math.sin(t*10)>0;ctx.fillStyle=on?'rgba(255,40,40,0.25)':'rgba(0,0,0,0)';ctx.fillRect(-100,-100,W+200,H+200);ell(540,250,40,14,on?'#ff3a3a':'#5a2020');glow(540,250,200,'rgba(255,60,60,A)',on?0.5:0.1);walkerB(lerp(250,330,ease(clamp(lt/2,0,1))),1460,1.3,t,{eyes:'wide',look:1});capShade()},
  panic:(lt,p,t)=>{hotel(t,{smoke:0.6});const k=ease(clamp(lt/1.4,0,1));walkerB(lerp(330,560,k),1460,1.3,t,{eyes:'wide',walk:1,armR:1.8,look:1});if(lt>1.2)bigX(560,800,0.8,t);meter('INSTINCT','OPEN IT',t,'#ff5a5a');capShade()},
  hand:(lt,p,t)=>{hotel(t,{smoke:0.6});walkerB(520,1460,1.3,t,{eyes:'narrow',armR:1.6,look:1});glow(600,760,90,'rgba(255,224,90,A)',0.5);meter('STEP 1','BACK OF HAND',t,'#5fe08a');capShade()},
  hot:(lt,p,t)=>{hotel(t,{smoke:0.7});glow(540,780,260,'rgba(255,90,40,A)',0.35+0.15*Math.sin(t*6));walkerB(300,1460,1.3,t,{eyes:'wide',brow:'raised',look:1});meter('DOOR','HOT = STAY',t,'#ff5a5a');capShade()},
  seal:(lt,p,t)=>{hotel(t,{smoke:0.3*(1-clamp(lt/2,0,1)),towel:lt>0.8});walkerB(lerp(300,480,ease(clamp(lt/1.5,0,1))),1460,1.3,t,{eyes:'narrow',armR:0.8,look:1});meter('STEP 2','WET TOWELS',t,'#5fe08a');capShade()},
  call:(lt,p,t)=>{hotel(t,{towel:1});walkerB(700,1460,1.3,t,{eyes:'narrow',armR:2.4,look:1});phone911(300,820,t,'ROOM 1214');meter('STEP 3','CALL 911',t,'#5fe08a');capShade()},
  window:(lt,p,t)=>{hotel(t,{towel:1});walkerB(860,1460,1.3,t,{eyes:'narrow',armR:2.8,look:-1});const w=Math.sin(t*8)*0.3;ctx.save();ctx.translate(900,640);ctx.rotate(w);ctx.fillStyle='#fff';ctx.fillRect(0,-20,90,60);ctx.restore();meter('THEN','SIGNAL',t,'#5fe08a');capShade()},
  cool:(lt,p,t)=>{corridor(t,{count:Math.min(4,1+Math.floor(lt*1.2))});ctx.save();ctx.translate(lerp(380,520,ease(clamp(lt/3,0,1))),1500);toon(0,0,1.0,t,{...BENNY,eyes:'narrow',sy:0.62,armL:1.4,armR:1.4,walk:1});ctx.restore();meter('DOOR COOL?','STAY LOW',t,'#5fe08a');capShade()},
  stairs:(lt,p,t)=>{corridor(t,{count:4});ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fillRect(-100,-100,W+200,H+200);ctx.save();ctx.translate(540,1500);toon(0,0,1.0,t,{...BENNY,eyes:'narrow',sy:0.62,walk:1});ctx.restore();bigX(860,760,0.7,t);label(860,900,'ELEVATOR',CY,40);meter('ALWAYS','STAIRS',t,'#5fe08a');capShade()},
  count:(lt,p,t)=>{corridor(t,{count:Math.min(4,Math.floor(lt*1.6))});label(540,1120,'COUNT THE DOORS',Y,60);meter('CHECK-IN','KNOW THE EXIT',t,'#5fe08a');capShade()},
  ask:(lt,p,t,d,seg)=>{corridor(t,{count:4});walkerB(540,1500,1.2,t,{eyes:'happy',look:1});endCard(seg,t)}
};
const CAM={hook:[1.1,1.0],alarm:[1.0,1.04],panic:[1.0,1.06],hand:[1.0,1.06],hot:[1.0,1.06],seal:[1.0,1.04],call:[1.0,1.04],window:[1.0,1.04],cool:[1.0,1.05],stairs:[1.0,1.04],count:[1.0,1.05],ask:[1.0,1.04]};
