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
// IT'S HAPPENING TO YOU #41 — lightning storm on an exposed mountain ridge
function ridge(t,o={}){const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#141826');g.addColorStop(1,'#3a3f52');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);
  for(let i=0;i<6;i++){const x=((i*260+t*14)%1500)-200;ell(x,260+(i%3)*70,260,90,'rgba(40,44,60,0.9)');ell(x+140,230+(i%2)*60,200,80,'rgba(30,34,48,0.9)')}
  layer(1,()=>{ctx.fillStyle='#262a36';ctx.beginPath();ctx.moveTo(-200,1000);ctx.lineTo(150,760);ctx.lineTo(420,900);ctx.lineTo(700,700);ctx.lineTo(1000,880);ctx.lineTo(1300,820);ctx.lineTo(1300,1100);ctx.lineTo(-200,1100);ctx.fill()});
  ctx.fillStyle='#4a4e5c';ctx.beginPath();ctx.moveTo(-200,1500);ctx.quadraticCurveTo(540,1080,1300,1500);ctx.lineTo(1300,H+200);ctx.lineTo(-200,H+200);ctx.fill();
  ctx.fillStyle='#3a3e4a';for(let i=0;i<7;i++)ell(80+i*160,1330+(i%2)*40,46,22,'#3a3e4a');
  if(o.rain!==false){ctx.strokeStyle='rgba(170,180,210,0.3)';ctx.lineWidth=2;for(let i=0;i<60;i++){const x=(i*79+t*200)%1300-100,y=(i*137+t*1000)%1900;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-6,y+30);ctx.stroke()}}
  const fl=o.flash?Math.pow(Math.max(0,Math.sin(t*2.1)),24):0;if(fl>0.05){ctx.fillStyle=`rgba(220,225,255,${0.45*fl})`;ctx.fillRect(-200,-200,W+400,H+400);bolt(o.bx||820,140,o.by||760,t)}
  grade(0.05,0.35)}
function bolt(x,y0,y1,t){ctx.save();ctx.strokeStyle='#eef2ff';ctx.lineWidth=8;ctx.shadowColor='#a8b8ff';ctx.shadowBlur=40;ctx.beginPath();ctx.moveTo(x,y0);let y=y0,xx=x;const r=rnd(Math.floor(t*2));while(y<y1){y+=50+r()*50;xx+=(r()-0.5)*90;ctx.lineTo(xx,y)}ctx.stroke();ctx.restore()}
function hairUp(x,y,s,t){ctx.strokeStyle='#5a3a1a';ctx.lineWidth=7*s;for(let i=-4;i<=4;i++){const a=i*0.22+Math.sin(t*20+i)*0.05;ctx.beginPath();ctx.moveTo(x+i*12*s,y);ctx.lineTo(x+i*12*s+Math.sin(a)*70*s,y-Math.cos(a)*70*s);ctx.stroke()}
  for(let i=0;i<6;i++){const a=t*9+i;ctx.strokeStyle=`rgba(170,200,255,${0.5+0.5*Math.sin(t*30+i)})`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*60*s,y-40*s+Math.sin(a)*40*s);ctx.lineTo(x+Math.cos(a+0.4)*80*s,y-40*s+Math.sin(a+0.4)*55*s);ctx.stroke()}}
