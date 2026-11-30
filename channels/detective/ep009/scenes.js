// IT'S HAPPENING TO YOU #06 — rip current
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



function beach(t,o={}){const g=ctx.createLinearGradient(0,0,0,700);g.addColorStop(0,'#5a9ad8');g.addColorStop(1,'#cfe4f2');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);bigSunLite(820,260,60,t);
  const sh=o.shore??1500;const sg=ctx.createLinearGradient(0,600,0,H);sg.addColorStop(0,'#1a6a9a');sg.addColorStop(1,'#0e4a72');ctx.fillStyle=sg;ctx.fillRect(-200,600,W+400,H);
  for(let i=0;i<7;i++){const y=700+i*110;ctx.strokeStyle='rgba(255,255,255,0.55)';ctx.lineWidth=6;ctx.beginPath();for(let x=-100;x<=W+100;x+=20){const inRip=Math.abs(x-540)<120&&o.rip;const yy=y+Math.sin(x*0.02+t*2+i)*8;if(inRip){ctx.moveTo(x+20,yy)}else ctx.lineTo(x,yy)}ctx.stroke()}
  if(o.rip){ctx.fillStyle='rgba(10,40,70,0.45)';ctx.fillRect(420,600,240,H);for(let i=0;i<8;i++){const y=1400-((t*160+i*130)%900);ctx.strokeStyle='rgba(255,90,90,0.7)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(540,y+40);ctx.lineTo(540,y);ctx.stroke();ctx.beginPath();ctx.moveTo(520,y+20);ctx.lineTo(540,y);ctx.lineTo(560,y+20);ctx.stroke()}}
  ctx.fillStyle='#f0d8a0';ctx.beginPath();ctx.moveTo(-200,sh);ctx.quadraticCurveTo(540,sh-60,W+200,sh);ctx.lineTo(W+200,H+200);ctx.lineTo(-200,H+200);ctx.fill()}
function bigSunLite(x,y,r,t){glow(x,y,r*3,'rgba(255,230,150,A)',0.5);ell(x,y,r,r,'#fff4c8')}
function swimmer(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(o.back){ctx.rotate(-Math.PI/2);toon(0,0,0.8,t,{...BENNY,look:0,brow:'neutral'})}else{ctx.save();ctx.beginPath();ctx.rect(-200,-400,400,330);ctx.clip();toon(0,0,0.9,t,{...BENNY,look:o.look||0,brow:o.brow||'sad',eyes:'wide',armR:-2+Math.sin(t*8)*0.8});ctx.restore()}ctx.restore();ell(x,y-60*s,90*s,18*s,'rgba(255,255,255,0.4)')}
const SCN={
  hook:(lt,p,t,d,seg)=>{beach(t,{rip:true,shore:1560});swimmer(540,lerp(1100,900,clamp(lt/3,0,1)),1,t,{look:0.6});meter('DISTANCE',Math.round(20+lt*6)+' M',t,'#ff5a5a');grade(0.05,0.2);endCard(seg,t)},
  calm:(lt,p,t)=>{beach(t,{rip:false,shore:1300});toon(300,1360,1.0,t,{...BENNY,walk:1,look:0.5});evidence(540,900,130,t)},
  rip:(lt,p,t)=>{beach(t,{rip:true,shore:1450});swimmer(540,lerp(1150,850,clamp(lt/3,0,1)),1,t,{look:0.6});meter('CURRENT','RIP ✗',t,'#ff5a5a')},
  fast:(lt,p,t)=>{labBg(t);for(const [y,lab,v,c] of[[620,'RIP CURRENT',1,'#ff5a5a'],[860,'OLYMPIC SWIMMER',0.75,CY]]){ctx.fillStyle='#fff';ctx.font='800 36px Inter';ctx.textAlign='left';ctx.fillText(lab,140,y-20);rr(140,y,800,50,25);ctx.fillStyle='rgba(255,255,255,0.15)';ctx.fill();rr(140,y,800*v*ease(clamp(lt/1.5,0,1)),50,25);ctx.fillStyle=c;ctx.fill()}timer(540,1120,'8 FT / SEC')},
  fight:(lt,p,t)=>{beach(t,{rip:true,shore:1500});swimmer(540,1000+Math.sin(t*3)*10,1,t,{look:0,brow:'angry'});ctx.fillStyle=Y;ctx.font='900 60px Inter';ctx.textAlign='center';ctx.fillText('↓ SWIM BACK?',540,800)},
  tired:(lt,p,t)=>{labBg(t);xray(540,1080,1.0,t,{});const b=Math.abs(Math.sin(t*9));glow(560,730,120,'rgba(255,60,60,A)',0.6+0.3*b);ell(560,730,40+b*8,44+b*8,'#ff4a4a');meter('ENERGY',Math.max(5,Math.round(100-lt*30))+'%',t,'#ff5a5a');heartbeat(t,0.5)},
  float:(lt,p,t)=>{beach(t,{rip:true,shore:1560});swimmer(540,980+Math.sin(t*1.5)*12,1,t,{back:true});meter('MOVE','FLOAT ✓',t,'#aaff78')},
  wave:(lt,p,t)=>{beach(t,{rip:true,shore:1300});swimmer(540,1000,1,t,{look:-0.3,brow:'raised'});toon(240,1360,0.8,t,{coat:'#d82a2a',hat:'cap',look:0.6,skin:'#c99a78'});glow(240,1100,90,'rgba(255,60,60,A)',0.4*Math.abs(Math.sin(t*4)))},
  parallel:(lt,p,t)=>{beach(t,{rip:true,shore:1500});const k=ease(clamp(lt/2.5,0,1));swimmer(lerp(540,860,k),1000,1,t,{look:1,brow:'neutral'});ctx.strokeStyle='#aaff78';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(600,860);ctx.lineTo(880,860);ctx.stroke();ctx.beginPath();ctx.moveTo(850,830);ctx.lineTo(890,860);ctx.lineTo(850,890);ctx.stroke();meter('DIRECTION','SIDEWAYS ✓',t,'#aaff78')},
  out:(lt,p,t)=>{beach(t,{rip:true,shore:1500});swimmer(880,1000,1,t,{look:-0.3,brow:'raised'});meter('PULL','GONE ✓',t,'#aaff78')},
  back:(lt,p,t)=>{beach(t,{rip:true,shore:1360});const k=ease(clamp(lt/2,0,1));swimmer(880,lerp(1000,1240,k),1,t,{look:0,brow:'raised'})},
  stat:(lt,p,t)=>{labBg(t);label(540,700,'MOST SURF-BEACH',SM_GOLD(),56);label(540,860,'LIFEGUARD RESCUES',SM_GOLD(),56);label(540,1020,'= RIP CURRENTS','#ff5a5a',56)},
  ask:(lt,p,t,d,seg)=>{beach(t,{rip:false,shore:1250});toon(540,1330,1.2,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.05,0.2);endCard(seg,t)},
};
function SM_GOLD(){return Y}
function label(x,y,txt,col,size){ctx.save();ctx.font=`900 ${size}px Inter`;ctx.textAlign='center';ctx.fillStyle=col;ctx.fillText(txt,x,y);ctx.restore()}
function timer(x,y,txt){timerBoxAt(x,y,txt)}
function timerBoxAt(x,y,txt){ctx.save();ctx.font='900 58px "JetBrains Mono"';ctx.textAlign='center';const w=ctx.measureText(txt).width+60;rr(x-w/2,y-60,w,96,30);ctx.fillStyle='rgba(8,16,30,0.85)';ctx.fill();ctx.strokeStyle=Y;ctx.lineWidth=4;ctx.stroke();ctx.fillStyle=Y;ctx.fillText(txt,x,y+8);ctx.restore()}
const CAM={hook:[1.08,1.0],calm:[1.0,1.05],rip:[1.0,1.06],fast:[1.0,1.04],fight:[1.0,1.06],tired:[1.0,1.06],float:[1.0,1.05],wave:[1.0,1.05],parallel:[1.0,1.05],out:[1.0,1.04],back:[1.0,1.05],stat:[1.0,1.04],ask:[1.05,1.0]};
