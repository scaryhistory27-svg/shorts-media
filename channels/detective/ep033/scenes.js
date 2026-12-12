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
function bedroom(t,dim=1){layer(3,()=>{room3(t,{wall:'#1e2a3a',floor:'#2a2018',ceil:'#0c1018',back:[200,420,880,1040]});ctx.fillStyle='#0a1422';ctx.fillRect(620,520,200,240);ctx.fillStyle='rgba(140,170,220,0.25)';ctx.fillRect(630,530,180,220);stars(t,0.2)},1.5);ctx.fillStyle=`rgba(0,0,0,${0.35*dim})`;ctx.fillRect(-200,-200,W+400,H+400)}
function gas(t,a=0.5,y0=700){ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<9;i++){const x=((i*170+t*40*(1+i%3))%1500)-200,y=y0+Math.sin(t*0.7+i)*120+i*50;const g=ctx.createRadialGradient(x,y,10,x,y,260);g.addColorStop(0,`rgba(${GAS},${a*0.35})`);g.addColorStop(1,`rgba(${GAS},0)`);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,260,0,7);ctx.fill()}ctx.restore()}
function bed(x,y,t,o={}){box3(x-260,y-60,520,120,60,'#3a4a6a',{dx:-0.3,dy:-0.4});box3(x-280,y-170,40,230,30,'#5a3a2a',{dx:-0.3,dy:-0.4});ctx.fillStyle='#d8dce8';rr(x-230,y-110,120,60,24);ctx.fill();
  if(o.benny){ctx.save();ctx.translate(x-150,y-80);ctx.rotate(-1.45);toon(0,0,0.6,t,{...BENNY,look:0,brow:'sad',eyes:o.eyes||'closed'});ctx.restore();ctx.fillStyle='#4a6a9a';rr(x-120,y-120,380,90,30);ctx.fill()}}

function phone911(x,y,t,txt){ctx.save();ctx.translate(x,y);ctx.fillStyle='#111';rr(-110,-200,220,400,34);ctx.fill();ctx.fillStyle='#0b2a18';rr(-96,-180,192,360,24);ctx.fill();ctx.fillStyle='#5fd46a';ctx.font='900 54px Inter';ctx.textAlign='center';ctx.fillText(txt,0,-60);
  ctx.font='800 24px "JetBrains Mono"';ctx.fillStyle='#bfe';ctx.fillText('CALLING'+'.'.repeat(1+Math.floor(t*2)%3),0,0);ell(0,110,38,38,'#e84040');glow(0,0,240,'rgba(95,212,106,A)',0.15+0.1*Math.sin(t*5));ctx.restore()}
// IT'S HAPPENING TO YOU #30 — stuck in an elevator between floors
const SK='#f0c29a';
function cabin(t,o={}){const lit=o.dark?0:1;layer(3,()=>{room3(t,{wall:'#7a828c',floor:'#3a3e46',ceil:'#2a2e36',back:[300,440,780,1080]});
  // doors
  const g=o.gap||0;ctx.fillStyle='#b8c0c8';ctx.fillRect(320,460,220-g,600);ctx.fillRect(540+g,460,220-g,600);ctx.fillStyle='#8a929c';ctx.fillRect(538-g,460,4,600);ctx.fillRect(540+g,460,4,600);
  if(g>0){ctx.fillStyle='#0a0a0e';ctx.fillRect(540-g,460,g*2,600);ctx.fillStyle='#5a5e66';ctx.fillRect(540-g,700,g*2,40);ctx.fillStyle='#22262e';ctx.fillRect(540-g,740,g*2,320)}
  // floor indicator
  ctx.fillStyle='#0a0c10';rr(470,400,140,44,8);ctx.fill();ctx.font='900 30px "JetBrains Mono"';ctx.textAlign='center';ctx.fillStyle=o.dark?'#5a1a1a':'#ff5a3a';ctx.fillText(o.floor||'14 ▾',540,432);
  // panel
  ctx.fillStyle='#9aa2ac';rr(830,560,90,320,10);ctx.fill();for(let i=0;i<6;i++)ell(875,600+i*36,11,11,'#d8dce2');ell(875,830,18,18,o.alarm?(Math.floor(t*4)%2?'#ffd23a':'#a87a10'):'#c8a020');
  // ceiling light
  ctx.fillStyle=lit?`rgba(255,250,235,${0.85+0.15*Math.sin(t*30)})`:'#2a2c30';ctx.fillRect(420,300,240,20)},1.5);
  if(o.dark){ctx.fillStyle=`rgba(2,3,8,${o.dark})`;ctx.fillRect(-200,-200,W+400,H+400)}
  if(o.emerg){glow(540,300,700,'rgba(255,170,90,A)',0.18*o.emerg);ell(540,310,30,12,'#ffb060')}}
