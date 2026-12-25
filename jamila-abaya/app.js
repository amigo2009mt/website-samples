{
const LIVE=false, WA='96800000000', IG='https://www.instagram.com/reel/';
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), ease=t=>t*t*(3-2*t), mixv=(a,b,t)=>a+(b-a)*t;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const XI='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="#1d1114" stroke-width="2.200" stroke-linecap="round"/></svg>';

/* n الاسم، p السعر، c اللون، f القماش كما كتبته جميلة، g وسوم، u كود الريل، o ترتيب الحداثة، dr الدريس: 1 داخل السعر أو سعره لحاله */
const P=[
 {id:'olive',n:'عباية الباربي الزيتية',p:36,c:'زيتي غامق',f:'قماش الباربي الإندونيسي من نوع أليش',d:'شريط مطرز على الصدر والأكمام. القماش ناعم وما يتكسّر بسرعة.',g:['barbie'],u:'DfO3LBMulwM',o:3,b:'#dcc9a8'},
 {id:'vip',n:'عباية VIP بالخرز السكري',p:53,c:'أسود',f:'كريب ياباني بلون فاحم',d:'من كولكشن العيد، وشغل خرز سكري على الصدر والأكمام.',g:['jcrepe','black'],u:'DTFMF5MCFu1',o:5,b:'#ecd3bf'},
 {id:'rose',n:'عباية الورد والمخمل',p:37,c:'رمادي أزرق وعنابي',f:'بيلا كريب، والأكمام مخمل',d:'ورد مشغول وخرز باليد. لون الشيلة ممكن يتغير.',g:['bella','velvet'],u:'DhOBvGWohHa',o:1,b:'#e3b7ad'},
 {id:'gold',n:'عباية النقشة الذهبية',p:29,c:'أسود وذهبي',f:'قماش منقوش بلمسة ذهبية',d:'كلوش بأزرار ذهبية. جميلة تستقبل عليها تفصيل.',g:['black','kloosh'],u:'DSzr4xoiOS2',o:10,b:'#f0dcc0'},
 {id:'nude',n:'عباية النيود واللولو',p:48,c:'نيود ونحاسي',f:'كريب ياباني مع مخمل ناعم',d:'ورد من الخرز واللولو على الصدر، والنص التحتي مخمل.',g:['jcrepe','velvet'],u:'DhNVySwIDFe',o:2,b:'#c9d2d6'},
 {id:'navy',n:'عباية المخمل الكحلي',p:45,c:'كحلي',f:'مخمل خفيف',d:'تطريز بارز 3D بالأزرق والأحمر على الصدر والأكمام.',g:['velvet'],u:'DR-I00zCBbz',o:12,b:'#ecc9b4'},
 {id:'print',n:'البشت المطبوع',p:31,c:'مشجّر على كحلي',f:'دبل شيفون ببرنت خاص لجميلة',d:'قصة بشت والشيلة من نفس القماش. القصة والشيلة ممكن تتغير حسب طلبك.',g:['chiffon'],u:'DcDubeeOLnl',o:4,b:'#f0d9b8'},
 {id:'wani',n:'عباية واني',p:48,c:'أسود وأزرق بحري',f:'كريب ياباني خفيف بلون فاحم',d:'كم مكشكش على حافته خرز باليد باللون البحري.',g:['jcrepe','black'],u:'DReXv8liJZJ',o:13,b:'#b9d3dc'},
 {id:'burg',n:'الطقم العنابي',p:45,c:'عنابي',f:'السعر للعباية مع الدريس',d:'أوراق لامعة على الأكمام والجنب، والدريس بنفس اللون.',g:['set','kloosh'],u:'DOskinoiCuL',o:15,b:'#e7c0b6',dr:1},
 {id:'leop',n:'الطقم النمري',p:38,c:'بيج وردي ونمري',f:'كريب إندونيسي خفيف، والدريس شيفون أو حرير',d:'السعر للعباية مع الدريس، وقماش الدريس حسب طلبك.',g:['icrepe','set'],u:'DQuD-nmiNOH',o:14,b:'#8f4a52',dr:1},
 {id:'purp',n:'البليزر البنفسجي الملكي',p:38,c:'بنفسجي ورصاصي',f:'كريب ياباني عالي الجودة',d:'قصة بليزر بحافة وأكمام رصاصية.',g:['jcrepe'],u:'DSzqXrGCCrF',o:11,b:'#e9c7bd'},
 {id:'wave',n:'عباية الخطوط الفضية',p:54,c:'أسود وفضي',f:'قماش مريح',d:'خطوط فضية لامعة تنزل على الجنب.',g:['black'],u:'DS2uuUYCMqg',o:7,b:'#d3c4c0'},
 {id:'dye',n:'عباية الدبل شيفون',p:33,c:'بنفسجي ووردي متداخل',f:'دبل شيفون',d:'صيفية خفيفة، قصة كلوش وأكمام مكشكشة.',g:['chiffon','kloosh'],u:'DNOcsIoKQRe',o:18,b:'#f1d3c4'},
 {id:'beig',n:'عباية البيج الصيفية',p:26,c:'بيج وردي',f:'مزيج من قماشين',d:'صيفية خفيفة، والواجهة من قماش منقوش.',g:['summer'],u:'DNS0JGCKvZk',o:16,b:'#a8545c'},
 {id:'velv',n:'طقم المخمل والدريس',p:38,c:'كحلي رمادي',f:'مخمل خفيف، والدريس شيفون مبطن',d:'قصة كلوش. السعر للعباية مع الدريس، والدريس لحاله 12 ريال.',g:['velvet','set','kloosh'],u:'DS0QZP7CMFj',o:9,b:'#e8cdb9',dr:1},
 {id:'pais',n:'عباية الأورجنزا',p:34,c:'رمادي منقوش',f:'أورجنزا شيفون',d:'صيفية خفيفة بقصة كلوش.',g:['organza','kloosh'],u:'DNQL8tGqm-N',o:17,b:'#d9a59c'},
 {id:'burn',n:'عباية النقشة المخملية',p:48,c:'أسود وبنفسجي',f:'قماش مريح بنقشة بارزة',d:'مفتوحة ولها رباط من الأمام.',g:['black'],u:'DS7q6x8iEc2',o:6,b:'#dcb9ae'},
 {id:'mist',n:'عباية الأكمام المطرزة',p:35,c:'رمادي فاتح',f:'خامة ناعمة',d:'تطريز ورد على الأكمام. الدريس اللي معها بـ 9 ريال.',g:['set','kloosh'],u:'DS1rOOaiMHF',o:8,b:'#a8606a',dr:9}
];
const by=Object.fromEntries(P.map(p=>[p.id,p])), N=P.length;
const FAB=[['jcrepe','كريب ياباني'],['velvet','مخمل'],['chiffon','دبل شيفون'],['bella','بيلا كريب'],['barbie','باربي إندونيسي'],['icrepe','كريب إندونيسي'],['organza','أورجنزا شيفون']];
const TY=[['all','الكل'],['set','مع دريس'],['black','أسود'],['jcrepe','كريب ياباني'],['velvet','مخمل'],['chiffon','دبل شيفون'],['kloosh','كلوش']];
const LK=['burg','mist','velv','leop'];
const LOOK={burg:['الإطلالة العنابية',[['العباية والدريس العنابي','داخلين في السعر']],45],mist:['إطلالة الورد الهادي',[['العباية','35 ريال'],['الدريس الموف','9 ريال']],44],velv:['إطلالة الشتاء',[['العباية ودريس الشيفون','داخلين في السعر'],['الدريس لحاله','12 ريال']],38],leop:['الإطلالة النمرية',[['العباية والدريس النمري','داخلين في السعر']],38]};
const pieces=n=>n===1?'قطعة وحدة':n===2?'قطعتين':n>10?n+' قطعة':n+' قطع';

