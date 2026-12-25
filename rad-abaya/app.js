{
const $=i=>document.getElementById(i), PHONE='96800000000', still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mixn=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t);

/* ---------- المنتجات: الأسعار والأوصاف من منشورات راد ---------- */
const items=[
 {id:'eid',n:'لبسة العيد',p:60,t:'شك خرز يدوي مع فصوص على كامل اللبسة. السعر للّبسة مع الشيلة، وتختارين أي لون تحبينه.',s:['eid2','eid1']},
 {id:'blz',n:'بليزر راد',p:27,t:'بليزر بتصميم ناعم، جيوبه وأزراره مشغولة باللؤلؤ. اللون قابل للتغيير لأي لون تحبينه، والصور على الطبيعة باللون الأسود.',s:['blz1','blz2']},
 {id:'lin',n:'عباية اللينن',p:26,t:'قماش لينن أصلي بكسرات على الجانب، وشك على الأكمام والشيلة. اللون قابل للتغيير.',s:['lin2','lin1']},
 {id:'mkh',n:'عباية المخاوير',p:38,t:'قماش ندى كوري أصلي، والفصوص مركّبة يدويًا حبّة حبّة على كامل الدانتيل.',s:['mkh2','mkh1','mkh3']},
 {id:'mauve',n:'عباية الموج',p:0,t:'موف هادئ بحافة عاجية متموّجة وأكمام بلون الحافة. متوفرة بألوان الكاتلوج.',s:['mauve1']},
 {id:'prl',n:'عباية اللؤلؤ',p:28,t:'عملية وأنيقة بقصّة جانبية، وخيط لؤلؤ ينزل على الجنب فوق شريط أبيض.',s:['prl1','prl2']},
 {id:'star',n:'عباية النجوم',p:0,t:'قماش عنّابي بلمعة خفيفة وأزرار على شكل نجوم. متوفرة بأكثر من لون.',s:['star1']},
 {id:'dan',n:'عباية الدانتيل',p:35,t:'دانتيل مبطّن بشغل شك يدوي من الأمام. القماش لعدد محدود، وتتوفر بأكثر من لون.',s:['dan1','dan2']},
 {id:'pls',n:'عباية الكسرات',p:27,t:'عباية عملية، قماش الكسرات مدموج في جوانبها وعلى الأكمام.',s:['pls1','pls2']},
 {id:'blk',n:'عباية اللؤلؤ الأسود',p:28,t:'نفس قصّة عباية اللؤلؤ، سوداء بالكامل مع خيط خرز أسود.',s:['blk1']}];
/* ---------- ألوان مأخوذة من صورة كاتلوج الأقمشة ---------- */
const cols=[['عنّابي','#6a1c28'],['كحلي','#141a33'],['زيتي','#4a3f26'],['وردي','#b98087'],['أخضر غامق','#2c4238'],['فستقي','#b1b487'],['بيج','#b3a58b'],['بترولي','#153a4c'],['موف','#6f4850'],['سماوي فاتح','#98a4ac'],['بنفسجي','#5a3355'],['أزرق سماوي','#5e89a3'],['رمادي','#5e5f5e'],['جملي','#946a52'],['كريمي','#e6dab6'],['ذهبي','#b69e5e'],['رملي','#a89879'],['أسود','#17130f']];
const price=p=>p?`<bdi>${p}</bdi> ر.ع`:'السعر عبر واتساب', N=items.length;