function pine(x,y,s,lit){ctx.fillStyle='#3a2a1a';ctx.fillRect(x-10*s,y-80*s,20*s,80*s);ctx.fillStyle=lit?'#2a3a30':'#1e2a24';for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(x,y-420*s+i*80*s);ctx.lineTo(x-(70+i*30)*s,y-250*s+i*80*s);ctx.lineTo(x+(70+i*30)*s,y-250*s+i*80*s);ctx.fill()}}
function cabin(x,y,s){ctx.fillStyle='#5a3a24';ctx.fillRect(x-150*s,y-180*s,300*s,180*s);ctx.fillStyle='#3a2416';ctx.beginPath();ctx.moveTo(x-180*s,y-180*s);ctx.lineTo(x,y-300*s);ctx.lineTo(x+180*s,y-180*s);ctx.fill();ctx.fillStyle='#ffcf7a';ctx.fillRect(x-100*s,y-130*s,60*s,50*s);glow(x-70*s,y-105*s,120*s,'rgba(255,200,120,A)',0.4);ctx.fillStyle='#2a1a10';ctx.fillRect(x+30*s,y-120*s,60*s,120*s)}
function hiker(x,y,s,t,o={}){toon(x,y,s,t,{...BENNY,coat:'#d8502a',...o})}
const SCN={
  hook:(lt,p,t)=>{ridge(t,{flash:1});hiker(540,1300,1.6,t,{eyes:'wide',brow:'raised',armL:0.5,armR:0.5});hairUp(540,1300-560*1.6*0.6,1.6,t);meter('HAIR','STANDING UP',t,'#ffd23a');capShade()},
  storm:(lt,p,t)=>{ridge(t,{flash:1,bx:300});const k=ease(clamp(lt/3,0,1));hiker(lerp(200,560,k),1260,1.1,t,{walk:k<1?1:0,look:1});meter('STORM','MOVING IN',t,'#ff5a5a');capShade()},
  charge:(lt,p,t)=>{labBg(t);ctx.save();ctx.translate(540,1250);toon(0,0,1.6,t,{...BENNY,coat:'#d8502a',eyes:'wide',brow:'raised'});ctx.restore();for(let i=0;i<12;i++){const k=(t*0.8+i/12)%1;ctx.fillStyle=`rgba(255,240,120,${1-k})`;ctx.font='900 46px Inter';ctx.fillText('+',300+i*45,1100-k*700)}meter('YOUR BODY','CHARGING',t,'#ffd23a');capShade()},
  count:(lt,p,t)=>{ridge(t,{flash:1});timerBox('FLASH → BANG: '+Math.min(5,Math.floor(lt*1.6))+' SEC');hiker(300,1270,1.1,t,{look:1,eyes:'wide'});meter('DISTANCE','~1 MILE',t,'#ff5a5a');capShade()},
  mistake:(lt,p,t)=>{ridge(t,{rain:true});pine(700,1380,1.4,1);const k=ease(clamp(lt/2,0,1));hiker(lerp(200,560,k),1270,1.1,t,{walk:k<1?1:0,look:1});if(lt>1.6)bigX(680,900,0.9,t);meter('TALL TREE','= TARGET',t,'#ff5a5a');capShade()},
  flat:(lt,p,t)=>{ridge(t);ctx.save();ctx.translate(540,1200);ctx.rotate(-Math.PI/2);toon(0,0,1.1,t,{...BENNY,coat:'#d8502a',eyes:'narrow'});ctx.restore();if(lt>1)bigX(540,1080,0.8,t);meter('LYING FLAT','NO',t,'#ff5a5a');capShade()},
  move:(lt,p,t)=>{ridge(t,{flash:1,bx:900});const k=(lt*0.25)%1;hiker(lerp(820,300,k),lerp(1180,1290,k),1.2,t,{walk:1.4,look:-1,eyes:'narrow',brow:'angry'});ctx.strokeStyle='#5fd46a';ctx.lineWidth=8;ctx.setLineDash([18,14]);ctx.beginPath();ctx.moveTo(880,1200);ctx.quadraticCurveTo(560,1350,200,1500);ctx.stroke();ctx.setLineDash([]);meter('STEP 1','GET OFF THE RIDGE',t,'#5fd46a');capShade()},
  shelter:(lt,p,t)=>{ridge(t,{flash:1,bx:200});cabin(760,1280,1.2);const k=ease(clamp(lt/2.6,0,1));hiker(lerp(200,600,k),1280,1.1,t,{walk:k<1?1.3:0,look:1});meter('STEP 2','SAFE SHELTER',t,'#5fd46a');capShade()},
  spread:(lt,p,t)=>{ridge(t);const k=ease(clamp(lt/2,0,1));hiker(540-k*260,1270,1,t,{look:-1});toon(540+k*260,1270,1,t,{coat:'#3a7ad8',hair:'#1a1a1a',skin:'#c99a78',look:1});ctx.strokeStyle='#ffd23a';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(320,1080);ctx.lineTo(760,1080);ctx.stroke();ctx.fillStyle='#ffd23a';ctx.font='900 48px Inter';ctx.textAlign='center';ctx.fillText('50 FT',540,1060);meter('STEP 3','SPREAD OUT',t,'#5fd46a');capShade()},
  wait:(lt,p,t)=>{ctx.fillStyle='#2a1c12';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#1a2030';ctx.fillRect(620,500,300,240);const fl=Math.pow(Math.max(0,Math.sin(t*1.7)),30);ctx.fillStyle=`rgba(230,235,255,${0.2+0.8*fl})`;ctx.fillRect(630,510,280,220);glow(300,900,400,'rgba(255,180,100,A)',0.25);toon(380,1290,1.3,t,{...BENNY,coat:'#d8502a',eyes:'narrow',look:1});const m=Math.max(0,30-Math.floor(lt*3));timerBox('WAIT 30 MIN · '+String(m).padStart(2,'0')+':00');meter('STEP 4','STAY INSIDE',t,'#5fd46a');capShade()},
  ask:(lt,p,t,d,seg)=>{ridge(t,{rain:false});cabin(800,1400,1);hiker(400,1290,1.3,t,{look:1,eyes:'narrow',brow:'raised'});endCard(seg,t)}
};
const CAM={hook:[1.08,1.0],storm:[1.0,1.04],charge:[1.0,1.05],count:[1.0,1.05],mistake:[1.0,1.04],flat:[1.0,1.05],move:[1.0,1.04],shelter:[1.0,1.04],spread:[1.0,1.04],wait:[1.0,1.05],ask:[1.05,1.0]};
