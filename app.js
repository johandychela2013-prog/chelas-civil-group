/* ====== DATOS DE LA EMPRESA ====== */
const EMPRESA={whatsapp:'593990922623'};
const $=(q,p=document)=>p.querySelector(q),$$=(q,p=document)=>[...p.querySelectorAll(q)];
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches,cel=matchMedia('(max-width:960px)');
const CAPAS={"placa": "img/p_placa.webp", "dia": "img/p_dia.webp", "noche": "img/p_noche.webp", "mapa": "img/p_mapa.png"},TRAZO=[["cable", [[433.0, 121.2], [408.7, 145.0], [382.1, 168.8], [350.6, 193.8], [316.6, 222.5], [281.1, 250.0], [240.7, 282.5], [196.3, 312.5], [145.4, 350.0], [88.9, 390.0], [26.7, 432.5], [-33.9, 473.8]]], ["cable", [[491.1, 107.5], [466.9, 130.0], [442.6, 150.0], [410.3, 178.8], [380.5, 203.8], [345.7, 233.8], [305.3, 263.8], [261.7, 298.8], [211.6, 337.5], [155.9, 380.0], [88.9, 430.0], [14.5, 485.0], [-33.9, 517.5]]], ["cable", [[492.7, 107.5], [502.4, 122.5], [518.6, 152.5], [534.7, 187.5], [552.5, 223.8], [570.3, 255.0], [586.4, 285.0], [601.0, 312.5], [613.9, 332.5], [628.4, 355.0], [651.1, 392.5], [673.7, 425.0], [701.1, 462.5], [730.2, 495.0], [761.7, 522.5], [798.1, 545.0]]], ["cable", [[458.8, 165.0], [483.0, 205.0], [502.4, 237.5], [534.7, 285.0], [569.5, 332.5], [601.0, 377.5], [628.4, 415.0], [662.4, 452.5], [693.1, 485.0], [725.4, 512.5], [757.7, 532.5], [785.9, 545.0]]], ["cable", [[798.1, 545.0], [822.3, 535.0], [844.9, 515.0], [864.3, 482.5], [878.8, 445.0], [892.6, 397.5], [896.6, 382.5]]], ["cable", [[798.1, 547.5], [834.4, 537.5], [862.7, 510.0], [886.9, 465.0], [903.1, 412.5], [912.8, 385.0]]], ["torre", [[423.3, 918.8], [420.0, 737.5], [423.3, 375.0], [428.1, 130.0]]], ["torre", [[449.1, 918.8], [447.5, 700.0], [445.9, 375.0], [444.3, 137.5]]], ["torre", [[478.2, 918.8], [478.2, 700.0], [480.6, 375.0], [483.0, 125.0]]], ["torre", [[504.8, 918.8], [504.8, 700.0], [501.6, 375.0], [499.2, 112.5]]], ["torre", [[894.2, 582.5], [895.0, 385.0]]], ["torre", [[912.8, 582.5], [913.6, 385.0]]], ["torre", [[428.1, 130.0], [499.2, 125.0]]], ["torre", [[444.3, 170.0], [481.4, 167.5]]], ["torre", [[444.3, 255.0], [481.4, 253.7]]], ["torre", [[444.3, 296.2], [481.4, 295.0]]], ["torre", [[444.3, 385.0], [481.4, 383.8]]], ["torre", [[444.3, 432.5], [481.4, 432.5]]], ["torre", [[444.3, 540.0], [481.4, 541.2]]], ["torre", [[444.3, 595.0], [481.4, 597.5]]], ["tablero", [[266.6, 800.0], [345.7, 755.0], [418.4, 717.5], [468.5, 695.0], [547.7, 650.0], [612.3, 615.0], [668.8, 587.5], [741.5, 555.0], [822.3, 530.0], [940.2, 502.5]]], ["tablero", [[370.0, 818.8], [394.2, 842.5], [483.0, 787.5], [531.5, 750.0], [612.3, 695.0], [693.1, 650.0], [798.1, 587.5], [854.6, 557.5], [940.2, 515.0]]], ["pend", [[14.5, 487.5], [14.5, 810.0]]], ["pend", [[88.9, 395.0], [88.9, 797.5]]], ["pend", [[155.9, 380.0], [155.9, 800.0]]], ["pend", [[211.6, 337.5], [211.6, 800.0]]], ["pend", [[261.7, 300.0], [261.7, 795.0]]], ["pend", [[305.3, 263.8], [305.3, 772.5]]], ["pend", [[345.7, 233.8], [345.7, 752.5]]], ["pend", [[380.5, 203.8], [380.5, 735.0]]], ["pend", [[410.3, 181.2], [410.3, 720.0]]], ["pend", [[534.7, 187.5], [534.7, 657.5]]], ["pend", [[570.3, 255.0], [570.3, 637.5]]], ["pend", [[601.0, 312.5], [601.0, 622.5]]], ["pend", [[628.4, 355.0], [628.4, 607.5]]], ["pend", [[651.1, 392.5], [651.1, 596.2]]], ["pend", [[673.7, 425.0], [673.7, 586.2]]], ["pend", [[697.1, 457.5], [697.1, 575.0]]], ["pend", [[721.3, 487.5], [721.3, 565.0]]]];
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sua=(a,b,v)=>{v=lim((v-a)/(b-a));return v*v*(3-2*v)},mez=(a,b,t)=>a+(b-a)*t;
const ETAPAS={
 puente:[[0,'Diseño','Medimos el sitio y calculamos la estructura antes de mover una piedra.'],[.115,'Cimentación','La base se apoya en suelo firme y recibe todo el peso.'],[.225,'Torres','Las torres suben por tramos hasta su altura final.'],[.45,'Cables','Los cables principales pasan de una torre a la otra.'],[.6,'Tablero','La calzada avanza desde las torres hasta encontrarse.'],[.815,'Entrega','Se encienden las luces y la obra queda lista para usarse.']],
 via:[[0,'Terreno','Medimos la ladera y marcamos por dónde pasa la vía.','Vía de montaña en India. Video: Rohan Batra, Pexels'],[20,'Excavación','Cortamos el cerro y rompemos la roca con maquinaria.','Vía de montaña en India. Video: Rohan Batra, Pexels'],[45,'Base','Material nivelado y compactado por capas.','Vía de montaña en India. Video: Rohan Batra, Pexels'],[65,'Asfalto','La mezcla se extiende caliente y pareja.','Vía de montaña en India. Video: Rohan Batra, Pexels'],[85,'Compactación','El rodillo cierra la mezcla hasta dejarla firme.','Vía de montaña en India. Video: Rohan Batra, Pexels'],[100,'Entrega','La calle queda firme y lista para la gente.','Centro histórico de Quito. Video: Suarez Media, Pexels']],
 casa:[[0,'Planos','Definimos el proyecto contigo antes de mover tierra.','Video: Kampus Production, Pexels'],[20,'Cimentación','Cadenas y plintos con el hierro en su sitio.','Video: Startup MrParag, Pexels'],[40,'Columnas','Varillas a plomo y hormigón bien vibrado.','Video: Ümit Tektaş, Pexels'],[60,'Losa','Fundición sin pausas con la cuadrilla completa.','Video: Nishant Aneja, Pexels'],[80,'Paredes','Mampostería recta con sus instalaciones listas.','Video: Vikesh zen, Pexels'],[100,'Entrega','Acabados revisados y las llaves en tu mano.','Video: Alef Morais, Pexels']]};
