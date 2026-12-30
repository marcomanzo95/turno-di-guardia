// Il reparto in tre dimensioni. Legge lo stato del gioco e lo disegna, non lo modifica.
function creaScena(cont,suClick){
 const T=THREE,R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputEncoding=T.sRGBEncoding;cont.appendChild(R.domElement);
 const sc=new T.Scene();sc.background=new T.Color("#0a2b2d");
 const cam=new T.OrthographicCamera(-10,10,6,-6,-60,120),mira=new T.Vector3(0,0,1.2);
 sc.add(new T.HemisphereLight("#cfe6ff","#5a3b2a",.55));const sole=new T.DirectionalLight("#ffe2bd",.78);sole.position.set(7,16,10);sole.castShadow=true;sole.shadow.mapSize.set(2048,2048);Object.assign(sole.shadow.camera,{left:-18,right:18,top:14,bottom:-14,near:-20,far:50});sole.shadow.bias=-.0006;sole.shadow.normalBias=.03;sc.add(sole);
 const M=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.85,...o}),mt={};const m=(c)=>mt[c]||(mt[c]=M(c));
 const add=(g,geo,mat,x,y,z,o={})=>{const e=new T.Mesh(geo,typeof mat=="string"?m(mat):mat);e.position.set(x,y,z);if(o.r)e.rotation.set(...o.r);e.castShadow=!o.ns;e.receiveShadow=true;g.add(e);return e};
 const box=(a,b,c)=>new T.BoxGeometry(a,b,c),cil=(a,b,h,s=20)=>new T.CylinderGeometry(a,b,h,s),sf=(r)=>new T.SphereGeometry(r,24,18);
 let mondo=null,letti=[],NL=0,W=0,muroD=[];const LX=4.3;
 const lettoX=i=>(i-(NL-1)/2)*LX;
 const libera=o=>o.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material&&!Object.values(mt).includes(x.material))x.material.dispose()});const calmo=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion:reduce)").matches;
 function costruisci(n){if(mondo){sc.remove(mondo);libera(mondo)}mondo=new T.Group();sc.add(mondo);letti=[];muroD=[];NL=n;W=n*LX;
  add(mondo,box(W+13,.3,10.4),"#8a5f42",1,-.46,1.4,{ns:1});
  add(mondo,box(W,.12,4.4),"#3f8a84",0,-.06,-.6,{ns:1});for(let i=0;i<W/1.075;i++)for(let j=0;j<4;j++)if((i+j)%2)add(mondo,box(1.07,.125,1.07),"#4b9a92",-W/2+.54+i*1.075,-.055,-2.25+j*1.09,{ns:1});
  add(mondo,box(W+12,.12,4.6),"#d9b88f",1,-.06,3.9,{ns:1});
  add(mondo,box(W+.3,2.7,.22),"#f0dcc0",0,1.35,-2.85);add(mondo,box(W+.3,.5,.26),"#a8351a",0,.25,-2.83);
  for(let i=0;i<=n;i++){const x=-W/2+i*LX,mu=add(mondo,box(.16,i==0||i==n?2.7:1.5,4.3),"#f0dcc0",x,i==0||i==n?1.35:.75,-.65),co=add(mondo,box(.2,.08,4.34),"#a8351a",x,i==0||i==n?2.72:1.52,-.65);if(i==n)muroD=[mu,co]}
  for(let i=0;i<n;i++){const x=lettoX(i),g=new T.Group();g.position.set(x,0,0);mondo.add(g);
   const fin=add(g,box(1.3,1.05,.06),new T.MeshStandardMaterial({color:"#17323f",emissive:"#3c6f8f",emissiveIntensity:.55}),-.95,1.75,-2.72,{ns:1});add(g,box(1.45,.08,.1),"#fff7ea",-.95,1.2,-2.7);add(g,box(.06,1.05,.09),"#fff7ea",-.95,1.75,-2.69);const lu=add(g,cil(.13,.13,.03),new T.MeshBasicMaterial({color:"#fff0cf"}),-.65,2,-2.67,{r:[Math.PI/2,0,0],ns:1});
   add(g,box(1.35,.18,2.5),"#e9eef0",.35,.5,-1.25);add(g,box(1.25,.22,2.35),"#ffffff",.35,.68,-1.25);add(g,box(1.35,.8,.12),"#2c7a72",.35,.78,-2.52);add(g,box(.95,.2,.5),"#fff3df",.35,.88,-2.1);
   [[-.25,-2.3],[.95,-2.3],[-.25,-.2],[.95,-.2]].forEach(q=>add(g,cil(.05,.05,.42),"#8fa3a6",q[0],.21,q[1]));
   const cop=add(g,box(1.3,.34,1.35),"#2c7a72",.35,.86,-.72);add(g,box(1.32,.345,.16),"#fbf1e2",.35,.862,-1.32);
   add(g,box(.6,.7,.5),"#d9b88f",-.75,.35,-2.3);add(g,sf(.13),"#a8dcc4",-.75,.82,-2.3);
   add(g,cil(.03,.03,1.9),"#c8d3d5",1.45,.95,-2.2);add(g,box(.24,.36,.1),"#dff3ff",1.45,1.75,-2.2);add(g,cil(.22,.26,.06),"#8fa3a6",1.45,.05,-2.2);
   add(g,box(1,.72,.1),"#14292a",1.15,1.75,-2.7);const mon=add(g,box(.86,.58,.02),new T.MeshBasicMaterial({color:"#1c4a45"}),1.15,1.75,-2.635,{ns:1});const pez=[];for(let k=0;k<9;k++){pez.push(add(g,box(.07,.05,.02),new T.MeshBasicMaterial({color:"#a8dcc4"}),.8+k*.088,1.75,-2.62,{ns:1}))}
   const al=new T.PointLight("#ff5a3c",0,6);al.position.set(.4,2.2,-.6);g.add(al);
   const an=add(g,new T.RingGeometry(1.55,1.72,48),new T.MeshBasicMaterial({color:"#ff7c5c",transparent:true,opacity:0}),.35,.02,-1.1,{r:[-Math.PI/2,0,0],ns:1});
   const col=add(g,box(LX-.2,1.1,4.6),new T.MeshBasicMaterial({visible:false}),0,.55,-.5,{ns:1});col.userData.letto=i;letti.push({fin,lu,g,cop,mon,pez,al,an,col})}
  // corridoio
  const bx=W/2+3.2;add(mondo,box(3,1,.7),"#2c7a72",bx,.5,2.6);add(mondo,box(3.1,.08,.85),"#fbf1e2",bx,1.04,2.6);add(mondo,box(.5,.18,.35),"#ff7c5c",bx+.9,1.17,2.6);add(mondo,box(.62,.4,.05),"#14292a",bx-.7,1.32,2.5);
  add(mondo,box(.9,1.9,.7),"#a8351a",bx+1.2,.95,-.2);add(mondo,box(.6,.5,.05),"#ffd6b8",bx+1.2,1.35,.17);add(mondo,box(3.2,2.7,.2),"#f0dcc0",bx,1.35,-.7);
  add(mondo,cil(.3,.22,.5),"#fbf1e2",bx-1.1,.25,-.1);[0,1,2,3,4].forEach(k=>add(mondo,sf(.26),"#3f8a5a",bx-1.1+Math.cos(k*1.3)*.2,.75+k*.13,-.1+Math.sin(k*1.3)*.2));
  for(let k=0;k<4;k++){const x=-W/2-1.2-k*.95;add(mondo,box(.7,.1,.7),"#ff7c5c",x,.45,.9);add(mondo,box(.7,.7,.1),"#ff7c5c",x,.8,.55);add(mondo,cil(.04,.04,.45),"#8fa3a6",x,.22,.9)}
  add(mondo,box(4.4,2.7,.2),"#f0dcc0",-W/2-2.4,1.35,.3);
  add(mondo,box(.12,2.4,1.5),"#8fd0e8",-W/2-4.8,1.2,3.6).material=new T.MeshStandardMaterial({color:"#8fd0e8",transparent:true,opacity:.45});add(mondo,box(.2,.25,3.4),"#a8351a",-W/2-4.8,2.5,3.6)}
 function omino(o){const g=new T.Group(),c=new T.Group();g.add(c);const cap=new T.CapsuleGeometry(.24,.42,6,14);const leg=[-.12,.12].map(x=>{const l=new T.Group();l.position.set(x,.52,0);add(l,new T.CapsuleGeometry(.085,.3,4,8),o.pan||"#44606a",0,-.22,0);add(l,box(.17,.1,.27),"#fff7ea",0,-.45,.04);c.add(l);return l});
  add(c,cap,o.ves,0,.9,0);if(o.camice){add(c,cil(.27,.36,.5),o.ves,0,.62,0);add(c,box(.12,.3,.02),"#a8dcc4",0,1.02,.24)}
  const br=[-.31,.31].map(x=>{const a=new T.Group();a.position.set(x,1.12,0);add(a,new T.CapsuleGeometry(.07,.34,4,8),o.ves,0,-.2,0);add(a,sf(.085),o.pelle,0,-.45,0);c.add(a);return a});
  const te=new T.Group();te.position.set(0,1.42,0);c.add(te);add(te,sf(.27),o.pelle,0,.12,0);[-.09,.09].forEach(x=>add(te,sf(.032),"#14292a",x,.14,.25,{ns:1}));add(te,sf(.04),o.pelle,0,.07,.27);
  const cp=add(te,new T.SphereGeometry(.292,24,14,0,6.3,0,1.45),o.cap,0,.15,-.02,{r:[-.35,0,0]});if(o.lungo){add(te,new T.CapsuleGeometry(.2,.28,4,12),o.cap,0,-.02,-.16)}if(o.chignon)add(te,sf(.13),o.cap,0,.42,-.12);if(o.barba)add(te,new T.SphereGeometry(.22,18,10,0,6.3,1.75,1.2),o.cap,0,.12,.06);if(o.cuffia)add(te,box(.4,.1,.24),"#fff7ea",0,.42,-.02);
  g.userData={leg,br,te,c,via:[],vel:3.4};return g}
 const va=(g,x,z)=>{g.userData.via=[[g.position.x,3.7],[x,3.7],[x,z]]};
 function cammina(g,dt){const u=g.userData;let mv=false;if(u.via.length){const [x,z]=u.via[0],dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz),s=u.vel*dt;if(d<=s){g.position.x=x;g.position.z=z;u.via.shift()}else{g.position.x+=dx/d*s;g.position.z+=dz/d*s;const r=Math.atan2(dx,dz);let e=r-g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));g.rotation.y+=e*Math.min(1,dt*10)}mv=true}
  u.f=(u.f||0)+dt*10;const a=mv?Math.sin(u.f)*.6:0;u.leg[0].rotation.x=a;u.leg[1].rotation.x=-a;u.br[0].rotation.x=-a;u.br[1].rotation.x=a;return mv}
 const med=omino({ves:"#ffffff",camice:1,pelle:"#e3a884",cap:"#3a2a20",barba:1}),ines=omino({ves:"#2c7a72",pelle:"#d9a57f",cap:"#a7a39c",chignon:1,cuffia:0}),inf=[0,1,2].map(i=>omino({ves:["#5fb7a6","#ff9d7c","#7fa6d6"][i],pan:["#5fb7a6","#ff9d7c","#7fa6d6"][i],pelle:["#a86c48","#f0c9ab","#e3a884"][i],cap:["#1f1713","#8a3b22","#c99a4a"][i],lungo:i==1}));
 [med,ines,...inf].forEach(x=>sc.add(x));const paz={};const tr=new T.Vector3();
 function barella(){const g=new T.Group();add(g,box(.95,.12,2.1),"#ffffff",0,.72,0);add(g,box(1,.08,2.2),"#8fa3a6",0,.62,0);[[-.4,-.9],[.4,-.9],[-.4,.9],[.4,.9]].forEach(q=>add(g,cil(.03,.03,.6),"#8fa3a6",q[0],.33,q[1]));return g}
 const steso=(o,x,z)=>{o.rotation.set(0,0,0);o.position.set(x,.76,z)};
 function posaP(e,p,t,dt){const o=e.o,u=o.userData,c=u.c,s=S[p.sc],grave=p.sev>26||Object.keys(p.crisi).length,ps=grave?s.posa:"calmo";
  c.position.set(0,0,0);c.rotation.set(0,0,0);u.te.rotation.set(0,0,0);u.br.forEach(b=>b.rotation.set(0,0,0));
  if(p.stato=="attesa"){const i=e.i;o.position.set(-W/2-1.2-i*.95,.02,1);o.rotation.y=0;u.leg.forEach(l=>l.rotation.x=-1.4);u.te.rotation.x=.12+Math.sin(t*1.3+i)*.06;return}
  if(e.fase=="arriva"||e.fase=="esce"){const g=e.b;const q=g.userData.via;if(q.length){const [x,z]=q[0],dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz),k=4.4*dt;if(d<=k){g.position.x=x;g.position.z=z;q.shift()}else{g.position.x+=dx/d*k;g.position.z+=dz/d*k;let r=Math.atan2(dx,dz)-g.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r));g.rotation.y+=r*Math.min(1,dt*7)}}
   else{sc.remove(g);libera(g);if(e.fase=="esce"){sc.remove(o);libera(o);delete paz[p.id];return}e.fase="letto"}
   if(e.fase!="letto"){o.position.copy(g.position);o.rotation.y=g.rotation.y;c.rotation.x=-Math.PI/2;c.position.set(0,.98,.85);u.leg.forEach(l=>l.rotation.x=0);return}}
  const x=lettoX(p.letto)+.35;letti[p.letto].cop.visible=true;
  if(ps=="agitato"&&!p.crisi.conv&&!p.crisi.resp){letti[p.letto].cop.visible=true;const k=(t*.55+p.eta)%4,z=.75,xx=lettoX(p.letto)-1.2+(k<2?k:4-k)*1.2;o.position.set(xx,0,z);o.rotation.y=k<2?1.57:-1.57;const a=Math.sin(t*9)*.7;u.leg[0].rotation.x=a;u.leg[1].rotation.x=-a;u.br[0].rotation.x=-a*1.2;u.br[1].rotation.x=a*1.2;return}
  steso(o,x,-.45);c.rotation.x=-Math.PI/2+.28;u.leg.forEach(l=>l.rotation.x=0);c.position.y=Math.sin(t*(p.crisi.resp?.8:2)+p.eta)*.012;u.te.rotation.x=.25;
  if(p.crisi.conv&&!calmo){c.position.x=Math.sin(t*38)*.07;c.position.y+=Math.abs(Math.sin(t*31))*.08;u.br.forEach((b,i)=>b.rotation.set(-1.2+Math.sin(t*34+i)*.5,0,0));return}
  if(ps=="tremore"&&!calmo){c.position.x=Math.sin(t*30)*.022;u.br.forEach((b,i)=>b.rotation.x=-.5+Math.sin(t*26+i*2)*.16)}
  else if(ps=="rigido"){u.br[0].rotation.x=-1.5;u.br[1].rotation.x=-1.1;u.te.rotation.x=.5}
  else if(ps=="immobile"){u.br[1].rotation.set(-1.75,0,-.3)}
  else if(ps=="collo"){u.te.rotation.set(-.2,.9,.45);u.br[0].rotation.x=-1.9+Math.sin(t*3)*.1;}
  else if(ps=="febbre"){u.te.rotation.z=Math.sin(t*.9)*.25;u.br[0].rotation.set(-2.6,0,.5)}
  else if(ps=="sonno"){u.te.rotation.z=.35}}
 const pun=new T.Vector2(),ray=new T.Raycaster();let giu=null;
 R.domElement.addEventListener("pointerdown",e=>giu=[e.clientX,e.clientY]);
 R.domElement.addEventListener("pointerup",e=>{if(!giu||Math.hypot(e.clientX-giu[0],e.clientY-giu[1])>9)return;const b=R.domElement.getBoundingClientRect();pun.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(pun,cam);const h=ray.intersectObjects(letti.map(l=>l.col))[0];if(h)suClick(h.object.userData.letto)});
 const notte=new T.Color("#3c6f8f"),alba=new T.Color("#ff9a5c"),cSole=[new T.Color("#ffe2bd"),new T.Color("#ffc08a")],cFondo=[new T.Color("#0a2b2d"),new T.Color("#3a4a44")];let larV=0,F_vetrina=false,w=0,h=0,medL=null,infL=[null,null,null];
 function misura(){const b=cont.getBoundingClientRect();if(Math.abs(b.width-w)<1&&Math.abs(b.height-h)<1)return;w=b.width;h=b.height;if(w>0&&h>0)R.setSize(w,h)}
 const casaInf=i=>[W/2+1.6+i*.8,4.6];
 function inizia(n){costruisci(n);for(const k in paz){sc.remove(paz[k].o);libera(paz[k].o);if(paz[k].b){sc.remove(paz[k].b);libera(paz[k].b)}delete paz[k]}med.position.set(W/2+.6,0,4.2);ines.position.set(W/2+3.2,0,1.9);ines.rotation.y=0;inf.forEach((x,i)=>{x.position.set(...[casaInf(i)[0],0,casaInf(i)[1]]);x.userData.via=[]});medL=null;infL=[null,null,null]}
 // inquadratura: gira attorno al reparto e sceglie l'angolo in cui i letti riempiono meglio lo schermo
 const AZ=.487,EL=.595,vD=new T.Vector3(),vR=new T.Vector3(),vS=new T.Vector3();let az=AZ,el=EL,dyV=.4,pronta=false,memo="",memoV=null;
 const assi=(a,e)=>{vR.set(Math.cos(a),0,-Math.sin(a));vS.set(-Math.sin(a)*Math.sin(e),Math.cos(e),-Math.cos(a)*Math.sin(e));vD.set(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e))};
 function adatta(att){const k=[w,h,NL,att].join();if(k==memo)return memoV;const sx=-W/2-(att?1.1+att*.95:.2),e=w/h<1?.8:.62,su=F_vetrina?4:Math.min(48,h*.16),pt=[];[sx,W/2+.2].forEach(x=>pt.push([x,0,-2.9],[x,0,3.4]));[-W/2,W/2].forEach(x=>pt.push([x,2.7,-2.9]));let m=null;
  for(let a=.2;a<1.12;a+=.04){assi(a,e);let l=1e9,d=-1e9,b=1e9,t=-1e9;pt.forEach(p=>{const u=p[0]*vR.x+p[2]*vR.z,q=p[0]*vS.x+p[1]*vS.y+p[2]*vS.z;l=Math.min(l,u);d=Math.max(d,u);b=Math.min(b,q);t=Math.max(t,q)});const lar=Math.max((d-l)*w/(w-12),(t-b)*w/(h-su-8));if(!m||lar<m.lar)m={lar,a,e,x:0,y:0,z:0,cu:(l+d)/2,cv:(b+t)/2+su/2*lar/w}}
  assi(m.a,m.e);m.x=vR.x*m.cu+vS.x*m.cv;m.y=vS.y*m.cv;m.z=vR.z*m.cu+vS.z*m.cv;memo=k;return memoV=m}
 // disegna un fotogramma; sel = letto scelto
 function disegna(G,sel,t,dt,corre){misura();if(!w||!h)return;const stretto=w/h<1.25,ampio=F_vetrina&&w>520,piccolo=F_vetrina?w<=520:stretto||h<420;let q;
  if(piccolo&&sel<0)q=adatta(Math.min(4,G.paz.filter(p=>p.stato=="attesa").length));
  else if(piccolo)q={lar:Math.max(8.4,Math.min(15,6.4*w/h)),a:AZ,e:EL,x:lettoX(sel)+.1,y:.9,z:-.5};
  else{const vis=ampio?W+17:stretto?Math.max(9.5,Math.min(13,W*.6)):W+10.5,lar=Math.max(vis*(sel>=0&&!F_vetrina?.78:1),(stretto?7.4:9.6)*(sel>=0?.8:1)*w/h);q={lar,a:AZ,e:EL,x:sel>=0&&!F_vetrina?lettoX(sel)*.55+.8:stretto?0:.8,y:0,z:1.2,dy:F_vetrina?lar*h/w*.13:.4}}
  const k=calmo||!pronta?1:Math.min(1,dt*4);pronta=true;larV+=(q.lar-larV)*k;az+=(q.a-az)*k;el+=(q.e-el)*k;dyV+=((q.dy||0)-dyV)*k;mira.x+=(q.x-mira.x)*k;mira.y+=(q.y-mira.y)*k;mira.z+=(q.z-mira.z)*k;
  const lar=larV,alt=lar*h/w,ab=Math.max(0,((G.t||0)-300)/180);sole.color.copy(cSole[0]).lerp(cSole[1],ab);sc.background.copy(cFondo[0]).lerp(cFondo[1],ab);
  if(muroD[0]){const b=az>.62?.55:1;muroD[0].scale.y=b;muroD[0].position.y=1.35*b;muroD[1].position.y=2.7*b+.02}
  assi(az,el);cam.left=-lar/2;cam.right=lar/2;cam.top=alt/2;cam.bottom=-alt/2;cam.position.copy(mira).addScaledVector(vD,23.2);cam.lookAt(mira.x,mira.y+dyV,mira.z);cam.updateProjectionMatrix();
  const v=corre?dt:0;
  G.paz.forEach(p=>{let e=paz[p.id];if(!e){if(p.stato=="chiuso")return;e=paz[p.id]={o:omino({ves:"#cfe3ee",pan:"#cfe3ee",pelle:p.pelle,cap:p.cap,lungo:p.sx=="f",barba:p.sx=="m"&&p.eta%2}),fase:""};sc.add(e.o)}
   if(p.stato=="letto"&&!e.fase){e.fase="arriva";e.b=barella();e.b.position.set(-W/2-6,0,3.7);e.b.userData.via=[[lettoX(p.letto)+.35,3.7],[lettoX(p.letto)+.35,1]];sc.add(e.b)}
   if(p.stato=="chiuso"&&e.fase!="esce"){e.fase="esce";if(e.b)sc.remove(e.b);e.b=barella();e.b.position.set(p.letto<0?-W/2-1:lettoX(p.letto)+.35,0,1);e.b.userData.via=[[e.b.position.x,3.7],[W/2+9,3.7]];sc.add(e.b)}
   if(p.stato=="attesa")e.i=G.paz.filter(q=>q.stato=="attesa").indexOf(p)%4;posaP(e,p,t,dt)});
  const o=G.med[0],lp=o&&G.paz.find(p=>p.id==o.p),lm=lp?(lp.letto>=0?lp.letto:"a"):null;if(lm!==medL){medL=lm;lm===null?va(med,W/2+.6,4.2):lm=="a"?va(med,-W/2-2,2.1):va(med,lettoX(lm)-.75,-.3)}
  if(!cammina(med,dt)&&medL!==null){med.rotation.y=medL=="a"?3.14:1.9;med.userData.br[1].rotation.x=-1.1+Math.sin(t*4)*.15}
  inf.forEach((x,i)=>{x.visible=i<G.inf.length&&!(G.fuori>G.t&&i==G.inf.length-1);const k=G.inf[i],pp=k&&G.paz.find(p=>p.id==k.p),l=pp&&pp.letto>=0?pp.letto:null;if(l!==infL[i]){infL[i]=l;l===null?va(x,...casaInf(i)):va(x,lettoX(l)+1.35,-.5-i*.5)}if(!cammina(x,dt)&&l!==null){x.rotation.y=-1.9;x.userData.br.forEach((b,j)=>b.rotation.x=-1.2+Math.sin(t*7+j*2)*.2)}});
  ines.userData.te.rotation.y=Math.sin(t*.5)*.5;ines.userData.br[1].rotation.x=-.9+Math.sin(t*2)*.08;
  letti.forEach((l,i)=>{const p=G.paz.find(q=>q.stato=="letto"&&q.letto==i),cr=p&&Object.keys(p.crisi).length,c=!p?"#1c4a45":cr||p.sev>70?"#7a1f10":p.sev>42?"#7a4a10":"#14513f";l.mon.material.color.set(c);l.fin.material.emissive.copy(notte).lerp(alba,ab);l.fin.material.emissiveIntensity=.55+ab*.6;l.lu.position.y=2-ab*.9;l.lu.visible=ab<.55;l.cop.visible=!!p||true;
   const fr=p?(cr?9:2+p.sev/25):0;l.pez.forEach((z,k)=>{const f=(t*fr*.5-k*.12)%1,b=p&&f>0&&f<.16?Math.sin(f/.16*6.3)*.2:0;z.position.y=1.75+b;z.scale.y=1+Math.abs(b)*6;z.visible=!!p});
   l.al.intensity=cr?1.6+(calmo?0:Math.sin(t*9)*1.5):p&&p.sev>72?.7+Math.sin(t*4)*.5:0;l.an.material.opacity=sel==i?.9:0});
  R.render(sc,cam)}
 function punto(i,at){if(at!=null)tr.set(-W/2-1.2-(at%4)*.95,2.3,1);else if(!F_vetrina&&h<420&&az<.62)tr.set(lettoX(i)-.1,2.75,-1.9);else if(!F_vetrina&&az>.62)tr.set(lettoX(i)-.3,.2,2.7);else tr.set(lettoX(i)+.1,2.35,.6);tr.project(cam);return [(tr.x+1)/2*w,(1-tr.y)/2*h]}
 const lato=()=>[w,h];return {inizia,lato,disegna,punto,sposta(c){F_vetrina=c.id=="vetrina";cont=c;w=h=0;pronta=false}}}