/* ---------- الصور ---------- */
const FW=420,FH=760,HK=88/760, IM={};
const im=(src,cb)=>{if(!IM[src]){const i=new Image();i.decoding='async';i.src='a/'+src;IM[src]=i}const i=IM[src];if(cb){if(i.complete&&i.naturalWidth)cb();else i.addEventListener('load',cb,{once:true})}return i};
const ok=i=>i.complete&&i.naturalWidth>0;
/* رسم إطار بين زاويتين */
function frame(g,img,n,a,x,y,w,h,wrap){if(!ok(img))return;const cw=img.naturalWidth/n,ch=img.naturalHeight;a=wrap?((a%n)+n)%n:clamp(a,0,n-1);const i=Math.floor(a),t=a-i,j=wrap?(i+1)%n:Math.min(n-1,i+1),A=g.globalAlpha;
 const one=(k,al)=>{if(al<=.01)return;g.globalAlpha=A*al;g.drawImage(img,k*cw,0,cw,ch,x,y,w,h)};
 if(t<.02)one(i,1);else{one(i,t<.5?1:(1-t)*2);one(j,t<.5?t*2:1)}g.globalAlpha=A}
function fit(c){const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;if(c.width!==Math.round(W*d)||c.height!==Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);g.imageSmoothingQuality='high';return[g,W,H]}
const shadow=(g,x,y,w,h,a,col='74,20,26')=>{g.save();g.translate(x,y);g.scale(w,h);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()};
function bar(g,x0,y0,w0,x1,y1,w1){const q=(a,b,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x0,y0+w0*a);g.lineTo(x1,y1+w1*a);g.lineTo(x1,y1+w1*b);g.lineTo(x0,y0+w0*b);g.fill()};q(-1,1,'#7d736d');q(-1,.45,'#b5aca5');q(-.75,-.1,'#f3eeea');q(.7,1,'#5a514d')}

