// FearFiles "3 AM forum story" Short template (owner A/B test 2026-12-20). ORIGINAL fiction, generic forum card (no Reddit name/logo/UI).
// Episode scenes.js = this file + per-episode attachment drawings + SCN/CAM. Captions (engine) read the current line; the card shows the post so far.
// Set const POST={sub:'3AM STORIES',user:'u/…',age:'2h',votes:'4.1k',title:'…',flair:'TRUE? NO.'} before SCN.
function forumBg(t,k=0){ctx.fillStyle='#07080c';ctx.fillRect(-100,-100,W+200,H+200);
  const g=ctx.createRadialGradient(540,700,80,540,700,900);g.addColorStop(0,`rgba(40,60,110,${0.35+0.1*Math.sin(t*0.8)})`);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-100,-100,W+200,H+200);
  fog(t,200,1700,'120,140,190',0.05);const r=rnd(9);for(let i=0;i<40;i++){const x=(r()*W+t*(6+r()*10))%W,y=(r()*H+t*(12+r()*18))%H;ell(x,y,1.5+r()*2,1.5+r()*2,`rgba(200,210,235,${0.15+0.2*Math.abs(Math.sin(t+i))})`)}
  if(k>0)heartbeat(t,0.25*k)}
function wrapLines(txt,maxW){const ws=txt.split(' ');const out=[];let cur='';for(const w of ws){const s=cur?cur+' '+w:w;if(ctx.measureText(s).width>maxW&&cur){out.push(cur);cur=w}else cur=s}if(cur)out.push(cur);return out}
// card: post header + title + body (previous lines, grey; scrolls) + optional attachment box (drawn by att(x,y,w,h,lt,t))
function postCard(seg,lt,t,att,o={}){const idx=TL.segs.indexOf(seg);const sway=Math.sin(t*0.9)*0.006;ctx.save();ctx.translate(540,700);ctx.rotate(sway);ctx.translate(-540,-700);
  const x0=70,x1=1010,y0=230,y1=1190;ctx.shadowColor='rgba(0,0,0,0.7)';ctx.shadowBlur=40;rr(x0,y0,x1-x0,y1-y0,34);ctx.fillStyle='rgba(16,17,22,0.96)';ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#2c2f3a';ctx.lineWidth=3;ctx.stroke();
  ell(x0+62,y0+62,30,30,'#c8323a');ctx.fillStyle='#fff';ctx.font='900 30px Inter';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('3',x0+62,y0+63);
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.font='700 30px Inter';ctx.fillStyle='#eef';ctx.fillText(POST.sub,x0+110,y0+56);ctx.font='500 24px Inter';ctx.fillStyle='#8a90a0';ctx.fillText(POST.user+' · '+POST.age,x0+110,y0+90);
  ctx.font='800 22px Inter';const fw=ctx.measureText(POST.flair).width+28;rr(x1-40-fw,y0+42,fw,40,20);ctx.fillStyle='#3a1418';ctx.fill();ctx.fillStyle='#ff6a6a';ctx.fillText(POST.flair,x1-26-fw,y0+70);
  ctx.font='900 40px Inter';ctx.fillStyle='#f4f1ea';let ty=y0+160;for(const l of wrapLines(POST.title,x1-x0-90)){ctx.fillText(l,x0+44,ty);ty+=50}
  ctx.fillStyle='#2c2f3a';ctx.fillRect(x0+44,ty-14,x1-x0-88,3);
  let by=ty+40;const bodyTop=by;let attH=0;
  if(att){attH=Math.min(o.attH||380,380);const ax=x0+44,aw=x1-x0-88;ctx.save();rr(ax,by,aw,attH,20);ctx.clip();ctx.fillStyle='#0c0d12';ctx.fillRect(ax,by,aw,attH);const k=ease(clamp(lt/0.45,0,1));ctx.globalAlpha=k;att(ax,by,aw,attH,lt,t);ctx.restore();ctx.strokeStyle='#2c2f3a';ctx.lineWidth=3;rr(ax,by,aw,attH,20);ctx.stroke();by+=attH+34}
  ctx.font='500 34px Inter';const prev=[];for(let i=0;i<idx;i++)prev.push(...wrapLines(TL.segs[i].words.map(w=>w.w).join(' '),x1-x0-88).map(s=>[s,i]),['',i]);
  const room=Math.floor((y1-90-by)/46);const pv=prev.filter((x,k)=>!(x[0]===''&&k===prev.length-1));const show=pv.slice(Math.max(0,pv.length-room));
  show.forEach(([s,i],k)=>{const near=i>=idx-1;ctx.fillStyle=near?'#c9ccd6':'#5e6270';ctx.fillText(s,x0+44,by+k*46+30)});
  ctx.font='600 24px Inter';ctx.fillStyle='#7a8090';ctx.fillText('▲ '+POST.votes+'   💬 '+Math.round(parseFloat(POST.votes)*41)+'   ⤴ Share',x0+44,y1-36);
  if(Math.floor(t*2)%2===0){ctx.fillStyle='#ff3a3a';ell(x1-50,y1-46,7,7,'#ff3a3a')}
  ctx.restore()}
// generic attachment frames
function polaroid(ax,ay,aw,ah,draw){ctx.fillStyle='#e9e4d6';rr(ax+aw/2-200,ay+20,400,ah-40,10);ctx.fill();ctx.save();ctx.beginPath();ctx.rect(ax+aw/2-180,ay+40,360,ah-120);ctx.clip();draw(ax+aw/2,ay+40+(ah-120)/2);ctx.restore()}
