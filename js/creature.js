/* CREATURE – tutti gli esserini che si muovono nell’oasi. Il sito trova da solo i tuoi file in assets/mostrini/:
     mostro1.png, mostro2.png, …  = batuffolini che saltellano
     trian1.png,  trian2.png,  …  = triangolini che camminano
     fatina1.png, fatina2.png, …  = fatine che volano
   (PNG con sfondo trasparente, numerati di seguito senza buchi). Ogni creatura è indipendente dalle altre.

   Per ogni disegno si può regolare qualcosa nelle tabelle qui sotto (se non c’è una riga, valgono i valori base):
     hip = altezza (0–1 del disegno ritagliato) da cui partono le gambe: il corpo sopra resta fermo, sotto si muovono le gambe
     xc  = dove dividere gamba sinistra e destra (0–1 della larghezza)
     sz  = altezza sullo schermo (0–1 dell’altezza della pagina)
     dir = solo triangolini: -1 camminano verso sinistra, 1 verso destra
   TRUCCO: apri il sito con  #regola  in fondo all’indirizzo (es. …/anna-oasi/#regola) e vedi due linee verdi su ogni
   creatura: quella orizzontale è hip, quella verticale è xc. */
const DEBUG=location.hash==='#regola';
const CARTELLA_CREATURE='assets/mostrini/';
const MOSTRO_BASE={hip:.62,xc:.5,sz:.13}, TRIAN_BASE={hip:.7,xc:.5,sz:.15,dir:1}, FATINA_BASE={sz:.07,fps:12,blend:.5};
const MOSTRI_DATI={   // mostroN.png
  1:{hip:.521,xc:.514,sz:.12},
  2:{hip:.672,xc:.574,sz:.125},
  3:{hip:.707,xc:.592,sz:.124},
  4:{hip:.585,xc:.555,sz:.143},
  5:{hip:.685,xc:.692,sz:.148}
};
const TRIAN_DATI={    // trianN.png
  1:{hip:.571,xc:.367,sz:.11,dir:-1},
  2:{hip:.773,xc:.685,sz:.17},
  3:{hip:.73,xc:.278,sz:.15},
  4:{hip:.74,xc:.755,sz:.17}
};
const FATINE_DATI={ // fatinaN.png
  1:{sz:.22},
  2:{sz:.21},
  3:{sz:.19}
};

const hop=[],wk=[],cr=[];
function nuovoSaltellante(im,num){const d=Object.assign({},MOSTRO_BASE,MOSTRI_DATI[num]);
  hop.push({im,i:num,hip:d.hip,xc:d.xc,sz:d.sz,x:R(.1,.9),gy:R(.84,.95),dir:Math.random()<.5?-1:1,mode:'rest',tm:R(.3,4),hp:0,T:1,hd:.02,hh:.06,n:0,ph:R(0,9),sq:0,sp:R(.7,1.25)})}
function nuovoCamminante(im,num){const d=Object.assign({},TRIAN_BASE,TRIAN_DATI[num]);
  wk.push({walk:1,im,i:num+9,hip:d.hip,xc:d.xc,sz:d.sz,dir:d.dir,x:R(.05,.95),gy:R(.84,.95),v:R(.018,.032),mode:Math.random()<.5?'walk':'rest',tm:R(1,6),ph:R(0,6),g:0,om:1})}
function nuovaFatina(im,num){const d=Object.assign({},FATINA_BASE,FATINE_DATI[num]);
  const c={type:'wing',k:num,ph:Math.random()*9,sp:R(.6,1),sz:d.sz,img:im,frames:[im],fps:d.fps,blend:d.blend};
  caricaFrames(c,'fatina',num);cr.push(c)}