/* ====== VIDEOS: primero el que se ve, luego el siguiente ====== */
const PX='https://videos.pexels.com/video-files/',ahorra=quieto||!!(navigator.connection&&navigator.connection.saveData);
const carga=v=>{if(v.src||ahorra)return;if(v.dataset.b){v.src='img/guaranda.mp4'}else v.src=PX+(cel.matches?v.dataset.c:v.dataset.v);v.preload='auto';if(v.dataset.r)v.defaultPlaybackRate=v.playbackRate=+v.dataset.r};
const suelta=v=>{if(v.src&&!v.dataset.b){v.pause();v.classList.remove('on');v.removeAttribute('src');v.load()}};
const toca=(L,i)=>{L.forEach((v,j)=>{if(v&&j!==i){v.pause();if(Math.abs(j-i)>2)suelta(v)}});const v=L[i],n=L[i+1];if(!v)return;carga(v);if(v.src)v.play().catch(()=>{});if(n&&!n.src){const f=()=>{if(!v.paused)carga(n)};v.readyState>3&&!v.paused?f():v.addEventListener('playing',()=>setTimeout(f,600),{once:true})}};
const para=L=>L.forEach(v=>v&&v.pause());
$$('video').forEach(v=>{v.muted=true;v.addEventListener('playing',()=>v.classList.add('on'));v.addEventListener('error',()=>v.classList.remove('on'))});
/* ====== PUENTE: una foto real que se construye por etapas ====== */
const VS='attribute vec2 a;varying vec2 v;uniform vec4 c;void main(){v=(a*.5+.5);v.y=1.-v.y;v=(v-c.xy)/c.zw;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D P,D,N,M;uniform float p,t;
void main(){vec2 u=clamp(v,0.,1.);
 float agua=smoothstep(.55,.62,u.y)*(1.-smoothstep(.74,.80,u.y));vec2 w=u+agua*vec2(sin(u.y*420.+t*1.1+u.x*60.),cos(u.x*260.+t*.8))*vec2(.00022,.00030);
 float T=texture2D(M,u).r;float a=smoothstep(T,T+.014,p);if(T>.985)a=0.;
 vec3 pl=texture2D(P,w).rgb,di=texture2D(D,u).rgb;float n=smoothstep(.80,.93,p);if(p>.80){a=max(a,smoothstep(.80,.81,p));}
 vec3 col=mix(pl,di,a);float borde=smoothstep(T-.004,T+.004,p)*(1.-smoothstep(T+.006,T+.03,p));if(T<.985&&p<.80)col+=borde*smoothstep(.06,.2,di.r-(di.g+di.b)*.5)*vec3(.16,.10,.02);
 if(n>0.){vec3 no=texture2D(N,u).rgb;float cal=clamp((no.r-no.b)*2.6,0.,1.);float x=abs(u.x-.47)/.55;float on=smoothstep(x*.62,x*.62+.22,(p-.885)/.095);
  vec3 osc=no*mix(vec3(1.),vec3(.16,.17,.24),cal);vec3 tar=di*mix(vec3(1.),vec3(.62,.46,.44),smoothstep(0.,.6,n));col=mix(mix(tar,osc,smoothstep(.35,1.,n)),no,on*smoothstep(.6,1.,n));}
 gl_FragColor=vec4(col,1.);}`;
class Puente{
 constructor(s){this.s=s;this.cv=$('canvas',s);this.p=quieto?1:0;this.m=this.p;this.et=-1;this.vis=true;this.E=ETAPAS.puente;this.listo=false;
  const g=this.g=this.cv.getContext('webgl',{alpha:false,antialias:false});this.reg();this.medir();
  this.cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.listo=false});this.cv.addEventListener('webglcontextrestored',()=>this.inicio());if(g)this.inicio();else this.simple();
  new IntersectionObserver(([e])=>{this.vis=e.isIntersecting;despierta()}).observe(s)}
 img(u){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u})}
 async simple(){this.cx=this.cv.getContext('2d');this.i2=[await this.img(CAPAS.placa),await this.img(CAPAS.dia),await this.img(CAPAS.noche)];this.listo=true;this.sucio=true;despierta()}
 async inicio(){const g=this.g,sh=(t,c)=>{const s=g.createShader(t);g.shaderSource(s,c);g.compileShader(s);return s},pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,VS));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  this.u={};for(const k of['c','p','t','P','D','N','M'])this.u[k]=g.getUniformLocation(pr,k);
  g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
  try{const I=await Promise.all(['placa','dia','noche','mapa'].map(k=>this.img(CAPAS[k])));I.forEach((im,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,i===3?g.NEAREST:g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);g.uniform1i(this.u['PDNM'[i]],i)});this.listo=true;this.sucio=true;this.plano();despierta()}
  catch(e){const n=this.cv.cloneNode();this.cv.replaceWith(n);this.cv=n;this.g=null;this.medir();this.simple()}}
 medir(){const d=Math.min(devicePixelRatio||1,cel.matches?2:1.75);this.W=this.cv.clientWidth;this.H=this.cv.clientHeight;this.cv.width=Math.round(this.W*d);this.cv.height=Math.round(this.H*d);this.y0=this.s.getBoundingClientRect().top+scrollY;this.L=this.s.offsetHeight-innerHeight;this.sucio=true}
 caja(){const r=2476/1600,W=this.W,H=this.H,p=this.p,k=cel.matches,z=k?mez(1.0,1.0,p):mez(1.0,1.07,sua(.1,.45,p))-.07*sua(.62,.95,p);let w=W,h=W/r;if(h<H){h=H;w=H*r}w*=z;h*=z;
  const fx=k?mez(mez(mez(.52,.455,sua(.02,.2,p)),.60,sua(.46,.72,p)),.50,sua(.8,.96,p)):.47,fy=k?.5:mez(.62,.52,sua(.1,.5,p));
  let x=k?W/2-fx*w:(W-w)*fx;x=Math.min(0,Math.max(W-w,x));return[x/W,(H-h)*fy/H,w/W,h/H]}
 dibuja(t){const c=this.c=this.caja();if(!this.listo)return;const g=this.g;if(g){g.viewport(0,0,this.cv.width,this.cv.height);g.uniform4fv(this.u.c,c);g.uniform1f(this.u.p,this.p);g.uniform1f(this.u.t,quieto?0:t/1000%600);g.drawArrays(g.TRIANGLES,0,3)}
  else{const z=this.cx,W=this.cv.width,H=this.cv.height,b=[c[0]*W,c[1]*H,c[2]*W,c[3]*H];z.globalAlpha=1;z.drawImage(this.i2[0],...b);z.globalAlpha=sua(.12,.8,this.p);z.drawImage(this.i2[1],...b);z.globalAlpha=sua(.82,.97,this.p);z.drawImage(this.i2[2],...b)}
  this.linea()}
 paso(t){if(!quieto)this.m=lim((scrollY-this.y0)/this.L*1.04);const d=this.m-this.p;if(Math.abs(d)>.0003)this.p+=d*.14;else this.p=this.m;this.dibuja(t);this.texto();return true}
 reg(){const s=this.s,E=this.E,r=$('.regla',s);r.style.setProperty('--cols',E.map((e,i)=>((E[i+1]||[1])[0]-e[0]).toFixed(3)+'fr').join(' '));r.innerHTML=E.map(e=>`<li><button type="button">${e[1]}</button></li>`).join('');this.li=$$('li',r);this.li.forEach((l,i)=>l.onclick=()=>{const a=E[i][0],b=(E[i+1]||[1])[0];scrollTo({top:this.y0+this.L*((i===E.length-1?1:a+(b-a)*.7)/1.04),behavior:'smooth'})});this.num=$('.n',s);this.x=$('.ini',s);this.tb=$('.tab',s);this.rg=r}
 texto(){const p=this.p,E=this.E;let i=0;E.forEach((e,j)=>{if(p>=e[0]-.002)i=j});const a=1-sua(.012,.06,p),b=sua(.045,.09,p);if(quieto){this.tb.style.display='none'}else{this.x.style.cssText=`opacity:${a};transform:translateY(${(1-a)*-40}px);visibility:${a<.02?'hidden':'visible'}`;this.tb.style.cssText=`opacity:${b};visibility:${b<.02?'hidden':'visible'}`}
  const n=Math.round(p*100);if(n!==this.nn){this.nn=n;this.num.textContent=n}this.rg.style.setProperty('--p',p);if(i!==this.et){this.et=i;this.li.forEach((l,j)=>{l.classList.toggle('ya',j<i);l.classList.toggle('hoyes',j===i)});$('.tab h2',this.s).textContent=E[i][1];$('.tab p',this.s).textContent=E[i][2]}}
 plano(){const g=$('.trazo',this.s);this.gt=g;const k=this.c||this.caja(),X=k[2]*this.W/1000,Y=k[3]*this.H/1000,largo=p=>p.slice(1).reduce((s,q,i)=>s+Math.hypot((q[0]-p[i][0])*X,(q[1]-p[i][1])*Y),0)*1.15+20;g.innerHTML=TRAZO.map(([c,p],i)=>`<path class="${c}" d="M${p.map(q=>q.join(' ')).join('L')}" style="stroke-dasharray:${largo(p).toFixed(0)} 9999;stroke-dashoffset:${largo(p).toFixed(0)};transition:stroke-dashoffset ${c==='pend'?.6:1.7}s cubic-bezier(.5,0,.2,1) ${(c==='torre'?.35:c==='cable'?1.1:c==='tablero'?1.6:2+i*.02).toFixed(2)}s"/>`).join('');requestAnimationFrame(()=>requestAnimationFrame(()=>{$$('path',g).forEach(q=>q.style.strokeDashoffset=0);setTimeout(()=>$$('path',g).forEach(q=>{q.style.strokeDasharray='none'}),4200)}))}
 linea(){if(!this.gt)return;const c=this.c,o=1-sua(.42,.60,this.p);this.gt.style.cssText=`left:${c[0]*100}%;top:${c[1]*100}%;width:${c[2]*100}%;height:${c[3]*100}%;opacity:${o};visibility:${o<.01||quieto?'hidden':'visible'}`}
}
/* ====== OBRA DE 0 A 100: cada video sube desde el suelo ====== */
class Obra{
 constructor(s){this.s=s;this.P={};$$('.pila',s).forEach(p=>this.P[p.dataset.k]={p,d:$$(':scope>div',p),v:$$(':scope>div',p).map(d=>$('video',d))});this.ol=$('ol',s);this.num=$('.n',s);this.cr=$('.credito',s);this.tb=$$('.elige button',s);this.p=0;this.m=0;this.vis=false;
  this.tb.forEach(b=>b.onclick=()=>{if(b.dataset.k===this.k)return;this.pon(b.dataset.k);const y=this.y0+2;document.documentElement.style.scrollBehavior='auto';scrollTo(0,y);document.documentElement.style.scrollBehavior='';this.p=0;despierta()});this.medir();this.pon('via');
  new IntersectionObserver(([e])=>{this.vis=e.isIntersecting;if(!this.vis){para(this.v);if(cel.matches)this.v.forEach(suelta)}else{this.et=-1;despierta()}},{rootMargin:'12% 0px'}).observe(s)}
 pon(k){if(this.v)this.v.forEach(suelta);this.k=k;Object.entries(this.P).forEach(([q,o])=>o.p.hidden=q!==k);this.d=this.P[k].d;this.v=this.P[k].v;this.E=ETAPAS[k];this.n=this.d.length;this.et=-1;this.nn=-1;this.tb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
  this.ol.innerHTML=this.E.map(e=>`<li><button type="button">${e[1]}</button><p><span>${e[2]}</span></p></li>`).join('');this.li=$$('li',this.ol);this.li.forEach((l,i)=>$('button',l).onclick=()=>scrollTo({top:this.y0+this.L*(i+.5)/this.n,behavior:quieto?'auto':'smooth'}))}
 medir(){this.y0=this.s.getBoundingClientRect().top+scrollY;this.L=this.s.offsetHeight-innerHeight}
 paso(){this.m=lim((scrollY-this.y0)/this.L,-.05,1);const d=this.m-this.p;this.p+=quieto?d:d*.16;if(Math.abs(d)<.0002)this.p=this.m;const q=this.p*this.n;
  this.d.forEach((e,i)=>{const a=i?sua(i-.30,i+.14,q):1,r=q-i;e.style.clipPath=a<1?`inset(${((1-a)*100).toFixed(2)}% 0 0 0)`:'none';e.style.setProperty('--bo',a>0&&a<1?1:0);e.style.setProperty('--y',((1-a)*100).toFixed(2)+'%');e.style.visibility=a<=0||(i<this.n-1&&q>i+1.2)?'hidden':'visible';e.style.setProperty('--z',quieto?1:(1.10-.08*lim((r+.4)/1.5)).toFixed(4))});
  const i=lim(Math.floor(q+.10),0,this.n-1),E=this.E;this.s.style.setProperty('--p',lim(this.p));
  const f=lim(q-i+.10),n=Math.round(i<this.n-1?mez(E[i][0],E[i+1][0],lim(f)):100);if(n!==this.nn){this.nn=n;this.num.textContent=n}
  if(i!==this.et&&this.vis){this.et=i;this.li.forEach((l,j)=>{l.classList.toggle('ya',j<i);l.classList.toggle('hoyes',j===i)});this.cr.textContent=E[i][3];toca(this.v,i)}
  return Math.abs(d)>.0002}
}
/* ====== NUESTRA TIERRA: videos que se cargan solo al llegar ====== */
class Tierra{
 constructor(s){this.s=s;this.e=$$('.esc',s);this.n=3;this.w=$('.ventana',s);this.wb=$('b',this.w);this.a=$('.antes',s);this.p=0;this.vis=false;this.act=-1;this.v=this.e.map(x=>$('video',x));this.h=this.e.map(x=>$('h3 b',x));this.pp=this.e.map(x=>$('.t p',x));this.m=this.e.map(x=>$('.m',x));
  this.medir();
  new IntersectionObserver(([e])=>{this.vis=e.isIntersecting;if(!this.vis){para(this.v);if(cel.matches)this.v.forEach(suelta)}else{this.act=-1;despierta()}},{rootMargin:'12% 0px'}).observe(s)}
 medir(){this.y0=this.s.getBoundingClientRect().top+scrollY;this.L=this.s.offsetHeight-innerHeight}
 toca(i){toca(this.v,i)}
 paso(){const m=lim((scrollY-this.y0)/this.L,-.02,1),d=m-this.p;this.p+=quieto?d:d*.15;if(Math.abs(d)<.0002)this.p=m;const p=lim(this.p),ab=quieto?sua(.02,.03,p):sua(.045,.20,p);
  this.w.style.visibility=this.a.style.visibility=ab>.995?'hidden':'visible';this.w.style.opacity=1-sua(.42,.80,ab);this.wb.style.transform=`scale(${mez(1,8,ab*ab*ab).toFixed(4)})`;this.a.style.opacity=1-sua(0,.3,ab);
  const q=[0,.47,.76];let act=0;this.e.forEach((x,i)=>{const en=i?sua(q[i]-.09,q[i]+.03,p):1,sal=i<2?sua(q[i+1]-.12,q[i+1]-.06,p):0;if(en>.5)act=i;x.style.visibility=en<=0||(i<2&&p>q[i+1]+.04)?'hidden':'visible';x.style.zIndex=i;this.m[i].style.clipPath=i?`inset(${((1-en)*100).toFixed(2)}% 0 0 0)`:'';x.children[1].style.opacity=sua(.8,1,en)*(1-sua(0,.4,sal));this.m[i].style.transform=quieto?'':`scale(${(1.12-.10*lim((p-(i?q[i]-.08:.1))/.4)).toFixed(4)})`;
   const tx=i?sua(q[i]-.01,q[i]+.055,p):sua(.17,.25,p);this.h[i].style.transform=`translateY(${((1-tx)*105-sal*105).toFixed(2)}%)`;this.pp[i].style.opacity=tx*(1-sal);x.lastElementChild.style.visibility=tx<=0||sal>=1?'hidden':'visible'});
  if(act!==this.act&&this.vis){this.act=act;this.toca(act)}
  const v=this.v[0];if(act===0&&v.duration&&v.classList.contains('on')){v.style.transition='none';v.style.opacity=lim(Math.min(v.currentTime,v.duration-v.currentTime)/.22)}
  this.blanco=ab<.58&&this.p>-.01;return Math.abs(d)>.0002||(act===0&&!v.paused)}
}
const tierra=new Tierra($('#tierra'));
const puente=new Puente($('#puente')),obra=new Obra($('#obras')),obras=[puente,obra,tierra];
let corre=false;const ciclo=t=>{let m=false;obras.forEach(o=>{if(o.vis&&o.paso(t))m=true});if(tierra.blanco!==tierra.bl){tierra.bl=tierra.blanco;cabeza()}if(m)requestAnimationFrame(ciclo);else corre=false};
function despierta(){if(!corre){corre=true;requestAnimationFrame(ciclo)}}
const cabeza=()=>$('.barra').classList.toggle('s',![...$$('.obra'),...(tierra.blanco===false?[tierra.s]:[]),...$$('.sec-f'),$('.fin'),$('#mesa')].some(s=>{const r=s.getBoundingClientRect();return r.top<40&&r.bottom>60}));
const cabeza2=()=>{const r=$('#mesa').getBoundingClientRect();$('.barra').classList.toggle('n',(r.top<40&&r.bottom>60)||$('.fin h2').getBoundingClientRect().top<90)};addEventListener('scroll',()=>{cabeza();cabeza2();despierta()},{passive:true});
let tm;const medirTodo=()=>{obras.forEach(o=>o.medir());cabeza();despierta()},remedir=()=>{clearTimeout(tm);tm=setTimeout(medirTodo,120)};addEventListener('resize',remedir);addEventListener('load',remedir);document.fonts&&document.fonts.ready.then(remedir);medirTodo();
/* servicios: una sola area abierta, su video se ve al lado */
{const A=$$('.area'),V=$$('.visor>div');let z=-1,ve=false;const med=i=>cel.matches?$('.mm video',A[i]):$('video',V[i]);
 const juega=()=>{const v=z>=0&&med(z);if(ve&&v){carga(v);if(v.src)v.play().catch(()=>{})}},alto=()=>{remedir()};
 const abre=(i,mueve)=>{const y=mueve?A[i].getBoundingClientRect().top:0,ant=z;if(ant>=0)$$('video',A[ant]).concat($$('video',V[ant])).forEach(v=>v.pause());z=i===ant?-1:i;A.forEach((a,j)=>{const si=j===z;a.classList.toggle('ab',si);$('button',a).setAttribute('aria-expanded',si)});if(z>=0)V.forEach((v,j)=>{v.classList.toggle('fue',j===ant);v.classList.toggle('si',j===z)});
  if(mueve&&cel.matches&&ant>=0&&ant<i){const t0=performance.now(),f=()=>{const d=A[i].getBoundingClientRect().top-y;if(Math.abs(d)>1){document.documentElement.style.scrollBehavior='auto';scrollBy(0,d);document.documentElement.style.scrollBehavior=''}if(performance.now()-t0<420)requestAnimationFrame(f)};f()}
  juega();setTimeout(alto,460)};
 A.forEach((a,i)=>$('button',a).onclick=()=>abre(i,true));abre(0);
 new IntersectionObserver(([e])=>{ve=e.isIntersecting;if(ve)juega();else $$('.areas video').forEach(v=>cel.matches?suelta(v):v.pause())},{rootMargin:'0px'}).observe($('.areas'))}
/* la foto incluida siempre se ve; con internet entra la version en alta */
{const alta=i=>{const d=i.dataset.hi,u=`https://images.pexels.com/photos/${d}/pexels-photo-${d}.jpeg?auto=compress&cs=tinysrgb&w=${innerWidth>900?2200:1300}`,n=new Image();n.onload=()=>{i.src=u};n.src=u};const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);alta(e.target)}}),{rootMargin:'900px'});$$('img[data-hi]').forEach(i=>o.observe(i))}
// calculadora
const nf=(v,d=1)=>v.toLocaleString('es-EC',{maximumFractionDigits:d,minimumFractionDigits:0});
const OBRAS={
 calle:{f:[['Largo','l',40,5,300,5,'m'],['Ancho','a',6,2,14,.5,'m'],['Sub-base','s',20,15,40,5,'cm']],
  c:v=>{const A=v.l*v.a;return[['Área',nf(A),'m²'],['Adoquines de 10 × 20 cm',nf(Math.ceil(A*50*1.05),0),'unidades'],['Arena para la cama',nf(A*.04),'m³'],['Sub-base compactada',nf(A*v.s/100),'m³']]},
  t:v=>`adoquinar una calle de ${nf(v.l)} m de largo por ${nf(v.a)} m de ancho`,
  n:'Cuenta 50 adoquines por metro cuadrado con 5 % de desperdicio y una cama de arena de 4 cm.',
  d:v=>{const s=v.s*2.2,w=60+v.a*24;let k='';const x0=(420-w)/2;for(let x=x0;x<x0+w-1;x+=12)k+=`<rect x="${x+.7}" y="70" width="${Math.min(10.6,x0+w-x-.7)}" height="13" fill="#C9CCC8"/>`;
   return `${k}<rect x="${x0}" y="84" width="${w}" height="9" fill="#E3C78F"/><rect x="${x0}" y="93" width="${w}" height="${s}" fill="url(#gr)"/><rect x="${x0-9}" y="62" width="9" height="${31+s}" fill="#9FA39F"/><rect x="${x0+w}" y="62" width="9" height="${31+s}" fill="#9FA39F"/>${cota(x0,x0+w,44,nf(v.a)+' m')}`}},
 zanja:{f:[['Longitud','l',120,10,600,10,'m'],['Profundidad','h',1.8,1,4,.1,'m'],['Diámetro','d',200,160,600,20,'mm']],
  c:v=>{const D=v.d/1000,b=D+.5,E=v.l*v.h*b;return[['Excavación',nf(E),'m³'],['Tubos de 6 m',nf(Math.ceil(v.l/6),0),'unidades'],['Relleno compactado',nf(E-v.l*Math.PI*D*D/4-v.l*b*.1),'m³'],['Pozos de revisión',nf(Math.ceil(v.l/80)+1,0),'pozos']]},
  t:v=>`una red de alcantarillado de ${nf(v.l)} m con tubería de ${nf(v.d,0)} mm`,
  n:'Zanja del ancho del tubo más 50 cm, cama de arena de 10 cm y un pozo cada 80 m como máximo.',
  d:v=>{const e=44,D=v.d/1000*e*1.5,b=D+.5*e*1.5,H=v.h*e,x=210-b/2,y=52;return `<rect x="${x}" y="${y}" width="${b}" height="${H}" fill="#A5754B"/><rect x="${x}" y="${y+H-7}" width="${b}" height="7" fill="#E3C78F"/><circle cx="210" cy="${y+H-7-D/2}" r="${D/2-2.5}" fill="#1B1E22" stroke="#E98F30" stroke-width="5"/><path d="M${210-D*.36} ${y+H-7-D*.38}A${D*.4} ${D*.4} 0 0 0 ${210+D*.36} ${y+H-7-D*.38}Z" fill="#6DB7C4"/>${cotaV(x-22,y,y+H,nf(v.h)+' m')}`}},
 losa:{f:[['Largo','l',10,3,40,.5,'m'],['Ancho','a',8,3,30,.5,'m'],['Espesor','e',15,10,30,1,'cm']],
  c:v=>{const A=v.l*v.a,V=A*v.e/100;return[['Área',nf(A),'m²'],['Hormigón',nf(V*1.05),'m³'],['Cemento',nf(Math.ceil(V*1.05*7),0),'sacos de 50 kg'],['Mezcladoras de 7 m³',nf(Math.ceil(V*1.05/7),0),'viajes']]},
  t:v=>`fundir una losa maciza de ${nf(v.l)} m por ${nf(v.a)} m`,
  n:'Losa maciza con 5 % de desperdicio y unos 7 sacos de cemento por metro cúbico para hormigón de 210 kg/cm².',
  d:v=>{const w=70+v.a*9,h=v.e*1.7,x=(420-w)/2;let k='';for(let i=x+10;i<x+w-6;i+=15)k+=`<circle cx="${i}" cy="${84+h-7}" r="2.6" fill="#B5532E"/>`;return `<rect x="${x}" y="84" width="${w}" height="${h}" fill="#C2C5C1"/><path d="M${x+6} ${84+h-3.5}H${x+w-6}" stroke="#B5532E" stroke-width="2"/>${k}<rect x="${x+8}" y="${84+h}" width="20" height="${150-h}" fill="#9FA39F"/><rect x="${x+w-28}" y="${84+h}" width="20" height="${150-h}" fill="#9FA39F"/>${cota(x,x+w,60,nf(v.a)+' m')}`}}
};
const cota=(a,b,y,t)=>`<g stroke="#fff" stroke-width="1.6"><path d="M${a} ${y}H${b}M${a} ${y-6}v12M${b} ${y-6}v12"/></g><text x="${(a+b)/2}" y="${y-10}" text-anchor="middle">${t}</text>`;
const cotaV=(x,a,b,t)=>`<g stroke="#fff" stroke-width="1.6"><path d="M${x} ${a}V${b}M${x-6} ${a}h12M${x-6} ${b}h12"/></g><text x="${x-12}" y="${(a+b)/2+5}" text-anchor="end">${t}</text>`;
let tipo='calle';const val={};Object.entries(OBRAS).forEach(([k,o])=>{val[k]={};o.f.forEach(f=>val[k][f[1]]=f[2])});
const cont=$('#campos');
const pintar=()=>{const o=OBRAS[tipo],v=val[tipo];$('#res').innerHTML=o.c(v).map(([a,b,c])=>`<div><dt>${a}</dt><dd><b>${b}</b> ${c}</dd></div>`).join('');
  $('#nota').textContent=o.n;$('#dib').innerHTML=o.d(v);$('.plano').setAttribute('viewBox',{calle:'0 10 420 185',zanja:'0 22 420 235',losa:'0 22 420 225'}[tipo]);
  const t=`Hola, quiero cotizar ${o.t(v)}.`;$('#msj').textContent=t;$('#enviar').href=`https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(t)}`};