/* ---------- السكة ---------- */
const rail=$('rail'), F=P.map(()=>0), TH=P.map(()=>0), TV=P.map(()=>0), X=P.map(()=>null);
let act=2,pos=2,vel=0,drag=null,auto=!still,seen=true,out=0,outT=0,last=0,geo={},user=0;
function setAct(i){i=clamp(i,0,N-1);if(i===act&&$('tgN').textContent)return;act=i;const p=P[i];$('tgN').textContent=p.n;$('tgP').innerHTML=`<span class="n">${p.p}</span> ريال`;if(user)$('live').textContent=`${p.n}، ${p.p} ريال`}
function layout(W,H){const top=$('hint').offsetTop+$('hint').offsetHeight+(W<820?26:20),bot=H-(W<820?112:124),sc=(bot-top)/(670-88),w=FW*sc,h=FH*sc,mob=W<820;geo={W,H,top,sc,w,h,mob,e:mob?Math.min(W*.62,w*.80):w*.80};geo.m=w*.13+10;geo.s=mob?Math.max(40,W*.125):(W-2*geo.m-geo.e)/(N-1)}
function rx(i){const{W,s,e,m,mob}=geo;let q=0;for(let j=0;j<N;j++)q+=F[j]*(i>j?1:i===j?.5:0);if(mob){let k=0;const a=Math.round(pos);for(let j=0;j<N;j++)k+=F[j]*(a>j?1:a===j?.5:0);return W/2-(s*(i-pos)+e*(q-k))}return W-(m+s*i+e*q)}
function pick(x){const{W,s,e,m}=geo;return clamp(Math.floor((W-x-m)/((s*(N-1)+e)/N)),0,N-1)}
function drawRail(now){const dt=Math.min(.05,(now-last)/1000||.016);last=now;
 if(auto&&!drag&&now-autoAt>1500){autoAt=now;let n=act+autoD;if(n>=N||n<0){autoD*=-1;n=act+autoD}setAct(n);if(geo.mob)target=n}
 const[g,W,H]=fit(rail);layout(W,H);
 if(geo.mob&&!drag){if(Math.abs(vel)>.4){pos=clamp(pos+vel*dt,0,N-1);vel*=Math.exp(-dt*4);target=Math.round(clamp(pos+vel*.12,0,N-1))}else{vel=0;pos+=(target-pos)*(1-Math.exp(-dt*9))}setAct(Math.round(pos))}
 const k=still?1:1-Math.exp(-dt*8);for(let i=0;i<N;i++)F[i]+=((i===act?1:0)-F[i])*k;
 out+=(outT-out)*(still?1:1-Math.exp(-dt*7));
 bar(g,0,geo.top,5,W,geo.top,5);
 const L=[...P.keys()].sort((a,b)=>F[a]-F[b]||b-a);
 for(const i of L){let x=rx(i);if(X[i]==null)X[i]=x;const v=(x-X[i])/dt;X[i]=x;
  if(!still){const tg=clamp(v*.00016,-.16,.16);TV[i]+=((tg-TH[i])*70-TV[i]*5.5)*dt;TH[i]+=TV[i]*dt}
  if(out>.002)x+=(i===act?0:(i>act?-1:1))*ease(out)*W*.9;
  if(x<-geo.w||x>W+geo.w)continue;const f=ease(F[i]),z=1+.045*f,w=geo.w*z,h=geo.h*z;
  shadow(g,x,geo.top+(676-88)*geo.sc+8,w*mixv(.13,.40,f),9,.26);
  g.save();g.translate(x,geo.top);g.rotate(TH[i]);frame(g,im(`r_${P[i].id}.webp`),5,f*4,-w/2,-h*HK,w,h);g.restore()}
 if(X[act]!=null){$('tag').style.transform=`translateX(${clamp(X[act],W<820?W/2:160,W<820?W/2:W-160)}px)`;$('tag').style.opacity=1-out}
 if(seen)requestAnimationFrame(drawRail)}
