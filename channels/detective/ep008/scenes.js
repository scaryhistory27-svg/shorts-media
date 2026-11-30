// IT'S HAPPENING TO YOU #05 — your car is sinking
// WHAT HAPPENS IF #01 — swallowed gum (format v2: pseudo-3D toolkit lib.js, host Benny, X-ray cutaway, status meter)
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



function carBox(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(o.r||0);box3(-220,-70,440,110,50,'#c8323c',{dx:-0.2,dy:-0.3});box3(-140,-150,260,90,40,'#a82a32',{dx:-0.2,dy:-0.3});ctx.fillStyle='rgba(150,200,240,0.7)';ctx.fillRect(-124,-140,100,70);ctx.fillRect(-12,-140,100,70);ell(-140,40,40,40,'#1a1a1e');ell(140,40,40,40,'#1a1a1e');
  if(o.winOpen){ctx.fillStyle='#0a1a2a';ctx.fillRect(-12,-140,100,70*o.winOpen)}if(o.benny){ctx.save();ctx.beginPath();ctx.rect(-124,-140,212,70);ctx.clip();toon(-60,60,0.5,t,{...BENNY,look:0.3,brow:'sad',eyes:'wide'});ctx.restore()}ctx.restore()}
function water(t,y){const g=ctx.createLinearGradient(0,y,0,H);g.addColorStop(0,'rgba(30,90,130,0.85)');g.addColorStop(1,'rgba(4,18,30,0.95)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-200,y);for(let x=-200;x<=W+200;x+=30)ctx.lineTo(x,y+Math.sin(x*0.02+t*2)*10);ctx.lineTo(W+200,H+200);ctx.lineTo(-200,H+200);ctx.fill()}
function night(t){const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,'#0a1020');g.addColorStop(1,'#2a3a54');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);stars(t,0.5)}
const SCN={
  hook:(lt,p,t,d,seg)=>{night(t);carBox(540,860,1.3,t,{r:0.12,benny:true});water(t,900+Math.sin(t)*5);meter('TIME','60 SEC',t,'#ff5a5a');grade(0.02,0.35);endCard(seg,t)},
  skid:(lt,p,t)=>{night(t);ctx.fillStyle='#3a3e48';ctx.fillRect(-200,700,W+400,40);for(let i=0;i<6;i++)ctx.fillRect(100+i*180,740,16,300);const k=ease(clamp(lt/2,0,1));carBox(lerp(200,620,k),lerp(660,1040,k*k),0.8,t,{r:k*0.8});water(t,1080);for(let i=0;i<12&&k>0.9;i++)ell(620+Math.cos(i)*140,1060-Math.abs(Math.sin(i*2))*120,10,10,'rgba(200,230,255,0.8)')},
  float:(lt,p,t)=>{night(t);carBox(540,880+Math.sin(t*1.5)*8,1.2,t,{r:0.08,benny:true});water(t,920);timerBox('0:05')},
  phone:(lt,p,t)=>{ctx.fillStyle='#0a0e16';ctx.fillRect(-200,-200,W+400,H+400);toon(540,1300,1.2,t,{...BENNY,look:0,brow:'sad',eyes:'wide',armR:-1.4});phone(800,760,0.55,0.1,()=>{ctx.fillStyle='#111';ctx.fillRect(-172,-362,344,724);ctx.fillStyle='#ff4a4a';ctx.font='900 50px Inter';ctx.textAlign='center';ctx.fillText('NO SIGNAL',0,0)});meter('PRIORITY','✗ PHONE',t,'#ff5a5a')},
  door:(lt,p,t)=>{ctx.fillStyle='#0a0e16';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='#5a2a2e';rr(140,460,800,700,30);ctx.fill();ctx.fillStyle='rgba(150,200,240,0.4)';ctx.fillRect(200,500,680,260);water(t,900-lt*20);for(let i=0;i<6;i++){ctx.strokeStyle='#5fd4ff';ctx.lineWidth=8;const x=180+i*140;ctx.beginPath();ctx.moveTo(x,1180);ctx.lineTo(x,1080);ctx.stroke();ctx.beginPath();ctx.moveTo(x-20,1105);ctx.lineTo(x,1080);ctx.lineTo(x+20,1105);ctx.stroke()}meter('DOOR','JAMMED ×',t,'#ff5a5a')},
  belt:(lt,p,t)=>{ctx.fillStyle='#0a0e16';ctx.fillRect(-200,-200,W+400,H+400);toon(540,1300,1.3,t,{...BENNY,look:0,brow:'angry'});const k=ease(clamp(lt/0.8,0,1));ctx.strokeStyle='#444';ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(lerp(420,300,k),780);ctx.lineTo(lerp(660,560,k),1100);ctx.stroke();meter('SEATBELT',k>0.8?'OFF ✓':'…',t,'#aaff78');timerBox('0:20')},
  window:(lt,p,t)=>{night(t);carBox(540,900,1.4,t,{r:0.06,benny:true,winOpen:ease(clamp(lt/1.5,0,1))});water(t,960);meter('WINDOW','OPEN ✓',t,'#aaff78')},
  heart:(lt,p,t)=>{labBg(t);xray(540,1080,1.0,t,{});const b=Math.abs(Math.sin(t*8));glow(560,730,120,'rgba(255,60,60,A)',0.6+0.3*b);ell(560,730,40+b*8,44+b*8,'#ff4a4a');ctx.fillStyle='rgba(30,90,130,0.55)';ctx.fillRect(-200,1000,W+400,H);meter('HEART','150 BPM',t,'#ff5a5a');heartbeat(t,0.5)},
  out:(lt,p,t)=>{night(t);carBox(540,960,1.3,t,{r:0.1,winOpen:1});const k=ease(clamp(lt/2,0,1));toon(lerp(560,700,k),lerp(900,760,k),0.7,t,{...BENNY,look:0.3,brow:'sad',armR:-2.2});water(t,980);meter('STEP 3','OUT ✓',t,'#aaff78')},
  roof:(lt,p,t)=>{night(t);carBox(540,1040,1.1,t,{r:0.15});toon(lerp(480,900,clamp((lt-1)/2,0,1)),900,0.8,t,{...BENNY,walk:lt>1?1:0,look:0.4});water(t,1000);ctx.fillStyle='#1a2a1e';ctx.fillRect(900,880,400,300)},
  sink:(lt,p,t)=>{night(t);const k=clamp(lt/2.5,0,1);carBox(480,lerp(980,1250,k),1.1,t,{r:0.2+k*0.3});water(t,1000);for(let i=0;i<10;i++)ell(480+Math.sin(i*3+t)*80,1000-((t*80+i*40)%200),6,6,'rgba(200,230,255,0.6)');toon(880,900,0.8,t,{...BENNY,look:-0.6,brow:'sad'});ctx.fillStyle='#1a2a1e';ctx.fillRect(800,900,500,300)},
  rule:(lt,p,t)=>{labBg(t);['SEATBELT','WINDOW','OUT'].forEach((s,i)=>{if(lt>i*0.5){rr(240,480+i*200,600,150,30);ctx.fillStyle='rgba(8,16,30,0.85)';ctx.fill();ctx.strokeStyle=[Y,CY,'#aaff78'][i];ctx.lineWidth=6;ctx.stroke();ctx.fillStyle='#fff';ctx.font='900 70px Inter';ctx.textAlign='center';ctx.fillText((i+1)+'. '+s,540,580+i*200)}})},
  ask:(lt,p,t,d,seg)=>{night(t);ctx.fillStyle='#1a2a1e';ctx.fillRect(-200,1000,W+400,H);water(t,1150);toon(540,1000,1.1,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.02,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],skid:[1.0,1.05],float:[1.0,1.06],phone:[1.0,1.05],door:[1.0,1.06],belt:[1.0,1.06],window:[1.0,1.06],heart:[1.0,1.06],out:[1.0,1.05],roof:[1.0,1.05],sink:[1.0,1.06],rule:[1.0,1.04],ask:[1.05,1.0]};