const armarCampos=()=>{cont.innerHTML='';OBRAS[tipo].f.forEach(([n,k,,mi,ma,st,u])=>{const l=document.createElement('label');l.innerHTML=`<span>${n}</span><output>${nf(val[tipo][k],2)} ${u}</output><input type="range" min="${mi}" max="${ma}" step="${st}" value="${val[tipo][k]}">`;
  $('input',l).addEventListener('input',e=>{val[tipo][k]=+e.target.value;$('output',l).textContent=`${nf(+e.target.value,2)} ${u}`;pintar()});cont.append(l)});pintar()};
$$('input[name=obra]').forEach(i=>i.addEventListener('change',()=>{tipo=i.value;armarCampos()}));armarCampos();
/* ====== CALCULO ESTRUCTURAL: portico plano por el metodo de rigidez (t, m) ====== */
const NEC={ciudades:{Riobamba:{Z:.40,Fa:1.20,Fd:1.19,Fs:1.28},Guaranda:{Z:.35,Fa:1.25,Fd:1.28,Fs:1.19}},eta:2.48,R:8,I:1,Ct:.055,al:.9,der:.02};
const chol=(A,n)=>{for(let j=0;j<n;j++){let s=A[j*n+j];for(let k=0;k<j;k++)s-=A[j*n+k]**2;const d=A[j*n+j]=Math.sqrt(s);for(let i=j+1;i<n;i++){let q=A[i*n+j];for(let k=0;k<j;k++)q-=A[i*n+k]*A[j*n+k];A[i*n+j]=q/d}}return A};
const resuelve=(L,n,b)=>{const x=Float64Array.from(b);for(let i=0;i<n;i++){let s=x[i];for(let k=0;k<i;k++)s-=L[i*n+k]*x[k];x[i]=s/L[i*n+i]}for(let i=n-1;i>=0;i--){let s=x[i];for(let k=i+1;k<n;k++)s-=L[k*n+i]*x[k];x[i]=s/L[i*n+i]}return x};
function portico({pisos=3,luz=5,col=40,ciudad='Riobamba',vanos=3,h=3}){
 const g=9.80665,E=4.7*Math.sqrt(21)*1e6/g/1;/* kN/m2 -> t/m2 */const Et=4.7*Math.sqrt(21)*1e6/g;
 const c=col/100,hv=Math.max(.30,Math.ceil(luz/10/.05-1e-9)*.05),bv=.30,Ac=c*c,Ic=.8*c**4/12,Av=bv*hv,Iv=.5*bv*hv**3/12;
 const D=.75,Lv=.20,ny=pisos+1,nx=vanos+1,id=(i,j)=>j*nx+i,N=nx*pisos*3,dof=(i,j,k)=>j?((j-1)*nx+i)*3+k:-1;
 const K=new Float64Array(N*N),F0=new Float64Array(N),El=[];
 const arma=(i1,j1,i2,j2,A,I,w)=>{const x1=i1*luz,y1=j1*h,x2=i2*luz,y2=j2*h,L=Math.hypot(x2-x1,y2-y1),C=(x2-x1)/L,S=(y2-y1)/L,a=Et*A/L,b=12*Et*I/L**3,e=6*Et*I/L**2,f=4*Et*I/L,q=2*Et*I/L;
  const k=[[a,0,0,-a,0,0],[0,b,e,0,-b,e],[0,e,f,0,-e,q],[-a,0,0,a,0,0],[0,-b,-e,0,b,-e],[0,e,q,0,-e,f]],T=[[C,S,0,0,0,0],[-S,C,0,0,0,0],[0,0,1,0,0,0],[0,0,0,C,S,0],[0,0,0,-S,C,0],[0,0,0,0,0,1]];
  const m=[dof(i1,j1,0),dof(i1,j1,1),dof(i1,j1,2),dof(i2,j2,0),dof(i2,j2,1),dof(i2,j2,2)],fe=[0,-w*L/2,-w*L*L/12,0,-w*L/2,w*L*L/12];
  for(let r=0;r<6;r++)if(m[r]>=0){for(let s=0;s<6;s++)if(m[s]>=0){let v=0;for(let u=0;u<6;u++)for(let t=0;t<6;t++)v+=T[u][r]*k[u][t]*T[t][s];K[m[r]*N+m[s]]+=v}let v=0;for(let u=0;u<6;u++)v+=T[u][r]*fe[u];F0[m[r]]+=v}
  El.push({i1,j1,i2,j2,L,C,S,k,T,m,fe,w,viga:j1===j2})};
 const wd=1.2*D*luz+Lv*luz;
 for(let j=1;j<=pisos;j++){for(let i=0;i<nx;i++)arma(i,j-1,i,j,Ac,Ic,0);for(let i=0;i<vanos;i++)arma(i,j,i+1,j,Av,Iv,wd)}
 /* fuerzas sismicas NEC-SE-DS */
 const s=NEC.ciudades[ciudad],Wp=D*vanos*luz*luz,W=Wp*pisos,hn=pisos*h,Ta=NEC.Ct*hn**NEC.al,Tc=.55*s.Fs*s.Fd/s.Fa,Sa=NEC.eta*s.Z*s.Fa*(Ta<=Tc?1:Tc/Ta),V=NEC.I*Sa*W/NEC.R,ke=Ta<=.5?1:Ta>=2.5?2:.75+.5*Ta;
 let sm=0;for(let j=1;j<=pisos;j++)sm+=Wp*(j*h)**ke;const Fx=[];for(let j=1;j<=pisos;j++)Fx.push(V*Wp*(j*h)**ke/sm);
 const Fs=new Float64Array(N);Fx.forEach((f,j)=>{for(let i=0;i<nx;i++)Fs[dof(i,j+1,0)]+=f/nx});
 const Lc=chol(Float64Array.from(K),N),uE=resuelve(Lc,N,Fs),uG=resuelve(Lc,N,F0);
 const med=(u,j)=>{if(!j)return 0;let q=0;for(let i=0;i<nx;i++)q+=u[dof(i,j,0)];return q/nx};
 const der=[];for(let j=1;j<=pisos;j++)der.push(.75*NEC.R*(med(uE,j)-med(uE,j-1))/h);
 const u=uE.map((v,i)=>v+uG[i]);
 const extremos=(e,U,w=1)=>{const ug=e.m.map(q=>q<0?0:U[q]),ul=e.T.map(r=>r.reduce((a,v,i)=>a+v*ug[i],0));return e.k.map((r,i)=>r.reduce((a,v,j)=>a+v*ul[j],0)-w*e.fe[i])};
 El.forEach(e=>{const f=extremos(e,u);e.f=f;e.M=x=>-f[2]+f[1]*x-e.w*x*x/2});
 let Mm=0,Mc=0;El.forEach(e=>{const m=Math.max(Math.abs(e.M(0)),Math.abs(e.M(e.L)),Math.abs(e.M(e.L/2)));if(e.viga)Mm=Math.max(Mm,m);else Mc=Math.max(Mc,m)});
 /* masas y periodo del modelo */
 const M=new Float64Array(N);for(let j=1;j<=pisos;j++)for(let i=0;i<nx;i++)M[dof(i,j,0)]=Wp/g/nx;
 const modo=prev=>{let f=new Float64Array(N);for(let q=0;q<N;q++)f[q]=M[q]?(prev?Math.sin(q*1.7+1):1):0;let l=1;for(let it=0;it<60;it++){if(prev){let a=0;for(let q=0;q<N;q++)a+=prev[q]*M[q]*f[q];for(let q=0;q<N;q++)f[q]-=a*prev[q]}const y=resuelve(Lc,N,f.map((v,q)=>v*M[q]));let n=0;for(let q=0;q<N;q++)n+=y[q]*M[q]*y[q];n=Math.sqrt(n);l=n;f=y.map(v=>v/n)}return{f,T:2*Math.PI*Math.sqrt(l)}};
 const m1=modo(),m2=pisos>1?modo(m1.f):null;
 return{N,K,M,Lc,El,u,uE,uG,der,Fx,V,W,Ta,Tc,Sa,T1:m1.T,T2:m2?m2.T:m1.T/3,dof,med,nx,vanos,pisos,luz,h,c,hv,bv,hn,Mv:Mm,Mc,Z:s.Z,Fa:s.Fa,E:Et,Wp}}
