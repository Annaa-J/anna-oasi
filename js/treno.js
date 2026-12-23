/* TRENO – la scena iniziale: cornice e vetro fissi, paesaggio che scorre in loop.
   Se cambi la foto del finestrino, cambiano anche i numeri qui sotto (misure del vetro). */
const PW=1313,PH=736,GX0=122,GX1=1200,GY0=80,GY1=648,GH=GY1-GY0,RP=760,BT='#1d0e05',BB='#1b0d04';
const tc=document.createElement('canvas');tc.width=PW;tc.height=PH;const T2=tc.getContext('2d');
const lc=document.createElement('canvas');lc.width=PW;lc.height=PH;const L2=lc.getContext('2d');
function composeTrain(){
  L2.globalCompositeOperation='source-over';L2.clearRect(0,0,PW,PH);
  [[0,240,.3],[240,42,.55],[282,GH-282,1]].forEach(([a,h,sp])=>{const off=(scr*sp)%RP;for(let k=-1;k<2;k++)L2.drawImage(IM.rib,0,a,RP,h,GX0+off+k*RP,GY0+a,RP+1,h)});
  L2.globalCompositeOperation='lighter';L2.drawImage(IM.hi,0,0);
  L2.globalCompositeOperation='destination-in';L2.drawImage(IM.mask,0,0);
  T2.drawImage(IM.train,0,0);T2.drawImage(lc,0,0);
}
function drawTrain(tt,z,al=1){
  const s=W/H>=1.2?W/PW:H/PH,gw=PW*s,gh=PH*s,px=(W-gw)/2,py=(H-gh)/2;
  composeTrain();
  x.save();x.globalAlpha=al;x.translate(tt,0);x.translate(W/2,H/2);x.scale(z,z);x.translate(-W/2,-H/2);
  x.fillStyle=BT;x.fillRect(-W*2,-H*2,W*5,H*2+py);x.fillStyle=BB;x.fillRect(-W*2,py+gh,W*5,H*2);
  x.drawImage(tc,px,py,gw,gh);x.restore();
}
