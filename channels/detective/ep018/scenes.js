// IT'S HAPPENING TO YOU #15 — adrift on a life raft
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



function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(4,14,24,0)');g.addColorStop(1,'rgba(4,14,24,0.75)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function seaSky(t,night=0){const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,night?'#0a1020':'#5aa0d8');g.addColorStop(1,night?'#2a3a5a':'#cfe8f8');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);if(!night){glow(820,260,180,'rgba(255,250,200,A)',0.7);ell(820,260,70,70,'#fff6c8')}else stars(t,0.5)}
function ocean(t,y=880){const g=ctx.createLinearGradient(0,y,0,H);g.addColorStop(0,'#1a6aa0');g.addColorStop(1,'#06243a');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-200,y);for(let x=-200;x<=W+200;x+=30)ctx.lineTo(x,y+Math.sin(x*0.015+t*1.6)*14);ctx.lineTo(W+200,H+200);ctx.lineTo(-200,H+200);ctx.fill();ctx.strokeStyle='rgba(255,255,255,0.25)';ctx.lineWidth=3;for(let i=0;i<8;i++){const yy=y+80+i*90;ctx.beginPath();for(let x=-200;x<=W+200;x+=40)ctx.lineTo(x,yy+Math.sin(x*0.02+t*2+i)*8);ctx.stroke()}capShade()}
function raft(x,y,s,t,o={}){const b=Math.sin(t*1.6)*10;ctx.save();ctx.translate(x,y+b);ctx.rotate(Math.sin(t*1.2)*0.05);ctx.scale(s,s);ctx.fillStyle='#ff7a1a';ctx.beginPath();ctx.ellipse(0,0,260,70,0,0,7);ctx.fill();ctx.fillStyle='#d85a10';ctx.beginPath();ctx.ellipse(0,-6,220,46,0,0,7);ctx.fill();if(o.canopy){ctx.fillStyle='#ffb04a';ctx.beginPath();ctx.moveTo(-200,-20);ctx.quadraticCurveTo(0,-260,200,-20);ctx.fill()}ctx.restore();if(o.benny)toon(x,y+b-10,0.7*s,t,{...BENNY,look:o.look||0,brow:o.brow||'sad',armR:o.armR||0})}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k,k);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}
function plane(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#e8ecf2';rr(-90,-14,180,28,14);ctx.fill();ctx.beginPath();ctx.moveTo(-20,0);ctx.lineTo(30,-70);ctx.lineTo(50,-70);ctx.lineTo(30,0);ctx.fill();ctx.beginPath();ctx.moveTo(-20,0);ctx.lineTo(30,70);ctx.lineTo(50,70);ctx.lineTo(30,0);ctx.fill();ctx.restore()}
const SCN={
  hook:(lt,p,t,d,seg)=>{dolly(t,40,0);seaSky(t);ocean(t);raft(540,1080,1.2,t,{benny:true});meter('WATER','0 L',t,'#ff5a5a');timerBox('DAY 1');grade(0.08,0.3);endCard(seg,t)},
  gone:(lt,p,t)=>{seaSky(t);ocean(t,820);raft(lerp(540,300,clamp(lt/3,0,1)),1060,0.8,t,{benny:true,look:0.6});ctx.save();ctx.globalAlpha=clamp(1-lt/2,0,1);ctx.fillStyle='#3a3a44';ctx.fillRect(820,790,80,40);ctx.restore();meter('BOAT','GONE ✗',t,'#ff5a5a')},
  sun:(lt,p,t)=>{seaSky(t);glow(820,260,340,'rgba(255,200,100,A)',0.6+0.2*Math.sin(t*2));ocean(t);raft(540,1080,1.2,t,{benny:true,brow:'sad'});meter('THIRST','SEVERE',t,'#ff5a5a');timerBox('DAY 1')},
  mistake:(lt,p,t)=>{seaSky(t);ocean(t);raft(540,1080,1.2,t,{benny:true,armR:-1.6});ctx.fillStyle='rgba(80,160,220,0.9)';ell(640,1000,30,24,'rgba(80,160,220,0.9)');if(lt>1.4)bigX(540,640,1,t);meter('DRINK SEA?','NO ✗',t,'#ff5a5a')},
  salt:(lt,p,t)=>{labBg(t);xray(540,1100,1.0,t,{});const k=clamp(lt/2,0,1);ell(470,960,46,60,'rgba(180,90,90,0.8)');ell(610,960,46,60,'rgba(180,90,90,0.8)');for(let i=0;i<10;i++){const a=t*2+i;ell(540+Math.cos(a)*120*k,960+Math.sin(a)*60,8,8,'#fff')}meter('KIDNEYS','OVERLOAD',t,'#ff5a5a')},
  stay:(lt,p,t)=>{ctx.fillStyle='#071a2a';ctx.fillRect(-200,-200,W+400,H+400);ctx.strokeStyle='rgba(95,212,255,0.25)';for(let i=1;i<5;i++){ctx.lineWidth=4;ctx.beginPath();ctx.arc(540,800,i*90+((t*40)%90),0,7);ctx.stroke()}ell(540,800,22,22,'#ff7a1a');glow(540,800,90,'rgba(255,122,26,A)',0.5);ctx.fillStyle='#fff';ctx.font='800 34px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('LAST KNOWN SPOT',540,740);meter('SEARCH','STARTS HERE',t,'#aaff78')},
  shade:(lt,p,t)=>{seaSky(t);ocean(t);raft(540,1080,1.2,t,{canopy:lt>0.6,benny:true,brow:'raised'});meter('SHADE','✓',t,'#aaff78')},
  rest:(lt,p,t)=>{seaSky(t);ocean(t);raft(540,1080,1.2,t,{canopy:true,benny:true,brow:'raised'});meter('ENERGY','SAVE IT',t,Y)},
  rain:(lt,p,t)=>{seaSky(t,0.3);ctx.fillStyle='rgba(60,70,90,0.6)';ctx.fillRect(-200,-200,W+400,900);for(let i=0;i<120;i++){const x=(i*97)%1180-50,y=(i*151+t*900)%1900;ctx.strokeStyle='rgba(200,220,255,0.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-6,y+24);ctx.stroke()}ocean(t);raft(540,1080,1.2,t,{canopy:true,benny:true,armR:-2.4,brow:'raised'});meter('WATER','+1 L ✓',t,'#aaff78');timerBox('DAY 2')},
  heart:(lt,p,t)=>{labBg(t);xray(540,1080,1.0,t,{});const b=Math.abs(Math.sin(t*8));glow(560,730,120,'rgba(255,60,60,A)',0.6+0.3*b);ell(560,730,40+b*8,44+b*8,'#ff4a4a');meter('HEART','130 BPM',t,'#ff5a5a');heartbeat(t,0.45);timerBox('DAY 3')},
  signal:(lt,p,t)=>{seaSky(t);plane(lerp(1200,700,clamp(lt/3,0,1)),300,0.6);ocean(t);raft(540,1080,1.2,t,{benny:true,armR:-2.6,brow:'angry'});const f=Math.floor(t*6)%2;if(f){glow(600,860,140,'rgba(255,255,255,A)',0.9);ctx.strokeStyle='rgba(255,255,255,0.7)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(600,860);ctx.lineTo(lerp(1200,700,clamp(lt/3,0,1)),300);ctx.stroke()}meter('SIGNAL','MIRROR FLASH',t,'#aaff78')},
  seen:(lt,p,t)=>{seaSky(t);const k=clamp(lt/2.5,0,1);ctx.save();ctx.translate(lerp(700,500,k),lerp(300,420,k));ctx.rotate(lerp(0,-0.4,k));plane(0,0,0.7);ctx.restore();ocean(t);raft(540,1080,1.2,t,{benny:true,armR:-2.6,brow:'raised'});meter('PLANE','TURNING ✓',t,'#aaff78')},
  boat:(lt,p,t)=>{seaSky(t);ocean(t);raft(380,1090,1.0,t,{benny:true,brow:'raised'});const k=clamp(lt/2.5,0,1);box3(lerp(1100,600,k),900,380,140,60,'#e8ecf2',{dx:-0.3,dy:-0.4});ctx.fillStyle='#ff3a3a';ctx.fillRect(lerp(1100,600,k),940,380,20);meter('RESCUE','FOUND ✓',t,'#aaff78')},
  ask:(lt,p,t,d,seg)=>{seaSky(t,1);ocean(t);toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.04,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],gone:[1.0,1.05],sun:[1.0,1.05],mistake:[1.0,1.06],salt:[1.0,1.05],stay:[1.0,1.05],shade:[1.0,1.05],rest:[1.0,1.04],rain:[1.0,1.05],heart:[1.0,1.06],signal:[1.0,1.05],seen:[1.0,1.05],boat:[1.0,1.05],ask:[1.05,1.0]};
