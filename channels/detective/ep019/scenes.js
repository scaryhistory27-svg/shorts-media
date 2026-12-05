// IT'S HAPPENING TO YOU #16 — bee swarm chase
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



function capShade(){const g=ctx.createLinearGradient(0,1380,0,1900);g.addColorStop(0,'rgba(10,14,8,0)');g.addColorStop(1,'rgba(10,14,8,0.75)');ctx.fillStyle=g;ctx.fillRect(-200,1380,W+400,700)}
function field(t,pond=0){const g=ctx.createLinearGradient(0,0,0,1000);g.addColorStop(0,'#7ab8e8');g.addColorStop(1,'#d8eef8');ctx.fillStyle=g;ctx.fillRect(-200,-200,W+400,H+400);layer(3,()=>{for(let i=0;i<9;i++){ctx.fillStyle='#2a5a2a';ctx.beginPath();ctx.arc(-40+i*140,900,110,Math.PI,0);ctx.fill()}},1.5);ctx.fillStyle='#4a8a3a';ctx.fillRect(-200,900,W+400,H);ctx.fillStyle='#b89a6a';ctx.beginPath();ctx.moveTo(400,1900);ctx.lineTo(500,900);ctx.lineTo(580,900);ctx.lineTo(760,1900);ctx.fill();if(pond){ctx.fillStyle='#2a6aa0';ctx.beginPath();ctx.ellipse(220,1100,200,60,0,0,7);ctx.fill()}capShade()}
function swarm(x,y,r,t,n=90){for(let i=0;i<n;i++){const a=i*2.4+t*(2+i%3),rr2=r*(0.3+((i*37)%70)/100);const bx=x+Math.cos(a)*rr2+Math.sin(t*7+i)*8,by=y+Math.sin(a*1.3)*rr2*0.6;ell(bx,by,7,5,'#2a1e10');ell(bx+2,by,4,3,'#ffc53d');ctx.fillStyle='rgba(255,255,255,0.6)';ctx.beginPath();ctx.ellipse(bx,by-5,4,2,Math.sin(t*40+i),0,7);ctx.fill()}}
function bigX(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#ff3a3a';ctx.lineWidth=26*s;ctx.lineCap='round';const k=0.9+0.1*Math.sin(t*6);ctx.scale(k,k);ctx.beginPath();ctx.moveTo(-90,-90);ctx.lineTo(90,90);ctx.moveTo(90,-90);ctx.lineTo(-90,90);ctx.stroke();ctx.restore()}
function carS(x,y,s,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);box3(-220,-90,440,130,60,'#3a6aa8',{dx:-0.2,dy:-0.3});box3(-150,-190,300,100,40,'#2a5a90',{dx:-0.2,dy:-0.3});ctx.fillStyle='rgba(170,210,240,0.7)';ctx.fillRect(-130,-178,120,80);ctx.fillRect(10,-178,120,80);ell(-140,40,40,40,'#111');ell(140,40,40,40,'#111');ctx.restore()}
const SCN={
  hook:(lt,p,t,d,seg)=>{dolly(t,40,0);field(t);toon(540,1260,1.1,t,{...BENNY,walk:1.6,brow:'sad',eyes:'wide'});swarm(lerp(300,440,clamp(lt/3,0,1)),860,220,t);meter('STINGS','RISING',t,'#ff5a5a');timerBox('2:14 PM');grade(0.06,0.25);endCard(seg,t)},
  log:(lt,p,t)=>{field(t);box3(380,1100,320,80,60,'#6a4a2a',{dx:-0.3,dy:-0.4});const k=clamp(lt/2,0,1);swarm(540,lerp(1080,820,k),lerp(30,240,k),t,Math.round(lerp(10,110,k)));toon(860,1260,1.0,t,{...BENNY,look:-0.6,brow:'sad',eyes:'wide'});meter('BEES','ANGRY',t,'#ff5a5a')},
  face:(lt,p,t)=>{labBg(t);toon(540,1320,1.3,t,{...BENNY,look:0,brow:'sad',eyes:'wide'});swarm(540,880,160,t,60);for(let i=0;i<5;i++){const f=(t*0.8+i/5)%1;ell(560+f*100,960-f*80,10+f*20,8+f*14,`rgba(200,230,255,${0.6*(1-f)})`)}meter('TARGET','HEAD + BREATH',t,'#ff5a5a')},
  mistake:(lt,p,t)=>{field(t);toon(540,1260,1.1,t,{...BENNY,brow:'angry',armR:-1.2+Math.sin(t*14)*0.8,armL:-1.2-Math.sin(t*14)*0.8});swarm(540,900,200,t,120);if(lt>1.2)bigX(540,620,1,t);meter('SWAT?','NO ✗',t,'#ff5a5a')},
  swat:(lt,p,t)=>{field(t);toon(540,1260,1.1,t,{...BENNY,brow:'sad',eyes:'wide',armR:-1.6});swarm(540,920,lerp(200,130,clamp(lt/2,0,1)),t,160);meter('SWARM','DENSER',t,'#ff5a5a')},
  run:(lt,p,t)=>{field(t);const k=clamp(lt/2.5,0,1);toon(lerp(300,800,k),1260,1.0,t,{...BENNY,walk:2.4,brow:'angry'});swarm(lerp(100,560,k),880,200,t,90);ctx.strokeStyle='#aaff78';ctx.lineWidth=8;ctx.setLineDash([16,12]);ctx.beginPath();ctx.moveTo(300,1300);ctx.lineTo(1000,1300);ctx.stroke();ctx.setLineDash([]);meter('ROUTE','STRAIGHT ✓',t,'#aaff78')},
  shirt:(lt,p,t)=>{labBg(t);toon(540,1320,1.3,t,{...BENNY,look:0,brow:'angry',armR:-2.2,armL:-2.2});ctx.fillStyle=BENNY.coat;const k=clamp(lt/1,0,1);rr(440,870+(1-k)*120,200,110,40);ctx.fill();meter('FACE','COVERED ✓',t,'#aaff78')},
  pond:(lt,p,t)=>{field(t,1);toon(760,1260,1.0,t,{...BENNY,walk:2,brow:'angry'});swarm(520,860,200,t,90);if(lt>1)bigX(220,1000,0.8,t);ctx.fillStyle='#ff5a5a';ctx.font='900 40px Inter';ctx.textAlign='center';if(lt>1)ctx.fillText('THEY WAIT',220,880);meter('JUMP IN?','NO ✗',t,'#ff5a5a')},
  heart:(lt,p,t)=>{labBg(t);xray(540,1080,1.0,t,{});const b=Math.abs(Math.sin(t*8));glow(560,730,120,'rgba(255,60,60,A)',0.6+0.3*b);ell(560,730,40+b*8,44+b*8,'#ff4a4a');meter('HEART','170 BPM',t,'#ff5a5a');heartbeat(t,0.5)},
  car:(lt,p,t)=>{field(t);carS(700,1160,1.1,{});const k=clamp(lt/2,0,1);toon(lerp(300,640,k),1260,1.0,t,{...BENNY,walk:k<1?2:0,brow:'angry'});swarm(lerp(100,400,k),900,180,t,70);meter('SHELTER','CAR ✓',t,'#aaff78');timerBox('2:17 PM')},
  few:(lt,p,t)=>{ctx.fillStyle='#1a1e24';ctx.fillRect(-200,-200,W+400,H+400);ctx.fillStyle='rgba(170,210,240,0.35)';ctx.fillRect(100,400,880,420);swarm(540,560,300,t,40);toon(540,1300,1.2,t,{...BENNY,look:0.4,brow:'raised'});swarm(820,960,60,t,4);meter('INSIDE','A FEW BEES',t,Y)},
  sting:(lt,p,t)=>{labBg(t);ctx.fillStyle='#f0c29a';rr(240,700,600,260,120);ctx.fill();ctx.fillStyle='#2a1e10';ctx.fillRect(520,760,8,50);ctx.fillStyle='#c8ccd4';const k=clamp(lt/1.5,0,1);ctx.save();ctx.translate(lerp(700,480,k),780);ctx.rotate(-0.3);rr(0,-40,220,80,12);ctx.fill();ctx.restore();meter('STINGER','SCRAPE ✓',t,'#aaff78')},
  doctor:(lt,p,t)=>{labBg(t);ctx.fillStyle='#fff';rr(380,620,320,240,30);ctx.fill();ctx.fillStyle='#ff3a3a';ctx.fillRect(510,660,60,160);ctx.fillRect(460,710,160,60);meter('ALLERGY?','GET HELP',t,'#ff5a5a')},
  ask:(lt,p,t,d,seg)=>{field(t,1);toon(540,1260,1.15,t,{...BENNY,look:0,talk:talkNow(seg,t),brow:'raised'});grade(0.04,0.25);endCard(seg,t)},
};
const CAM={hook:[1.08,1.0],log:[1.0,1.06],face:[1.0,1.05],mistake:[1.0,1.05],swat:[1.0,1.06],run:[1.0,1.04],shirt:[1.0,1.05],pond:[1.0,1.05],heart:[1.0,1.06],car:[1.0,1.05],few:[1.0,1.05],sting:[1.0,1.05],doctor:[1.0,1.05],ask:[1.05,1.0]};
