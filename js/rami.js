/* RAMI – i rami intricati con le foglie che scendono dall’alto, a destra e (specchiati) a sinistra.
   Disegni in assets/rami/ (se non ci sono lì, il sito guarda anche in assets/mostrini/):
     ramo1.png, ramo1_2.png, … ramo1_6.png       = i rami
     foglie1.png, foglie1_2.png, … foglie1_6.png = le foglie (stessa tela dei rami: si sovrappongono esattamente)
   Rami e foglie hanno ognuno la sua velocità. I disegni vanno in ciclo 1,2,3,4,5,6,1,2… (mai avanti e indietro,
   così le foglie non risalgono). */
const CARTELLE_RAMI=['assets/rami/','assets/mostrini/'];
const RAMI_LARGHEZZA=.25;       // larghezza di ogni gruppo di rami (0–1 della larghezza dello schermo)
const RAMI_FPS=3;               // disegni al secondo dei RAMI
const FOGLIE_FPS=6;             // disegni al secondo delle FOGLIE
const RAMI_BLEND=.5;            // dissolvenza tra un disegno e il successivo: 0 = cambio netto, 1 = sempre in dissolvenza
const RAMI_SFASAMENTO_SX=0;     // di quanti disegni è in ritardo il lato sinistro (0 = specchio perfetto del destro)
const RAMI_GIU=.03;             // spostamento verso il basso (0–1 dell’altezza dello schermo; 0 = attaccati al bordo alto)
const RAMI_CENTRO=.02;          // spostamento verso il centro (0–1 della larghezza dello schermo)

const rami={ram:[],fog:[],pronti:false};
const rc=[document.createElement('canvas'),document.createElement('canvas')],rx=rc.map(c=>c.getContext('2d'));
function framesRami(prefisso,cartella,fine){          // carica prefisso.png, prefisso_2.png, prefisso_3.png… fino al primo che manca
  const lista=[];let q=1;
  (function prossimo(){
    if(q>12){fine(lista);return}
    const im=new Image();
    im.onload=()=>{lista.push(im);q++;prossimo()};
    im.onerror=()=>fine(lista);
    im.src=cartella+prefisso+(q===1?'':'_'+q)+'.png';
  })();
}
function cercaRami(cartelle){
  if(!cartelle.length){console.log('Rami non trovati: cerco ramo1.png in '+CARTELLE_RAMI.join(' oppure '));return}
  const f=cartelle[0],im=new Image();
  im.onload=()=>avviaRami(f);im.onerror=()=>cercaRami(cartelle.slice(1));im.src=f+'ramo1.png';
}
function avviaRami(cartella){
  framesRami('ramo1',cartella,R1=>framesRami('foglie1',cartella,F1=>{
    console.log('Rami: '+R1.length+' disegni di rami e '+F1.length+' di foglie in '+cartella);
    if(!R1.length)return;
    const sc2=Math.min(1,1100/Math.max(R1[0].width,R1[0].height)),cw=Math.round(R1[0].width*sc2),ch=Math.round(R1[0].height*sc2);
    const ridotta=im=>{const c=document.createElement('canvas');c.width=cw;c.height=ch;c.getContext('2d').drawImage(im,0,0,cw,ch);return c};   // tutti alla stessa misura, così combaciano
    rami.ram=R1.map(ridotta);rami.fog=F1.map(ridotta);rami.pronti=true;
  }));
}
cercaRami(CARTELLE_RAMI);
function quadroRami(lista,fps,off,ix){       // sceglie il disegno da mostrare ora, sempre in ciclo avanti
  const N=lista.length;if(N<2)return lista[0];
  const p=(((t*fps+off)%N)+N)%N,st=Math.floor(p),f=p-st,k=RAMI_BLEND>0?cl((f-(1-RAMI_BLEND))/RAMI_BLEND):0,a=lista[st];
  if(k<=0)return a;
  const b=lista[(st+1)%N],c=rc[ix],g=rx[ix];c.width=a.width;c.height=a.height;g.globalCompositeOperation='lighter';
  g.globalAlpha=1-k;g.drawImage(a,0,0);g.globalAlpha=k;g.drawImage(b,0,0);
  return c;
}
function drawRami(){
  if(!rami.pronti)return;
  const k0=cl((t-openT-.2)/2.4);if(k0<=0)return;
  const ent=ez(k0),dw=RAMI_LARGHEZZA*W,dh=dw*rami.ram[0].height/rami.ram[0].width,cx=RAMI_CENTRO*W,
    y0=-30*D+RAMI_GIU*H+my*18*D-(1-ent)*dh*.4,mxs=mx*30*D;      // scendono dall’alto mentre compaiono
  x.save();x.globalAlpha=ent;
  [[rami.ram,RAMI_FPS,0],[rami.fog,FOGLIE_FPS,1]].forEach(([lista,fps,ix])=>{        // prima i rami, poi le foglie sopra
    if(!lista.length)return;
    x.drawImage(quadroRami(lista,fps,0,ix),W-dw+40*D-cx+mxs,y0,dw,dh);                // in alto a destra
    x.save();x.translate(dw-40*D+cx+mxs,y0);x.scale(-1,1);                            // in alto a sinistra, specchiato
    x.drawImage(quadroRami(lista,fps,RAMI_SFASAMENTO_SX,ix),0,0,dw,dh);x.restore();
  });
  x.restore();
}
