// IT'S HAPPENING TO YOU #10 — lost in the woods at sunset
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



function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(6,10,8,0)');g.addColorStop(1,'rgba(6,10,8,0.7)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function sky(t,dusk){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,dusk>0.5?'#0a1022':'#2a2a5a');g.addColorStop(1,dusk>0.5?'#1a2234':'#ff9a5a');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);if(dusk>0.5)stars(t,0.5)}
function pine(x,y,s,col){ctx.fillStyle='#1a120c';ctx.fillRect(x-8*s,y-40*s,16*s,40*s);ctx.fillStyle=col;for(let i=0;i<4;i++){const w=(90-i*18)*s,yy=y-40*s-i*70*s;ctx.beginPath();ctx.moveTo(x-w,yy);ctx.lineTo(x,yy-120*s);ctx.lineTo(x+w,yy);ctx.fill()}}
function forest(t,dusk=1,ground='#121a14'){sky(t,dusk);layer(4,()=>{for(let i=0;i<12;i++)pine(-60+i*110,1000,1.1,dusk>0.5?'#0c1a14':'#1a3a24')});layer(2.2,()=>{for(let i=0;i<8;i++)pine(-40+i*170+(i%2)*40,1120,1.6,dusk>0.5?'#0e2218':'#1e4a2c')});ctx.fillStyle=ground;ctx.fillRect(-200,1100,W+400,H);fog(t,900,1200,'160,180,200',0.05);capShade()}
function front(t){layer(1.2,()=>{pine(-30,1500,2.6,'#08120c');pine(1110,1520,2.6,'#08120c')})}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k,k);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}
function flashlight(x,y,t,a){ctx.save();ctx.globalCompositeOperation='screen';const g=ctx.createRadialGradient(x,y,10,x,y,520);g.addColorStop(0,`rgba(255,250,210,${0.8*a})`);g.addColorStop(1,'rgba(255,250,210,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,520,Math.PI*0.85+Math.sin(t)*0.05,Math.PI*1.15+Math.sin(t)*0.05);ctx.fill();ctx.restore();ell(x,y,14,14,'#fffbe0')}
const SCN={
  hook:(lt,p,t,d,seg)=>{dolly(t,40,0);forest(t,clamp(lt/3,0,1)*0.6);toon(540,1260,1.15,t,{...BENNY,look:Math.sin(t*1.3)*0.8,brow:'sad',eyes:'wide'});front(t);meter('LIGHT','FADING',t,'#ff9a5a');timerBox('4:51 PM');grade(0.08,0.3);endCard(seg,t)},
  trail:(lt,p,t)=>{forest(t,0.4);const k=clamp(lt/3,0,1);toon(lerp(300,700,k),1250,1.0,t,{...BENNY,walk:1,look:Math.sin(t*2)*0.9,brow:'sad'});front(t);meter('TRAIL','LOST ✗',t,'#ff5a5a')},
  cold:(lt,p,t)=>{forest(t,0.8);toon(540,1260,1.15,t,{...BENNY,look:0,brow:'sad',armR:-1.4});phone(650,900,0.32,0.15,()=>{ctx.fillStyle='#0a0e18';ctx.fillRect(-172,-362,344,724);ctx.fillStyle='#ff4a4a';ctx.font='900 120px Inter';ctx.textAlign='center';ctx.fillText('8%',0,40)});front(t);meter('TEMP','34°F',t,CY);timerBox('5:10 PM')},
  mistake:(lt,p,t)=>{forest(t,0.9);const k=clamp(lt/3,0,1);toon(lerp(200,820,k),1250,0.9,t,{...BENNY,walk:1.2,look:0.5,brow:'angry'});front(t);if(lt>2)bigX(540,700,1,t);meter('PLAN','KEEP WALKING?',t,'#ff5a5a')},
  circles:(lt,p,t)=>{ctx.fillStyle='#071222';ctx.fillRect(-200,-200,W+400,H+400);for(let i=0;i<40;i++){const a=i*0.7,r=200+Math.sin(i*0.5)*40;ell(540+Math.cos(a)*r,820+Math.sin(a)*r*0.8,6,10,`rgba(255,210,58,${i/40})`)}const a=t*1.4;toon(540+Math.cos(a)*220,860+Math.sin(a)*170,0.5,t,{...BENNY,walk:1.2,dir:Math.cos(a+1.57)>0?1:-1});ctx.fillStyle=CY;ctx.font='800 36px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('STUDY: CURRENT BIOLOGY 2009',540,1180)},
  stop:(lt,p,t)=>{forest(t,0.9);toon(540,1260,1.15,t,{...BENNY,look:0,brow:'raised'});['STOP','THINK','OBSERVE','PLAN'].forEach((s,i)=>{if(lt>i*0.35){ctx.fillStyle=[Y,CY,'#aaff78',PINK][i];ctx.font='900 54px Inter';ctx.textAlign='left';ctx.fillText(s[0],90,480+i*90);ctx.fillStyle='#fff';ctx.fillText(s.slice(1),130,480+i*90)}});front(t)},
  stay:(lt,p,t)=>{ctx.fillStyle='#0a1210';ctx.fillRect(-200,-200,W+400,H+400);ctx.strokeStyle='rgba(95,212,255,0.25)';for(let i=1;i<5;i++){ctx.lineWidth=4;ctx.beginPath();ctx.arc(540,800,i*90+((t*40)%90),0,7);ctx.stroke()}ell(540,800,22,22,'#ff5a5a');glow(540,800,90,'rgba(255,90,90,A)',0.5);ctx.fillStyle='#fff';ctx.font='800 34px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText('LAST SEEN',540,740);meter('SEARCH','STARTS HERE',t,'#aaff78')},
  text:(lt,p,t)=>{forest(t,1);toon(540,1260,1.1,t,{...BENNY,look:0.2,armR:-1.4});phone(650,880,0.32,0.15,()=>{ctx.fillStyle='#0a0e18';ctx.fillRect(-172,-362,344,724);ctx.fillStyle='#2a6aff';rr(-140,-80,280,140,30);ctx.fill();ctx.fillStyle='#fff';ctx.font='800 40px Inter';ctx.textAlign='center';ctx.fillText('LOST. HERE.',0,5);if(lt>1.4){ctx.fillStyle='#7aff9a';ctx.font='800 34px Inter';ctx.fillText('Delivered ✓',0,110)}});front(t);meter('SIGNAL','1 BAR',t,Y)},
  ground:(lt,p,t)=>{forest(t,1,'#0e140e');ctx.fillStyle='#5a3a1e';for(let i=0;i<30;i++){ctx.save();ctx.translate(380+(i*37)%320,1160+(i*13)%40);ctx.rotate(i);ctx.beginPath();ctx.ellipse(0,0,24,10,0,0,7);ctx.fill();ctx.restore()}ctx.save();ctx.translate(540,1170);toon(0,0,0.95,t,{...BENNY,look:0,brow:'sad'});ctx.restore();front(t);meter('GROUND','INSULATED ✓',t,'#aaff78');timerBox('8:40 PM')},
  heart:(lt,p,t)=>{forest(t,1);toon(540,1260,1.15,t,{...BENNY,look:Math.sin(t*4)>0?0.9:-0.9,brow:'sad',eyes:'wide'});const b=Math.abs(Math.sin(t*8));glow(560,1080,100,'rgba(255,60,60,A)',0.4+0.3*b);if(Math.floor(lt*2)%3===1){ell(180,980,8,8,'rgba(255,230,150,0.9)');ell(204,980,8,8,'rgba(255,230,150,0.9)')}front(t);meter('HEART','140 BPM',t,'#ff5a5a');heartbeat(t,0.45)},
  whistle:(lt,p,t)=>{forest(t,1);toon(540,1260,1.15,t,{...BENNY,look:0,armR:-2.2,brow:'angry'});const n=Math.min(3,Math.floor(lt/0.6)+1);for(let i=0;i<n;i++){ctx.strokeStyle=`rgba(255,210,58,${0.8-i*0.2})`;ctx.lineWidth=6;ctx.beginPath();ctx.arc(600,880,80+i*60+((t*80)%60),-0.9,0.3);ctx.stroke()}ctx.fillStyle=Y;ctx.font='900 90px Inter';ctx.textAlign='center';ctx.fillText('• '.repeat(n).trim(),540,560);front(t);meter('SIGNAL','3 BLASTS',t,Y)},
  found:(lt,p,t)=>{forest(t,1);toon(420,1260,1.05,t,{...BENNY,look:0.8,brow:'raised'});flashlight(lerp(1150,880,clamp(lt/2,0,1)),980,t,clamp(lt/1,0,1));front(t);meter('RESCUE','FOUND ✓',t,'#aaff78');timerBox('2:04 AM')},
  ask:(lt,p,t,d,seg)=>{forest(t,1);flashlight(900,960,t,0.6);toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});front(t);grade(0.04,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],trail:[1.0,1.05],cold:[1.0,1.05],mistake:[1.0,1.05],circles:[1.0,1.04],stop:[1.0,1.05],stay:[1.0,1.05],text:[1.0,1.05],ground:[1.0,1.05],heart:[1.0,1.06],whistle:[1.0,1.05],found:[1.0,1.05],ask:[1.05,1.0]};