function hum(t){for(let i=0;i<3;i++){const ph=(t*0.8+i/3)%1;ctx.strokeStyle=`rgba(255,220,150,${0.4*(1-ph)})`;ctx.lineWidth=4;ctx.beginPath();ctx.arc(875,830,30+ph*80,0,7);ctx.stroke()}}
function shaftView(t,o={}){ctx.fillStyle='#0c0e12';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#1c2028';ctx.fillRect(260,-200,560,H+400);for(let i=0;i<5;i++){ctx.fillStyle='#2a2e36';ctx.fillRect(260,((i*420+(o.scroll||0))%2100)-200,560,20)}
  const cy=o.cy||900;ctx.strokeStyle='#8a929c';ctx.lineWidth=5;for(let i=0;i<(o.n||6);i++){const x=470+i*28;ctx.beginPath();ctx.moveTo(x,330);ctx.lineTo(x,cy-260);ctx.stroke()}box3(330,cy-260,420,520,40,'#6a727c',{dx:-0.2,dy:-0.3});ctx.fillStyle='#4a525c';ctx.fillRect(360,cy-230,360,460)}
const SCN={
  hook:(lt,p,t)=>{cabin(t,{dark:0.55,emerg:1,floor:'-- '});toon(560,1260,1.1,t,{...BENNY,look:-0.3,brow:'worried',eyes:'wide'});meter('ELEVATOR','STOPPED',t,'#ff5a5a');capShade()},
  jolt:(lt,p,t)=>{const k=clamp(lt/1.2,0,1),sh=k<1?Math.sin(t*50)*14*(1-k):0;ctx.save();ctx.translate(0,sh);cabin(t,{dark:lt>2.2?0.7:0});toon(560,1260,1.1,t,{...BENNY,look:0.4,brow:'worried',eyes:'wide',armL:lt<1.2?1.2:0.2});ctx.restore();meter('LIGHTS',lt>2.2?'OUT':'ON',t,'#ff5a5a');capShade()},
  dim:(lt,p,t)=>{cabin(t,{dark:0.6,emerg:clamp(lt/0.6,0,1),floor:'-- '});toon(420,1260,1.05,t,{...BENNY,look:0.6,armR:-2.0,brow:'worried'});ctx.save();ctx.translate(700,820);ctx.fillStyle='#111';rr(-80,-150,160,300,22);ctx.fill();ctx.fillStyle='#14202c';rr(-70,-138,140,276,16);ctx.fill();for(let i=0;i<4;i++){ctx.fillStyle=i<1?'#ff5a5a':'#3a4652';ctx.fillRect(-46+i*24,20-i*16,16,20+i*16)}ctx.restore();meter('SIGNAL','1 BAR',t,'#ff5a5a');capShade()},
  heart:(lt,p,t)=>{const sq=ease(clamp(lt/3,0,1));ctx.save();ctx.translate(540,900);ctx.scale(1-0.12*sq,1);ctx.translate(-540,-900);cabin(t,{dark:0.6,emerg:1,floor:'-- '});ctx.restore();toon(540,1260,1.1,t,{...BENNY,look:0,brow:'worried',eyes:'wide'});const bpm=Math.round(lerp(80,130,ease(clamp(lt/2,0,1))));meter('HEART RATE',bpm+' BPM',t,'#ff5a5a');heartbeat(t,0.35);capShade()},
  air:(lt,p,t)=>{cabin(t,{dark:0.5,emerg:1,floor:'-- '});for(let i=0;i<8;i++){const ph=(t*0.5+i/8)%1;ctx.strokeStyle=`rgba(150,230,255,${0.6*(1-ph)})`;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(330+i*55,300+ph*80);ctx.lineTo(330+i*55,330+ph*80);ctx.stroke()}ctx.strokeStyle='rgba(150,230,255,0.5)';ctx.lineWidth=4;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(320,470+i*120);ctx.lineTo(310,470+i*120);ctx.stroke()}toon(540,1260,1.1,t,{...BENNY,look:-0.2,brow:'raised'});meter('AIR','PLENTY',t,'#5fd46a');capShade()},
  cables:(lt,p,t)=>{shaftView(t,{cy:1000,n:6});const k=ease(clamp(lt/2,0,1));ctx.strokeStyle=`rgba(95,212,106,${k})`;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(470,330);ctx.lineTo(470,740);ctx.stroke();glow(470,400,140,'rgba(95,212,106,A)',0.3*k);ctx.fillStyle='#ffd23a';ctx.fillRect(320,1200,70,26);ctx.fillRect(690,1200,70,26);meter('CABLES','6 × BACKUP',t,'#5fd46a');capShade()},
  pry:(lt,p,t)=>{const g=40*ease(clamp(lt/1.8,0,1))+Math.sin(t*12)*4;cabin(t,{dark:0.5,emerg:1,gap:g,floor:'-- '});toon(540,1260,1.1,t,{...BENNY,look:0,brow:'angry',eyes:'narrow',armR:2.4,armL:2.4});if(lt>2)bigX(780,620,0.6,t);meter('MISTAKE','PRYING',t,'#ff5a5a');capShade()},
  gap:(lt,p,t)=>{shaftView(t,{cy:900,scroll:lt*60});ctx.fillStyle='#2a2e36';ctx.fillRect(260,1170,560,30);ctx.fillStyle='#000';ctx.fillRect(330,1160,420,40);ctx.strokeStyle='#ff5a5a';ctx.lineWidth=6;ctx.setLineDash([14,10]);ctx.beginPath();ctx.moveTo(320,1180);ctx.lineTo(760,1180);ctx.stroke();ctx.setLineDash([]);ctx.font='900 40px "JetBrains Mono"';ctx.fillStyle='#ff5a5a';ctx.textAlign='center';ctx.fillText('↕ GAP',540,1250);meter('SHAFT','OPEN DROP',t,'#ff5a5a');capShade()},
  move:(lt,p,t)=>{cabin(t,{dark:0.45,emerg:1,alarm:1,floor:'-- '});hum(t);const k=ease(clamp(lt/1,0,1));toon(lerp(560,700,k),1260,1.1,t,{...BENNY,look:0.8,brow:'raised',armR:lerp(0,-1.9,k),walk:k<1?1:0});meter('THE MOVE','ALARM',t,'#5fd46a');capShade()},
  line:(lt,p,t,d,seg)=>{ctx.fillStyle='#0c1018';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#9aa2ac';rr(340,420,400,700,30);ctx.fill();ctx.fillStyle='#2a2e36';rr(400,480,280,200,16);ctx.fill();for(let i=0;i<5;i++){ctx.fillStyle='rgba(95,212,106,'+(0.4+0.5*Math.abs(Math.sin(t*6+i)))+')';ctx.fillRect(430+i*48,620-Math.abs(Math.sin(t*7+i))*90,30,Math.abs(Math.sin(t*7+i))*90+10)}ell(540,800,60,60,'#c8a020');ctx.font='900 40px Inter';ctx.textAlign='center';ctx.fillStyle='#2a2e36';ctx.fillText('🔔',540,815);ctx.font='900 34px "JetBrains Mono"';ctx.fillText('EMERGENCY',540,940);ctx.fillText('CALL',540,985);meter('LINE','CONNECTED',t,'#5fd46a');capShade()},
  tell:(lt,p,t,d,seg)=>{cabin(t,{dark:0.45,emerg:1,floor:'-- '});ctx.fillStyle='#e8e8e0';rr(770,920,180,60,8);ctx.fill();ctx.font='900 30px "JetBrains Mono"';ctx.fillStyle='#222';ctx.textAlign='center';ctx.fillText('CAR #3',860,960);glow(860,950,120,'rgba(255,210,58,A)',0.4);toon(560,1260,1.1,t,{...BENNY,look:0.7,talk:talkNow(seg,t),brow:'neutral'});meter('SAY','CAR #3',t,'#5fd46a');capShade()},
  sit:(lt,p,t)=>{cabin(t,{dark:0.45,emerg:1,floor:'-- '});const k=ease(clamp(lt/1.2,0,1));toon(540,lerp(1260,1380,k),1.1,t,{...BENNY,look:0,brow:'neutral',eyes:lt>1.5?'closed':'narrow'});for(let i=0;i<5;i++){const ph=(t*0.5+i/5)%1;ell(600,lerp(900,700,ph),8,8,`rgba(200,240,255,${0.6*(1-ph)})`)}const bpm=Math.round(lerp(130,88,ease(clamp(lt/2.4,0,1))));meter('HEART RATE',bpm+' BPM',t,'#5fd46a');capShade()},
  daily:(lt,p,t)=>{ctx.fillStyle='#0a1020';ctx.fillRect(-200,-200,W+400,H+400);for(let r=0;r<5;r++)for(let c=0;c<6;c++){const x=150+c*160,y=470+r*150,on=((c*7+r*3+Math.floor(t*2))%5)===0;ctx.fillStyle=on?'#ffd23a':'#1c2638';rr(x,y,110,110,14);ctx.fill();ctx.fillStyle=on?'#2a2e36':'#3a4660';ctx.fillRect(x+50,y+15,10,80)}meter('RESCUES','EVERY DAY',t,'#5fd46a');capShade()},
  open:(lt,p,t)=>{const g=ease(clamp((lt-0.4)/1.4,0,1))*240;cabin(t,{dark:0.2*(1-g/240),gap:g,floor:'12'});if(g>20){glow(540,760,400,'rgba(255,230,180,A)',0.25*g/240);toon(540,1100,0.8,t,{...DOC,coat:'#2a5aa0',look:0,talk:1,armR:-2.2})}toon(760,1260,1.1,t,{...BENNY,look:-0.7,brow:'raised',eyes:'wide'});meter('DOORS','OPEN',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{cabin(t,{gap:240,floor:'12'});toon(540,1260,1.1,t,{...BENNY,look:0.1,brow:'raised',talk:talkNow(seg,t)});endCard(seg,t)}
};
const CAM={hook:[1.08,1.0],jolt:[1.0,1.05],dim:[1.0,1.05],heart:[1.0,1.08],air:[1.0,1.04],cables:[1.0,1.06],pry:[1.0,1.05],gap:[1.0,1.06],move:[1.0,1.05],line:[1.0,1.06],tell:[1.0,1.05],sit:[1.0,1.04],daily:[1.0,1.05],open:[1.0,1.06],ask:[1.05,1.0]};