let autoAt=0,autoD=1,target=2;
const stop=()=>{auto=false;user=1};
rail.addEventListener('pointermove',e=>{const x=e.clientX-rail.getBoundingClientRect().left;if(drag){const dx=e.clientX-drag.x;if(Math.abs(dx)>4)drag.m=1;const np=clamp(drag.p+dx/(geo.s*1.15),-.3,N-.7);vel=(np-pos)/Math.max(.008,(e.timeStamp-drag.t)/1000)*.6+vel*.4;drag.t=e.timeStamp;pos=np;setAct(Math.round(pos));return}if(e.pointerType==='mouse'&&!geo.mob){stop();setAct(pick(x))}});
rail.addEventListener('pointerdown',e=>{stop();if(geo.mob){drag={x:e.clientX,p:pos,t:e.timeStamp,m:0};vel=0;rail.setPointerCapture(e.pointerId)}});
rail.addEventListener('pointerup',e=>{const d=drag;drag=null;if(d&&d.m){target=Math.round(clamp(pos+vel*.12,0,N-1));return}
 const x=e.clientX-rail.getBoundingClientRect().left;if(geo.mob){if(Math.abs(x-X[act])<geo.e*.5)openP(P[act].id);else{let b=act,m=1e9;for(let i=0;i<N;i++){const q=Math.abs(X[i]-x);if(q<m){m=q;b=i}}target=b}}else{setAct(pick(x));openP(P[act].id)}});
rail.addEventListener('pointercancel',()=>{drag=null;target=Math.round(clamp(pos,0,N-1))});
const step=d=>{stop();const n=clamp(act+d,0,N-1);if(geo.mob){vel=0;target=n}else setAct(n)};
rail.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(1);else if(e.key==='ArrowRight')step(-1);else if(e.key==='Enter'||e.key===' ')openP(P[act].id);else return;e.preventDefault()});
$('nx').onclick=()=>step(1);$('pv').onclick=()=>step(-1);$('tgB').onclick=()=>{stop();openP(P[act].id)};
new IntersectionObserver(([e])=>{const w=seen;seen=e.isIntersecting;if(seen&&!w){last=performance.now();requestAnimationFrame(drawRail)}}).observe($('top'));

/* ---------- الإطلالات ---------- */
const walk=$('walk'),FILL=['navy','print','gold','purp','rose','wave','dye','olive','nude'];let lk=-1;
const prog=s=>{const r=$(s).getBoundingClientRect(),st=$(s).firstElementChild.offsetHeight;return clamp((65-r.top)/(r.height-st))};
function setLook(i){if(i===lk)return;lk=i;const k=LK[i],[n,L,t]=LOOK[k];$('side').innerHTML=`<h3>${n}</h3><ul>${L.map(([a,b])=>`<li><span>${a}</span><b>${b}</b></li>`).join('')}<li><span>القماش</span><b>${by[k].id==='burg'?'اسألي جميلة':by[k].f.split('،')[0]}</b></li></ul><div class="tt"><span class="n">${t}</span> ريال</div><button class="btn" type="button" data-open="${k}">شوفي الإطلالة</button>`;
 [...$('stp').children].forEach((b,j)=>b.setAttribute('aria-current',j===i))}
$('stp').innerHTML=LK.map((k,i)=>`<button type="button" data-look="${i}">${by[k].c.split(' ')[0]}</button>`).join('');
function drawWalk(){const r=$('looks').getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 const t0=prog('looks')*(LK.length-1),b=Math.floor(t0),q=t0-b,t=b+ease(clamp((q-.22)/.56));setLook(Math.round(t));
 const[g,W,H]=fit(walk),mob=W<760,bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#e9e2dc');bg.addColorStop(.72,'#faf7f4');bg.addColorStop(.725,'#ddd2ca');bg.addColorStop(1,'#efe8e2');g.fillStyle=bg;g.fillRect(0,0,W,H);
 const top=mob?H*.26:H*.17,bot=mob?H-216:H*.93,sc=(bot-top)/(670-88),xf=mob?W*.40:W*.575,vx=mob?W*1.0:W*.955,vy=mob?H*.40:H*.40;
 const pt=z=>{const s=1/(1+.62*z);return[vx+(xf-vx)*s,vy+(top-vy)*s,s]};
 const A=pt(-.62),B=pt(14);bar(g,A[0],A[1],7*A[2],B[0],B[1],7*B[2]);
 const seq=[...LK,...FILL];
 for(let j=seq.length-1;j>=0;j--){const z=j-t;if(z<-.95)continue;const[x,y,s]=pt(Math.max(z,-.95)),w=FW*sc*s,h=FH*sc*s,k=seq[j],al=z<0?clamp(1+z*1.35):clamp(1.15-z*.075);if(al<=0)continue;
  g.globalAlpha=al;shadow(g,x,y+(680-88)*sc*s,w*.42,12*s,.30,'60,36,34');
  const bl=clamp((z-.25)/.9),fr=4-2*clamp(z);
  if(bl<1){const bi=j<LK.length?im(`b_${k}.webp`):0;if(bi&&Math.abs(z)<.02&&ok(bi))g.drawImage(bi,x-w/2,y-h*HK,w,h);else frame(g,im(`r_${k}.webp`),5,fr,x-w/2,y-h*HK,w,h)}
  if(bl>0){const li=im(`l_${k}.webp`);if(ok(li)){g.globalAlpha=al*bl;g.drawImage(li,x-w/2,y-h*HK,w,h)}}g.globalAlpha=1}
}