/* ---------- الحقيبة ---------- */
let bag=[],pick='';
try{const s=JSON.parse(localStorage.getItem('rad-bag')||'{}');bag=(s.bag||[]).filter(b=>items.some(i=>i.id===b.id));pick=s.pick||''}catch(e){}
const save=()=>{try{localStorage.setItem('rad-bag',JSON.stringify({bag,pick}))}catch(e){} $('bagN').textContent=bag.length};
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.k);toast.k=setTimeout(()=>t.classList.remove('on'),2200)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function drawBag(){
  $('lines').innerHTML=bag.length?bag.map((b,k)=>{const i=items.find(x=>x.id===b.id);return `<div class="ln"><img src="img/${i.id}.webp" alt=""><div><b>${i.n}</b><small>${esc(b.c||'لون الصورة')}${b.l?'، الطول '+esc(b.l):''}</small><small>${price(i.p)}</small></div><button type="button" data-rm="${k}">حذف</button></div>`}).join(''):'<p>حقيبتك فارغة. اختاري قطعة من العلاقة وتظهر هنا.</p>';
  const sum=bag.reduce((a,b)=>a+items.find(x=>x.id===b.id).p,0), ask=bag.some(b=>!items.find(x=>x.id===b.id).p);
  const msg='السلام عليكم، أريد أطلب من عبايات راد:\n'+bag.map((b,k)=>{const i=items.find(x=>x.id===b.id);return `${k+1}. ${i.n}، اللون: ${b.c||'لون الصورة'}${b.l?'، الطول: '+b.l:''}${i.p?'، '+i.p+' ر.ع':''}`}).join('\n')+(sum?`\nالمجموع: ${sum} ر.ع بدون التوصيل`:'');
  $('bagEnd').innerHTML=bag.length?`<div class="sum"><span>المجموع</span><span>${price(sum)}</span></div><small>${ask?'فيه قطعة سعرها يتأكد عبر واتساب. ':''}التوصيل يُدفع للمندوب عند الاستلام.</small><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}">أرسلي الطلب على واتساب</a>`:'<button class="btn" type="button" data-close>رجوع للعلاقة</button>';
}
const openBag=()=>{drawBag();$('bag').showModal()};
$('bagBtn').onclick=openBag;
function add(id,c,l){bag.push({id,c:c||'',l:l||''});save();toast('انضافت للحقيبة')}

/* ---------- صفحة القطعة ---------- */
let cur=null;
function openItem(id){
  const i=items.find(x=>x.id===id); cur={id,c:pick};
  $('shHang').innerHTML=`<img src="img/${id}.webp" alt="${i.n} على العلاقة">`;
  $('shBody').innerHTML=`<div><h2 id="shName">${i.n}</h2><p class="cost">${price(i.p)}</p></div><p>${i.t}</p>
   <div class="shots" tabindex="0" aria-label="صور ${i.n}">${i.s.map(s=>`<img src="img/${s}.webp" alt="${i.n} على الطبيعة">`).join('')}</div>
   <fieldset><legend>اللون: <span id="cN"></span></legend><div class="dots" id="dots"><button type="button" class="as" data-c="">لون الصورة</button>${cols.map(c=>`<button type="button" data-c="${c[0]}" style="--s:${c[1]}" aria-label="${c[0]}"></button>`).join('')}</div></fieldset>
   <div><label class="l" for="len">الطول أو المقاس (اختياري)</label><input id="len" inputmode="text" autocomplete="off" maxlength="24" placeholder="مثال: 56"></div>
   <div class="acts"><button class="btn" type="button" id="addIt">أضيفيها للحقيبة</button><button class="btn line" type="button" data-close>رجوع للعلاقة</button></div>`;
  mark(); if(!$('sheet').open)$('sheet').showModal(); $('sheet').scrollTop=0;
}
function mark(){$('cN').textContent=cur.c||'لون الصورة';for(const b of $('dots').children)b.setAttribute('aria-pressed',b.dataset.c===cur.c)}
document.addEventListener('click',e=>{
  const q=s=>e.target.closest(s); let b;
  if(q('[data-close]'))q('dialog').close();
  else if(b=q('#dots button')){cur.c=b.dataset.c;mark()}
  else if(q('#addIt')){add(cur.id,cur.c,$('len').value.trim());$('sheet').close();openBag()}
  else if(b=q('[data-rm]')){bag.splice(+b.dataset.rm,1);save();drawBag()}
  else if(b=q('[data-open]'))openItem(b.dataset.open);
  else if(b=q('[data-add]'))add(b.dataset.add,pick);
  else if(e.target.tagName==='DIALOG'&&e.target.id==='bag')e.target.close();
});
save();