/* acelerograma artificial con semilla fija y su respuesta paso a paso (Newmark, 5 % de amortiguamiento) */
function acelerograma(pga,dt=.01,dur=18){const n=Math.round(dur/dt),a=new Float64Array(n);let s=20161;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let k=0;k<70;k++){const f=.35+k*.16,w=2*Math.PI*f,q=(f/2.5)**2,G=Math.sqrt((1+4*.36*q)/((1-q)**2+4*.36*q))*(1-Math.exp(-f*f/.35)),p=r()*2*Math.PI;for(let i=0;i<n;i++)a[i]+=G*Math.sin(w*i*dt+p)}
 let m=0;for(let i=0;i<n;i++){const t=i*dt;a[i]*=t<3?(t/3)**2:t<9?1:Math.exp(-.42*(t-9));m=Math.max(m,Math.abs(a[i]))}for(let i=0;i<n;i++)a[i]*=pga/m;return a}
function sismo(p,dt=.01){const g=9.80665,N=p.N,w1=2*Math.PI/p.T1,w2=2*Math.PI/p.T2,z=.05,a0=2*z*w1*w2/(w1+w2),b0=2*z/(w1+w2),ag=acelerograma(p.Z*p.Fa*g,dt),c0=4/dt/dt,c1=2/dt;
 const Ke=Float64Array.from(p.K).map(v=>v*(1+c1*b0));for(let i=0;i<N;i++)Ke[i*N+i]+=p.M[i]*(c0+c1*a0);const L=chol(Ke,N);
 let u=new Float64Array(N),v=new Float64Array(N),a=new Float64Array(N),i=0;const Kx=x=>{const y=new Float64Array(N);for(let r=0;r<N;r++){let s=0;for(let c=0;c<N;c++)s+=p.K[r*N+c]*x[c];y[r]=s}return y};
 for(let q=0;q<N;q++)a[q]=p.M[q]?-ag[0]:0;
 return{ag,dt,get t(){return i*dt},fin:()=>i>=ag.length-1,paso(){i++;const h=new Float64Array(N),k=new Float64Array(N);for(let q=0;q<N;q++){h[q]=c0*u[q]+2*c1*v[q]+a[q];k[q]=c1*u[q]+v[q]}const Kk=Kx(k),P=new Float64Array(N);for(let q=0;q<N;q++)P[q]=-p.M[q]*ag[i]+p.M[q]*h[q]+a0*p.M[q]*k[q]+b0*Kk[q];const un=resuelve(L,N,P);for(let q=0;q<N;q++){const vn=c1*(un[q]-u[q])-v[q],an=c0*(un[q]-u[q])-2*c1*v[q]-a[q];v[q]=vn;a[q]=an}u=un;return u}}}
