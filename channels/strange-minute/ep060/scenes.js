// Strange Minute #28: solar flare / Carrington
// Strange Minute #15: What if you drank only energy drinks for a week? (helpers from ep012-014)
// Caption band y≈1250–1470 stays free of key objects.
const SM={sky1:'#0e2a4a',sky2:'#1d4f7a',gold:'#ffd57a',cyan:'#5fd4ff',sea:'#0f5d86',sea2:'#0a3d5c',sand:'#e8c88f'};
function label(x,y,txt,col=SM.cyan,size=44){ctx.save();ctx.font=`800 ${size}px Inter`;ctx.textAlign='center';ctx.textBaseline='middle';
  const w=ctx.measureText(txt).width+50;rr(x-w/2,y-size*0.85,w,size*1.7,size*0.85);ctx.fillStyle='rgba(5,20,40,0.75)';ctx.fill();
  ctx.lineWidth=3;ctx.strokeStyle=col;ctx.stroke();ctx.fillStyle=col;ctx.fillText(txt,x,y);ctx.restore()}
function bigMoon(x,y,r,a=1){ctx.save();ctx.globalAlpha=a;glow(x,y,r*2.6,'rgba(255,235,180,A)',0.35);
  const g=ctx.createRadialGradient(x-r*0.35,y-r*0.35,r*0.1,x,y,r);g.addColorStop(0,'#fff6d8');g.addColorStop(0.7,'#e9d79c');g.addColorStop(1,'#bfa86a');ell(x,y,r,r,g);
  for(const [dx,dy,rr2] of[[-.35,-.2,.17],[.33,.25,.12],[.1,-.48,.09],[-.15,.4,.13],[.45,-.15,.07]])ell(x+dx*r,y+dy*r,rr2*r,rr2*r,'rgba(160,135,80,0.55)');ctx.restore()}
function skyline(t,lit=1,yb=1250){const r=rnd(4);let x=-40;while(x<W+40){const w=90+r()*110,h=180+r()*420;ctx.fillStyle='#0a1626';ctx.fillRect(x,yb-h,w,h+700);
  for(let yy=yb-h+30;yy<yb-20;yy+=46)for(let xx=x+16;xx<x+w-24;xx+=34)if(r()<0.45){const f=Math.sin(t*0.7+xx*0.3+yy)>0.97?0.3:1;ctx.fillStyle=`rgba(255,213,122,${0.75*lit*f})`;ctx.fillRect(xx,yy,16,22)}x+=w+6}}
function earth(x,y,r,t,tilt=0.41){ctx.save();ctx.translate(x,y);glow(0,0,r*1.7,'rgba(95,212,255,A)',0.25);ctx.rotate(tilt);
  ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.save();ctx.clip();ctx.fillStyle='#1c6fb0';ctx.fillRect(-r,-r,2*r,2*r);
  const off=(t*0.18*r)%(r*4);for(const k of[-1,0,1])for(const [cx,cy,rx,ry] of[[-0.3,-0.3,0.35,0.25],[0.5,0.1,0.28,0.4],[1.2,-0.4,0.3,0.2],[1.6,0.35,0.35,0.22]]){
    ell(cx*r*2+off-r*4*k-r*1.5,cy*r,rx*r,ry*r,'#3e9a5a')}
  ell(0,-r*0.92,r*0.55,r*0.16,'#eef6ff');ell(0,r*0.92,r*0.55,r*0.16,'#eef6ff');
  const sh=ctx.createLinearGradient(-r,0,r,0);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(0.55,'rgba(0,0,0,0.1)');sh.addColorStop(1,'rgba(0,10,30,0.75)');ctx.fillStyle=sh;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,0.8)';ctx.lineWidth=5;ctx.setLineDash([16,12]);ctx.beginPath();ctx.moveTo(0,-r*1.35);ctx.lineTo(0,r*1.35);ctx.stroke();ctx.setLineDash([]);ctx.restore()}
function turtle(x,y,s,t,ph=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const k=Math.sin(t*7+ph);
  ctx.fillStyle='#2e5f3a';for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]]){ctx.save();ctx.translate(a*22,b*16);ctx.rotate(a*b*(0.5+0.4*k*a));ell(a*10,0,16,7,'#3f7d4c');ctx.restore()}
  ell(36,0,13,11,'#4c8f5a');ell(41,-4,2.5,2.5,'#111');ell(0,0,30,24,'#2b5233');ell(0,0,22,17,'#3b6e45');ctx.restore()}

