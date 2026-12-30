// Motore della simulazione. Nessun riferimento alla pagina: riceve ordini, fa scorrere i minuti, emette eventi.
const min=s=>s.charAt(0).toLowerCase()+s.slice(1);
const f_ = (x,p)=>typeof x=="function"?x(p):x;
const caso = (a,b)=>a+Math.random()*(b-a), scegliDa = a=>a[Math.floor(Math.random()*a.length)];
const POTENZIAMENTI = {
 inf:["Terzo infermiere","Un paio di mani in più: prelievi e farmaci partono insieme.",220],
 lab:["Laboratorio di notte","I referti arrivano nella metà del tempo.",180],
 farm:["Farmacista reperibile","Ti ferma quando stai per dare un farmaco pericoloso per quel paziente.",260],
 eeg:["Elettroencefalografo in reparto","Il tracciato è pronto in dieci minuti.",120],
 caffe:["Macchina del caffè nuova","Visiti un terzo più in fretta.",150],
 letto:["Quinto letto","Una stanza in più, meno gente in sala d'attesa.",200]};
const DURATA = 480;

// generatore con seme, per la guardia del giorno
const seme=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function nuovaNotte(P){
 const N=NOTTI[Math.min(P.notte,NOTTI.length-1)];let arr=N.a.map(a=>({sc:a[0],t:a[1]}));
 if(N.inf){const mis=a=>a.sort(()=>Math.random()-.5),V=P.visti||{},tt=mis(Object.keys(S)),nuovi=tt.filter(k=>!V[k]).slice(0,2),deb=tt.filter(k=>V[k]&&V[k].b<70).slice(0,2),k=mis([...new Set([...nuovi,...deb,...tt])].slice(0,6));let t=4;arr=k.map(sc=>{const a={sc,t:Math.round(t)};t+=caso(38,75);return a})}
 if(N.gio){const g=P.giorno||new Date().toLocaleDateString("sv"),q=seme([...g].reduce((t,c)=>Math.imul(t,31)+c.charCodeAt(0)|0,7)),k=Object.keys(S).map(x=>[q(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),liv=[k.find(x=>S[x].liv==1),...k.filter(x=>S[x].liv==2).slice(0,2),k.find(x=>S[x].liv==3)];arr=liv.map((sc,i)=>({sc,t:4+i*88,va:q()<.5?1:0,gio:1,ds:q()*10-5,na:q()*3-2,eta:Math.round(S[sc].eta[0]+q()*(S[sc].eta[1]-S[sc].eta[0])),pelle:["#f0c9ab","#e3a884","#c98f68","#a86c48"][Math.floor(q()*4)],cap:["#2c1d17","#5a3a22","#8a3b22"][Math.floor(q()*3)],nq:q()}));const pre=[];arr.forEach(a=>{const L=NOMI[S[a.sc].sesso||"m"].filter(n=>!pre.includes(n));a.nome=L[Math.floor(a.nq*L.length)];pre.push(a.nome)})}
 if(!N.gio&&!N.inf)P.ritorni.slice(0,2).forEach((r,i)=>arr.push({...r,rit:1,t:Math.round(caso(30,60)+i*150)}));if(!N.gio&&!N.inf)P.ritorni=[];
 const rr=arr.filter(a=>a.rit).map(({t,rit,...x})=>x),df=N.gio?1:P.dif==null?1:P.dif;if(P.notte>2&&!N.gio&&!N.inf){const k=[1,.72,.45][df];arr.forEach(a=>{a.t=Math.round(4+(a.t-4)*k)});if(df==2)arr.push({sc:scegliDa(Object.keys(S).filter(x=>S[x].liv==1&&!arr.some(a=>a.sc==x))),t:Math.round(caso(60,150))})}
 arr.sort((a,b)=>a.t-b.t);
 const up=N.gio?{}:P.up;return {rr,t:0,arr,paz:[],med:[],inf:Array(up.inf?3:2).fill(null),coda:[],letti:up.letto?5:4,n:0,ev:[],titolo:N.t,fine:false,data:N.gio?P.giorno||new Date().toLocaleDateString("sv"):"",notte:P.notte,up:{...up},dif:N.gio?1:P.dif==null?1:P.dif,gio:N.gio?1:0,bonus:0,serie:0,fuori:0,svelto:0,imp:pianoImp(N,P)}}

function pianoImp(N,P){if(N.gio||P.notte==0&&!P.tot)return [];const k=Object.keys(IMP).filter(x=>!(P.impV||[]).includes(x)).sort(()=>Math.random()-.5),n=N.inf?4:P.notte>5?3:2,r=[];for(let i=0;i<n&&k[i];i++)r.push([Math.round(45+i*(340/n)+Math.random()*40),k[i]]);P.impV=[...(P.impV||[]),...r.map(x=>x[1])].slice(-6);return r}
function creaPaziente(a,G){const s=S[a.sc],sx=s.sesso||scegliDa(["m","f"]);
 const usati=G.paz.map(p=>p.nome),p={id:"p"+(++G.n),sc:a.sc,va:a.va!=null?a.va:Math.random()<.5?1:0,sto:[],seg:[],rit:a.rit?1:0,nome:a.nome||scegliDa(NOMI[a.sx||sx].filter(x=>!usati.includes(x))),sx:s.sesso||a.sx||sx,eta:a.eta||Math.round(caso(...s.eta)),
  pelle:a.pelle||scegliDa(["#f0c9ab","#e3a884","#c98f68","#a86c48"]),cap:a.cap||scegliDa(["#2c1d17","#5a3a22","#8a3b22","#3a3a3a"]),t:0,letto:-1,sev:s.sev+(a.ds!=null?a.ds:caso(-5,5))+(a.rit?8:0),piccoM:0,cure:[],visti:{},fatti:{},crisi:{},diario:[],sed:0,qtx:0,lunga:0,danni:[],evF:[],dx:"",na:s.na?s.na+(a.na!=null?a.na:caso(-2,1)):0,stato:"attesa"};
 if(p.eta>63)p.cap="#d8d4cc";
 p.arr=(a.rit&&s.rit)||(a.rit?"Di nuovo qui, a pochi giorni dalla dimissione. ":"")+f_(s.arr,p);p.ter=f_(s.ter,p).map(x=>({n:x[0],k:x[1],c:x[2],on:x[2]==-1||x[3]===0?0:1,b:x[2]!=-1&&x[3]!==0?1:0}));p.na0=p.na;p.piccoM=p.sev;return p}

const nota=(G,p,tipo,tit,txt)=>{p.diario.unshift({t:Math.floor(G.t),tipo,tit,txt});p.nuovo=1;G.agg=1};
const evento=(G,tipo,p,txt)=>G.ev.push({tipo,id:p&&p.id,txt});
var vivo=p=>p.stato=="attesa"||p.stato=="letto";
const causaAttiva=p=>S[p.sc].att&&!mossa(p,S[p.sc].att)||p.ter.some(x=>x.c==1&&x.on||x.c==-1&&!x.on);
const mossa=(p,a)=>a.split("|").some(k=>p.visti[k]||p.fatti[k]);
const rimedi=(p,c)=>c=="resp"?(p.sc=="oppi"?["nalo"]:p.tBz!=null&&!S[p.sc].risk.flum&&p.sc!="alco"?["flum"]:[]):c=="conv"&&p.sc=="ipog"?["gluc",...CRISI[c][2]]:CRISI[c][2];
function qtc(p){return Math.round(S[p.sc].qt+p.qtx-(p.fatti.magn?14:0)-(p.fatti.pota?10:0)+(p.sev-45)*.25)}

function parametri(p){const s=S[p.sc],v=f_(s.vit,p),x=Math.max(0,Math.min(1.05,p.sev/100)),m=a=>a[0]+(a[1]-a[0])*x,o={te:m(v.te),fc:m(v.fc),ps:m(v.ps),pd:m(v.pd),sa:m(v.sa),fr:m(v.fr)};
 if(p.fatti.raff)o.te=Math.max(36.8,o.te-.5);if(p.fatti.ossi)o.sa=Math.min(99,o.sa+4);if(p.fatti.para&&p.sc=="mioc")o.te-=.6;
 const c=p.crisi;if(c.conv){o.fc+=26;o.sa-=9;o.ps+=20}if(c.lar)o.sa-=14;if(c.resp){o.fr=6;o.sa-=10}if(c.tors){o.fc=224;o.ps=58;o.pd=30;o.sa-=8}
 o.sa=Math.max(58,Math.min(100,o.sa));return o}

const CRISI={conv:["Convulsione in corso",1.1,["lora","diaz"]],lar:["Laringe che si chiude",1.7,["bipe"]],resp:["Respiro insufficiente",1.2,["flum"]],tors:["Torsione di punta",2.4,["magn","defi"]]};
const SEDA={arip:.3,lora:[.6,1.2,2.4],diaz:[1.2,2.4],olan:[1,1.8],quet:[.5,1.8],alop:[.3,.8],prop:.2},ALLUNGA={alop:[10,26],olan:[3,7],quet:[4,12]};

// Quanto è rischioso un ordine per questo paziente (usato dal farmacista)
function avviso(p,a){const r=S[p.sc].risk[a];if(r&&f_(r[0],p)>=10)return "Il farmacista ti chiama: \"Per questo paziente è un'idea pericolosa. Sicuro?\"";
 if(ALLUNGA[a]&&qtc(p)>480)return "Il farmacista ti chiama: \"L'intervallo QT è già lungo.\"";return ""}

function ordina(G,p,a,dose){const x=TROVA[a];if(!x||!vivo(p))return "";
 if(p.stato=="attesa"&&a!="collo"&&a!="fam")return "Finché è in sala d'attesa puoi solo parlargli o telefonare.";
 const gia=[...G.med,...G.coda,...G.inf.filter(Boolean)].some(o=>o.p==p.id&&o.a==a)||p.att&&p.att.some(o=>o.a==a);if(gia)return "È già in corso.";
 if(G.senza&&G.senza[a]>G.t)return x.nome+" non c'è fino alle "+oraDi(G.senza[a])+".";
 if(a=="fiso"&&!p.fatti.cav_ok)return "In reparto non c'è: si ottiene dal centro antiveleni. Telefona a loro, tra i consulenti.";
 const chi=AZIONI[x.g].chi,o={p:p.id,a,dose:dose||0,m:x.m};
 if(chi=="medico"){if(G.med.length>4)return "Hai già cinque cose in coda.";o.m*=(G.up.caffe?.67:1)*(G.svelto>G.t?.67:1);o.left=o.m;G.med.push(o)}
 else if(chi=="telefono"){(p.att=p.att||[]).push({a,fine:G.t+x.r,da:G.t});}
 else{o.left=o.m;G.coda.push(o)}
 return ""}
function annulla(G,id,a){const i=G.coda.findIndex(o=>o.p==id&&o.a==a);if(i>=0)G.coda.splice(i,1);const j=G.med.findIndex((o,n)=>n>0&&o.p==id&&o.a==a);if(j>0)G.med.splice(j,1)}
// Fa passare un ordine davanti agli altri. Un infermiere lascia un compito non urgente, che torna in coda con i minuti già fatti.
function priorita(G,id,a){let i=G.med.findIndex(o=>o.p==id&&o.a==a);if(i>0&&!G.med[0].p)return "Prima finisci quello che hai promesso.";if(i>0){const o=G.med.splice(i,1)[0];o.u=1;G.med.unshift(o);return "Passi subito a questo."}
 i=G.coda.findIndex(o=>o.p==id&&o.a==a);if(i<0)return "";const o=G.coda.splice(i,1)[0];o.u=1;const lib=G.inf.length-(G.fuori>G.t?1:0);let k=-1;
 for(let j=0;j<lib;j++)if(!G.inf[j]){k=j;break}
 if(k<0)for(let j=0;j<lib;j++)if(!G.inf[j].u&&(k<0||G.inf[j].left>G.inf[k].left))k=j;
 if(k<0){G.coda.unshift(o);return "Sono tutti su altre urgenze: è il prossimo."}
 const v=G.inf[k];G.inf[k]=o;if(v)G.coda.unshift(v);return v?"Un infermiere lascia "+min(TROVA[v.a].nome)+" e passa a questo.":"Parte subito."}
function terapia(G,p,i){const x=p.ter[i];x.on=x.on?0:1;nota(G,p,"ter",x.on?"Terapia ripresa":"Terapia sospesa",x.n);p.seg.push([Math.round(G.t),(x.on?"Ripreso: ":"Sospeso: ")+x.n.split(",")[0],"t"]);if(!x.on&&x.k=="cloz_"&&!p.fatti.n_stopcloz)cura(p,"stopcloz",0);if(!causaAttiva(p)&&!p.fatti.stop){p.fatti.stop=1;cura(p,"stop",0)}}

function cura(p,a,dose){const c=S[p.sc].cura[a];if(!c)return 0;let d=f_(c[0],p);if(Array.isArray(d))d=d[Math.min(dose,d.length-1)];const n=p.fatti["n_"+a]||0;p.fatti["n_"+a]=n+1;if(!(S[p.sc].pieno||[]).includes(a))d*=[1,.6,.35,.15][Math.min(n,3)];if(d>0)p.cure.push({r:d/c[1],left:c[1]});return d}
function danno(G,p,su,txt,a){if(su)p.cure.push({r:-su*[.55,.68,.8][G.dif]/20,left:20});if(su>=8){p.danni.push(a);if(!p.peg||su>p.peg[0])p.peg=[su,a,Math.floor(G.t),txt];nota(G,p,"no","Conseguenza",txt);evento(G,"male",p,txt)}else if(txt)nota(G,p,"inf","Poi succede questo",txt)}

function risolvi(G,p,a){for(const c in CRISI)if(p.crisi[c]&&rimedi(p,c).includes(a)){delete p.crisi[c];nota(G,p,"ok",CRISI[c][0]+": risolta",TROVA[a].nome+" ha funzionato.");evento(G,"bene",p,"Crisi risolta.")}}

function applica(G,p,a,dose){const s=S[p.sc],x=TROVA[a];
 if(x.g=="visita"){p.visti[a]=1;const t=f_((s.v||{})[a],p)||NORMALE[a];nota(G,p,"vis",x.nome,t);if(a=="parl")cura(p,a);return}
 if(x.g=="esami"){let r=x.r*(G.up.lab?.5:1);if(a=="eeg"&&G.up.eeg)r=10;(p.att=p.att||[]).push({a,fine:G.t+r,da:G.t});return}
 const inConv=!!p.crisi.conv,sPrima=p.sev;p.fatti[a]=(p.fatti[a]||0)+1;p.seg.push([Math.round(G.t),x.nome,x.g=="farmaci"?"f":"i"]);if(s.rim&&p.fatti[s.rim.no])p.rim=0;if(s.rim&&a==s.rim.a&&!p.fatti[s.rim.no]&&p.fatti[a]<=s.rim.max)p.rim=G.t+s.rim.dopo;const nome=x.nome+(x.dosi?" "+x.dosi[dose]:"");
 if(x.g=="farmaci"&&p.dx0==null)p.dx0=p.dx||"";
 const bushPrima=a=="lora"&&p.sc=="cata"?Math.round(8+p.sev*.32):0;
 const d=cura(p,a,dose);risolvi(G,p,a);
 nota(G,p,"far",nome,d>=14?"Somministrato. Dovrebbe fare la differenza.":d>0?"Somministrato.":x.g=="interventi"?"Fatto.":"Somministrato.");
 if(bushPrima&&causaAttiva(p)==false)nota(G,p,"ok","Test al lorazepam",`La scala di Bush-Francis passa da ${bushPrima} a ${Math.max(4,Math.round(bushPrima*(dose?.45:.6)))}: risposta positiva.`);
 if(d>0&&d>((p.best||[0])[0]))p.best=[d,a,Math.floor(G.t)];const r=s.risk[a];if(r&&!(inConv&&["lora","diaz"].includes(a)))danno(G,p,f_(r[0],p)*(x.dosi&&x.dosi.length>1?[.7,1,1.4][dose]:1),r[1],a);
 let se=SEDA[a]||0;if(Array.isArray(se))se=se[dose];if(a=="diaz"&&s.fegato)se*=1.8;p.sed+=se;
 if(["lora","diaz"].includes(a))p.tBz=G.t;if(a=="olan")p.tOl=G.t;if((a=="olan"&&p.tBz!=null&&G.t-p.tBz<75)||(["lora","diaz"].includes(a)&&p.tOl!=null&&G.t-p.tOl<75)){p.sed+=1.5;danno(G,p,6,"Olanzapina e benzodiazepina iniettate a meno di un'ora di distanza: la pressione scende e il respiro si fa corto.",a)}const q=ALLUNGA[a];if(q)p.qtx+=q[dose];
 const lim=s.fegato||p.eta>66?3.6:["tric","cloz"].includes(p.sc)&&!p.va?2.4:p.sc=="tric"?2:5;
 if(p.sed>lim&&!p.crisi.resp){p.crisi.resp=1;nota(G,p,"no","Troppa sedazione","Il respiro rallenta e la saturazione scende.");evento(G,"crisi",p,"Troppa sedazione: respiro insufficiente.");p.danni.push("sed")}
 if(a=="flum"&&!r&&p.crisi.conv)evento(G,"crisi",p,"Il flumazenil ha scatenato una convulsione.");
 if(a=="flum"&&r&&f_(r[0],p)>=20)p.crisi.conv=1;
 if(a=="nalo"&&!s.cura.nalo)nota(G,p,"inf","Nessun effetto","Non ci sono oppioidi da spiazzare.");
 if(a=="iper"&&p.na){p.bolo=(p.bolo||0)+1;p.na+=caso(1.9,2.6);const su=p.na-p.na0;delete p.crisi.conv;if(su<=9)p.cure.push({r:19/20,left:20});
  nota(G,p,su>10?"no":"ok","Dopo il bolo",su>10?`Il sodio è salito di ${Math.round(su)} mmol/L: troppo in fretta. Rischio di demielinizzazione osmotica.`:`Il sodio è salito di circa ${Math.round(su)} mmol/L in tutto.`);if(su>10){p.danni.push("iper");evento(G,"male",p,"Correzione del sodio troppo rapida.")}}
 if(a=="fisi"&&p.na)p.na-=.8;
 if(0)nota(G,p,"inf","Ti è andata bene","L'hai data senza guardare il QRS. Con un triciclico in gioco si controlla prima.")}

function referto(G,p,a){const s=S[p.sc],x=TROVA[a];
 if(x.g=="consulenti"){let t,ok;const fn=(s.consF||{})[a];if(fn)[t,ok]=fn(p);else t=(s.cons||{})[a]||CONSULTO[a];p.visti[a]=1;
  if(a=="rian"){["lar","resp"].forEach(c=>{if(p.crisi[c]){delete p.crisi[c];p.sev-=6;t+=" Intanto libera le vie aeree e lo ventila."}});if(p.crisi.conv){delete p.crisi.conv;t+=" Ferma la convulsione."}}
  if(ok&&!p.fatti[ok]){p.fatti[ok]=1;cura(p,ok)}nota(G,p,ok?"ok":"con",x.nome,t);evento(G,"ref",p,x.nome+" risponde.");return}
 p.visti[a]=1;let t=f_((s.e||{})[a],p)||NORMALE[a];
 if(a=="grav"&&(p.sx=="m"||p.eta>55))t="Il laboratorio telefona per sapere se fai sul serio.";
 nota(G,p,"esa",x.nome,conRif(t.replace("{qt}",qtc(p)),p));evento(G,"ref",p,x.nome+": referto pronto.")}

function accogli(G){for(const p of G.paz)if(p.stato=="attesa"){const occ=G.paz.filter(q=>q.stato=="letto").map(q=>q.letto);for(let l=0;l<G.letti;l++)if(!occ.includes(l)){p.letto=l;p.stato="letto";p.tl=G.t;break}}}

function passo(G,dt){if(G.fine)return;G.t+=dt;
 while(G.arr.length&&G.arr[0].t<=G.t){const p=creaPaziente(G.arr.shift(),G);G.paz.push(p);nota(G,p,"arr","Arrivo",p.arr);evento(G,"arrivo",p,p.arr)}
 accogli(G);
 const trova=id=>G.paz.find(p=>p.id==id);
 if(G.med.length&&!G.med[0].p){const o=G.med[0];o.left-=dt;if(o.left<=0)G.med.shift()}
 else if(G.med.length){const o=G.med[0],p=trova(o.p);if(!p||!vivo(p))G.med.shift();else{o.left-=dt;if(o.left<=0){G.med.shift();applica(G,p,o.a,o.dose)}}}
 for(let i=0;i<G.inf.length;i++){if(G.fuori>G.t&&i==G.inf.length-1)continue;if(!G.inf[i]&&G.coda.length){const k=G.coda.findIndex(o=>G.inf.filter(n=>n&&n.p==o.p).length<2);G.inf[i]=k<0?null:G.coda.splice(k,1)[0];if(k>=0)G.agg=1}
  const o=G.inf[i];if(o){const p=trova(o.p);if(!p||!vivo(p))G.inf[i]=null;else{o.left-=dt;if(o.left<=0){G.inf[i]=null;applica(G,p,o.a,o.dose)}}}}
 if(G.imp.length&&G.imp[0][0]<=G.t){const k=G.imp.shift()[1];if((!IMP[k].se||IMP[k].se(G))&&G.paz.some(vivo))G.ev.push({tipo:"imprevisto",k,txt:""})}
 const DV=DIFF[G.dif][2],DC=[.5,.75,1][G.dif];
 for(const p of G.paz){if(!vivo(p))continue;p.t+=dt;const s=S[p.sc];if(Object.keys(p.crisi).length)p.lunga+=dt;if(!p.sto.length||G.t-p.sto[p.sto.length-1][0]>=4)p.sto.push([Math.round(G.t),Math.round(Math.min(100,p.sev))]);
  if(p.rim&&G.t>=p.rim){p.rim=0;p.cure.push({r:-s.rim.su/16,left:16});nota(G,p,"no","Ricade",s.rim.t);evento(G,"male",p,s.rim.t)}
  if(p.att){const pr=p.att.filter(o=>o.fine<=G.t);p.att=p.att.filter(o=>o.fine>G.t);pr.forEach(o=>referto(G,p,o.a))}
  const ca=causaAttiva(p);let d=s.vel*DV*(ca?1:.3);if(p.sev<14&&!ca)d=0;
  for(const c of p.cure){const k=Math.min(dt,c.left);d-=c.r*k/dt*(ca&&c.r>0?.45:1);c.left-=k}p.cure=p.cure.filter(c=>c.left>0);
  for(const c in p.crisi)d+=DC*CRISI[c][1]*(c=="resp"&&p.fatti.ossi?.4:1);
  if(p.na){if(ca)p.na-=.012*dt*DV;}
  p.sev=Math.max(4,p.sev+d*dt);p.piccoM=Math.max(p.piccoM,p.sev);p.sed=Math.max(0,p.sed-.006*dt);
  s.ev.forEach((e,i)=>{if(p.sev>=e.s&&!p.evF.includes(i)){p.evF.push(i);const c=f_(e.f,p);if(c){p.crisi[c]=1;p.fatti[c]=1}const tx=f_(e.t,p);nota(G,p,"no","Peggiora",tx);evento(G,c?"crisi":"male",p,tx)}});
  const q=qtc(p);if(q>500&&!p.crisi.tors&&!p.fatti.magn&&p.sc!="tric"&&Math.random()<(q-500)/16000*dt){p.crisi.tors=1;nota(G,p,"no","Aritmia","Torsione di punta.");evento(G,"crisi",p,"Torsione di punta.")}
  if(p.sev>=100){p.stato="chiuso";p.esito="crollo";p.dest="inte";p.tf=G.t;G.serie=0;nota(G,p,"no","Trasferito d'urgenza","Il rianimatore lo porta via intubato. La situazione ti è sfuggita di mano.");evento(G,"perso",p,"Trasferito d'urgenza in rianimazione.")}}
 if(G.t>=DURATA||(!G.arr.length&&G.paz.length&&G.paz.every(p=>!vivo(p)))){G.fine=true;G.paz.forEach(p=>{if(vivo(p)){p.stato="chiuso";p.esito="consegna";p.tf=G.t}});evento(G,"fine",null,"")}}

function dimetti(G,p,dest,dx,piano){p.dest=dest;p.dx=dx;p.pia=piano;p.stato="chiuso";p.esito="dest";p.tf=G.t;evento(G,"dest",p,p.nome+": "+DEST[dest]+".")}

function giudica(p){const s=S[p.sc],ch=f_(s.chiave,p),dv=p.dest?f_(s.dest[p.dest],p)||0:0,pi=f_(s.piano,p),fatte=ch.filter(a=>mossa(p,a));
 const ut=new Set([...ch.flatMap(a=>a.split("|")),...Object.keys(s.e||{}),...Object.keys(s.consF||{}),...Object.keys(s.cons||{}),"ecg","glic","emo","elet","tox","rian"]),inu=Object.keys(p.visti).filter(a=>["esami","consulenti"].includes(TROVA[a].g)&&!ut.has(a)),inn=p.ter.filter(x=>!x.c&&x.b&&!x.on).map(x=>x.n),visto=Object.keys(p.visti).length>0;
 const g={esito:p.esito=="crollo"?0:p.sev<=18?35:p.sev<=32?28:p.sev<=50?(p.dest=="inte"&&dv>=.7?26:16):(p.dest=="inte"&&dv>=.7?18:5)};
 g.esito=Math.round(g.esito*25/35);g.app=visto&&p.esito!="crollo"?Math.max(0,10-Math.max(0,inu.length-2)*2-3*inn.length):0;g.inu=inu;g.inn=inn;
 g.dx=p.dx==f_(s.dx,p)?(visto?20:8):0;g.chiave=Math.round(20*fatte.length/ch.length);g.dest=p.esito=="dest"?Math.round(10*dv):0;
 g.piano=p.pia?Math.round(15*p.pia.reduce((t,x,i)=>t+pi[i].o[x][1],0)/pi.length):0;const nd=[...new Set(p.danni)];g.danni=-Math.min(24,6*nd.length);
 if(!fatte.length){g.dest=Math.round(g.dest/3);g.piano=Math.round(g.piano/3);g.esito=Math.min(8,g.esito)}g.ipo=p.dx0&&p.dx0==f_(s.dx,p)&&p.dx==p.dx0?1:0;g.meglio=Object.keys(s.dest).sort((a,b)=>f_(s.dest[b],p)-f_(s.dest[a],p))[0];g.tot=Math.max(0,g.esito+g.app+g.dx+g.chiave+g.dest+g.piano+g.danni-3*(p.gratis?0:p.aiuti||0));g.manca=ch.filter(a=>!fatte.includes(a));g.nd=nd;return g}
// Chi tornerà, in base al piano scritto alla dimissione
function ritorno(p){if(!p.pia)return null;const pi=f_(S[p.sc].piano,p);for(let i=0;i<pi.length;i++){const o=pi[i].o[p.pia[i]];if(o[2])return {sc:o[2],nome:p.nome,sx:p.sx,eta:p.eta,pelle:p.pelle,cap:p.cap}}return null}

// Il suggerimento della caposala: la prima cosa importante che manca
function suggerisci(p){const s=S[p.sc],ch=f_(s.chiave,p).filter(a=>!mossa(p,a)).map(a=>a.split("|")[0]);p.aiuti=(p.aiuti||0)+1;if(typeof G_dif=="function"&&G_dif()==0)p.gratis=1;
 const c=Object.keys(p.crisi)[0];if(c){const q=rimedi(p,c)[0];return `Prima la crisi: ${min(CRISI[c][0])}. ${q?"Io preparerei "+min(TROVA[q].nome):"Ossigeno e rianimatore, subito"}.`};
 const v=ch.find(a=>["visita","esami"].includes(TROVA[a].g));if(v)return `Io guarderei questo: ${min(TROVA[v].nome)}.`;
 if(p.ter.some(x=>x.c==-1&&!x.on))return "C'è un farmaco che prendeva e non prende più. Guardi la terapia di casa.";
 if(causaAttiva(p))return "Ha ancora in terapia qualcosa che non mi piace. Riguardi l'elenco dei farmaci di casa.";
 if(ch[0])return `Manca ${min(TROVA[ch[0]].nome)}, secondo me.`;return p.sev<30?"Sta meglio. Può decidere dove mandarlo.":"Ha fatto quello che doveva. Ora serve tempo, o un letto con più mani."}