/* ====== MESA TECNICA ====== */
const mesa=$('#mesa');
/* --- plano por capas --- */
const CAPASP={arq:['Arquitectónico','Ambientes, medidas, puertas, ventanas y muebles a escala.',['arq','cot'],[]],est:['Estructural','Plintos, columnas, vigas y losa con sus secciones.',['est','cot'],['arq']],agua:['Agua potable','Medidor, recorrido y diámetros hasta cada aparato.',['agua'],['arq']],san:['Sanitario','Desagües, cajas de revisión, pendiente y salida a la red pública.',['san'],['arq']],ele:['Eléctrico','Luces, interruptores, tomacorrientes y tablero.',['ele'],['arq']],todo:['Todo junto','Las ingenierías en una sola lámina para encontrar choques antes de construir.',['arq','est','agua','san','ele','cot'],[]]};
const planoT={k:null,auto:!quieto,tm:0,pon(k){this.k=k;const[t,d,on,te]=CAPASP[k];$$('.k',mesa).forEach(g=>{const q=g.dataset.k,v=on.includes(q),w=te.includes(q);g.classList.toggle('on',v);g.classList.toggle('te',w);if((v||w)&&!g.classList.contains('ve')){g.classList.add('ve');setTimeout(()=>g.classList.add('fi'),1400)}});$$('.capas button',mesa).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));$('#capad').textContent=d;
  const sg=$('.capas',mesa),b=$(`.capas [data-k=${k}]`,mesa);if(cel.matches)sg.scrollTo({left:b.offsetLeft-20,behavior:quieto?'auto':'smooth'})},
 sigue(){clearTimeout(this.tm);if(!this.auto||!mesaV||pest!=='planos')return;this.tm=setTimeout(()=>{if(!this.auto)return;const o=Object.keys(CAPASP);this.pon(o[(o.indexOf(this.k)+1)%o.length]);this.sigue()},3600)}};