/* ---------- المسرح: العلاقة ---------- */
const stage=$('stage'),pin=$('pin'),K=.17,gs=[];
for(let j=0;j<N*2;j++){const i=items[j%N],b=document.createElement('button');b.type='button';b.className='g';b.setAttribute('aria-label',i.n);if(j>=N){b.tabIndex=-1;b.setAttribute('aria-hidden','true')}
  b.innerHTML=`<img src="img/${i.id}.webp" alt="" ${j%N>3?'loading="lazy"':''} draggable="false">`;b.dataset.j=j;pin.insertBefore(b,$('silk'));
  const o={b,j,h:0,ht:0};b.onpointerenter=e=>{if(e.pointerType==='mouse')o.ht=1};b.onpointerleave=()=>o.ht=0;gs.push(o)}
let W,H,wg,hg,x0,y0,xv,yv,heroL,stepL,mob;
function size(){
  W=pin.clientWidth;H=pin.clientHeight;mob=W<=760;
  hg=mob?Math.min(H*.565,W*1.42):Math.min(H*.86,W*.66);wg=hg*.7308;
  x0=W*(mob?.6:.74);y0=H*(mob?.115:.115);xv=W*(mob?-.08:.2);yv=H*(mob?.36:.6);
  heroL=H*1.25;stepL=H*.6;stage.style.height=heroL+stepL*(N-1)+H*1.25+'px';stage.style.setProperty('--rail',heroL+'px');
  pin.style.setProperty('--vx',(xv/W*100+(mob?12:7))+'%');pin.style.setProperty('--vy',(yv/H*100+(mob?4:3))+'%');
  for(const g of gs){g.b.style.width=wg+'px';g.b.style.height=hg+'px'}
  // العمود: خط منظور يمر من نقطة التلاشي إلى خارج الشاشة
  const P=(s,o)=>{const x=xv+(x0-xv)*s,y=yv+(y0-yv)*s;return `${x},${y+o*s}`},t=mob?3.4:4.6;
  $('bar').setAttribute('d',`M${P(.12,-t)}L${P(2.2,-t)}L${P(2.2,t)}L${P(.12,t)}Z`);
}
const top0=()=>stage.getBoundingClientRect().top+scrollY;
const goTo=i=>scrollTo({top:top0()+heroL+stepL*clamp(i,0,N-1)+2,behavior:still?'auto':'smooth'});
let shown=-1,pos=0,vel=0,phase=0,front=0;
function card(i){
  if(i===shown)return;shown=i;const it=items[i];
  $('card').innerHTML=`<div class="swap"><h2>${it.n}</h2><p class="cost">${price(it.p)}</p><p class="txt">${it.t}</p><div class="acts"><button class="btn" type="button" data-open="${it.id}">شوفي التفاصيل</button><button class="btn line" type="button" data-add="${it.id}">أضيفي للحقيبة</button></div></div>`;
  $('count').innerHTML=`<bdi>${i+1}</bdi> من <bdi>${N}</bdi>`;$('prev').disabled=!i;$('next').disabled=i===N-1;
}
$('prev').onclick=()=>goTo(front-1);$('next').onclick=()=>goTo(front+1);
for(const g of gs)g.b.addEventListener('click',()=>{if(phase<.6)return goTo(0);const i=g.j%N;i===front?openItem(items[i].id):goTo(i)});
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||phase<.6||/INPUT/.test(e.target.tagName)||e.target.closest?.('.strip'))return;const r=stage.getBoundingClientRect();if(r.bottom<H*.9||r.top>0)return;if(e.key==='ArrowLeft')goTo(front+1);if(e.key==='ArrowRight')goTo(front-1)});
let sx=null,sy;pin.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
pin.addEventListener('touchend',e=>{if(sx===null||phase<.6)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.4)goTo(front+(dx>0?1:-1));sx=null},{passive:true});
function rack(dt,now){
  const y=-stage.getBoundingClientRect().top;
  const pT=clamp(y/heroL),raw=clamp((y-heroL)/stepL,0,N-1),b=Math.floor(raw),f=raw-b,tgt=b+ease(clamp((f-.22)/.56)),k=still?1:1-Math.exp(-dt*9);
  const old=pos;pos+=(tgt-pos)*k;phase+=(pT-phase)*(still?1:1-Math.exp(-dt*7));vel+=((pos-old)/Math.max(dt,.008)-vel)*(1-Math.exp(-dt*6));
  front=Math.round(pos);card(front);
  const wall=ease(clamp((phase-.42)/.38)),inn=clamp((phase-.4)/.6),M=N*2;
  $('wall').style.opacity=wall;for(const h of document.querySelectorAll('.haze'))h.style.opacity=wall*.62;
  const he=$('hero'),ho=1-ease(clamp(phase/.36));he.style.opacity=ho;he.style.visibility=ho<.02?'hidden':'visible';
  const io=ease(clamp((phase-.8)/.2)),inf=$('info');inf.style.opacity=io;inf.style.visibility=io<.05?'hidden':'visible';
  pin.style.setProperty('--veil',wall>.5?'#d8d1ce':'#5a0809');if(y<stage.offsetHeight-40)$('top').classList.toggle('dark',wall>.5);
  for(const g of gs){
    g.h+=(g.ht-g.h)*(1-Math.exp(-dt*10));
    let d=((g.j-pos+2)%M+M)%M-2,op=1,ex=0;
    if(d<0){op=clamp(1+d*1.7);ex=-d*W*.24}
    else if(d>.02){const e=ease(clamp(inn*1.9-d*.045));d+=(1-e)*16;op=e}
    if(op<.01||d>17){g.b.style.visibility='hidden';continue}
    const lift=d>.5?g.h*.42:0,s=1/(1+K*Math.max(d-lift,-1.6)),x=xv+(x0-xv)*s+ex+lift*W*.012,yy=yv+(y0-yv)*s;
    const sw=still?0:Math.sin(now*.0011+g.j)*.5*(d<.5?1:.35)-clamp(vel*2.2,-7,7)*(1/(1+Math.abs(d)*.35));
    g.b.style.cssText=`width:${wg}px;height:${hg}px;visibility:visible;opacity:${op.toFixed(3)};z-index:${Math.round(200-d*8)};transform:translate3d(${(x-wg/2).toFixed(1)}px,${(yy-hg*.021).toFixed(1)}px,0) rotate(${sw.toFixed(2)}deg) scale(${(s*mixn(1,.88,clamp(d))).toFixed(4)},${s.toFixed(4)})`;
  }
}

