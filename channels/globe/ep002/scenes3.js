// ep002 v3 (owner 2027-01-02): acted voices -> emotional close-ups, lip sync, one colour mood per chapter, new shot list
(()=>{const{x,INK,TAU,clamp,lerp,ease,E,D,L,dot,soft,rect,glow,at}=G,S=SCENES,{BT,dance,dancer,fra,bro,hus,you,V,street,puffs,SKY,tiredF}=ST;
// mouth opening of the line that is being spoken right now (0..1), from the real voice
const mouth=t=>{const q=TLJ.segs,i=q.findIndex(s=>t<s.e),s=q[i<0?q.length-1:i],m=(window.MOUTH||[])[i];if(!m)return .2;const k=(t-s.s)*30,a=Math.floor(k);return k<0||a>=m.length?0:lerp(m[a],m[a+1]||0,k-a)};ST.mouth=mouth;
// Troffea from very close: crying, shouting, still dancing
S.cry={draw({t,part}){street({lit:.1,gy:900});if(part)for(const[i,a,T,ph]of[[0,90,.44,.1],[2,1000,.48,.4],[6,330,.47,.7],[3,800,.45,.2]])dancer(V[i],a,1560,.9,t,{T,ph,tired:.5},tiredF(i,{bags:1}));dancer(fra,540,2010,1.92,t,{amp:.8,tired:.25},{brow:-17,browUp:9,e:1.16,iris2:.4,lid:1,tears:1,sweat:1,shout:mouth(t),look:.15*Math.sin(t*3),lookY:-.1});glow(980,80,1400,'255,205,130',.6,'overlay')}};
// colour chapters
const C={hot:{sky:['#5fb2e6','#fff0d2'],f:[['overlay','255,140,50',.17]]},dawn:{sky:['#7d8fc4','#ffb59a'],f:[['overlay','255,130,150',.2]]},noon:{sky:['#6aa2d0','#ffdcae'],f:[['overlay','255,120,40',.24]]},night:{f:[['overlay','50,90,255',.22]]},sick:{f:[['overlay','255,140,70',.26]]},fest:{sky:['#4aa6e2','#fff0cc'],f:[['overlay','255,160,80',.14]]},red:{sky:['#5c2338','#ff7a3c'],f:[['overlay','255,60,20',.34]]},cold:{f:[['overlay','30,80,255',.2]]},grey:{f:[['saturation','128,128,128',.5]]},dusk:{sky:['#51457e','#ff9a78'],f:[['overlay','160,70,255',.16]]},holy:{f:[['overlay','255,70,20',.26]]},soft:{f:[['overlay','255,205,120',.16]]}};
const M={cover:'red',step:'hot',dance:'hot',legs:'hot',nomusic:'hot',shadow:'hot',husband:'hot',cry:'hot',rise:'dawn',thirty:'noon',bro:'night',tap:'night',hold:'night',doctor:'sick',council:'sick',build:'fest',drum:'fest',pipe:'fest',crowd:'red',faces:'red',bed:'cold',foot:'cold',fear:'cold',ban:'grey',silent:'grey',wagon:'dusk',you2:'dusk',shrine:'holy',red:'holy',home:'soft',empty:'dusk'};
for(const k in M){const q=S[k],f=q.draw;q.draw=a=>{const c=C[M[k]==='hot'&&TLJ.segs[0].scene==='tease'&&a.t<TLJ.segs[0].e?'red':M[k]];SKY.v=c.sky||null;f(a);SKY.v=null;x.save();x.setTransform(1,0,0,1,0,0);for(const[m,v,al]of c.f){x.globalCompositeOperation=m;x.fillStyle=`rgba(${v},${al})`;x.fillRect(0,0,1080,1920)}x.restore()}}
const W=[540,960,1];Object.assign(SHOTS,{
tease:[[0,'cry',W,0,1]],
you:[[0,'you',W],[3,'you',[500,1180,1.8]]],
bake:[[0,'bake',W],[4,'field',W]],
hungry:[[0,'hungry',[890,1000,1.55]],[3,'hungry',[540,1020,1.55]],[4,'hungry',[190,1000,1.9]]],
step:[[0,'step',W],[6,'step',[560,1050,1.3]]],
dance:[[0,'dance',W],[3,'legs',W]],
husband:[[0,'husband',W],[1,'husband',[330,960,1.75]]],
cant:[[0,'cry',W]],
feet:[[0,'legs',W,0,1],[4,'dance',[540,960,1.9]]],
thirty:[[0,'thirty',[520,1260,1.5]],[3,'thirty',W]],
hold:[[0,'hold',W],[2,'hold',[560,1090,1.85]]],
doctor:[[0,'doctor',[720,960,1.35]],[3,'doctor',[390,920,1.5]]],
cure:[[0,'council',[560,720,1.5]],[2,'council',[600,1120,1.22]]],
band:[[0,'build',W],[6,'drum',W],[8,'pipe',W]],
crowd:[[0,'crowd',[540,760,1.9]],[4,'crowd',W]],
faces:[[0,'faces',W],[4,'faces',[310,1010,1.8]]],
wagon:[[0,'wagon',W],[5,'wagon',[690,880,1.7]]],
take:[[0,'wagon',[690,850,2.3]],[4,'you2',W]],
shrine:[[0,'shrine',W],[6,'red',W]],
home:[[0,'home',W],[3,'home',[600,1030,1.6]]]});
})();
