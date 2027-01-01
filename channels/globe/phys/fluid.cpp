// 2D position-based fluid (thick syrup). fluid <mode> <frames> <out.bin> ; units = scene px, g ~ 118 px per metre
// out: int32 frames,count ; then per frame: float extra[4]; per particle int16 x,y, uint8 tint, uint8 flag(1=spray), int8 vx/16, vy/16
#include <bits/stdc++.h>
using namespace std;typedef float F;struct P{F x,y,px,py,vx,vy,l,t;int n;};
int main(int c,char**v){string m=v[1];int fr=atoi(v[2]);F r=15,g=1250,gx=0,U=0,x0=-700,x1=1900,y1=1100,y0=-3000,vis=.10,fric=.10;vector<P>p;mt19937 R(7);uniform_real_distribution<F> u(-1,1);
 auto fill=[&](F a,F b,F t,F d,F vx,F vy){int k=0;for(F y=t;y<d;y+=r,k++)for(F x=a+(k%2)*r*.5;x<b;x+=r)p.push_back({x+u(R),y+u(R),0,0,vx,vy,0,.5f+.5f*sinf(x*.021f+2*sinf(y*.013f))*cosf(y*.017f+x*.006f),0});};
 if(m=="wave"){r=16;x0=-820;x1=1500;y1=1400;gx=430;U=-1000;fric=.14;vis=.13;fill(-810,330,560,1392,0,0);}
 if(m=="burst"){r=13;x0=-500;x1=2200;y1=1090;fill(494,1118,345,1085,0,0);}
 if(m=="house"){r=14;x0=-1100;x1=1700;y1=1130;fill(-1090,-120,620,1125,760,0);}
 if(m=="street"){r=18;x0=165;x1=915;y1=99999;g=0;y0=-9000;fill(175,905,2000,5600,0,-1000);}
 F h=r*2.1f,h2=h*h;int N=p.size();F bx=715,bv=0,th=0,w=0;const F BH=620,BW=280,by=1060;
 F rho0=0;{for(F y=-3*r;y<=3*r;y+=r)for(F x=-3*r;x<=3*r;x+=r){F d=x*x+y*y;if(d<h2){F q=h2-d;rho0+=q*q*q;}}}
 FILE*f=fopen(v[3],"wb");fwrite(&fr,4,1,f);fwrite(&N,4,1,f);F dt=1.f/240;int warm=m=="wave"?900:0;const F ob[2][3]={{395,1180,62},{690,640,74}};unordered_map<long long,vector<int>> gr;
 auto key=[&](F x,F y){return((long long)floorf(x/h)<<32)^(unsigned)(int)floorf(y/h);};vector<vector<int>> nb(N);vector<F>dx(N),dy(N);F T=0;
 auto step=[&](bool rel){T+=dt;F gg=gx*(1+.35f*sinf(T*2.1f)+.2f*sinf(T*5.3f));for(auto&a:p){a.vy+=g*dt;a.vx+=gg*dt;if(m=="wave"){F q=(a.y-640)/760,pu=.5f+.5f*sinf(T*2.6f),X=q<.34f?1100.f:330+430*max(0.f,q-.52f)*max(0.f,q-.52f)*4+24*sinf(a.y*.021f+T*3.1f);if(a.x>X){F o=min(a.x-X,110.f);a.vx-=(o*30+a.vx*3)*dt;}if(q<.34f&&a.x>60)a.vx+=(330+620*pu)*dt;if(a.y>1300&&a.x>380)a.vx+=(-1000-a.vx)*.02f;if(a.x>900)a.vx-=2500*dt;}a.px=a.x+a.vx*dt;a.py=a.y+a.vy*dt;}
  gr.clear();for(int i=0;i<N;i++)gr[key(p[i].px,p[i].py)].push_back(i);
  for(int i=0;i<N;i++){nb[i].clear();for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){auto it=gr.find(key(p[i].px+a*h,p[i].py+b*h));if(it!=gr.end())for(int j:it->second)if(j!=i){F q=p[i].px-p[j].px,s=p[i].py-p[j].py;if(q*q+s*s<h2)nb[i].push_back(j);}}p[i].n=nb[i].size();}
  F imp=0;for(int it=0;it<4;it++){
   for(int i=0;i<N;i++){F rho=h2*h2*h2,sx=0,sy=0,s2=0;for(int j:nb[i]){F q=p[i].px-p[j].px,s=p[i].py-p[j].py,d2=q*q+s*s;if(d2>=h2)continue;F k=h2-d2;rho+=k*k*k;F G=-6*k*k/rho0;sx+=G*q;sy+=G*s;s2+=G*G*d2;}F C=rho/rho0-1;if(C<0)C=0;p[i].l=-C/(s2+sx*sx+sy*sy+2e-4f);}
   for(int i=0;i<N;i++){F X=0,Y=0;for(int j:nb[i]){F q=p[i].px-p[j].px,s=p[i].py-p[j].py,d2=q*q+s*s;if(d2>=h2)continue;F k=h2-d2,G=-6*k*k/rho0;X+=(p[i].l+p[j].l)*G*q;Y+=(p[i].l+p[j].l)*G*s;}F L=sqrtf(X*X+Y*Y),M=r*.35f;if(L>M){X*=M/L;Y*=M/L;}dx[i]=X;dy[i]=Y;}
   for(int i=0;i<N;i++){auto&a=p[i];a.px+=dx[i];a.py+=dy[i];if(a.px<x0)a.px=x0+.01f*fabsf(u(R));if(a.px>x1)a.px=x1;if(a.py>y1)a.py=y1-.5f*fabsf(u(R));
    if(m=="burst"&&!rel){if(a.px<490)a.px=490;if(a.px>1122)a.px=1122;}
    if(m=="street")for(auto&o:ob){F X=a.px-o[0],Y=a.py-o[1],q=hypotf(X,Y);if(q<o[2]&&q>.01f){a.px=o[0]+X/q*o[2];a.py=o[1]+Y/q*o[2];}}
    if(m=="house"){F X=a.px-bx,Y=a.py-by,co=cosf(th),si=sinf(th),lx=X*co+Y*si,ly=-X*si+Y*co;if(lx>-BW&&lx<BW&&ly<0&&ly>-BH){F dl=lx+BW,dt_=ly+BH;if(dl<dt_||dt_>120){F q=-BW-.5f;imp+=dl;lx=q;if(ly<-380)a.py+=(ly<-470?1.6f:.7f);}else ly=-BH-.5f;a.px=bx+lx*co-ly*si;a.py=by+lx*si+ly*co;}}}}
  for(auto&a:p){a.vx=(a.px-a.x)/dt;a.vy=(a.py-a.y)/dt;}
  for(int i=0;i<N;i++){F X=0,Y=0,W=0;for(int j:nb[i]){F q=p[i].px-p[j].px,s=p[i].py-p[j].py,k=h2-q*q-s*s;if(k<=0)continue;k=k*k*k/rho0;X+=(p[j].vx-p[i].vx)*k;Y+=(p[j].vy-p[i].vy)*k;W+=k;}dx[i]=X*vis*3;dy[i]=Y*vis*3;}
  for(int i=0;i<N;i++){auto&a=p[i];a.vx+=dx[i];a.vy+=dy[i];if(a.py>y1-r*1.2f)a.vx+=(U-a.vx)*fric;if(m=="street"){a.vx*=.998f;a.vy+=(-1000-a.vy)*.004f;F e=min(a.px-x0,x1-a.px);if(e<r*2)a.vy*=.975f;if(a.y>2400)a.vy=-1000;}F s=hypotf(a.vx,a.vy);if(s>2600){a.vx*=2600/s;a.vy*=2600/s;}a.x=a.px;a.y=a.py;}
  if(m=="house"){bv+=imp*.55f*dt*60*.9f;F mu=300*dt;if(bv>115)bv=115;bv=bv>mu?bv-mu:0;bx+=bv*dt;w+=(imp*.05f-th*9-w*2.6f)*dt;th+=w*dt;if(th<0){th=0;w=0;}if(th>.34f){th=.34f;w*=-.2f;}}};
 int rel0=m=="burst"?6:0;for(int i=0;i<(m=="burst"?240:warm);i++)step(false);
 for(int k=0;k<fr;k++){if(k)for(int i=0;i<8;i++)step(k>=rel0);vector<F>xs;for(auto&a:p)if(a.n>5)xs.push_back(a.x);sort(xs.begin(),xs.end());F e[4]={xs.empty()?-1e4f:xs[(int)(xs.size()*.985)],bx,th,bv};fwrite(e,4,4,f);
  for(auto&a:p){short q[2]={(short)a.x,(short)a.y};unsigned char b[2]={(unsigned char)(a.t*255),(unsigned char)(a.n<6)};signed char s[2]={(signed char)max(-127.f,min(127.f,a.vx/16)),(signed char)max(-127.f,min(127.f,a.vy/16))};fwrite(q,2,2,f);fwrite(b,1,2,f);fwrite(s,1,2,f);}}
 fclose(f);fprintf(stderr,"%s N=%d bx=%.0f th=%.2f\n",m.c_str(),N,bx,th);}