function nth(seg){let n=0;for(const x of TL.segs){if(x===seg)return n;if(x.scene===seg.scene)n++}return n}
function ground(t,col='#0b2238'){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-100,1180);ctx.quadraticCurveTo(540,1130,W+100,1180);ctx.lineTo(W+100,H+100);ctx.lineTo(-100,H+100);ctx.fill()}
function streaks(t,k,col='255,255,255',y0=200,y1=1150){const r=rnd(5);for(let i=0;i<60*k;i++){const y=y0+r()*(y1-y0),L=80+r()*260,x=((r()*W*2+t*(900+r()*900)*k)%(W+L*2))-L;ctx.strokeStyle=`rgba(${col},${0.15+0.35*r()})`;ctx.lineWidth=2+r()*4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+L,y);ctx.stroke()}}
function bar(x,y,w,h,v,col,txt){rr(x,y,w,h,h/2);ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fill();rr(x,y,Math.max(h,w*v),h,h/2);ctx.fillStyle=col;ctx.fill();ctx.font='800 34px Inter';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(txt,x,y-16)}
function mug(x,y,s,t,tilt=0){ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(s,s);ctx.lineWidth=5;ctx.strokeStyle='#10243a';rr(-40,-80,80,80,10);ctx.fillStyle='#ff8a3d';ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(44,-40,18,-1.4,1.4);ctx.stroke();
  for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(255,255,255,${0.4})`;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-20+i*20,-90);ctx.quadraticCurveTo(-30+i*20+Math.sin(t*3+i)*10,-120,-20+i*20,-150);ctx.stroke()}ctx.restore()}

const DAY1='#2f8fd8',DAY2='#a6dcff';
function daySky(t,dark=0){const g=ctx.createLinearGradient(0,0,0,1200);g.addColorStop(0,DAY1);g.addColorStop(1,DAY2);ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,1400);
  if(dark>0){ctx.fillStyle=`rgba(4,10,24,${dark})`;ctx.fillRect(-100,-100,W+200,1400);if(dark>0.6)stars(t,(dark-0.6)/0.4)}}
function bigSun(x,y,r,t,a=1){if(a<=0)return;ctx.save();ctx.globalAlpha=a;glow(x,y,r*3,'rgba(255,210,90,A)',0.45);ctx.translate(x,y);ctx.rotate(t*0.25);
  ctx.strokeStyle='rgba(255,213,122,0.8)';ctx.lineCap='round';ctx.lineWidth=r*0.09;for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);const k=1.25+0.08*Math.sin(t*4+i);ctx.beginPath();ctx.moveTo(0,r*1.12);ctx.lineTo(0,r*k+r*0.15);ctx.stroke()}
  const g=ctx.createRadialGradient(-r*0.3,-r*0.3,r*0.1,0,0,r);g.addColorStop(0,'#fff7d0');g.addColorStop(0.6,'#ffd04a');g.addColorStop(1,'#ff9a2a');ell(0,0,r,r,g);ctx.restore()}
function deadSun(x,y,r){ell(x,y,r,r,'#141820');ctx.strokeStyle='rgba(95,212,255,0.35)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke()}
function grassField(t,dark=0){ctx.fillStyle=dark>0.5?'#0b2a1c':'#3aa05a';ctx.beginPath();ctx.moveTo(-100,1180);ctx.quadraticCurveTo(540,1120,W+100,1180);ctx.lineTo(W+100,H+100);ctx.lineTo(-100,H+100);ctx.fill();
  if(dark>0&&dark<=0.5){ctx.fillStyle=`rgba(4,10,24,${dark})`;ctx.fillRect(-100,1100,W+200,900)}
  for(let i=0;i<40;i++){const x=i*28+10,s=Math.sin(t*2+i)*6;ctx.strokeStyle=dark>0.5?'#0f3a26':'#2e8a48';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,1190);ctx.quadraticCurveTo(x+s,1165,x+s*1.6,1145);ctx.stroke()}}
function spaceBg(t){ctx.fillStyle='#050b18';ctx.fillRect(-100,-100,W+200,H+200);stars(t,1)}
function photons(x0,y0,x1,y1,t,k=1,col='255,213,122'){for(let i=0;i<14;i++){const f=((t*0.35+i/14)%1);const x=x0+(x1-x0)*f,y=y0+(y1-y0)*f+Math.sin(f*20+i)*10;glow(x,y,26,`rgba(${col},A)`,0.8*k);ell(x,y,7,7,`rgba(${col},${k})`)}}
function timer(x,y,txt,col=SM.gold){ctx.save();ctx.font='800 64px "JetBrains Mono"';ctx.textAlign='center';ctx.textBaseline='middle';const w=ctx.measureText(txt).width+60;rr(x-w/2,y-55,w,110,30);ctx.fillStyle='rgba(5,20,40,0.8)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();ctx.fillStyle=col;ctx.fillText(txt,x,y+3);ctx.restore()}
function mmss(sec){sec=Math.max(0,Math.floor(sec));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
function bird(x,y,s,t,still){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const f=still?0:Math.sin(t*14)*0.6;ctx.fillStyle='#9fc3e6';ell(0,0,22,14,'#9fc3e6');ell(18,-10,10,10,'#9fc3e6');ctx.beginPath();ctx.moveTo(26,-10);ctx.lineTo(38,-6);ctx.lineTo(26,-4);ctx.fill();
  ctx.save();ctx.rotate(-0.3-f);ctx.beginPath();ctx.ellipse(-6,-8,20,7,-0.4,0,7);ctx.fill();ctx.restore();ctx.restore()}
function plant(x,y,s,t,close=0){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#2e7d45';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(Math.sin(t)*6,-80,0,-160);ctx.stroke();
  for(const [yy,k] of[[-60,-1],[-100,1],[-140,-1]]){ctx.save();ctx.translate(0,yy);ctx.rotate(k*(1.1-0.9*close)+Math.sin(t*2+yy)*0.05);ctx.fillStyle='#45b35f';ctx.beginPath();ctx.ellipse(k*30,0,34,13,0,0,7);ctx.fill();ctx.restore()}ctx.restore()}
function smEnd(seg,t){const lw=seg.words[seg.words.length-1].s;if(TL.segs.indexOf(seg)===TL.segs.length-1&&t>lw+0.9){const a=ease((t-lw-0.9)/0.5);ctx.fillStyle=`rgba(3,10,22,${0.82*a})`;ctx.fillRect(0,0,W,H);ctx.globalAlpha=a;ctx.textAlign='center';
   ctx.font='900 110px Inter';{const _w=ctx.measureText(TL.endTitle).width;if(_w>960)ctx.font='900 '+Math.floor(110*960/_w)+'px Inter'}ctx.fillStyle=SM.gold;ctx.shadowColor=SM.gold;ctx.shadowBlur=40;ctx.fillText(TL.endTitle,540,900);ctx.shadowBlur=0;ctx.font='700 40px Inter';ctx.fillStyle='#fff';ctx.fillText(TL.endSub,540,990);ctx.globalAlpha=1}}
function jupiter(x,y,r,t,o={}){ctx.save();glow(x,y,r*1.6,'rgba(255,200,140,A)',0.25);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();const cols=['#e9d2b0','#c99a6a','#f2e2c6','#b8784a','#e6c9a0','#a86a42','#f0dcc0','#c48a5a'];
  for(let i=0;i<16;i++){const yy=y-r+i*(2*r/16);ctx.fillStyle=cols[i%cols.length];ctx.beginPath();ctx.moveTo(x-r,yy);for(let xx=-r;xx<=r;xx+=20)ctx.lineTo(x+xx,yy+6*Math.sin((xx+t*40*(i%2?1:-1))*0.02+i));ctx.lineTo(x+r,yy+2*r/16+8);ctx.lineTo(x-r,yy+2*r/16+8);ctx.fill()}
  ctx.fillStyle='#c0503a';ctx.beginPath();ctx.ellipse(x+r*0.3,y+r*0.35,r*0.22,r*0.12,0,0,7);ctx.fill();ctx.strokeStyle='rgba(255,240,220,0.5)';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(x+r*0.3,y+r*0.35,r*0.15,r*0.07,t,0,5);ctx.stroke();
  const sh=ctx.createLinearGradient(x-r,0,x+r,0);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(0.7,'rgba(0,0,0,0.15)');sh.addColorStop(1,'rgba(0,0,20,0.6)');ctx.fillStyle=sh;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore()}
function probe(x,y,s,t,heat){ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(heat>0){for(let i=0;i<10;i++){const f=(t*3+i/10)%1;ctx.globalAlpha=heat*(1-f);ell(0,-60-f*260,40+f*60,30+f*40,i%2?'#ffb347':'#ff6a3d')}ctx.globalAlpha=1;glow(0,-40,200,'rgba(255,140,60,A)',0.8*heat)}
  ctx.fillStyle='#8a5a3a';ctx.beginPath();ctx.moveTo(-90,-20);ctx.quadraticCurveTo(0,-110,90,-20);ctx.closePath();ctx.fill();ctx.strokeStyle='#10243a';ctx.lineWidth=5;ctx.stroke();ctx.fillStyle='#c9d2dc';rr(-60,-20,120,70,14);ctx.fill();ctx.stroke();ell(0,15,14,14,Math.sin(t*6)>0?'#5fd4ff':'#1b4a6b');ctx.restore()}
function cloudLayer(t,y,col,sp,a=1){ctx.globalAlpha=a;for(let i=0;i<7;i++){const x=((i*220+t*sp)%(W+400))-200;ell(x,y+Math.sin(i)*30,170,60,col);ell(x+90,y-25,110,50,col)}ctx.globalAlpha=1}

function rock(x,y,r,t,col='#8a7a6a',seed=1){ctx.save();ctx.translate(x,y);ctx.rotate(t*0.2*seed);const rr2=rnd(seed);ctx.beginPath();for(let i=0;i<14;i++){const a=i/14*Math.PI*2,R=r*(0.82+rr2()*0.3);i?ctx.lineTo(Math.cos(a)*R,Math.sin(a)*R):ctx.moveTo(Math.cos(a)*R,Math.sin(a)*R)}ctx.closePath();
  const g=ctx.createRadialGradient(-r*0.3,-r*0.3,r*0.1,0,0,r);g.addColorStop(0,'#d8c8b0');g.addColorStop(1,col);ctx.fillStyle=g;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle='#10243a';ctx.stroke();
  for(let i=0;i<5;i++)ell((rr2()-0.5)*r,(rr2()-0.5)*r,r*0.12,r*0.09,'rgba(60,50,40,0.45)');ctx.restore()}
function pair(t,cx,cy,s,ang){rock(cx,cy,180*s,t,'#7a6a5a',2);const a=ang??t*0.9;rock(cx+Math.cos(a)*330*s,cy+Math.sin(a)*120*s,55*s,t,'#8a7a6a',5);
  ctx.strokeStyle='rgba(95,212,255,0.5)';ctx.setLineDash([12,10]);ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(cx,cy,330*s,120*s,0,0,7);ctx.stroke();ctx.setLineDash([])}
function vend(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineWidth=5;ctx.strokeStyle='#10243a';rr(-70,-160,140,320,14);ctx.fillStyle='#ff5fa2';ctx.fill();ctx.stroke();ctx.fillStyle='#bfe9ff';rr(-50,-130,70,200,8);ctx.fill();ctx.stroke();for(let i=0;i<4;i++){ell(40,-110+i*40,10,10,'#ffd57a')}ctx.restore()}
function can(x,y,s,t,col='#2bd46a',tilt=0){ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(s,s);rr(-45,-130,90,260,18);ctx.fillStyle='#1a1d24';ctx.fill();rr(-45,-130,90,260,18);ctx.strokeStyle='#9aa4b4';ctx.lineWidth=4;ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-30,-70);ctx.lineTo(10,-70);ctx.lineTo(-8,0);ctx.lineTo(24,0);ctx.lineTo(-20,80);ctx.lineTo(-4,10);ctx.lineTo(-34,10);ctx.closePath();ctx.fill();ell(0,-130,45,10,'#c9ced8');ctx.restore()}
function heart(x,y,s,t,bpm){const b=Math.pow(Math.max(0,Math.sin(t*Math.PI*bpm/60)),6);const k=s*(1+0.12*b);ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle='#ff4d6d';ctx.beginPath();ctx.moveTo(0,60);ctx.bezierCurveTo(-120,-20,-60,-110,0,-50);ctx.bezierCurveTo(60,-110,120,-20,0,60);ctx.fill();ctx.restore();glow(x,y,200*s,'rgba(255,77,109,A)',0.3*b)}
function gauge(x,y,r,v,col,txt){ctx.save();ctx.translate(x,y);ctx.lineWidth=26;ctx.strokeStyle='rgba(255,255,255,0.15)';ctx.beginPath();ctx.arc(0,0,r,Math.PI,0);ctx.stroke();ctx.strokeStyle=col;ctx.beginPath();ctx.arc(0,0,r,Math.PI,Math.PI+Math.PI*v);ctx.stroke();const a=Math.PI+Math.PI*v;ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*(r-30),Math.sin(a)*(r-30));ctx.stroke();ell(0,0,16,16,'#fff');ctx.restore();label(x,y+80,txt,col,44)}
function cubes(x,y,n,t){for(let i=0;i<n;i++){const c=i%5,r=Math.floor(i/5);const yy=y-r*62+Math.min(0,0);ctx.fillStyle='#f4f1ea';rr(x+c*62,yy,56,56,6);ctx.fill();ctx.strokeStyle='#cfc8b8';ctx.lineWidth=3;ctx.stroke()}}
function tooth(x,y,s,t,wear){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#f4f1ea';ctx.beginPath();ctx.moveTo(-80,-80);ctx.quadraticCurveTo(0,-130,80,-80);ctx.lineTo(70,40);ctx.lineTo(40,140);ctx.lineTo(15,60);ctx.lineTo(-15,60);ctx.lineTo(-40,140);ctx.lineTo(-70,40);ctx.closePath();ctx.fill();
  for(let i=0;i<Math.floor(wear*8);i++){ell(-50+(i*37)%100,-60+(i*23)%90,10,7,'rgba(180,160,90,0.6)')}ctx.restore();for(let i=0;i<5;i++){const f=(t*0.8+i/5)%1;ell(x-60+i*30,y-260+f*160,8,12,`rgba(120,255,140,${1-f})`)}}
function battery(x,y,v){ctx.save();ctx.translate(x,y);rr(-160,-80,320,160,18);ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(160,-30,20,60);ctx.fillStyle=v>0.3?'#2bd46a':'#ff4d6d';rr(-145,-65,290*v,130,10);ctx.fill();ctx.restore()}
// ---- Strange Minute #20: What if you ate a 3,000-calorie Thanksgiving dinner?
function dining(t,dark=0){const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,'#3a5a8a');g.addColorStop(1,'#1d3352');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  ctx.fillStyle='#2a4468';for(let x=-60;x<W+100;x+=120)ctx.fillRect(x,150,6,1100);ctx.fillStyle='#14243c';ctx.fillRect(-100,1250,W+200,H);glow(540,500,600,'rgba(255,210,140,A)',0.25*(1-dark));
  if(dark){ctx.fillStyle=`rgba(3,10,22,${dark})`;ctx.fillRect(-100,-100,W+200,H+200)}}
function turkey(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,30,170,46,'#e8e2d4');ell(0,-10,120,80,'#b86a2a');ell(-30,-40,40,20,'rgba(255,220,170,0.45)');
  for(const sx of[-1,1]){ctx.fillStyle='#a85a22';ctx.save();ctx.translate(sx*110,10);ctx.rotate(sx*0.5);rr(-18,-14,70*sx>0?70:70,28,14);ctx.fill();ell(sx*70,0,16,16,'#f2ead8');ctx.restore()}
  const st=Math.sin(t*3);for(let i=0;i<3;i++){ctx.strokeStyle='rgba(255,255,255,0.4)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-40+i*40,-100);ctx.quadraticCurveTo(-30+i*40+st*10,-140,-40+i*40,-180);ctx.stroke()}ctx.restore()}
function plate(x,y,s,full){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ell(0,0,150,46,'#f6f3ea');ell(0,-4,110,32,'#e6dfcf');
  if(full>0){const k=full;ell(-40,-14,50*k,24*k,'#c98a4a');ell(30,-18,46*k,26*k,'#f0e0b0');ell(10,4,40*k,18*k,'#7a2a2a');ell(-60,6,26*k,12*k,'#6aa04a')}ctx.restore()}
function stomach(x,y,s,k,t){ctx.save();ctx.translate(x,y);ctx.scale(s*(1+0.5*k),s*(1+0.3*k));ctx.fillStyle='#ff8fa3';ctx.beginPath();ctx.moveTo(-40,-120);ctx.bezierCurveTo(-140,-110,-160,60,-40,90);ctx.bezierCurveTo(60,120,140,40,110,-30);ctx.bezierCurveTo(90,-80,30,-60,10,-120);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#10243a';ctx.lineWidth=6;ctx.stroke();ctx.restore()}
function zzz(x,y,t){for(let i=0;i<3;i++){const k=(t*0.6+i/3)%1;ctx.save();ctx.globalAlpha=1-k;ctx.fillStyle='#ffd57a';ctx.font=`900 ${40+i*16}px Inter`;ctx.fillText('Z',x+i*40+k*40,y-k*160);ctx.restore()}}
function walkMap(t,k){ctx.fillStyle='#2a7a4a';ctx.fillRect(-100,700,W+200,H);ctx.strokeStyle='#e8e2d4';ctx.lineWidth=30;ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(80,1250);ctx.bezierCurveTo(300,700,700,1300,1000,760);ctx.stroke();
  ctx.strokeStyle='#ffd57a';ctx.lineWidth=12;ctx.setLineDash([24,18]);ctx.beginPath();ctx.moveTo(80,1250);ctx.bezierCurveTo(300,700,700,1300,1000,760);ctx.stroke();ctx.setLineDash([])}
function aurora(t,a=1){for(let i=0;i<5;i++){ctx.globalAlpha=a*(0.35-i*0.05);const g=ctx.createLinearGradient(0,150,0,800);g.addColorStop(0,i%2?'rgba(255,80,160,0.8)':'rgba(80,255,160,0.8)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-100,800);for(let x=-100;x<=W+100;x+=40)ctx.lineTo(x,250+i*60+Math.sin(x*0.008+t*1.5+i)*80);ctx.lineTo(W+100,800);ctx.fill()}ctx.globalAlpha=1}
function pole(x,y,t,spark){ctx.fillStyle='#4a3a2a';ctx.fillRect(x-8,y-400,16,400);ctx.fillRect(x-60,y-380,120,10);if(spark){for(let i=0;i<6;i++){const a=t*20+i;ctx.strokeStyle='#ffee88';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-50,y-375);ctx.lineTo(x-50+Math.cos(a)*30,y-375+Math.sin(a)*30);ctx.stroke()}glow(x-50,y-375,60,'rgba(255,240,150,A)',0.8)}}
// Strange Minute #51 — what if Earth lost all its air for five seconds
function airSky(t,k){const g=ctx.createLinearGradient(0,0,0,1300);g.addColorStop(0,`rgb(${lerp(70,2,k)|0},${lerp(150,4,k)|0},${lerp(230,14,k)|0})`);g.addColorStop(1,`rgb(${lerp(170,10,k)|0},${lerp(215,14,k)|0},${lerp(245,30,k)|0})`);ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,1500);for(let i=0;i<70;i++){const r=rnd(i+3);ell(r()*W,r()*1100,1.5+r()*2,1.5+r()*2,`rgba(255,255,255,${k*(0.4+0.5*Math.abs(Math.sin(t*2+i)))})`)}const sx=820,sy=300;glow(sx,sy,lerp(320,120,k),'rgba(255,240,200,A)',0.7);ell(sx,sy,70,70,'#fff6d8')}
function park(t,k){ctx.fillStyle=`rgb(${lerp(60,14,k)|0},${lerp(150,40,k)|0},${lerp(70,22,k)|0})`;ctx.fillRect(-100,1250,W+200,800);for(let i=0;i<5;i++){const x=80+i*240;ctx.fillStyle='#3a2a1a';ctx.fillRect(x-10,1060,20,200);ell(x,1020,90,80,`rgb(${lerp(50,12,k)|0},${lerp(130,36,k)|0},${lerp(60,20,k)|0})`)}}
function dude(x,y,s,t,o={}){walker(x,y,s,t,{speed:0,top:'#2b6fd4',topD:'#1d4f9a',hair:'#3a2618',...o})}
function secs(n){timer(900,470,'0:0'+n,SM.gold)}
function waves(t,y,k,cold=1){ctx.fillStyle=cold?'#1a4a7a':'#2a6aa0';ctx.fillRect(-100,y,W+200,900);for(let i=0;i<40;i++){const r=rnd(i+9);const ph=(t*0.9+r())%1;ell(r()*W,y+40+r()*500-ph*40,5+ph*10,5+ph*10,`rgba(220,240,255,${0.8*(1-ph)*k})`)}}
function plane(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ctx.fillStyle='#e8eef5';rr(-120,-16,240,32,16);ctx.fill();ctx.beginPath();ctx.moveTo(-20,0);ctx.lineTo(-60,-90);ctx.lineTo(10,-90);ctx.lineTo(40,0);ctx.fill();ctx.beginPath();ctx.moveTo(-100,0);ctx.lineTo(-130,-50);ctx.lineTo(-100,-50);ctx.lineTo(-80,0);ctx.fill();ctx.fillStyle='#5fd4ff';for(let i=0;i<5;i++)ell(-40+i*28,-4,6,6,'#5fd4ff');ctx.restore()}
function astro(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(o.rot||0);const b=Math.sin(t*2)*4;
  ctx.lineCap='round';ctx.strokeStyle='#e8eef5';ctx.lineWidth=30;const a=Math.sin(t*1.6)*0.4+(o.arms||0);
  ctx.beginPath();ctx.moveTo(-30,-20+b);ctx.lineTo(-80,20+b-a*40);ctx.stroke();ctx.beginPath();ctx.moveTo(30,-20+b);ctx.lineTo(80,20+b+a*40);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-18,60+b);ctx.lineTo(-30,140+b+a*10);ctx.stroke();ctx.beginPath();ctx.moveTo(18,60+b);ctx.lineTo(34,140+b-a*10);ctx.stroke();
  ctx.fillStyle='#f4f7fb';rr(-48,-50+b,96,120,34);ctx.fill();ctx.fillStyle='#d24a3a';ctx.fillRect(-48,10+b,96,14);
  ctx.fillStyle='#f4f7fb';ell(0,-95+b,52,50,'#f4f7fb');const g=ctx.createLinearGradient(-30,-120,30,-70);g.addColorStop(0,'#ffd57a');g.addColorStop(1,'#7a4a1a');ctx.fillStyle=g;rr(-34,-118+b,68,46,20);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.6)';rr(-22,-112+b,20,10,5);ctx.fill();if(o.heat){glow(0,-20,200,'rgba(255,120,40,A)',0.6*o.heat)}ctx.restore()}

// Strange Minute #54 — interstellar comet 3I/ATLAS, maybe older than the Sun
function comet(x,y,s,t,ang=Math.PI*0.8,tail=1){ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(s,s);ctx.globalCompositeOperation='screen';for(let i=0;i<5;i++){const g=ctx.createLinearGradient(0,0,520*tail,0);g.addColorStop(0,`rgba(140,220,255,${0.5-i*0.07})`);g.addColorStop(1,'rgba(140,220,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,-14-i*6);ctx.lineTo(520*tail+i*40,-40-i*22+Math.sin(t*2+i)*8);ctx.lineTo(520*tail+i*40,40+i*22+Math.sin(t*2+i)*8);ctx.lineTo(0,14+i*6);ctx.fill()}ctx.restore();glow(x,y,90*s,'rgba(160,230,255,A)',0.7);ell(x,y,20*s,20*s,'#e8f8ff')}
function starSys(x,y,r,col,t){glow(x,y,r*3,`rgba(${col},A)`,0.4);ell(x,y,r,r,`rgb(${col})`);ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=2;for(let i=1;i<3;i++){ctx.beginPath();ctx.arc(x,y,r*2+i*30,0,7);ctx.stroke();const a=t*(0.8/i)+i;ell(x+Math.cos(a)*(r*2+i*30),y+Math.sin(a)*(r*2+i*30),6,6,'#aac')}}
function usMap(x,y){ctx.fillStyle='#2e7d45';ctx.beginPath();ctx.moveTo(x-380,y-120);ctx.lineTo(x+300,y-150);ctx.lineTo(x+380,y-60);ctx.lineTo(x+330,y+40);ctx.lineTo(x+200,y+90);ctx.lineTo(x+80,y+160);ctx.lineTo(x-80,y+90);ctx.lineTo(x-300,y+100);ctx.lineTo(x-400,y+10);ctx.closePath();ctx.fill()}
// Strange Minute #56 — what if Earth shrank to the size of the Moon
function floor(c='#2e5a34'){ctx.fillStyle=c;ctx.fillRect(-100,1265,W+200,800)}
function curveGround(t,R,c='#3a6a3a'){ctx.fillStyle=c;ctx.beginPath();ctx.arc(540,1265+R,R,0,7);ctx.fill()}
function scale(t,lbs,tilt){ctx.fillStyle='#e8e8ee';rr(380,1180,320,70,18);ctx.fill();ctx.fillStyle='#1a2030';rr(470,1195,140,40,8);ctx.fill();ctx.fillStyle=SM.cyan;ctx.font='900 30px "JetBrains Mono"';ctx.textAlign='center';ctx.fillText(Math.round(lbs)+' LB',540,1225)}
function airLeak(t,k,x,y,r){for(let i=0;i<40;i++){const a=i*0.157*Math.PI+t*0.2;const ph=((t*0.3+i/40)%1)*k;ell(x+Math.cos(a)*(r+20+ph*260),y+Math.sin(a)*(r+20+ph*260),5,5,`rgba(150,210,255,${0.7*(1-ph/Math.max(k,0.01))*k})`)}}
// Strange Minute #60 — what if our Sun were a red dwarf
function redSky(t,k=1){const g=ctx.createLinearGradient(0,0,0,1250);g.addColorStop(0,`rgb(${Math.round(60+60*k)},${Math.round(20+10*k)},${Math.round(30)})`);g.addColorStop(1,`rgb(${Math.round(200*k+40)},${Math.round(80*k+30)},${Math.round(40)})`);ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200)}
function redDwarf(x,y,r,t,a=1){glow(x,y,r*3.2,'rgba(255,70,30,A)',0.45*a);const g=ctx.createRadialGradient(x-r*0.3,y-r*0.3,r*0.1,x,y,r);g.addColorStop(0,'#ffb070');g.addColorStop(0.6,'#ff5a2a');g.addColorStop(1,'#c02a10');ctx.globalAlpha=a;ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r*(1+0.015*Math.sin(t*3)),0,7);ctx.fill();for(let i=0;i<5;i++){ell(x+Math.cos(i*2.1+t*0.2)*r*0.5,y+Math.sin(i*1.7+t*0.2)*r*0.5,r*0.12,r*0.09,'rgba(120,20,10,0.35)')}ctx.globalAlpha=1}
function iceEarth(x,y,r,t,k){earth(x,y,r,t);ctx.globalAlpha=k*0.85;ell(x,y,r,r,'#dfeefa');ctx.globalAlpha=1;if(k>0.5){for(let i=0;i<6;i++){ctx.strokeStyle='rgba(150,190,220,0.8)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-r*0.6+i*r*0.2,y-r*0.5);ctx.lineTo(x-r*0.5+i*r*0.22,y+r*0.5);ctx.stroke()}}}
function blackTree(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(Math.sin(t*1.2+x)*0.03);ctx.fillStyle='#120c0e';ctx.fillRect(-10,-160,20,160);for(let i=0;i<4;i++){ell(Math.sin(i*2)*40,-170-i*55,90-i*14,50,'#1a1012')}ell(-30,-250,30,18,'rgba(255,90,40,0.18)');ctx.restore()}
function orbitView(t,rad,spd,o={}){spaceBg(t);redDwarf(540,820,o.sr||60,t);ctx.strokeStyle='rgba(255,255,255,0.25)';ctx.lineWidth=3;ctx.setLineDash([10,12]);ctx.beginPath();ctx.arc(540,820,rad,0,7);ctx.stroke();ctx.setLineDash([]);const a=t*spd;earth(540+Math.cos(a)*rad,820+Math.sin(a)*rad,o.er||34,t)}
const SCN={
  hook:(lt,p,t)=>{spaceBg(t);const k=ease(clamp((lt-0.5)/1.8,0,1));bigSun(540,800,lerp(300,0,k),t,1-k);redDwarf(540,800,lerp(40,170,k),t,k)},
  common:(lt,p,t)=>{spaceBg(t);for(let i=0;i<60;i++){const x=(i*173)%1000+40,y=300+(i*97)%900,r=6+(i%3)*3,red=i%4!==0;ell(x,y,r,r,red?'#ff6a3a':'#fff1b0');if(red)glow(x,y,r*4,'rgba(255,90,40,A)',0.3*(0.6+0.4*Math.sin(t*3+i)))}label(540,1180,'~3 OUT OF 4 STARS',SM.gold,50)},
  dim:(lt,p,t)=>{spaceBg(t);redDwarf(300,700,70,t);earth(820,700,60,t);photons(370,700,760,700,t,0.25,'255,110,60');bar(200,1180,680,46,0.02+0.01*Math.sin(t*3),'#ff6a3a','LIGHT: UNDER 1% OF THE SUN')},
  freeze:(lt,p,t)=>{spaceBg(t);redDwarf(160,400,40,t,0.8);iceEarth(560,820,260,t,ease(clamp(lt/2.5,0,1)));timer(540,1180,'−350°F',SM.cyan)},
  closer:(lt,p,t)=>{const k=ease(clamp(lt/2.6,0,1));orbitView(t,lerp(420,150,k),0.4+k*1.5);label(540,330,'20× CLOSER',SM.gold,60)},
  year:(lt,p,t)=>{orbitView(t,150,2.4);const d=Math.floor((t*2.4/(Math.PI*2))*11)%11+1;timer(540,330,'DAY '+String(d).padStart(2,'0')+' / 11',SM.gold);label(540,1160,'1 YEAR = 11 DAYS',SM.cyan,54)},
  sky:(lt,p,t)=>{redSky(t,1);redDwarf(560,520,170,t);grassField(t,1);dude(moveAlong(ease(clamp(lt/3,0,1)),180,420),1260,1.1,t,{speed:lt<3?1:0,look:1});label(830,860,'3× BIGGER',SM.gold,52)},
  plants:(lt,p,t)=>{redSky(t,0.8);redDwarf(820,360,110,t);grassField(t,1);for(let i=0;i<5;i++)blackTree(120+i*210,1220+(i%2)*40,0.9+(i%3)*0.2,t);dude(560,1300,1.05,t,{look:-1,reach:lt>1.2?1:0})},
  flare:(lt,p,t)=>{spaceBg(t);redDwarf(330,820,150,t);const ph=(lt%2)/2;ctx.strokeStyle=`rgba(255,230,180,${1-ph})`;ctx.lineWidth=18*(1-ph)+4;ctx.beginPath();ctx.arc(330,820,160+ph*700,-0.5,0.5);ctx.stroke();glow(330,820,500,'rgba(255,240,200,A)',0.5*(1-ph));earth(860,820,70,t);if(ph<0.4){ctx.fillStyle='rgba(255,255,255,0.15)';ctx.fillRect(-100,-100,W+200,H+200)}label(540,1150,'RADIATION FLARES','#ff6a5a',54)},
  life:(lt,p,t)=>{spaceBg(t);redDwarf(540,760,150,t);timer(540,1180,'TRILLIONS OF YEARS',SM.gold);const k=(lt*0.6)%1;ctx.strokeStyle='rgba(255,200,120,0.5)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(540,760,200+k*160,0,7);ctx.stroke()},
  oursun:(lt,p,t)=>{spaceBg(t);bigSun(540,760,230,t);bar(200,1180,680,46,0.5,SM.gold,'OUR SUN: ~5 BILLION YRS LEFT')},
  ask:(lt,p,t,d,seg)=>{redSky(t,0.9);redDwarf(760,500,150,t);grassField(t,1);blackTree(180,1220,1,t);dude(470,1280,1.1,t,{look:1});smEnd(seg,t)},
};
const CAM={hook:[1.08,1.0],common:[1.0,1.05],dim:[1.0,1.04],freeze:[1.0,1.06],closer:[1.0,1.04],year:[1.0,1.04],sky:[1.0,1.05],plants:[1.0,1.05],flare:[1.0,1.06],life:[1.0,1.05],oursun:[1.0,1.04],ask:[1.0,1.04]};
