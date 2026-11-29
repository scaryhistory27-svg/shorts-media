// IT'S HAPPENING TO YOU #04 — falling through the ice (format v3)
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


function lakeTop(t,o={}){layer(4,()=>{const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,'#3a5a84');g.addColorStop(1,'#c8d8e8');ctx.fillStyle=g;ctx.fillRect(-300,-300,W+600,H+600);for(let i=0;i<9;i++){const x=-100+i*150;ctx.fillStyle='#1a2a24';ctx.beginPath();ctx.moveTo(x,700-((i*37)%120));ctx.lineTo(x-60,820);ctx.lineTo(x+60,820);ctx.fill()}},1);
  layer(1.6,()=>{const g=ctx.createLinearGradient(0,820,0,H);g.addColorStop(0,'#cfe4f2');g.addColorStop(1,'#9ab8d0');ctx.fillStyle=g;ctx.fillRect(-300,820,W+600,H);ctx.strokeStyle='rgba(255,255,255,0.5)';ctx.lineWidth=3;for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(-100+i*170,900+i*40);ctx.lineTo(80+i*170,960+i*30);ctx.stroke()}
    if(o.crack){ctx.strokeStyle='#2a3a4a';ctx.lineWidth=4;for(let i=0;i<8;i++){const a=i*0.8;ctx.beginPath();ctx.moveTo(540,1120);ctx.lineTo(540+Math.cos(a)*200*o.crack,1120+Math.sin(a)*90*o.crack);ctx.stroke()}}
    if(o.hole){ctx.fillStyle='#0a1a2a';ctx.beginPath();ctx.ellipse(540,1120,220,80,0,0,7);ctx.fill();ctx.strokeStyle='#e8f4fc';ctx.lineWidth=10;ctx.stroke()}})}
// split view: above/below the ice; o.body: 'up' (head out), 'flat' (kicking horizontal), 'roll'
function split(t,o={}){const iy=o.iy??760;const g=ctx.createLinearGradient(0,0,0,iy);g.addColorStop(0,'#2a3a5a');g.addColorStop(1,'#6a88a8');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,iy+200);
  const w=ctx.createLinearGradient(0,iy,0,H);w.addColorStop(0,'#1a4a6a');w.addColorStop(1,'#04121e');ctx.fillStyle=w;ctx.fillRect(-200,iy,W+400,H);for(let i=0;i<14;i++){const y=iy+((t*50+i*90)%900);ell(200+i*60,y,6,6,'rgba(200,240,255,0.35)')}
  ctx.fillStyle='#dff0fa';ctx.fillRect(-200,iy-24,340+200,48);ctx.fillRect(740,iy-24,560,48);ctx.strokeStyle='#ffffff';ctx.lineWidth=4;ctx.strokeRect(-200,iy-24,540,48);
  const k=o.k||0;
  if(o.body==='up'){const bob=Math.sin(t*3)*10;ctx.save();ctx.beginPath();ctx.rect(-200,-200,W+400,H+400);ctx.clip();toon(540,iy+300+bob,1.1,t,{...BENNY,look:0,brow:'sad',eyes:'wide',armR:o.cover?-2.2:-1.0});ctx.restore();ctx.fillStyle='rgba(20,80,120,0.45)';ctx.fillRect(-200,iy+20,W+400,H)}
  if(o.body==='flat'){ctx.save();ctx.translate(lerp(560,660,k),iy+60);ctx.rotate(-1.35);const kk=Math.sin(t*10)*0.4;toon(0,0,1.0,t,{...BENNY,look:0,brow:'sad',walk:1.4});ctx.restore();ctx.fillStyle='rgba(20,80,120,0.35)';ctx.fillRect(-200,iy+24,W+400,H)}
  if(o.body==='roll'){const x=lerp(560,880,k);ctx.save();ctx.translate(x,iy-60);ctx.rotate(k*Math.PI*4);sph(0,0,60,BENNY.coat);ell(26,-10,22,22,BENNY.skin);ctx.restore()}}