$('.capas',mesa).innerHTML=Object.entries(CAPASP).map(([k,v])=>`<button type="button" data-k="${k}" class="c-${k}">${v[0]}</button>`).join('');
$$('.capas button',mesa).forEach(b=>b.onclick=()=>{planoT.auto=false;planoT.pon(b.dataset.k)});
function baja(b,n){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
/* --- portico --- */
const PT={pisos:3,luz:5,col:40,ciudad:'Riobamba'},cvP=$('#portico'),cxP=cvP.getContext('2d');let por=null,sim=null,rafP=0,ap=0;
const uni=(v,d,u)=>`<b>${nf(v,d)}</b> ${u}`;
const calcula=()=>{para2();por=portico(PT);const dm=Math.max(...por.der),ok=dm<=NEC.der;por.dm=dm;$('#resp').innerHTML=[['Cortante basal',uni(por.V,1,'t')],['Peso sísmico',uni(por.W,1,'t')],['Periodo de la norma',uni(por.Ta,2,'s')],['Momento máximo en viga',uni(por.Mv,1,'t·m')]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 const v=$('#veredicto');v.className=ok?'si':'no';v.innerHTML=`<strong>Deriva ${nf(dm*100,2)} %</strong>${ok?'Cumple el límite de 2 % de la NEC para hormigón armado.':(PT.col<70?'Pasa el límite de 2 %. Sube la columna o acorta la luz.':'Pasa el límite de 2 %. Hacen falta muros estructurales.')}`;
 $('#seccion').textContent=`Columna ${PT.col} × ${PT.col} cm. Viga ${Math.round(por.bv*100)} × ${Math.round(por.hv*100)} cm. Hormigón de 210 kg/cm².`;if(!quieto){ap=0;const t0=performance.now();const f=t=>{ap=lim((t-t0)/700);ap=1-(1-ap)**3;dibP();if(ap<1&&!sim)requestAnimationFrame(f)};requestAnimationFrame(f)}else{ap=1;dibP()}};
const medP=()=>{const d=Math.min(devicePixelRatio||1,2);cvP.width=Math.round(cvP.clientWidth*d);cvP.height=Math.round(cvP.clientHeight*d);cxP.setTransform(d,0,0,d,0,0);if(por)dibP()};
function dibP(){const x=cxP,W=cvP.clientWidth,H=cvP.clientHeight,p=por,ch=W<560;if(!W)return;x.clearRect(0,0,W,H);const mi=ch?76:122,md=ch?64:150,ab=ch?92:112,ar=ch?26:34;const e=Math.min((W-mi-md)/(p.vanos*p.luz),(H-ab-ar)/p.hn),x0=mi+((W-mi-md)-e*p.vanos*p.luz)/2,y0=H-ab;
 const u=sim?sim.u:p.uE.map((v,i)=>v+p.uG[i]*.0),am=(sim?sim.am:.055*p.hn/Math.max(...p.uE.map(Math.abs).filter((v,i)=>i%3===0),1e-9))*(sim?1:ap);
 const nd=(i,j)=>{const q=p.dof(i,j,0);return q<0?[0,0,0]:[u[q],u[q+1],u[q+2]]},px=(X,Y)=>[x0+X*e,y0-Y*e];x.lineCap='round';x.lineJoin='round';
 /* suelo */
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;x.beginPath();x.moveTo(x0-e*.9,y0);x.lineTo(x0+(p.vanos*p.luz+.9)*e,y0);x.stroke();x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1;x.beginPath();for(let q=x0-e*.9;q<x0+(p.vanos*p.luz+.9)*e;q+=9){x.moveTo(q,y0);x.lineTo(q-7,y0+8)}x.stroke();
 /* original */
 x.setLineDash([4,5]);x.strokeStyle='rgba(255,255,255,.30)';x.beginPath();p.El.forEach(q=>{x.moveTo(...px(q.i1*p.luz,q.j1*p.h));x.lineTo(...px(q.i2*p.luz,q.j2*p.h))});x.stroke();x.setLineDash([]);
 /* deformada */
 const cur=(q,n=14)=>{const a=nd(q.i1,q.j1),b=nd(q.i2,q.j2),r=[];for(let k=0;k<=n;k++){const s=k/n,L=q.L,N1=1-3*s*s+2*s**3,N2=L*(s-2*s*s+s**3),N3=3*s*s-2*s**3,N4=L*(s**3-s*s),ax=(1-s)*(q.C*a[0]+q.S*a[1])+s*(q.C*b[0]+q.S*b[1]),tr=N1*(-q.S*a[0]+q.C*a[1])+N2*a[2]+N3*(-q.S*b[0]+q.C*b[1])+N4*b[2];r.push(px(q.i1*p.luz+s*L*q.C+am*(ax*q.C-tr*q.S),q.j1*p.h+s*L*q.S+am*(ax*q.S+tr*q.C)))}return r};
 const tra=(r)=>{x.beginPath();r.forEach((v,k)=>k?x.lineTo(...v):x.moveTo(...v));x.stroke()};
 x.strokeStyle='#E9ECEE';p.El.forEach(q=>{x.lineWidth=Math.max(2.5,(q.viga?p.hv:p.c)*e*.62);tra(cur(q))});
 /* momentos */
 if(!sim){const mm=Math.max(p.Mv,p.Mc),em=.42*Math.min(p.h,p.luz*.6)*e/mm*ap;p.El.forEach(q=>{const c=cur(q,20),n=20,o=c.map((v,k)=>{const M=q.M(q.L*k/n)*em,[a,b]=[c[Math.max(0,k-1)],c[Math.min(n,k+1)]],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[v[0]+(-(b[1]-a[1])/l)*M*1,v[1]+((b[0]-a[0])/l)*M*1]});x.beginPath();c.forEach((v,k)=>k?x.lineTo(...v):x.moveTo(...v));o.slice().reverse().forEach(v=>x.lineTo(...v));x.closePath();x.fillStyle='rgba(255,194,26,.30)';x.fill();x.strokeStyle='#FFC21A';x.lineWidth=1.4;tra(o)})}
 /* fuerzas y derivas */
 const fs=ch?12:14.5;x.font=`600 ${fs}px Archivo,sans-serif`;x.textBaseline='middle';
 for(let j=1;j<=p.pisos;j++){const y=y0-j*p.h*e;if(!sim){const L=(ch?20:40)*p.Fx[j-1]/Math.max(...p.Fx)*ap+8,xa=x0-p.c*e*.5-8;x.strokeStyle=x.fillStyle='#FFC21A';x.lineWidth=2.4;x.beginPath();x.moveTo(xa-L,y);x.lineTo(xa-4,y);x.stroke();x.beginPath();x.moveTo(xa,y);x.lineTo(xa-9,y-5);x.lineTo(xa-9,y+5);x.fill();x.textAlign='right';x.fillText(nf(p.Fx[j-1],1)+' t',xa-L-6,y)}
  const xb=x0+p.vanos*p.luz*e+(ch?16:46),y2=y+p.h*e/2,w=ch?42:92,d=p.der[j-1],m=d>NEC.der;x.fillStyle='rgba(255,255,255,.20)';x.fillRect(xb,y2-3,w,6);x.fillStyle=m?'#FF6B5A':'#FFC21A';x.fillRect(xb,y2-3,Math.min(w,w*.7*d/NEC.der)*ap,6);x.fillStyle='#fff';x.fillRect(xb+w*.7-1,y2-8,2,16);x.textAlign='left';x.fillStyle=m?'#FF8F82':'#fff';if(p.h*e>34)x.fillText(nf(d*100,2)+' %',xb,y2-17)}
 x.fillStyle='rgba(255,255,255,.78)';x.font=`500 ${ch?12:14}px Archivo,sans-serif`;x.textAlign='left';
 const yb=y0+(ch?26:30);
 if(sim){const gx=mi*.35,gw=W-mi*.7,gy=yb+26,gh=ch?18:22,n=sim.n;x.strokeStyle='rgba(255,255,255,.42)';x.lineWidth=1;x.beginPath();for(let k=0;k<=sim.i;k++){const X=gx+gw*k/n,Y=gy-sim.ag[k*2]/sim.pg*gh;k?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.strokeStyle='#FFC21A';x.lineWidth=2;x.beginPath();for(let k=0;k<=sim.i;k++){const X=gx+gw*k/n,Y=gy-sim.te[k]/sim.mx*gh;k?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();
  x.fillText(`Suelo: hasta ${nf(sim.pg/9.80665,2)} g`,gx,H-12);x.fillStyle='#FFC21A';x.textAlign='right';x.fillText(`Techo: ${nf(Math.abs(sim.te[sim.i])*100,1)} cm. Dibujo × ${Math.round(sim.am)}`,gx+gw,H-12)}
 else{x.textAlign='center';x.fillText(W<760?'Momentos en amarillo. Derivas a la derecha.':'Diagrama de momentos en amarillo. Fuerzas sísmicas a la izquierda y derivas por piso a la derecha.',W/2,yb+14);x.fillText('Deformada ampliada para que se vea',W/2,yb+(W<760?32:36))}}
function para2(){if(sim){cancelAnimationFrame(rafP);sim=null;$('#sismo').textContent='Simular un sismo'}}
function sacude(){if(sim){para2();ap=1;dibP();return}const s=sismo(por),n=Math.floor((s.ag.length-1)/2),N=por.N,U=new Float32Array((n+1)*N),te=new Float32Array(n+1),q=por.dof(0,por.pisos,0);let mx=0;for(let k=1;k<=n;k++){s.paso();const u=s.paso();U.set(u,k*N);te[k]=u[q];mx=Math.max(mx,Math.abs(u[q]))}
 sim={ag:s.ag,n,te,mx,pg:por.Z*por.Fa*9.80665,am:Math.max(1,Math.min(40,.085*por.hn/mx)),i:0,u:U.subarray(0,N)};$('#sismo').textContent='Detener';const t0=performance.now();const f=t=>{if(!sim)return;sim.i=Math.min(n,Math.floor((t-t0)/20));sim.u=U.subarray(sim.i*N,(sim.i+1)*N);dibP();if(sim.i<n&&mesaV)rafP=requestAnimationFrame(f);else{para2();ap=1;dibP()}};rafP=requestAnimationFrame(f)}
$('#sismo').onclick=sacude;
const camP=[['Pisos','pisos',1,6,1,''],['Luz entre columnas','luz',3,7,.5,' m'],['Columna','col',30,70,5,' cm']];
$('#camposp').innerHTML=camP.map(([n,k,a,b,s,u])=>`<label><span>${n}</span><output>${nf(PT[k],1)}${u}</output><input type="range" min="${a}" max="${b}" step="${s}" value="${PT[k]}" data-k="${k}" data-u="${u}"></label>`).join('');
$$('#camposp input').forEach(i=>i.addEventListener('input',()=>{PT[i.dataset.k]=+i.value;i.previousElementSibling.textContent=nf(+i.value,1)+i.dataset.u;calcula()}));
$$('#ciudad button').forEach(b=>b.onclick=()=>{PT.ciudad=b.textContent;$$('#ciudad button').forEach(q=>q.setAttribute('aria-pressed',q===b));calcula()});
/* --- pestañas --- */
let pest='planos',mesaV=false;const abrePest=k=>{pest=k;$$('.pest button',mesa).forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===k));$$('.hoja',mesa).forEach(h=>h.hidden=h.dataset.p!==k);if(k==='estructura'){medP();calcula()}else para2();if(k==='planos'){if(!planoT.k)planoT.pon('arq');planoT.sigue()}remedir()};
$$('.pest button',mesa).forEach(b=>b.onclick=()=>abrePest(b.dataset.p));
new IntersectionObserver(([e])=>{mesaV=e.isIntersecting;if(mesaV){if(pest==='planos'){if(!planoT.k)planoT.pon('arq');planoT.sigue()}else if(pest==='estructura')dibP()}else{clearTimeout(planoT.tm);para2()}},{threshold:.18}).observe(mesa);
addEventListener('resize',()=>{if(pest==='estructura')medP()});document.fonts&&document.fonts.ready.then(()=>pest==='estructura'&&medP());
/* --- hoja de materiales en PDF --- */
$('#pdf').addEventListener('click',()=>{const o=OBRAS[tipo],v=val[tipo];let h=$('#hoja');if(!h){h=document.createElement('section');h.id='hoja';document.body.append(h)}const f=new Date().toLocaleDateString('es-EC',{day:'numeric',month:'long',year:'numeric'});
 h.innerHTML=`<header>${$('.barra .logo').innerHTML}<p>Ing. Richard Chela<br>WhatsApp 099 092 2623<br>Riobamba, Ecuador</p></header><h1>Cálculo preliminar de materiales</h1><p class="g">Para ${o.t(v)}. ${f}.</p>${$('.plano').outerHTML}<table>${o.f.map(([n,k,,,,,u])=>`<tr><td>${n}</td><td>${nf(v[k],2)} ${u}</td></tr>`).join('')}</table><h2>Materiales</h2><table>${o.c(v).map(([a,b,c])=>`<tr><td>${a}</td><td>${b} ${c}</td></tr>`).join('')}</table><p>${o.n}</p><p>Valores referenciales. La cantidad final sale de la visita y los planos.</p>`;setTimeout(()=>print(),60)});
/* ====== CLIMA EN VIVO (MET Norway) ====== */
{const S={clearsky:'despejado',fair:'casi despejado',partlycloudy:'parcialmente nublado',cloudy:'nublado',fog:'con neblina',lightrain:'lluvia ligera',rain:'lluvia',heavyrain:'lluvia fuerte',lightrainshowers:'lloviznas',rainshowers:'chubascos',heavyrainshowers:'chubascos fuertes',lightsnow:'nieve ligera',snow:'nieve',heavysnow:'nevada fuerte',lightsleet:'aguanieve',sleet:'aguanieve',lightsnowshowers:'nieve ligera',snowshowers:'nieve'};
 const zh=d=>+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hour12:false,timeZone:'America/Guayaquil'}).format(d)%24,zd=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Guayaquil'}).format(d);
 const trae=async(la,lo,al)=>{const c=new AbortController();setTimeout(()=>c.abort(),9000);const r=await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${la}&lon=${lo}&altitude=${al}`,{signal:c.signal});if(!r.ok)throw 0;return(await r.json()).properties.timeseries};
 const pinta=(el,ts)=>{const q=ts[0],s=q.data.next_1_hours||q.data.next_6_hours,k=s?s.summary.symbol_code.split('_')[0].replace('andthunder',''):'';el.textContent=`Ahora ${nf(Math.round(q.data.instant.details.air_temperature),0).replace('-','−')} °C${S[k]?' y '+S[k]:''}`;el.hidden=false};
 const fundir=ts=>{const hoy=zd(new Date()),man=zd(new Date(Date.now()+864e5)),dia=d=>{const h=ts.filter(q=>zd(new Date(q.time))===d&&q.data.next_1_hours).map(q=>[zh(new Date(q.time)),q.data.next_1_hours.details.precipitation_amount]).filter(([a])=>a>=7&&a<17);if(h.length<2)return'';const m=h.filter(([,p])=>p>=.3);return m.length?(m.length>=h.length*.7?'lluvia casi toda la jornada':`lluvia prevista desde las ${m[0][0]}:00`):'sin lluvia prevista en horas de trabajo'};const a=dia(hoy),b=dia(man);return[a&&`Hoy ${a}`,b&&`mañana ${b}`].filter(Boolean).join('. ').replace('. m','. M')};
 let ya=false;const va=async()=>{if(ya)return;ya=true;for(const el of $$('.clima'))try{const ts=await trae(...el.dataset.c.split(','));pinta(el,ts);if(el.dataset.f){const t=fundir(ts);if(t){$('#fundir').textContent=`Para fundir en Riobamba: ${t[0].toLowerCase()+t.slice(1)}. Pronóstico de MET Norway.`;$('#fundir').dataset.ok=1;fundirVe()}}$('#fuente').hidden=false}catch(e){}};
 const o=new IntersectionObserver(es=>es.some(e=>e.isIntersecting)&&va(),{rootMargin:'900px'});o.observe($('#tierra'));o.observe(mesa)}
function fundirVe(){const f=$('#fundir');f.hidden=!(f.dataset.ok&&tipo==='losa')}$$('input[name=obra]').forEach(i=>i.addEventListener('change',fundirVe));
/* ====== BUSCADOR DE SERVICIOS ====== */
{const nor=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),T=[];$$('.area').forEach(a=>{const t=$('h3 button',a).textContent;$$('li',a).forEach(l=>T.push([l.textContent,t,nor(l.textContent+' '+t+' '+(a.dataset.b||''))]))});const q=$('#busca'),r=$('#hallado'),li=$('#lista');
 q.addEventListener('input',()=>{const p=nor(q.value.trim()).split(/\s+/).filter(Boolean);if(!p.length){r.hidden=true;li.hidden=false;remedir();return}const h=T.filter(t=>p.every(w=>t[2].includes(w))).slice(0,14);li.hidden=true;r.hidden=false;
  r.innerHTML=h.length?h.map(([a,b])=>`<li><a href="https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(`Hola, quiero información sobre ${a.toLowerCase()}.`)}"><strong>${a}</strong><span>${b}</span></a></li>`).join(''):`<li><a href="https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(`Hola, necesito ayuda con: ${q.value.trim()}.`)}"><strong>Pregúntanos por «${q.value.trim().replace(/[<>&]/g,'')}»</strong><span>No está en la lista pero lo revisamos contigo</span></a></li>`;remedir()})}
/* ====== CONTACTO QUE SE GUARDA ====== */
/* ====== RECORRIDO QUE SE MUEVE SOLO ====== */
{let on=0;const b=$('#ver'),doc=document.documentElement,esp0=(ms,id)=>new Promise((r,x)=>setTimeout(()=>id===on?r():x(0),ms));
 const va0=(y,ms,id,cv)=>new Promise((r,x)=>{const a=scrollY,t0=performance.now(),f=t=>{if(id!==on)return x(0);const q=lim((t-t0)/ms),e=cv?q*q*(3-2*q):q;scrollTo(0,a+(y()-a)*e);q<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)});
 const top=q=>()=>$(q).getBoundingClientRect().top+scrollY,fin=q=>()=>top(q)()+$(q).offsetHeight-innerHeight;
 const para=()=>{if(!on)return;on=0;doc.style.scrollBehavior='';doc.classList.remove('solo');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
 window.recorrido=async(pant,rap=1)=>{const id=on=Date.now(),esp=(ms,i)=>esp0(ms/rap,i),va=(y,ms,i,cv)=>va0(y,ms/rap,i,cv);doc.style.scrollBehavior='auto';doc.classList.add('solo');if(pant&&doc.requestFullscreen&&!cel.matches){try{await doc.requestFullscreen();await new Promise(r=>setTimeout(r,500))}catch(e){}}
  try{scrollTo(0,0);await esp(900,id);await va(fin('#puente'),13000,id);await esp(1600,id);await va(top('#proceso'),1300,id,1);await esp(3400,id);await va(top('#obras'),1200,id,1);await va(fin('#obras'),24000,id);await esp(1400,id);
   await va(top('#mesa'),1300,id,1);abrePest('planos');planoT.auto=false;for(const k of['arq','est','agua','san','ele','todo']){planoT.pon(k);await esp(2300,id)}abrePest('estructura');await esp(2600,id);sacude();await esp(9000,id);
   await va(top('#servicios'),1300,id,1);const A=$$('.area h3 button');for(const i of[1,2,7]){if(cel.matches)await va(()=>A[i].getBoundingClientRect().top+scrollY-96,700,id,1);if(A[i].getAttribute('aria-expanded')!=='true')A[i].click();await esp(2300,id)}await va(top('#tierra'),1400,id,1);await va(fin('#tierra'),17000,id);await esp(1500,id);await va(top('#contacto'),1500,id,1);await esp(2500,id);para()}catch(e){}};
 ['wheel','touchstart','keydown','pointerdown'].forEach(e=>addEventListener(e,q=>{if(on&&Date.now()-on>800)para()},{passive:true}));b.addEventListener('click',()=>recorrido(true))}

setTimeout(()=>{const a=$('#abre');a&&a.remove()},3400);
$$('.wa').forEach(a=>a.href=`https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(a.dataset.m?`Hola, quiero información sobre ${a.dataset.m.toLowerCase()}.`:'Hola, quiero cotizar una obra con Chela’s Civil Group.')}`);