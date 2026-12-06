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
function flames(x,y,s,t,h=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);glow(0,-120*h,260*h,'rgba(255,140,40,A)',0.55);ctx.globalCompositeOperation='screen';for(let i=0;i<9;i++){const ph=t*7+i*1.7,fx=(i-4)*22+Math.sin(ph)*10,fh=(110+Math.sin(ph*1.3)*40+(i%3)*30)*h;const g=ctx.createLinearGradient(0,0,0,-fh);g.addColorStop(0,'rgba(255,230,120,0.95)');g.addColorStop(0.5,'rgba(255,130,40,0.85)');g.addColorStop(1,'rgba(255,60,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(fx-26,0);ctx.quadraticCurveTo(fx-20+Math.sin(ph)*14,-fh*0.6,fx+Math.sin(ph*0.8)*16,-fh);ctx.quadraticCurveTo(fx+20,-fh*0.5,fx+26,0);ctx.fill()}ctx.restore()}
function stove(t){layer(3,()=>{room3(t,{wall:'#3a3430',floor:'#4a3a2a',back:[200,400,880,1060]});box3(120,380,360,170,50,'#6a5a48',{dx:0,dy:-0.4});box3(600,380,360,170,50,'#6a5a48',{dx:0,dy:-0.4});box3(180,880,720,260,60,'#2a2c32',{dx:0,dy:-0.4});ctx.fillStyle='#16171b';ctx.fillRect(200,890,680,30);[[330,905],[540,905],[750,905]].forEach(([x,y])=>ell(x,y,70,16,'#0e0f12'))},1.5)}
function pan(x,y,t,lid=0){ctx.fillStyle='#1a1b20';ctx.beginPath();ctx.ellipse(x,y,120,26,0,0,7);ctx.fill();ctx.fillRect(x+110,y-8,170,16);ctx.fillStyle='#c8a040';ctx.beginPath();ctx.ellipse(x,y-4,100,18,0,0,7);ctx.fill();if(lid>0){const ly=lerp(y-260,y-14,lid);ctx.fillStyle='#b8c0c8';ctx.beginPath();ctx.ellipse(x+lerp(-260,0,lid),ly,124,30,0,Math.PI,0);ctx.fill();ell(x+lerp(-260,0,lid),ly-30,16,10,'#2a2c30')}}
function knob(x,y,a,t){ctx.save();ctx.translate(x,y);ell(0,0,90,90,'#d8dce4');ell(0,0,70,70,'#b8bcc4');ctx.rotate(a);ctx.fillStyle='#2a2c30';ctx.fillRect(-12,-80,24,80);ctx.restore()}
function phone911(x,y,t){phone(x,y,0.8,0,()=>{ctx.fillStyle='#0a1a10';ctx.fillRect(-180,-380,360,760);ctx.fillStyle='#7aff9a';ctx.font='900 110px Inter';ctx.textAlign='center';ctx.fillText('911',0,-40);ell(0,180,60,60,Math.floor(t*3)%2?'#2ad46a':'#1a8a4a')})}
const SCN={
  hook:(lt,p,t,d,seg)=>{dolly(t,30,0);stove(t);pan(540,890,t);flames(540,880,1.2,t,lerp(0.6,1.3,clamp(lt/1.5,0,1)));toon(880,1260,1.0,t,{...BENNY,look:-0.8,brow:'sad',armR:-1.4,armL:-1.4});timerBox('6:42 PM');meter('FIRE','GROWING',t,'#ff5a5a');grade(0.15,0.2);capShade()},
  spread:(lt,p,t)=>{stove(t);pan(540,890,t);flames(540,880,1.6,t,1.6);glow(540,420,260,'rgba(255,120,40,A)',0.4);meter('CABINETS','HEATING',t,'#ff5a5a');capShade()},
  water:(lt,p,t)=>{stove(t);pan(400,890,t);flames(400,880,1.1,t,1.2);const k=clamp(lt/2,0,1);toon(lerp(900,760,k),1260,1.05,t,{...BENNY,look:-1,armR:-1.9});ctx.fillStyle='rgba(150,210,255,0.6)';rr(lerp(820,690,k),930,70,110,12);ctx.fill();capShade()},
  mistake:(lt,p,t)=>{stove(t);pan(540,890,t);flames(540,880,1.0,t,1.1);ctx.fillStyle='rgba(150,210,255,0.7)';rr(640,700,70,110,12);ctx.fill();bigX(675,760,1,t);meter('WATER?','NO ✗',t,'#ff5a5a');capShade()},
  steam:(lt,p,t)=>{labBg(t);ctx.fillStyle='#1a1b20';ctx.fillRect(240,1000,600,40);ctx.fillStyle='rgba(230,180,60,0.85)';ctx.fillRect(260,880,560,120);const k=clamp(lt/1.5,0,1);ell(540,lerp(700,960,k),30,36,'rgba(120,200,255,0.9)');if(k>=1){for(let i=0;i<10;i++){const a=-Math.PI/2+(i-4.5)*0.18,r=(lt-1.5)*400;ell(540+Math.cos(a)*r,960+Math.sin(a)*r,22,22,'rgba(235,245,255,0.6)')}}ctx.fillStyle=CY;ctx.font='900 44px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('1 CUP WATER → 1,700 CUPS STEAM',540,520)},
  fireball:(lt,p,t)=>{stove(t);pan(540,890,t);const k=clamp(lt/0.8,0,1);flames(540,880,lerp(1,3.2,k),t,lerp(1,2,k));glow(540,520,lerp(200,700,k),'rgba(255,170,60,A)',0.6);capShade()},
  heart:(lt,p,t)=>{labBg(t);const b=Math.abs(Math.sin(t*7));glow(540,760,200,'rgba(255,90,90,A)',0.4+0.3*b);ell(540,760,90+b*14,100+b*14,'#ff5a6a');meter('HEART','150 BPM ↑',t,'#ff5a5a');timerBox('00:08')},
  burner:(lt,p,t)=>{stove(t);pan(540,890,t);flames(540,880,1.0,t,1.0);knob(540,560,lerp(1.6,0,ease(clamp(lt/1.2,0,1))),t);meter('BURNER',lt>1.2?'OFF ✓':'ON',t,lt>1.2?'#aaff78':'#ff5a5a');capShade()},
  lid:(lt,p,t)=>{stove(t);const k=ease(clamp(lt/1.6,0,1));pan(540,890,t,k);flames(540,880,1.1,t,lerp(1.1,0,k));toon(860,1260,1.0,t,{...BENNY,look:-1,armR:-1.5,brow:'raised'});meter('OXYGEN',k>0.95?'CUT ✓':'...',t,k>0.95?'#aaff78':Y);capShade()},
  sheet:(lt,p,t)=>{labBg(t);box3(150,700,360,40,20,'#a8b0b8',{dx:-0.3,dy:-0.4});box3(640,560,240,300,40,'#f0a020',{dx:-0.3,dy:-0.4});ctx.fillStyle='#fff';ctx.font='900 40px Inter';ctx.textAlign='center';ctx.fillText('BAKING',760,690);ctx.fillText('SODA',760,740);ctx.fillStyle='#aaff78';ctx.font='900 44px "JetBrains Mono"';ctx.fillText('SHEET ✓',330,860);ctx.fillText('LOTS ✓',760,940)},
  flour:(lt,p,t)=>{labBg(t);box3(380,520,320,400,40,'#e8e0d0',{dx:-0.3,dy:-0.4});ctx.fillStyle='#6a5a4a';ctx.font='900 64px Inter';ctx.textAlign='center';ctx.fillText('FLOUR',540,760);if(lt>0.5)bigX(540,720,1.4,t)},
  cool:(lt,p,t)=>{stove(t);pan(540,890,t,1);for(let i=0;i<5;i++){const k=(t*0.4+i/5)%1;ell(540+Math.sin(t+i)*30,850-k*260,14+k*20,10+k*14,`rgba(200,200,210,${0.4*(1-k)})`)}toon(860,1260,1.0,t,{...BENNY,look:-0.6});meter('PAN','STAY PUT',t,Y);capShade()},
  out:(lt,p,t)=>{stove(t);flames(540,880,1.4,t,1.8);glow(540,500,400,'rgba(255,120,40,A)',0.35);const k=clamp(lt/2.5,0,1);toon(lerp(700,1150,k),1260,1.0,t,{...BENNY,walk:1,look:1});phone911(240,620,t);capShade()},
  ask:(lt,p,t,d,seg)=>{stove(t);pan(540,890,t,1);toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.08,0.2);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],spread:[1.0,1.06],water:[1.0,1.04],mistake:[1.0,1.05],steam:[1.0,1.04],fireball:[1.0,1.12],heart:[1.0,1.05],burner:[1.0,1.05],lid:[1.0,1.05],sheet:[1.0,1.04],flour:[1.0,1.05],cool:[1.0,1.04],out:[1.0,1.05],ask:[1.05,1.0]};