/* ---------- الأقمشة ---------- */
const pod=$('pod'),PTX={x:900,y:836};
$('fab').innerHTML=FAB.map(([k,n])=>`<button type="button" data-fab="${k}"><i></i><b>${n}</b><span>${pieces(P.filter(p=>p.g.includes(k)).length)}</span></button>`).join('');
function drawPod(){const r=$('fabrics').getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const p=prog('fabrics'),[g,W,H]=fit(pod),bg=im('podium.webp');
 const cv=Math.max(W/1800,H/1125),ox=(W-1800*cv)/2,oy=(H-1125*cv)*.62;if(ok(bg))g.drawImage(bg,ox,oy,1800*cv,1125*cv);
 const cx=ox+PTX.x*cv,py=oy+PTX.y*cv,ga=1-clamp((p-.26)/.16),gi=im('p_nude.webp'),bob=still?0:Math.sin(performance.now()/900)*4;
 const gh=(py-H*.20)/((670-118)/760)*.985,gw=gh*FW/FH;
 if(ga>0&&ok(gi)){shadow(g,cx,py+2,gw*.34,9*cv+3,.5*ga,'40,8,14');g.globalAlpha=ga;const gr=1+.10*(1-ga);g.save();g.translate(cx,py-gh*.35+bob);g.scale(gr,gr);g.drawImage(gi,-gw/2,-gh*(668/760)+gh*.35-6,gw,gh);g.restore();g.globalAlpha=1}
 const dk=clamp((p-.42)/.3)*.86;if(dk>0){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,`rgba(58,8,20,${dk*.35})`);q.addColorStop(.45,`rgba(58,8,20,${dk*.8})`);q.addColorStop(1,`rgba(42,5,14,${dk*1.1})`);g.fillStyle=q;g.fillRect(0,0,W,H)}
 const R=pod.getBoundingClientRect(),sl=$('fab').querySelectorAll('i');
 FAB.forEach(([k],i)=>{const u=clamp((p-.22-i*.022)/.46);if(u<=0)return;const b=sl[i].getBoundingClientRect(),tx=b.left-R.left+b.width/2,ty=b.top-R.top+b.height/2,a=-Math.PI*(.06+.88*i/(FAB.length-1)),bx=cx+Math.cos(a)*W*.36,by_=py-gh*.45+Math.sin(a)*H*.24,e=ease(u),q=1-e;
  const x=q*q*cx+2*q*e*(bx*1.35-cx*.35)+e*e*tx,y=q*q*(py-gh*.45)+2*q*e*(by_*1.3-(py-gh*.45)*.3)+e*e*ty,s=mixv(b.width*.4,b.width*1.32,Math.min(1,e*1.4))*(1+.75*Math.sin(Math.PI*e)),fi=im(`f_${k}.webp`),wob=still?0:Math.sin(performance.now()/1100+i*1.7);
  if(!ok(fi))return;g.save();g.globalAlpha=clamp(u*7);g.translate(x,y+wob*3);g.rotate((1-e)*(i%2?2.4:-2.2)+wob*.035);g.scale(1-.25*Math.sin(Math.PI*e*2)**2,1);g.drawImage(fi,-s/2,-s/2,s,s);g.restore()});
 $('fab').classList.toggle('on',p>.70)}