const SCN={
  hook:(lt,p,t,d,seg)=>{split(t,{body:'up'});meter('WATER','1°C',t,CY);timerBox('0:00');grade(0.02,0.4);endCard(seg,t)},
  crack:(lt,p,t)=>{dolly(t,30,0);lakeTop(t,{crack:clamp((lt-0.6)/0.4,0,1),hole:lt>1.6});layer(1,()=>{if(lt<1.6){const k=ease(clamp(lt/1,0,1));toon(lerp(300,540,k),1130,1.0,t,{...BENNY,walk:k<1?1:0,look:0.3})}else{ctx.save();ctx.beginPath();ctx.rect(-200,-200,W+400,1120+200);ctx.clip();toon(540,1290,1.0,t,{...BENNY,look:0,brow:'sad',eyes:'wide',armR:-2.4});ctx.restore()}});grade(0.02,0.35)},
  shock:(lt,p,t,d,seg)=>{const two=nth(seg)===1;if(!two){labBg(t);xray(540,1080,1.0,t,{});const b=Math.abs(Math.sin(t*9));glow(560,730,130,'rgba(255,60,60,A)',0.6+0.3*b);ell(560,730,42+b*8,46+b*8,'#ff4a4a');ell(500,800,72,86,'rgba(150,220,255,0.45)');ell(620,800,72,86,'rgba(150,220,255,0.45)');meter('BREATHING','GASPING',t,'#ff5a5a');heartbeat(t,0.5)}
    else{split(t,{body:'up',cover:true});meter('MOUTH','COVERED ✓',t,'#aaff78')}},
  rule:(lt,p,t,d,seg)=>{const two=nth(seg)===1;labBg(t);const n=['1','10','1'],lab=['MINUTE','MINUTES','HOUR'];for(let i=0;i<3;i++){const x=200+i*340,on=two?i===0:true;ctx.save();ctx.globalAlpha=on?1:0.3;rr(x-130,520,260,300,30);ctx.fillStyle='rgba(8,16,30,0.85)';ctx.fill();ctx.strokeStyle=i===0?CY:i===1?Y:'#ff5a5a';ctx.lineWidth=6;ctx.stroke();ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='900 140px Inter';ctx.fillText(n[i],x,720);ctx.font='800 34px Inter';ctx.fillText(lab[i],x,790);ctx.restore()}
    if(two){const b=0.5+0.5*Math.sin(t*1.2);ell(540,1000,90+b*30,60+b*20,'rgba(150,220,255,0.4)');ctx.fillStyle='#fff';ctx.font='800 40px Inter';ctx.textAlign='center';ctx.fillText(b>0.5?'BREATHE IN…':'…BREATHE OUT',540,1015)}},
  ten:(lt,p,t)=>{split(t,{body:'up'});const k=clamp(lt/3,0,1);ctx.save();rr(160,560,760,40,20);ctx.fillStyle='rgba(255,255,255,0.2)';ctx.fill();rr(160,560,760*(1-k*0.3),40,20);ctx.fillStyle=Y;ctx.fill();ctx.fillStyle='#fff';ctx.font='800 34px Inter';ctx.textAlign='left';ctx.fillText('MUSCLE STRENGTH',160,540);ctx.restore();timerBox('2:00')},
  turn:(lt,p,t)=>{dolly(t,30,0);lakeTop(t,{hole:true});layer(1,()=>{ctx.strokeStyle='rgba(255,255,255,0.6)';ctx.setLineDash([20,16]);ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(100,1070);ctx.lineTo(400,1120);ctx.stroke();ctx.setLineDash([]);for(let i=0;i<5;i++)ell(120+i*60,1075+i*10,12,8,'rgba(40,60,80,0.5)');
    const k=ease(clamp(lt/1.2,0,1));ctx.save();ctx.translate(540,1110);ctx.rotate(lerp(0,Math.PI,k));ctx.strokeStyle=Y;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(160,0);ctx.stroke();ctx.beginPath();ctx.moveTo(130,-26);ctx.lineTo(166,0);ctx.lineTo(130,26);ctx.stroke();ctx.restore();ell(540,1080,36,36,BENNY.skin)});meter('DIRECTION','WAY YOU CAME',t,'#aaff78');grade(0.02,0.3)},
  kick:(lt,p,t)=>{split(t,{body:'flat',k:clamp(lt/3,0,1)*0.3});meter('BODY','HORIZONTAL',t,'#aaff78');timerBox('3:00')},
  roll:(lt,p,t)=>{split(t,{body:'roll',k:clamp(lt/2.4,0,1)});meter('DON\'T STAND','ROLL →',t,'#aaff78')},
  hour:(lt,p,t)=>{labBg(t);xray(540,1080,1.0,t,{});const k=clamp(lt/3,0,1);ctx.fillStyle=`rgba(120,190,255,${0.15+0.25*k})`;ctx.fillRect(-200,-200,W+400,H+400);meter('BODY TEMP',(37-k*2).toFixed(1)+'°C',t,CY);timerBox('1:00:00')},
  safe:(lt,p,t)=>{dolly(t,30,0);lakeTop(t,{hole:true});layer(1,()=>{const sh=Math.sin(t*30)*3;toon(220+sh,1290,1.1,t,{...BENNY,look:0.5,brow:'sad',walk:0});});meter('STATUS','ALIVE ✓',t,'#aaff78');grade(0.05,0.3)},
  ask:(lt,p,t,d,seg)=>{dolly(t,30,0);lakeTop(t,{});layer(1,()=>toon(540,1300,1.2,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'}));grade(0.02,0.3);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],crack:[1.0,1.06],shock:[1.0,1.06],rule:[1.0,1.04],ten:[1.0,1.06],turn:[1.0,1.05],kick:[1.0,1.06],roll:[1.0,1.05],hour:[1.0,1.06],safe:[1.0,1.05],ask:[1.05,1.0]};