/* carica gli altri disegni della stessa fatina: fatina2_2.png, fatina2_3.png… (si ferma al primo che manca) */
function caricaFrames(c,prefisso,num){
  let q=2;
  (function prossimo(){
    if(q>12)return;
    const f=new Image();
    f.onload=()=>{c.frames.push(f);q++;prossimo()};
    f.onerror=()=>{};
    f.src=CARTELLA_CREATURE+prefisso+num+'_'+q+'.png';
  })();
}
/* mescola due disegni: k=0 mostra solo a, k=1 solo b (dissolvenza vera, non si "scurisce" a metà) */
const fc=document.createElement('canvas'),fx=fc.getContext('2d');
function mescola(a,b,k){
  const sc2=Math.min(1,480/Math.max(a.width,a.height));
  fc.width=Math.round(a.width*sc2);fc.height=Math.round(a.height*sc2);
  fx.globalCompositeOperation='lighter';
  fx.globalAlpha=1-k;fx.drawImage(a,0,0,fc.width,fc.height);
  fx.globalAlpha=k;fx.drawImage(b,0,0,fc.width,fc.height);
  return fc;
}
/* sceglie il disegno da mostrare ora: i frame vanno avanti e poi indietro (1,2,3,4,3,2,1…) */
function quadroFatina(c){
  const fr=c.frames.filter(f=>f.naturalWidth);if(fr.length<2)return c.img;
  const N=fr.length,L=2*N-2,p=((t*c.fps+c.ph)%L+L)%L,st=Math.floor(p),f=p-st,
    idx=q=>q<N?q:L-q,k=c.blend>0?cl((f-(1-c.blend))/c.blend):0;
  return k>0?mescola(fr[idx(st)],fr[idx((st+1)%L)],k):fr[idx(st)];
}
function mk(type,src,sz,k){const c={type,k,ph:Math.random()*9,sp:R(.6,1),sz};if(src){c.img=new Image();c.img.src=src}cr.push(c)}
/* carica mostro1.png, mostro2.png… finché ne trova (si ferma al primo che manca) */
function caricaSerie(prefisso,aggiungi,fine){
  let n=1;
  (function prossimo(){
    if(n>60){if(fine)fine(n-1);return}
    const im=new Image();
    im.onload=()=>{aggiungi(im,n);n++;prossimo()};
    im.onerror=()=>{if(fine)fine(n-1)};
    im.src=CARTELLA_CREATURE+prefisso+n+'.png';
  })();
}
caricaSerie('mostro',nuovoSaltellante);
caricaSerie('trian',nuovoCamminante);
caricaSerie('fatina',nuovaFatina,n=>{if(n===0)[0,1,2].forEach(k=>mk('wing',0,.05,k))});   // senza fatine: tre segnaposto

