// Recomputes answers independently of the keys in questions.js. Run: node tools/verify.js
const fs=require('fs'),vm=require('vm');
const c={};vm.createContext(c);
vm.runInContext(['plan.js','notes.js','questions.js','club.js'].map(f=>fs.readFileSync(__dirname+'/../js/'+f,'utf8')).join('\n')+';this.X={QUESTIONS,TOPICS,DAYS,BUFFER,LIGHT,EXAM,AFTER,BRANCHES,PRODUCTS,SUPPLIERS,PASSAGES,DS_OPT,CLUB_SETS,clubUrl}',c);
const {CLUB_SETS,clubUrl,QUESTIONS:Q,TOPICS:T,DAYS,BUFFER,LIGHT,EXAM,AFTER,BRANCHES:B,PRODUCTS:P,SUPPLIERS:S}=c.X;
const R=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i), sum=a=>a.reduce((x,y)=>x+y,0), gcd=(a,b)=>b?gcd(b,a%b):a;
const sd=a=>{const m=sum(a)/a.length;return Math.sqrt(sum(a.map(x=>(x-m)**2))/a.length)};
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const comb=(a,k)=>k==0?[[]]:a.length<k?[]:[...comb(a.slice(1),k-1).map(x=>[a[0],...x]),...comb(a.slice(1),k)];
const big=n=>BigInt(n);
const calc={
 lin1:()=>R(0,180).find(b=>300*b+450*(180-b)==61500),
 lin2:()=>{for(const a of R(6,120))for(const b of R(6,120))if(a-5==3*(b-5)&&a+10==2*(b+10))return a},
 lin3:()=>{const r=(380-260)/8;return 260-12*r+34*r},
 lin4:()=>{const s=[];for(const n of R(1,10))for(const p of R(1,20))if(35*n+22*p==351)s.push(n+p);if(s.length!=1)throw s;return s[0]},
 pct2:()=>2890/.85, pct3:()=>100*40*1.5/120, pct4:()=>150/(1.6*.75-1), pct5:()=>20000*(1.1**3-1)-6000,
 ratio1:()=>{for(const k of R(1,50))if((3*k+6)*7==7*k*5)return 10*k+6}, ratio2:()=>R(0,100).find(w=>Math.abs(12/(40+w)-.2)<1e-9),
 ratio3:()=>R(0,30).find(g=>76*g+70*(30-g)==2160),
 rate1:()=>240/(120/40+120/60), rate2:()=>1/(1/6+1/4-1/12), rate3:()=>65+75, rate4:()=>5+(120-40)/5,
 exp1:()=>R(1,10).find(x=>4**x*8**x==2**15), exp2:()=>(2**10+2**12)/2**9, exp4:()=>R(1,10).find(x=>3**(x+2)-3**x==648), exp5:()=>String(big(4)**5n*big(5)**13n).length,
 quad1:()=>R(-20,20).filter(x=>(x-3)**2==25).reduce((a,b)=>a*b,1), quad2:()=>{for(const x of R(0,9))if(x*(9-x)==14)return x*x+(9-x)**2},
 quad3:()=>{const x=2+Math.sqrt(3);return x*x+1/x/x}, quad4:()=>R(-30,30).find(k=>16+4*k-28==0), quad5:()=>(1003**2-997**2)/40,
 num1:()=>R(1,360).filter(d=>360%d==0).length, num3:()=>R(1,84).find(k=>Number.isInteger(Math.sqrt(84*k))), num4:()=>R(1,400).find(n=>gcd(n,36)==12&&n*36/12==180),
 num5:()=>{let f=1n;for(const i of R(1,30))f*=big(i);let n=0;while(f%3n==0n){f/=3n;n++}return n},
 rem1:()=>{const s=new Set(R(0,50).map(q=>3*(7*q+5)%7));if(s.size!=1)throw s;return [...s][0]}, rem2:()=>Number(7n**58n%10n), rem3:()=>R(1,100).find(n=>n%5==3&&n%6==4),
 ineq2:()=>R(-20,20).filter(x=>Math.abs(x-3)<5).length, ineq4:()=>Math.max(...[-3,4].flatMap(x=>[-5,2].map(y=>x*y))), ineq5:()=>R(-20,20).filter(x=>(x-2)*(x+5)<=0).length,
 stat1:()=>90-64, stat3:()=>sd([0,10].map(x=>3*x+4)), stat5:()=>{const a=R(10,90).filter(x=>x%4==0);return sum(a)/a.length},
 stat4:()=>{let m=0;for(const lo of comb(R(1,9),3))for(const hi of comb(R(11,40),2)){const l=84-sum(lo)-10-sum(hi);if(l>hi[1])m=Math.max(m,l)}return m},
 sets1:()=>70+55-100, sets2:()=>100*.6*.2/(.6*.2+.4*.45), sets3:()=>135-20-100,
 count1:()=>comb(R(1,6),2).length*comb(R(1,4),2).length, count2:()=>new Set(perms([...'LEVEL']).map(p=>p.join(''))).size,
 count4:()=>perms([1,2,3,4,5]).filter(p=>Math.abs(p.indexOf(1)-p.indexOf(2))>1).length,
 seq1:()=>5+29*4, seq2:()=>2*9-3, seq3:()=>sum(R(21,80)), seq4:()=>R(-9,9).find(k=>9-6*k==-9),
 coord1:()=>-1-2*(7+1)/(6-2), coord2:()=>1+1.5*4, coord3:()=>Math.hypot(6,-8), arith1:()=>.04*.0036/(.12*.012),
};
const num=s=>Number(String(s).replace(/<[^>]+>/g,'').replace(/−/g,'-').replace(/[₹,%]/g,'').replace(/ (km\/h|km)$/,''));
let bad=0,ok=0;const fail=(...a)=>{bad++;console.log('FAIL',...a)};
const byId=Object.fromEntries(Q.map(q=>[q.id,q]));
for(const [id,f] of Object.entries(calc)){const q=byId[id],v=f(),g=num(q.o[q.a]);Math.abs(v-g)<1e-6*Math.max(1,Math.abs(v))?ok++:fail(id,v,g)}
// non-numeric quant options
const t=(id,i)=>byId[id].a===i?ok++:fail(id,i,byId[id].a);
t('pct1',1.25*.8===1?0:-1);
{const r=[[3,2],[4,3],[3,4],[1,2],[2,3]].findIndex(([x,y])=>Math.abs((60*x+35*y)/(x+y)-45)<1e-9);t('ratio4',r)}
{const m=R(1,600).find(m=>m>40&&Math.abs(45*m-60*(m-40))<1e-9);t('rate5',['240','260','280'].length&&[120,140,160,180,200].indexOf(m))}
t('exp3',[2*15**.5,4*2**.5,5*2**.5,6*2**.5,8*2**.5].findIndex(v=>Math.abs(v-(50**.5+18**.5-8**.5))<1e-9));
{const fs_=[(a,b)=>a*b,(a,b)=>a+b+1,(a,b)=>a*a+b*b,(a,b)=>a*b+a,(a,b)=>3*a+2*b];const r=fs_.map(f=>[-4,-2,0,2,4].every(a=>[-3,-1,1,3].every(b=>Math.abs(f(a,b))%2==1)));t('num2',r.indexOf(true));if(r.filter(Boolean).length!=1)fail('num2 multiple')}
{const xs=R(-400,400).map(i=>i/100);const sol=xs.map(x=>-2*x+7>15);const os=[x=>x>-4,x=>x<-4,x=>x>4,x=>x<4,x=>x<-11];t('ineq1',os.findIndex(f=>R(-2000,2000).map(i=>i/100).every(x=>f(x)==(-2*x+7>15))));t('ineq3',[x=>x<0,x=>x<1,x=>x>0&&x<1,x=>x>1,x=>x>-1&&x<1].findIndex(f=>xs.every(x=>f(x)==(x*x<x))))}
{const s=[[5,5,5,5],[4,5,5,6],[3,4,6,7],[1,1,9,9],[1,5,5,9]].map(sd);t('stat2',s.indexOf(Math.max(...s)))}
{const b=[1,1,1,1,0,0,0,0,0,0],p=comb(R(0,9),2),v=p.filter(x=>x.some(i=>b[i])).length/p.length;t('count3',[2/5,8/15,3/5,2/3,4/5].findIndex(x=>Math.abs(x-v)<1e-9))}
{const v=98**.5*6.97/.51,o=[35,70,105,140,210];t('arith2',o.indexOf(o.reduce((a,b)=>Math.abs(b-v)<Math.abs(a-v)?b:a)))}
{const f=[3/5,5/8,7/11,8/13,11/17];t('arith3',f.indexOf(Math.max(...f)))}
// DS by enumeration: suff(cases, cond, ask)
const ds=(id,cases,s1,s2,ask)=>{const S=f=>{const k=new Set(cases.filter(f).map(ask).map(String));if(!k.size)fail(id,'no case');return k.size==1};const a=S(s1),b=S(s2),both=S(x=>s1(x)&&s2(x));t(id,a&&b?3:a?0:b?1:both?2:4)};
const grid=(xs,ys=xs)=>xs.flatMap(x=>ys.map(y=>[x,y])), near=(a,b)=>Math.abs(a-b)<1e-9;
const half=R(-24,24).map(i=>i/2);
ds('ds1',R(-20,20),n=>n*n==36,n=>n**3==-216,n=>n);
ds('ds2',grid(half).filter(([x,y])=>y),([x,y])=>x/y>0,([x,y])=>x+y>0,([x,y])=>x*y>0);
ds('ds3',R(1,6).flatMap(a=>R(1,6).flatMap(b=>R(1,6).flatMap(p=>R(1,6).map(q=>[a,b,p,q])))),([a,b])=>a>b,([,,p,q])=>q>p,([a,b,p,q])=>a*p>b*q);
ds('ds4',grid(half),([x,y])=>x+2*y==10,([x,y])=>3*x+6*y==30,([x])=>x);
ds('ds5',grid(half),([x,y])=>2*x+2*y==14,([x,y])=>x*x+2*x*y+y*y==49,([x,y])=>x+y);
ds('ds6',R(1,200),n=>n%6==0,n=>n%4==0,n=>n%12==0);
ds('ds7',R(1,20).flatMap(m=>R(0,10).map(w=>[m/20,w/10])),([m,w])=>near(w,.4),([m])=>near(m,.15),([m,w])=>(m*w).toFixed(6));
ds('ds8',grid(half),([a,b])=>a+b==17,([a,b])=>(a+b)/2==8.5,([a,b])=>30-a-b);
ds('ds9',grid(R(80,120).map(i=>i/100)),([a])=>near(a,1.1),([,b])=>near(b,.9),([a,b])=>a*b>1);
ds('ds10',half,x=>x*x<9,x=>x<3,x=>Math.abs(x)<3);
{const c=[];for(const a of R(40,78))for(const b of R(a,78))for(const d of R(78,100)){for(const m of [78,70])for(const e of R(d,100))if(m>=b&&m<=d)c.push([a,b,m,d,e])}ds('ds11',c,x=>x[4]==91,x=>x[2]==78&&sum(x)==385,x=>x[4]-x[0])}
ds('ds12',perms([...'PQRST']),p=>p.indexOf('R')==p.indexOf('Q')+1&&p.indexOf('Q')<p.indexOf('S'),p=>p.indexOf('T')==p.indexOf('S')+1,p=>p.indexOf('R')<p.indexOf('T'));
ds('ds13',grid(R(0,20),[0,1]),([n])=>n>=12,([,m])=>m==1,([n])=>n>=10);
{const fc=k=>R(1,k).filter(d=>k%d==0).length,pr=n=>n>1&&fc(n)==2;ds('ds14',R(1,400),k=>pr(Math.sqrt(k)),k=>Number.isInteger(Math.sqrt(k))&&k>40&&k<60,k=>fc(k)==3)}
ds('ds15',grid(R(1,48)),([a,b])=>near(1/a+1/b,1/4),([a,b])=>b==12&&a==b/2,([a])=>a);
{const c=R(0,5).flatMap(a=>R(a,5).flatMap(b=>R(b,5).flatMap(d=>R(d,6).map(e=>[a,b,d,e]))));ds('ds16',c,x=>near(sum(x)/4,(x[1]+x[2])/2),x=>x[3]-x[0]==5,x=>sd(x)>0)}
ds('ds17',grid(half),([a,b])=>a*a>b*b,([a,b])=>a**3>b**3,([a,b])=>a>b);
{const c=[];for(const r of [5,10,20])for(const k of [5,8,10,15])for(const g of [.9,1.1,1.3])for(const h of [.9,1.1,1.3])c.push([r,k,g,h]);ds('ds18',c,x=>x[2]==1.1,x=>x[3]==1.1&&x[0]>x[1],x=>x[0]*x[2]-x[1]*x[3]>x[0]-x[1]+1e-9)}
ds('ds19',R(1,60).map(i=>i/10),x=>x*x>x+1e-12,x=>1/x<1-1e-12,x=>x>1);
// tables, charts, multi-source
const eq=(id,i,v)=>byId[id].parts[i][1]===v||byId[id].parts[i][2]===v?ok++:fail(id,i,v);
{const f=byId.gi1.fig,a=f.a[1],b=f.b[1];eq('gi1',0,[25,45,83,183].indexOf(Math.round((b[3]-b[0])/b[0]*100)));const s=a.map((x,i)=>x/(x+b[i]));eq('gi1',1,s.indexOf(Math.max(...s)))}
{const p=byId.gi2.fig.p;eq('gi2',0,p.filter(([x,y])=>x>5&&y<40).length-1);eq('gi2',1,[.2,.3,.4,.5].indexOf(p.filter(d=>d[1]>40).length/10))}
eq('gi3',0,[12,24,30,36].indexOf(Math.round((.45-.15)*80)));eq('gi3',1,[15,26,30,35].indexOf(Math.round(24/92*100)));
{const r=B.rows,s=r.map(x=>x[2]/x[1]),top=r[s.indexOf(Math.max(...s))];eq('ta1',0,+(top[4]==Math.max(...r.map(x=>x[4]))));const h=r.filter(x=>x[4]>4);eq('ta1',1,+(h.filter(x=>x[3]<8).length>h.length/2));const m=r.map(x=>x[1]).sort((a,b)=>a-b);eq('ta1',2,+((m[3]+m[4])/2==15))}
{const r=P.rows,g=r.filter(x=>x[2]>x[1]).sort((a,b)=>b[2]/b[1]-a[2]/a[1]);eq('ta2',0,+(g[0][4]==Math.min(...g.map(x=>x[4]))));const rv=r.map(x=>x[2]*x[3]);eq('ta2',1,+(r[rv.indexOf(Math.max(...rv))][0]=='Mixer'));eq('ta2',2,+(sum(r.map(x=>x[2]))/sum(r.map(x=>x[1]))>1.1))}
const tp=(id,i,j)=>byId[id].a[0]===i&&byId[id].a[1]===j?ok++:fail(id,i,j);
{const o=[15,20,25,30,35],s=[];o.forEach((p,i)=>o.forEach((q,j)=>{if(20*(p+q)==900&&30*(p-q)==150)s.push([i,j])}));s.length==1?tp('tpa1',...s[0]):fail('tpa1',s)}
{const o=[5,6,7,10,11,12];tp('tpa2',o.findIndex(m=>1200+800*m==1000*m),o.indexOf(R(1,50).find(m=>1000*m-(1200+800*m)>=1000)))}
{const o=[150,200,250,300,350];const s=[];o.forEach((x,i)=>o.forEach((y,j)=>{if(x+y==500&&near(.06*x+.11*y,45))s.push([i,j])}));tp('tpa4',...s[0])}
{const ts=comb([...'ABCDE'],3).filter(t=>{const h=x=>t.includes(x);return h('A')&&(!h('A')||h('D'))&&!(h('B')&&h('C'))&&(!h('E')||h('C'))});const o=['B','C','D','E'],m=o.map((x,i)=>ts.every(t=>t.includes(x))?i:-1).filter(i=>i>=0),n=o.map((x,i)=>ts.every(t=>!t.includes(x))?i:-1).filter(i=>i>=0);m.length==1&&n.length==1?tp('tpa5',m[0],n[0]):fail('tpa5',ts,m,n)}
{const days=(new Date(2027,2,1)-new Date(2027,0,20))/864e5;const cost=(n,q,disc)=>{const r=S.rows.find(x=>x[0]==n);let u=r[1];if(disc&&n=='Avanti'&&q>12000)u-=4;if(disc&&n=='Crest'&&q>=8000)u*=.95;return u+r[2]};
 const best=(q,d)=>S.rows.filter(r=>cost(r[0],q,d)<=120&&r[3]>=90&&r[4]<=days).sort((a,b)=>cost(a[0],q,d)-cost(b[0],q,d));
 console.log('days available',Math.round(days),best(10000,1).map(r=>r[0]+' '+cost(r[0],10000,1)));
 t('msr1',['Avanti','Bharat','Crest','Deccan'].indexOf(best(10000,1)[0][0]));eq('msr2',0,+(best(10000,0)[0][0]=='Avanti'));eq('msr2',1,+best(10000,1).some(r=>r[0]=='Deccan'));eq('msr2',2,+(best(13000,1)[0][0]=='Avanti'));t('msr3',[1165000,1170000,1180000,1220000,1045000].indexOf(cost(best(10000,1)[0][0],10000,1)*10000))}