let ticking=0;const tick=()=>{ticking=0;drawWalk();drawPod();const r=$('fabrics').getBoundingClientRect();if(!still&&r.top<innerHeight&&r.bottom>0)ask()};const ask=()=>{if(!ticking){ticking=1;requestAnimationFrame(tick)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);

/* ---------- الكتالوج ---------- */
const S={bag:[],place:'',q:'',max:54,type:'all',sort:'new'};
const save=()=>{try{localStorage.setItem('jamilah1',JSON.stringify(S))}catch(e){}};
const norm=s=>s.replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[،,.]/g,' ').trim().toLowerCase();
const hay=p=>norm([p.n,p.c,p.f,p.d,...FAB.filter(f=>p.g.includes(f[0])).map(f=>f[1])].join(' '));
const pic=(p,tag='button')=>`<${tag} class="pic" ${tag==='button'?`type="button" data-open="${p.id}" aria-label="تفاصيل ${p.n}"`:''} style="background:${p.b}"><i style="background-image:url(a/r_${p.id}.webp)"></i></${tag}>`;
function drawGrid(){const ws=norm(S.q).split(/\s+/).filter(Boolean),fb=FAB.find(f=>f[0]===S.type);
 const L=P.filter(p=>(S.type==='all'||p.g.includes(S.type))&&p.p<=S.max&&ws.every(w=>{const h=hay(p),t=w.replace(/^ال/,'').replace(/ه$/,'');return h.includes(w)||t.length>1&&h.includes(t)})).sort((a,b)=>S.sort==='new'?a.o-b.o:S.sort==='lo'?a.p-b.p:b.p-a.p);
 $('count').textContent=pieces(L.length)+(fb&&!TY.some(t=>t[0]===S.type)?` ${fb[1]}`:'');$('clear').hidden=!(S.q||S.type!=='all'||S.max<54);$('maxT').textContent=S.max;$('max').value=S.max;
 for(const b of $('types').children)b.setAttribute('aria-pressed',b.dataset.t===S.type);
 $('grid').innerHTML=L.map(p=>`<article class="card">${pic(p)}<h3>${p.n}</h3><p>${p.f}</p><span class="pr"><span class="n">${p.p}</span> ريال${p.dr===1?' مع الدريس':''}</span></article>`).join('')||'<div class="none"><h3>ما لقينا قطعة بهذي المواصفات</h3><p>جربي قماش ثاني أو ارفعي الميزانية.</p><button class="btn" type="button" data-clear>شيلي الفلاتر</button></div>'}
const clearAll=()=>{S.q='';S.type='all';S.max=54;$('q').value='';drawGrid();save()};
/* تلف القطعة عند المرور عليها */
const turn=new WeakMap();const spinTo=(el,to)=>{const t=turn.get(el)||{f:4};clearInterval(t.h);turn.set(el,t);if(still)return;t.h=setInterval(()=>{if(t.f===to)return clearInterval(t.h);t.f+=Math.sign(to-t.f);el.style.backgroundPosition=t.f*25+'% 0'},75)};
$('grid').addEventListener('pointerover',e=>{const b=e.target.closest('.pic');if(b&&e.pointerType==='mouse'&&!b.contains(e.relatedTarget))spinTo(b.firstChild,2)});
$('grid').addEventListener('pointerout',e=>{const b=e.target.closest('.pic');if(b&&!b.contains(e.relatedTarget))spinTo(b.firstChild,4)});