function stepH(c,dt){
  c.sq=Math.max(0,c.sq-dt*4);
  if(c.mode==='rest'){c.tm-=dt;if(c.tm<=0){c.mode='hop';c.n=2+(Math.random()*4|0);c.hp=0;if(Math.random()<.45)c.dir*=-1;c.T=R(.55,.9)/c.sp;c.hd=R(.014,.034);c.hh=R(.045,.085)}}
  else{c.hp+=dt;if(c.hp>=c.T){c.x+=c.dir*c.hd;c.hp=0;c.sq=1;c.n--;if(c.x<.06){c.x=.06;c.dir=1}if(c.x>.94){c.x=.94;c.dir=-1}if(c.n<=0){c.mode='rest';c.tm=R(1.5,6)}}}
}
function drawH(c){
  const im=c.im;if(!im.naturalWidth)return;
  const fade=cl((t-openT-1.2-c.i*.35)/1.2);if(fade<=0)return;
  const hp=c.mode==='hop',u=hp?c.hp/c.T:0,air=Math.sin(Math.PI*u),h=c.sz*H,w=h*im.width/im.height,hl=h*(1-c.hip),hy=c.hip*im.height,xs=c.xc*im.width,
    px=(c.x+(hp?c.dir*c.hd*u:0))*W+mx*44*D,gy=c.gy*H+my*26*D,py=gy-4*u*(1-u)*c.hh*H,
    ls=1+.1*(u<.2?1-u/.2:0)-.3*air,id=Math.sin(t*1.7+c.ph),sk=hp?.14*Math.sin(2*Math.PI*u+c.ph):.025*id,
    sx=1+.1*c.sq,sy=1-.12*c.sq+(hp?0:.012*id);
  x.save();x.globalAlpha=fade;
  x.fillStyle='rgba(20,10,0,.28)';x.beginPath();x.ellipse(px,gy+2*D,w*.32*(1-.35*air),h*.035,0,0,7);x.fill();
  x.translate(px,py);x.scale(sx,sy);
  x.drawImage(im,0,0,im.width,hy+3,-w/2,-h,w,h*(hy+3)/im.height);
  x.save();x.translate(0,-hl);x.transform(1,0,sk,ls,0,0);x.drawImage(im,0,hy,xs,im.height-hy,-w/2,0,w*c.xc,hl);x.restore();
  x.save();x.translate(0,-hl);x.transform(1,0,-sk,ls,0,0);x.drawImage(im,xs,hy,im.width-xs,im.height-hy,-w/2+w*c.xc,0,w*(1-c.xc),hl);x.restore();
  if(DEBUG){x.strokeStyle='#00e060';x.lineWidth=2;x.beginPath();x.moveTo(-w/2,-hl);x.lineTo(w/2,-hl);x.moveTo(-w/2+w*c.xc,-hl);x.lineTo(-w/2+w*c.xc,0);x.stroke()}
  x.restore();
}
function stepW(c,dt){
  c.tm-=dt;const on=c.mode==='walk';c.g+=((on?1:0)-c.g)*Math.min(1,dt*3);
  c.om=2*Math.PI*(c.v*W)/(c.sz*H*.5);c.ph+=dt*c.om*c.g;c.x+=c.dir*c.v*dt*c.g;
  if(c.x>1.1&&c.dir>0)c.x=-.1;if(c.x<-.1&&c.dir<0)c.x=1.1;
  if(c.tm<=0){c.mode=on?'rest':'walk';c.tm=on?R(1.5,6):R(5,13)}
}
function drawW(c){
  const im=c.im;if(!im.naturalWidth)return;
  const fade=cl((t-openT-1.4-c.i*.3)/1.2);if(fade<=0)return;
  const h=c.sz*H,w=h*im.width/im.height,hl=h*(1-c.hip),hy=c.hip*im.height,xs=c.xc*im.width,s=Math.sin(c.ph),g=c.g,
    px=c.x*W+mx*44*D,gy=c.gy*H+my*26*D,py=gy-Math.abs(s)*h*.012*g,sk=.16*s*g*c.dir,lL=1-.1*Math.max(0,s)*g,lR=1-.1*Math.max(0,-s)*g;
  x.save();x.globalAlpha=fade;
  x.fillStyle='rgba(20,10,0,.28)';x.beginPath();x.ellipse(px,gy+2*D,w*.3,h*.03,0,0,7);x.fill();
  x.translate(px,py);x.rotate(.015*s*g*c.dir);
  x.drawImage(im,0,0,im.width,hy+3,-w/2,-h,w,h*(hy+3)/im.height);
  x.save();x.translate(0,-hl);x.transform(1,0,sk,lL,0,0);x.drawImage(im,0,hy,xs,im.height-hy,-w/2,0,w*c.xc,hl);x.restore();
  x.save();x.translate(0,-hl);x.transform(1,0,-sk,lR,0,0);x.drawImage(im,xs,hy,im.width-xs,im.height-hy,-w/2+w*c.xc,0,w*(1-c.xc),hl);x.restore();
  if(DEBUG){x.strokeStyle='#00e060';x.lineWidth=2;x.beginPath();x.moveTo(-w/2,-hl);x.lineTo(w/2,-hl);x.moveTo(-w/2+w*c.xc,-hl);x.lineTo(-w/2+w*c.xc,0);x.stroke()}
  x.restore();
}
const PHd={
 wing(c,s,t,e){const f=Math.sin(t*16+e.ph)*.7;c.fillStyle='#ffe9b0';c.beginPath();c.ellipse(0,-s*.5,s*.18,s*.28,0,0,7);c.fill();[-1,1].forEach(d=>{c.save();c.translate(0,-s*.6);c.rotate(d*(.5+f));c.fillStyle='rgba(190,255,235,.85)';c.beginPath();c.ellipse(d*s*.35,0,s*.38,s*.14,0,0,7);c.fill();c.restore()})},
 walk(c,s,t,e){c.fillStyle='#3d8f86';c.beginPath();c.moveTo(0,-s);c.lineTo(s*.42,-s*.2);c.lineTo(-s*.42,-s*.2);c.fill();c.strokeStyle='#3d8f86';c.lineWidth=s*.08;c.lineCap='round';[-1,1].forEach(d=>{c.beginPath();c.moveTo(d*s*.15,-s*.2);c.lineTo(d*s*.15+Math.sin(t*12+e.ph)*s*.12*d,0);c.stroke()});c.fillStyle='#fff3cf';[-1,1].forEach(d=>{c.beginPath();c.arc(d*s*.1,-s*.5,s*.05,0,7);c.fill()})},
 hop(c,s,t,e){const g=c.createRadialGradient(0,-s*.6,0,0,-s*.5,s*.5);g.addColorStop(0,'#ffe3ef');g.addColorStop(1,'#e79ac0');c.fillStyle=g;c.strokeStyle='#e79ac0';c.lineWidth=s*.05;for(let i=0;i<18;i++){const a=i/18*6.283;c.beginPath();c.moveTo(Math.cos(a)*s*.45,-s*.5+Math.sin(a)*s*.45);c.lineTo(Math.cos(a)*s*.57,-s*.5+Math.sin(a)*s*.57);c.stroke()}c.beginPath();c.arc(0,-s*.5,s*.5,0,7);c.fill();c.fillStyle='#4a2338';[-1,1].forEach(d=>{c.beginPath();c.arc(d*s*.15,-s*.55,s*.05,0,7);c.fill()})}};