/* ---------- أدوات WebGL ---------- */
const hex=h=>[1,3,5].map(i=>Math.pow(parseInt(h.substr(i,2),16)/255,2.2));
function prog(gl,v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name.replace('[0]','');u[n]=gl.getUniformLocation(p,n)}return{p,u}}

/* ---------- الأقمشة الطائرة في البداية ---------- */
const silk=(()=>{ try{
  let q=1,slow=0,pt=0;const c=$('silk'),gl=c.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:true});if(!gl)return null;
  const G=70,v=[],ix=[];for(let y=0;y<=G;y++)for(let x=0;x<=G;x++)v.push(x/G*2-1,y/G*2-1);
  for(let y=0;y<G;y++)for(let x=0;x<G;x++){const a=y*(G+1)+x;ix.push(a,a+1,a+G+1,a+1,a+G+2,a+G+1)}
  const P=prog(gl,`attribute vec2 p;uniform float T,C,S,A;uniform vec3 O,R;uniform vec2 Z;uniform float As;varying vec3 n,w;varying vec2 q;
   mat3 rx(float a){float s=sin(a),c=cos(a);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float a){float s=sin(a),c=cos(a);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rz(float a){float s=sin(a),c=cos(a);return mat3(c,s,0,-s,c,0,0,0,1);}
   vec3 f(vec2 a){float u=a.x,v=a.y;
    float h=sin(u*2.3+v*1.4+T*.9+S)*.5+sin(u*4.6-v*2.1-T*1.2+S*2.)*.2+sin(v*4.4+u*1.3+T+S*3.)*.15+sin(u*8.+v*3.+T*1.5+S)*.05;
    vec3 r=vec3(u*Z.x,v*Z.y,h*A);r.x+=.2*sin(v*2.4+T*.7+S);r.y+=.17*sin(u*2.6-T*.6+S*1.7);
    float c=C*(1.+.55*sin(v*1.6+T*.45+S)),t=r.x*c,Q=1./c-r.z;return vec3(sin(t)*Q,r.y,1./c-cos(t)*Q);}
   void main(){float e=.012;vec3 a=f(p),b=f(p+vec2(e,0)),d=f(p+vec2(0,e));mat3 M=ry(R.y)*rx(R.x)*rz(R.z);n=M*normalize(cross(b-a,d-a));w=M*a+O;q=p;
    float z=6.-w.z;gl_Position=vec4(w.x*2.1/As,w.y*2.1,z*1.02-.2,z);}`,
   `precision highp float;varying vec3 n,w;varying vec2 q;uniform vec3 K;uniform float V;
   void main(){vec3 N=normalize(n),E=normalize(vec3(0,0,6.)-w);if(dot(N,E)<0.)N=-N;
    vec3 L=normalize(vec3(.55,.9,.75)),H=normalize(L+E),L2=normalize(vec3(-.9,.1,.5));
    float d=max(dot(N,L),0.),d2=max(dot(N,L2),0.),s=pow(max(dot(N,H),0.),14.),s2=pow(max(dot(N,H),0.),70.),r=pow(1.-max(dot(N,E),0.),2.6);
    vec3 c=K*(.10+.95*d+.22*d2)+mix(K,vec3(1.,.93,.88),.4)*(s*.34+s2*.3)+K*r*.8;
    float g=max(abs(q.x),abs(q.y));c*=1.-.3*smoothstep(.965,.972,g)*(1.-smoothstep(.972,.98,g));
    c=pow(c/(1.+c*.25),vec3(1./2.2));gl_FragColor=vec4(c*V,V);}`);
  gl.useProgram(P.p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P.p,0,'p');gl.linkProgram(P.p);gl.useProgram(P.p);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const u={};for(const k of['T','C','S','A','O','R','Z','As','K','V'])u[k]=gl.getUniformLocation(P.p,k);
  // [لون، مكان البداية x y z، دوران، حجم، انحناء، نهاية x y z، تأخير]
  const L=[['#bfa98a',-3.5,2.62,-1.2,.3,.5,.5,.85,.62,.8,2.6,2.4,3.6,0],['#7c5560',-4.4,-2.75,-.9,-.4,.6,-.3,.8,.6,.9,3.8,.4,3.8,.06],['#b98087',-1.2,-2.7,-.3,.6,-.4,.8,.8,.5,.7,-3.6,1.6,3.6,.1],
   ['#5e89a3',-.75,2.5,-1.6,.2,.3,-.6,.75,.5,1,-3.8,-.8,3.4,.03],['#e9dfc0',5.0,-1.5,-.6,.4,-.7,.3,.6,.62,.8,-2.4,2.2,3.7,.13],['#2c4238',-6.7,.9,-1.6,.2,.8,.2,.9,.62,.9,3.4,-1.6,3.6,.08],['#93201f',.3,-7.6,-4.6,.1,.2,.4,1.9,1.3,.45,-.4,-.3,4.2,.16]];
  const D=new Float32Array(L.length*3);
  return{draw(now,p){const gap=now-pt;pt=now;if(gap<200)slow+=(gap-slow)*.05;if(slow>34&&q>.5){q*=.75;slow=20}const dpr=Math.min(devicePixelRatio||1,mob?1.5:1.6)*q,cw=Math.round(W*dpr),ch=Math.round(H*dpr);if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}
    gl.viewport(0,0,cw,ch);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const T=still?3:now*.001,as=W/H,m=mob?.62:clamp(as/1.75,.7,1.25);gl.uniform1f(u.As,as);
    L.map((l,i)=>{const e=clamp((p-l[13]*1.2)/(.86-l[13])),k=e*e*(2.2-1.2*e);return{l,i,k,z:mixn(l[3],l[12],k)}}).sort((a,b)=>a.z-b.z).forEach(({l,i,k,z})=>{
      if(mob&&(i===4||i===5))return;const a=Math.sin(k*Math.PI);
      gl.uniform1f(u.T,T*(i===6?.7:1)+k*7);gl.uniform1f(u.S,i*2.17);gl.uniform1f(u.C,l[9]);gl.uniform1f(u.A,.42+.2*a);
      gl.uniform3f(u.O,mixn(l[1]*m-(mob&&i===3?1.1:0),l[10]*(mob?.8:1.5),k)+Math.sin(T*.5+i)*.08,mixn(l[2]*(mob?1.02:1),l[11],k)+a*.35+Math.sin(T*.6+i*2)*.09,z);
      gl.uniform3f(u.R,l[4]+Math.sin(T*.35+i)*.18+k*2.2,l[5]+Math.cos(T*.3+i)*.2-k*2.6,l[6]+k*1.7);gl.uniform2f(u.Z,l[7]*(mob?.8:1),l[8]*1.3*(mob?.8:1));gl.uniform3fv(u.K,hex(l[0]));
      gl.uniform1f(u.V,1-clamp((p-.88)/.1));gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0)});
  },c}}catch(e){console.warn('silk',e);return null}})();