/* ---------- نافذة القطعة ---------- */
let cur=null,ang=0,av=0,sd=null,sOn=0,goal=null;
function openP(id){stop();const i=P.findIndex(p=>p.id===id),r=$('top').getBoundingClientRect();if(!still&&r.bottom>200&&act===i&&!$('pD').open){outT=1;setTimeout(()=>{showP(id);outT=0},340)}else showP(id)}
function showP(id){const p=by[id],i=P.indexOf(p);cur=p;im(`s_${id}.webp`);im(`b_${id}.webp`);
 $('pD').innerHTML=`<button class="x" type="button" data-close aria-label="إغلاق">${XI}</button><div class="pd"><div class="spin"><canvas id="sp" tabindex="0" role="img" aria-label="${p.n}، ${p.c}. اسحبي أو استخدمي الأسهم للف القطعة"></canvas><p>اسحبي يمين ويسار ولفّيها</p></div><form class="info" id="pdF"><h2 id="pdN">${p.n}</h2><div class="big"><span class="n">${p.p}</span> ريال عماني${p.dr===1?' مع الدريس':''}</div>
 <dl><div><dt>القماش</dt><dd>${p.f}</dd></div><div><dt>اللون</dt><dd>${p.c}</dd></div><div><dt>التفاصيل</dt><dd>${p.d}</dd></div></dl>
 ${p.dr===9?'<label class="chk"><input type="checkbox" id="pdr">أضيفي الدريس الموف، 9 ريال</label>':''}
 <label class="lab" for="psz">طولك أو مقاس عبايتك</label><input class="f" type="text" id="psz" maxlength="40" placeholder="مثلًا: 160 سم، أو مقاس 56">
 <label class="lab" for="pnt">ملاحظة</label><input class="f" type="text" id="pnt" maxlength="160" placeholder="${p.id==='rose'||p.id==='print'?'مثلًا: أبغى الشيلة سادة':'أي تعديل تبينه'}">
 <div class="act"><button class="btn" type="submit">أضيفي لطلبي</button><a href="${IG+p.u}/">الفيديو الأصلي في انستقرام</a></div>
 <div class="go"><button type="button" data-open="${P[(i+N-1)%N].id}">السابقة: ${P[(i+N-1)%N].n}</button><button type="button" data-open="${P[(i+1)%N].id}">التالية: ${P[(i+1)%N].n}</button></div></form></div>`;
 if(!$('pD').open)$('pD').showModal();$('pD').scrollTop=0;ang=still?0:-200;goal=0;av=0;sd=null;const c=$('sp');
 c.addEventListener('pointerdown',e=>{sd={x:e.clientX,a:ang,t:e.timeStamp};goal=null;av=0;c.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',e=>{if(!sd)return;const n=sd.a+(e.clientX-sd.x)*.55;av=(n-ang)/Math.max(.008,(e.timeStamp-sd.t)/1000)*.5+av*.5;sd.t=e.timeStamp;ang=n});
 const up=()=>{if(sd){sd=null;goal=Math.round((ang+av*.18)/22.5)*22.5}};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 c.addEventListener('keydown',e=>{const d=e.key==='ArrowLeft'?-22.5:e.key==='ArrowRight'?22.5:0;if(d){goal=Math.round((goal??ang)/22.5)*22.5+d;e.preventDefault()}});
 if(!sOn){sOn=1;sl_=performance.now();requestAnimationFrame(drawSp)}}
let sl_=0;
function drawSp(now){const c=$('sp');if(!$('pD').open||!c){sOn=0;return}const dt=Math.min(.05,(now-sl_)/1000);sl_=now;if(goal!=null){ang+=(goal-ang)*(still?1:1-Math.exp(-dt*4.2));if(Math.abs(goal-ang)<.25)ang=goal}
 const[g,W,H]=fit(c),mob=W<760&&H<700,top=H*(mob?.07:.10),sc=Math.min((H*(mob?.86:.905)-top)/(670-88),W/(FW*.98)),w=FW*sc,h=FH*sc,x=W/2-w/2,y=top-h*HK;
 bar(g,0,top,5,W,top,5);shadow(g,W/2,top+(680-88)*sc,w*.44,12,.3);
 const a=(90-ang)/22.5,fr=((a%16)+16)%16,sp=im(`s_${cur.id}.webp`),bi=im(`b_${cur.id}.webp`),fi=Math.abs(fr-4)<.03;
 if(fi&&ok(bi))g.drawImage(bi,x,y,w,h);else if(ok(sp))frame(g,sp,16,fr,x,y,w,h,true);else frame(g,im(`r_${cur.id}.webp`),5,4,x,y,w,h);
 requestAnimationFrame(drawSp)}
$('pD').addEventListener('submit',e=>{e.preventDefault();S.bag.push({id:cur.id,sz:$('psz').value.trim(),note:$('pnt').value.trim(),dr:!!($('pdr')&&$('pdr').checked)});$('pD').close();bagN();openBag()});

/* ---------- الطلب ---------- */
const line=b=>{const p=by[b.id];return{p,t:p.p+(b.dr?9:0),d:[p.c,b.sz&&'الطول أو المقاس: '+b.sz,b.dr&&'مع الدريس الموف',b.note].filter(Boolean).join('، ')}};
const msg=()=>{const L=S.bag.map(line);return`السلام عليكم جميلة، أبغى أطلب:\n${L.map((x,i)=>`${i+1}) ${x.p.n}: ${x.d} (${x.t} ريال)\n${IG+x.p.u}/`).join('\n')}\nالمجموع: ${L.reduce((a,x)=>a+x.t,0)} ريال${S.place?`\nالتوصيل إلى: ${S.place}`:''}`};
function bagN(){$('bagN').textContent=S.bag.length;save()}
function openBag(){const L=S.bag.map(line),t=L.reduce((a,x)=>a+x.t,0);
 $('bagD').innerHTML=`<button class="x" type="button" data-close aria-label="إغلاق">${XI}</button><div class="info"><h2 id="bgN">طلبي</h2>${L.length?L.map((x,i)=>`<div class="it">${pic(x.p,'div')}<div><b>${x.p.n}</b><p>${esc(x.d)}</p><p>${x.t} ريال</p></div><button class="rm" type="button" data-rm="${i}" aria-label="احذفي ${x.p.n}">احذفي</button></div>`).join('')+`<div class="tot"><span>المجموع</span><span><span class="n">${t}</span> ريال</span></div>
 <label class="lab" for="place">ولايتك أو دولتك</label><input class="f" type="text" id="place" maxlength="60" value="${esc(S.place)}" placeholder="مثلًا: مسقط، السيب"><pre id="msgT"></pre>
 <div class="act">${LIVE?'<a class="btn" id="send">أرسلي على الواتساب</a>':'<button class="btn" type="button" id="copy">انسخي الرسالة</button>'}</div>${LIVE?'':'<p class="fine" style="margin-top:10px">هذا نموذج، فالرسالة ما تنرسل من هنا. بعد اعتماد الموقع يفتح الزر واتساب جميلة مباشرة.</p>'}`:'<p class="lead">طلبك فاضي الحين. اختاري عباية من السكة.</p><div class="act"><button class="btn" type="button" data-close>شوفي القطع</button></div>'}</div>`;
 putMsg();if(!$('bagD').open)$('bagD').showModal()}
function putMsg(){if(!$('msgT'))return;$('msgT').textContent=msg();if($('send'))$('send').href=`https://wa.me/${WA}?text=${encodeURIComponent(msg())}`}
$('bagD').addEventListener('input',e=>{if(e.target.id==='place'){S.place=e.target.value.trim();putMsg();save()}});
$('bagD').addEventListener('click',e=>{const r=e.target.closest('[data-rm]');if(r){S.bag.splice(+r.dataset.rm,1);bagN();openBag()}
 if(e.target.id==='copy')navigator.clipboard.writeText(msg()).then(()=>e.target.textContent='انتسخت',()=>{const s=getSelection(),g=document.createRange();g.selectNodeContents($('msgT'));s.removeAllRanges();s.addRange(g);e.target.textContent='حددنا لك النص، انسخيه'})});
$('bag').addEventListener('click',openBag);

/* ---------- تشغيل ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('[data-open],[data-t],[data-close],[data-clear],[data-look],[data-fab]');if(!t){if(e.target.tagName==='DIALOG')e.target.close();return}const d=t.dataset;
 if(d.open)$('pD').open?showP(d.open):openP(d.open);
 else if(d.t){S.type=d.t;drawGrid();save()}
 else if(d.fab){S.type=d.fab;S.q='';S.max=54;$('q').value='';drawGrid();save();$('pieces').scrollIntoView()}
 else if(d.look){const s=$('looks'),st=s.firstElementChild.offsetHeight;scrollTo({top:s.offsetTop-65+(s.offsetHeight-st)*(+d.look)/(LK.length-1)+ (+d.look===0?2:0),behavior:still?'auto':'smooth'})}
 else if('clear' in d)clearAll();else t.closest('dialog').close()});
$('q').addEventListener('input',e=>{S.q=e.target.value;drawGrid();save()});$('max').addEventListener('input',e=>{S.max=+e.target.value;drawGrid();save()});$('sort').addEventListener('change',e=>{S.sort=e.target.value;drawGrid();save()});$('clear').addEventListener('click',clearAll);
function start(d){let o=d&&d.bag?d:null;if(!o)try{o=JSON.parse(localStorage.getItem('jamilah1'))}catch(e){}
 if(o){for(const k in S)if(k in o&&typeof o[k]===typeof S[k])S[k]=o[k];S.bag=(Array.isArray(S.bag)?S.bag:[]).filter(b=>by[b.id])}
 if(S.type!=='all'&&!P.some(p=>p.g.includes(S.type)))S.type='all';if(!['new','lo','hi'].includes(S.sort))S.sort='new';
 $('types').innerHTML=TY.map(([k,n])=>`<button type="button" data-t="${k}">${n}</button>`).join('');$('q').value=S.q;$('sort').value=S.sort;drawGrid();bagN();
 setAct(2);P.forEach(p=>im(`r_${p.id}.webp`));requestAnimationFrame(t=>{last=t;autoAt=t+900;drawRail(t)});setLook(0);
 const later=()=>{[...LK,...FILL].forEach(k=>im(`l_${k}.webp`,ask));LK.forEach(k=>im(`b_${k}.webp`,ask));['podium.webp','p_nude.webp',...FAB.map(f=>`f_${f[0]}.webp`)].forEach(k=>im(k,ask));ask()};if(document.readyState==='complete')setTimeout(later,300);else addEventListener('load',()=>setTimeout(later,300))}
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>S);if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data);
}