function drawC(c){
  const k=cl((t-openT-1.2-c.k*.3)/1.2);if(k<=0)return;
  const s=c.sz*H,q=(c.type==='hop'?.07:.12)*c.sp;let px,py,dir=1,sx=1,sy=1,al=1;
  if(c.type==='wing'){const u=t*c.sp*.5+c.ph,far=.5-.5*Math.cos(t*.3*c.sp+c.ph);px=W*(.2+.6*((c.k*.37)%1))+Math.sin(u)*W*.14;py=s*1.15+H*(.05+.3*((c.k*.53)%1))+Math.sin(u*2)*H*.06;dir=Math.cos(u)>0?1:-1;sx=sy=1-.07*far;al=1-.15*far}
  else{const m=(t*q+c.ph)%2,p=m<1?m:2-m;px=W*(.08+.84*p);dir=m<1?1:-1;
    if(c.type==='walk')py=H*.93-Math.abs(Math.sin(t*9+c.ph))*s*.08;
    else{const h=Math.abs(Math.sin(t*2.6+c.ph)),g=1-Math.min(1,h*4);py=H*.91-h*s*1.6;sx=1+.2*g;sy=1-.25*g}}
  x.save();x.globalAlpha=k*al;x.translate(px+mx*44*D,py+my*26*D);x.scale(dir*sx,sy);
  if(c.img&&c.img.naturalWidth){const im=quadroFatina(c),w=s*im.width/im.height;x.drawImage(im,-w/2,-s,w,s)}else PHd[c.type](x,s,t,c);
  x.restore();
}

function stepCreatures(dt){hop.forEach(c=>stepH(c,dt));wk.forEach(c=>stepW(c,dt))}
function drawCreatures(){
  const sv=x;x=xo;   // gli esserini si disegnano su uno schermo separato: le onde del cursore non li deformano
  cr.forEach(drawC);hop.concat(wk).sort((a,b)=>a.gy-b.gy).forEach(c=>c.walk?drawW(c):drawH(c));
  x=sv;
}