/* ---------- قماش اختيار اللون ---------- */
const lum=h=>{const c=hex(h);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
let ci=0,ca=hex(cols[0][1]),cb=ca,ct=-9,cp=[.5,.5],rip=[],clothOn=false;
const cloth=(()=>{ try{
  let q=1,slow=0,pt=0;
  const c=$('cloth'),gl=c.getContext('webgl',{antialias:false,alpha:false});if(!gl)return null;
  const P=prog(gl,`attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}`,`precision highp float;uniform vec2 R,Q;uniform float T,B;uniform vec3 A,K;uniform vec3 W[5];
   float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
   float h(vec2 p){vec2 q=mat2(.86,.5,-.5,.86)*p;q=vec2(q.x*1.5,q.y*.62);q+=.62*vec2(n(q*vec2(.8,1.5)+T*.04),n(q*.9+9.-T*.035))+.1*vec2(n(q*3.1+3.),0.);
    float a=sin(q.x*3.6+T*.10),b=sin(q.x*7.9+q.y*2.2+1.3-T*.08),c=sin(q.x*13.+q.y*3.1+n(q*2.)*3.);
    float r=.60*a+.27*b*(.7+.3*a)+.085*c+.03*sin(q.x*27.-q.y*6.);r=r-.22*r*r;
    for(int i=0;i<5;i++){float g=T-W[i].z;float d=distance(p,W[i].xy);r+=.34*exp(-d*2.6)*exp(-g*1.5)*sin(d*13.-g*7.)*step(0.,g);}return r;}
   void main(){vec2 s=gl_FragCoord.xy/R,p=(gl_FragCoord.xy-.5*R)/R.y*1.7;float e=.006;float a=h(p);
    vec3 N=normalize(vec3(-(h(p+vec2(e,0))-a)/e*.30,-(h(p+vec2(0,e))-a)/e*.30,1.));
    vec3 L=normalize(vec3(-.6,.75,.62)),E=vec3(0,0,1),H=normalize(L+E);
    float d=max(dot(N,L),0.),sp=pow(max(dot(N,H),0.),10.),s2=pow(max(dot(N,H),0.),46.),r=pow(1.-N.z,1.6);
    float m=smoothstep(-.08,.08,B-distance(p,Q)-.25*n(p*3.));vec3 k=mix(A,K,m);
    vec3 c=k*(.10+1.12*d)+mix(k,vec3(1.,.95,.9),.32)*(sp*.24+s2*.34)+k*r*.3;c*=.76+.24*smoothstep(-1.1,.6,a);
    float w=(h1(floor(gl_FragCoord.xy))-.5)*.018;c=pow(c/(1.+c*.22),vec3(1./2.2))+w;gl_FragColor=vec4(c,1);}`);
  gl.useProgram(P.p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P.p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const toP=(x,y)=>[(x-.5*c.clientWidth)/c.clientHeight*1.7,(.5*c.clientHeight-y)/c.clientHeight*1.7];
  let last=0;const poke=e=>{const r=c.getBoundingClientRect(),t=performance.now()*.001;if(t-last<.16)return;last=t;rip.unshift([...toP(e.clientX-r.left,e.clientY-r.top),t]);rip.length=Math.min(rip.length,5)};
  if(!still)$('fabric').addEventListener('pointermove',poke);
  return{toP,draw(now){const gap=now-pt;pt=now;if(gap<200)slow+=(gap-slow)*.05;if(slow>34&&q>.45){q*=.75;slow=20}const k=q*Math.min(1,1300/c.clientWidth)*Math.min(devicePixelRatio||1,1.25)*(mob?.9:.85),w=Math.round(c.clientWidth*k),hh=Math.round(c.clientHeight*k);if(c.width!==w||c.height!==hh){c.width=w;c.height=hh;gl.viewport(0,0,w,hh)}
    const T=still?4:now*.001;gl.uniform2f(P.u.R,w,hh);gl.uniform1f(P.u.T,T);gl.uniform2f(P.u.Q,cp[0],cp[1]);gl.uniform1f(P.u.B,still?9:(now*.001-ct)*2.1-.1);gl.uniform3fv(P.u.A,ca);gl.uniform3fv(P.u.K,cb);
    const f=new Float32Array(15).fill(-99);rip.forEach((r,i)=>f.set([r[0],r[1],r[2]],i*3));gl.uniform3fv(P.u.W,f);gl.drawArrays(gl.TRIANGLES,0,3)}}}catch(e){console.warn('cloth',e);return null}})();
$('sw').innerHTML=cols.map((c,i)=>`<button type="button" style="--s:${c[1]}" aria-label="${c[0]}" title="${c[0]}" aria-pressed="${!i}" data-i="${i}"></button>`).join('');
function setCol(i,ev){ci=i;ca=cb;cb=hex(cols[i][1]);ct=performance.now()*.001;const s=$('fabric');s.style.setProperty('--c',cols[i][1]);s.classList.toggle('lite',lum(cols[i][1])>.23);$('colName').textContent=cols[i][0];
  if(cloth&&ev){const r=$('cloth').getBoundingClientRect(),b=ev.currentTarget.getBoundingClientRect();cp=cloth.toP(b.left+b.width/2-r.left,b.top-r.top);rip.unshift([...cp,ct]);rip.length=Math.min(rip.length,5)}
  [...$('sw').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))}
for(const b of $('sw').children)b.onclick=e=>setCol(+b.dataset.i,e);
$('useCol').onclick=()=>{pick=cols[ci][0];save();toast(`تمام، لونك ${pick}. اختاري القطعة`);goTo(front)};

/* ---------- شريط الصور ---------- */
$('strip').innerHTML=[['mkh3','mkh'],['star1','star'],['dan1','dan'],['mauve1','mauve'],['eid2','eid'],['pls1','pls'],['lin2','lin'],['blz1','blz'],['prl1','prl'],['mkh2','mkh']].map(([s,i])=>`<button type="button" data-open="${i}" aria-label="${items.find(x=>x.id===i).n}"><img loading="lazy" src="img/${s}.webp" alt=""></button>`).join('');

/* ---------- الحلقة ---------- */
let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(stage);new IntersectionObserver(e=>clothOn=e[0].isIntersecting).observe($('fabric'));
const bar0=$('top').firstElementChild;const hd=()=>{bar0.style.transform=`translateY(${Math.max(0,34-scrollY)}px)`;const r=e=>$(e).getBoundingClientRect(),t=$('top').classList,past=stage.getBoundingClientRect().bottom<40;if(!past){t.remove('solid','wine');return}
  const h=r('hand').top<40,o=r('order').top<40;t.toggle('dark',!o&&(h||$('fabric').classList.contains('lite')));t.toggle('solid',h&&!o);t.toggle('wine',o)};
let lt=performance.now();
function frame(now){const dt=Math.min(.05,(now-lt)/1000);lt=now;
  if(!document.querySelector('#sheet[open]')){if(on){rack(dt,now);if(silk){const s=phase<.985;silk.c.style.display=s?'':'none';if(s)silk.draw(now,phase)}}
  if(clothOn&&cloth)cloth.draw(now)}hd();requestAnimationFrame(frame)}
size();addEventListener('resize',size);window.__rad={frame,rack,silk,cloth,setCol,goTo,openItem,openBag,get pos(){return pos},get phase(){return phase}};
requestAnimationFrame(frame);
window.claude?.hot?.snapshot(()=>({bag,pick}));window.claude?.hot?.ready?.(d=>{if(d?.bag&&!bag.length){bag=d.bag;pick=d.pick||'';save()}});
}
