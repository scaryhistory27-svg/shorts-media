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
// #49 — frostbite: fingers white, numb, waxy; don't rub, don't use snow, rewarm in warm (not hot) water (CDC / Mayo Clinic)
function trail(t,o={}){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#8fa6c4');g.addColorStop(1,'#d6e2ee');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  for(let i=0;i<6;i++){const x=80+i*190,h=260+(i%3)*80;ctx.fillStyle='#3d5a52';ctx.beginPath();ctx.moveTo(x,1100-h);ctx.lineTo(x-90,1100);ctx.lineTo(x+90,1100);ctx.fill();ctx.fillStyle='#f2f6fa';ctx.beginPath();ctx.moveTo(x,1100-h);ctx.lineTo(x-35,1100-h+90);ctx.lineTo(x+35,1100-h+90);ctx.fill()}
  ctx.fillStyle='#f4f8fc';ctx.fillRect(-100,1100,W+200,H);const w=o.wind||1;for(let i=0;i<60;i++){const x=((i*131+t*260*w)%(W+200))-100,y=(i*71+t*90)%1600;ell(x,y,3,3,'rgba(255,255,255,0.9)')}}
function cabin(t){ctx.fillStyle='#2a1e18';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#4a3428';for(let i=0;i<10;i++)ctx.fillRect(-100,i*120,W+200,110);ctx.fillStyle='#1a120e';ctx.fillRect(-100,1150,W+200,H);const f=0.8+0.2*Math.sin(t*9);glow(860,1000,380,'rgba(255,150,60,A)',0.45*f);ctx.fillStyle='#3a3a3a';rr(740,860,240,280,10);ctx.fill();ell(860,1060,80,40*f,'#ff9a3a')}
function hand(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const c=o.col||'#f0c29a';ctx.fillStyle=c;rr(-90,-60,180,170,50);ctx.fill();for(let i=0;i<4;i++){rr(-80+i*44,-200,36,160,18);ctx.fill()}ctx.save();ctx.rotate(-0.6);rr(-150,-40,36,120,18);ctx.fill();ctx.restore();
  if(o.white){ctx.fillStyle='rgba(245,248,255,0.92)';for(let i=0;i<4;i++){rr(-80+i*44,-200,36,90,18);ctx.fill()}}ctx.restore()}
function bowl(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,0,200,50,'#9fd0ff');ctx.fillStyle='#e8e8ee';ctx.beginPath();ctx.ellipse(0,0,220,60,0,0,Math.PI);ctx.lineTo(-160,120);ctx.lineTo(160,120);ctx.fill();for(let i=0;i<4;i++){const f=(t*0.5+i/4)%1;ell(-80+i*50,-30-f*120,10+f*10,16+f*10,`rgba(255,255,255,${0.4*(1-f)})`)}ctx.restore()}
const SCN={
  hook:(lt,p,t)=>{trail(t,{wind:1.5});ctx.save();ctx.translate(540,1080);hand(0,0,2.0,t,{white:1});ctx.restore();heartbeat(t,0.3);capShade()},
  hike:(lt,p,t)=>{trail(t,{wind:1.2});const k=ease(clamp(lt/3,0,1));walkerB(lerp(200,520,k),1520,1.35,t,{eyes:'narrow',walk:1,look:1});clock('4:20',880,330,52,'#ff3a3a',t,'PM');meter('WIND CHILL','−25°F',t,'#ff5a5a');capShade()},
  numb:(lt,p,t)=>{trail(t);ctx.save();ctx.translate(540,1100);hand(0,0,1.8,t,{white:1});ctx.restore();label(540,720,'WHITE · WAXY · NUMB','#e0303a',52);capShade()},
  inside:(lt,p,t)=>{labBg(t);xray(540,1350,1.2,t,{});ctx.strokeStyle='rgba(120,200,255,0.9)';ctx.lineWidth=6;for(let i=0;i<6;i++){const a=i*0.5+t;ctx.beginPath();ctx.moveTo(300+i*90,900);ctx.lineTo(300+i*90+Math.sin(a)*20,1100);ctx.stroke()}meter('BLOOD FLOW','PULLED IN',t,'#ff5a5a');capShade()},
  rub:(lt,p,t)=>{trail(t);ctx.save();ctx.translate(480+Math.sin(lt*14)*30,1100);hand(0,0,1.6,t,{white:1});ctx.restore();ctx.save();ctx.translate(640-Math.sin(lt*14)*30,1090);ctx.scale(-1,1);hand(0,0,1.6,t,{});ctx.restore();bigX(560,900,0.8,t);meter('MISTAKE','RUBBING',t,'#ff5a5a');capShade()},
  snow:(lt,p,t)=>{trail(t);ctx.save();ctx.translate(540,1120);hand(0,0,1.6,t,{white:1});ctx.restore();ell(540,930,120,60,'#ffffff');bigX(540,880,0.8,t);meter('MYTH','SNOW RUB',t,'#ff5a5a');capShade()},
  fire:(lt,p,t)=>{cabin(t);walkerB(380,1520,1.35,t,{eyes:'narrow',armR:1.6,look:1});bigX(700,840,0.8,t);meter('DON\'T','USE FIRE',t,'#ff5a5a');capShade()},
  shelter:(lt,p,t)=>{cabin(t);const k=ease(clamp(lt/2,0,1));walkerB(lerp(100,400,k),1520,1.35,t,{eyes:'narrow',walk:k<1?1:0,look:1});meter('STEP 1','GET INSIDE',t,'#5fe08a');capShade()},
  water:(lt,p,t)=>{labBg(t);bowl(540,1300,1.6,t);ctx.save();ctx.translate(540,1150);hand(0,0,1.2,t,{white:lt<2});ctx.restore();label(540,820,'WARM, NOT HOT',Y,60);meter('STEP 2','37–39 °C',t,'#5fe08a');capShade()},
  pain:(lt,p,t)=>{labBg(t);bowl(540,1300,1.6,t);ctx.save();ctx.translate(540,1150);hand(0,0,1.2,t,{col:'#f2a08a'});ctx.restore();for(let i=0;i<3;i++){const f=(t*2+i/3)%1;ctx.strokeStyle=`rgba(255,120,90,${1-f})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(540,1000,60+f*90,3.6,5.8);ctx.stroke()}meter('PAIN','GOOD SIGN',t,'#5fe08a');capShade()},
  doctor:(lt,p,t)=>{cabin(t);walkerB(420,1520,1.35,t,{eyes:'narrow',armR:2.2,look:1});phone911(800,820,t,'GET CHECKED');meter('THEN','SEE A DOCTOR',t,'#5fe08a');capShade()},
  ask:(lt,p,t,d,seg)=>{trail(t);walkerB(540,1520,1.3,t,{eyes:'happy',look:1});endCard(seg,t)}
};
const CAM={hook:[1.1,1.0],hike:[1.0,1.04],numb:[1.0,1.06],inside:[1.0,1.05],rub:[1.0,1.05],snow:[1.0,1.05],fire:[1.0,1.04],shelter:[1.0,1.04],water:[1.0,1.05],pain:[1.0,1.05],doctor:[1.0,1.04],ask:[1.0,1.04]};