// structure
const ids=Q.map(q=>q.id);if(new Set(ids).size!=ids.length)fail('duplicate ids');
const tid=new Set(T.map(x=>x.id));
for(const q of Q){if(!tid.has(q.t))fail('topic',q.id,q.t);if(q.k=='mc'&&(q.o.length!=5||!(q.a>=0&&q.a<5)||new Set(q.o).size!=5))fail('options',q.id);if(!q.x)fail('no explanation',q.id)}
const all=[...DAYS,...BUFFER,LIGHT,EXAM,AFTER],k=all.flatMap(d=>d.k);if(new Set(k.map(x=>x[0])).size!=k.length)fail('duplicate tasks');
for(const x of k)for(const y of x[4])if(!tid.has(y))fail('task topic',x[0],y);
const planned=new Set(k.flatMap(x=>x[4]));for(const x of T)if(!planned.has(x.id))fail('topic never planned',x.id);
const noq=T.filter(x=>x.id!='sheet'&&!Q.some(q=>q.t==x.id));if(noq.length)fail('no questions',noq.map(x=>x.id));
// GMAT Club sets: every topic has at least one, and every link is a distinct, well-formed address
{const links=[];for(const x of T){if(x.id=='sheet')continue;const l=CLUB_SETS[x.id];if(!l){fail('no club set',x.id);continue}for(const [n,f,g] of l)for(const i of [0,1,2]){const u=clubUrl(f,g,i);links.push(u);if(!/^https:\/\/gmatclub\.com\/forum\/[a-z-]+-\d+\/\?selected_tags%5B0%5D=\d+(&selected_tags%5B1%5D=\d+)?$/.test(u))fail('club link',n,u)}}
 if(new Set(links).size!=links.length)fail('repeated club links');for(const id in CLUB_SETS)if(!tid.has(id))fail('club topic',id);console.log('club links',links.length)}
const pos=[0,0,0,0,0];Q.filter(q=>q.k=='mc').forEach(q=>pos[q.a]++);
console.log('questions',Q.length,'answers recomputed',ok,'failures',bad,'| key positions A-E',pos.join(' '));
console.log('hours per day',DAYS.map(d=>(sum(d.k.map(x=>x[1]))/60).toFixed(1)).join(' '),'| must-do',DAYS.map(d=>(sum(d.k.filter(x=>x[5]).map(x=>x[1]))/60).toFixed(1)).join(' '));
const by={};Q.forEach(q=>by[q.t]=(by[q.t]||0)+1);console.log(JSON.stringify(by));
process.exit(bad?1:0);
