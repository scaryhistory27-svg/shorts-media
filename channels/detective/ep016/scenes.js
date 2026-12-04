// IT'S HAPPENING TO YOU #13 — crowd crush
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



function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(8,6,14,0)');g.addColorStop(1,'rgba(8,6,14,0.75)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function stage(t){ctx.fillStyle='#08060e';ctx.fillRect(-200,-200,W+400,H+400);for(let i=0;i<5;i++){const a=-0.6+i*0.3+Math.sin(t*0.8+i)*0.15;godRays(540,-80,Math.PI/2+a,1400,180,['255,80,160','80,180,255','255,200,80'][i%3],0.12)}ctx.fillStyle='#1a1424';ctx.fillRect(-200,620,W+400,60)}
function crowd(t,dens,sway,y0=1000){const cols=['#4a3a5a','#3a4a6a','#5a3a3a','#3a5a4a','#4a4a3a','#2a3a5a'];for(let r=0;r<4;r++)for(let i=0;i<9;i++){const x=-40+i*140+(r%2)*70+Math.sin(t*2+r)*sway*(r+1)*8,y=y0+r*130;const s=0.9+r*0.15;ell(x,y-110*s,32*s,34*s,'#2a2028');ctx.fillStyle=cols[(i+r)%6];rr(x-46*s,y-80*s,92*s,140*s,30*s);ctx.fill()}}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k,k);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}
function lungs(x,y,s,t,k){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(255,140,160,0.6)';const b=1+Math.sin(t*3)*0.05*k;ctx.beginPath();ctx.ellipse(-70,0,60*k*b+20,110,0,0,7);ctx.ellipse(70,0,60*k*b+20,110,0,0,7);ctx.fill();ctx.strokeStyle='rgba(255,200,210,0.9)';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='rgba(255,170,190,0.8)';ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(0,-180);ctx.lineTo(0,-60);ctx.stroke();ctx.restore()}
const SCN={
  hook:(lt,p,t,d,seg)=>{dolly(t,30,0);stage(t);crowd(t,1,1.5);toon(540,1230,1.0,t,{...BENNY,look:0,brow:'sad',eyes:'wide',armR:-0.3,armL:-0.3});crowd(t,1,1.5,1360);meter('AIR','LOW',t,'#ff5a5a');timerBox('10:41 PM');capShade();grade(0.04,0.35);endCard(seg,t)},
  pinned:(lt,p,t)=>{stage(t);const sh=Math.sin(t*4)*20*clamp(lt,0,1);ctx.save();ctx.translate(sh,0);crowd(t,1,3);toon(540,1230,1.05,t,{...BENNY,brow:'sad',eyes:'wide',armR:0.1,armL:0.1});crowd(t,1,3,1360);ctx.restore();ctx.fillStyle='rgba(255,90,90,0.9)';for(let i=0;i<5;i++){const y=900+i*60;ctx.beginPath();ctx.moveTo(60,y);ctx.lineTo(200,y);ctx.lineTo(180,y-18);ctx.moveTo(200,y);ctx.lineTo(180,y+18);ctx.strokeStyle='rgba(255,90,90,0.8)';ctx.lineWidth=6;ctx.stroke()}capShade()},
  press:(lt,p,t)=>{labBg(t);lungs(540,860,1.4,t,lerp(1,0.4,clamp(lt/2.5,0,1)));for(let i=0;i<6;i++){const y=700+i*60;ctx.strokeStyle='rgba(255,90,90,0.8)';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(140,y);ctx.lineTo(300,y);ctx.stroke();ctx.beginPath();ctx.moveTo(940,y);ctx.lineTo(780,y);ctx.stroke()}meter('CHEST','SQUEEZED',t,'#ff5a5a')},
  mistake:(lt,p,t)=>{stage(t);crowd(t,1,3);toon(540,1230,1.05,t,{...BENNY,brow:'angry',armR:-1.2+Math.sin(t*8)*0.3,armL:-1.2-Math.sin(t*8)*0.3});crowd(t,1,3,1360);if(lt>1.2)bigX(540,720,1,t);meter('PUSH BACK?','NO ✗',t,'#ff5a5a');capShade()},
  why:(lt,p,t)=>{labBg(t);lungs(540,860,1.4,t,lerp(0.6,0.3,clamp(lt/2,0,1)));meter('OXYGEN',Math.round(90-lt*8)+'%',t,'#ff5a5a');heartbeat(t,0.35)},
  boxer:(lt,p,t)=>{stage(t);crowd(t,1,2);toon(540,1230,1.1,t,{...BENNY,brow:'angry',armR:-1.9,armL:-1.9});crowd(t,1,2,1360);meter('ARMS','BOXER ✓',t,'#aaff78');capShade()},
  space:(lt,p,t)=>{labBg(t);lungs(540,860,1.4,t,lerp(0.4,0.8,clamp(lt/2,0,1)));ctx.strokeStyle='#aaff78';ctx.lineWidth=8;ctx.setLineDash([16,12]);ctx.strokeRect(300,640,480,460);ctx.setLineDash([]);meter('AIR POCKET','✓',t,'#aaff78')},
  feet:(lt,p,t)=>{stage(t);crowd(t,1,2,1060);toon(540,1260,1.1,t,{...BENNY,brow:'angry',armR:-1.9,armL:-1.9});meter('STANCE','KNEES SOFT',t,'#aaff78');capShade()},
  flow:(lt,p,t)=>{stage(t);const w=Math.sin(t*1.5)*80;ctx.save();ctx.translate(w,0);crowd(t,1,1);toon(540,1230,1.05,t,{...BENNY,brow:'raised',armR:-1.9,armL:-1.9});crowd(t,1,1,1360);ctx.restore();meter('MOVE','WITH IT',t,Y);capShade()},
  heart:(lt,p,t)=>{labBg(t);xray(540,1080,1.0,t,{});const b=Math.abs(Math.sin(t*8));glow(560,730,120,'rgba(255,60,60,A)',0.6+0.3*b);ell(560,730,40+b*8,44+b*8,'#ff4a4a');meter('HEART','155 BPM',t,'#ff5a5a');heartbeat(t,0.5)},
  edge:(lt,p,t)=>{stage(t);const k=clamp(lt/3,0,1);crowd(t,1,0.5);toon(lerp(540,880,k),1230,1.0,t,{...BENNY,walk:0.6,brow:'angry',armR:-1.9,armL:-1.9});ctx.strokeStyle='#aaff78';ctx.lineWidth=8;ctx.setLineDash([16,12]);ctx.beginPath();ctx.moveTo(560,1100);ctx.lineTo(980,960);ctx.stroke();ctx.setLineDash([]);meter('EXIT','THINNER →',t,'#aaff78');capShade()},
  fall:(lt,p,t)=>{stage(t);crowd(t,1,1);const k=clamp(lt/1.2,0,1);ctx.save();ctx.translate(540,1260);ctx.rotate(lerp(-1.2,0,k));toon(0,0,1.0,t,{...BENNY,brow:'angry',armR:-1.0});ctx.restore();meter('GET UP','NOW',t,Y);capShade()},
  out:(lt,p,t)=>{const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,'#0a0a1a');g.addColorStop(1,'#2a1a3a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);stars(t,0.4);ctx.save();ctx.globalAlpha=0.5;crowd(t,1,1,900);ctx.restore();toon(800,1260,1.1,t,{...BENNY,brow:'raised',look:-0.3});meter('AIR','100% ✓',t,'#aaff78');capShade()},
  ask:(lt,p,t,d,seg)=>{stage(t);ctx.save();ctx.globalAlpha=0.4;crowd(t,1,1,950);ctx.restore();toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});capShade();grade(0.04,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],pinned:[1.0,1.06],press:[1.0,1.05],mistake:[1.0,1.05],why:[1.0,1.05],boxer:[1.0,1.06],space:[1.0,1.05],feet:[1.0,1.05],flow:[1.0,1.04],heart:[1.0,1.06],edge:[1.0,1.05],fall:[1.0,1.05],out:[1.0,1.05],ask:[1.05,1.0]};
