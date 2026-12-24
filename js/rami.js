/* RAMI – i rami intricati con le foglie che scendono dall’alto, a destra e (specchiati) a sinistra.
   Disegni in assets/rami/ (se non ci sono lì, il sito guarda anche in assets/mostrini/):
     ramo1.png, ramo1_2.png, … ramo1_6.png      = i rami
     foglie1.png, foglie1_2.png, … foglie1_6.png = le foglie (stessa tela dei rami: si sovrappongono esattamente)
   I disegni vanno in ciclo 1,2,3,4,5,6,1,2… (mai avanti e indietro, così le foglie non risalgono). */
const CARTELLE_RAMI=['assets/rami/','assets/mostrini/'];
const RAMI_LARGHEZZA=.32;       // larghezza di ogni gruppo di rami (0–1 della larghezza dello schermo)
const RAMI_FPS=5;               // quanti disegni al secondo (5 = un giro completo di 6 disegni in poco più di un secondo)
const RAMI_BLEND=.5;            // dissolvenza tra un disegno e il successivo: 0 = cambio netto, 1 = sempre in dissolvenza
const RAMI_SFASAMENTO_SX=0;     // di quanti disegni è in ritardo il lato sinistro (0 = specchio perfetto del destro)

const rami={comb:[],pronti:false};
const rc=document.createElement('canvas'),rx=rc.getContext('2d');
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
    const N=F1.length?Math.min(R1.length,F1.length):R1.length;
    console.log('Rami: '+R1.length+' disegni di rami e '+F1.length+' di foglie in '+cartella+' (uso '+N+')');
    for(let i=0;i<N;i++){                              // ogni disegno = rami + foglie nello stesso punto
      const a=R1[i],sc2=Math.min(1,1100/Math.max(a.width,a.height)),c=document.createElement('canvas');
      c.width=Math.round(a.width*sc2);c.height=Math.round(a.height*sc2);const g=c.getContext('2d');
      g.drawImage(a,0,0,c.width,c.height);if(F1[i])g.drawImage(F1[i],0,0,c.width,c.height);
      rami.comb.push(c);
    }
    rami.pronti=N>0;
  }));
}
cercaRami(CARTELLE_RAMI);
function quadroRami(off){       // sceglie il disegno da mostrare ora, sempre in ciclo avanti
  const N=rami.comb.length;if(N<2)return rami.comb[0];
  const p=(((t*RAMI_FPS+off)%N)+N)%N,st=Math.floor(p),f=p-st,k=RAMI_BLEND>0?cl((f-(1-RAMI_BLEND))/RAMI_BLEND):0,a=rami.comb[st];
  if(k<=0)return a;
  const b=rami.comb[(st+1)%N];rc.width=a.width;rc.height=a.height;rx.globalCompositeOperation='lighter';
  rx.globalAlpha=1-k;rx.drawImage(a,0,0);rx.globalAlpha=k;rx.drawImage(b,0,0,a.width,a.height);
  return rc;
}
function drawRami(){
  if(!rami.pronti)return;
  const k0=cl((t-openT-.2)/2.4);if(k0<=0)return;
  const ent=ez(k0),dw=RAMI_LARGHEZZA*W,mxs=mx*30*D,mys=my*18*D;
  const im=quadroRami(0),dh=dw*im.height/im.width,y0=-30*D+mys-(1-ent)*dh*.4;     // scendono dall’alto mentre compaiono
  x.save();x.globalAlpha=ent;
  x.drawImage(im,W-dw+40*D+mxs,y0,dw,dh);                                          // in alto a destra
  const im2=quadroRami(RAMI_SFASAMENTO_SX);
  x.translate(dw-40*D+mxs,y0);x.scale(-1,1);x.drawImage(im2,0,0,dw,dh);              // in alto a sinistra, specchiato
  x.restore();
}
