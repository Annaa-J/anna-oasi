/* TRENO – la scena iniziale. Due modi, si sceglie qui sotto: l’animazione costruita dalla foto del finestrino
   (cornice e vetro fissi, paesaggio che scorre in loop) oppure un tuo video. */

/* ---------- SCEGLI LO SFONDO DEL TRENO ---------- */
const TRENO_MODO='animazione';                 // 'animazione' = quella dalla foto   |   'video' = il tuo video
const TRENO_VIDEO='assets/train/treno.mp4';    // il video (mp4 orizzontale, senza audio va benissimo)
const DISSOLVENZA_VIDEO=1.5;                   // secondi in cui la fine del video si sfuma nell’inizio, per farlo sembrare continuo
const ZOOM_VIDEO=1.15;                         // zoom prima di scendere: 1 = nessuno; metti 1.5 se nel video si vede la cornice del finestrino da tagliare

/* Se cambi la foto del finestrino, cambiano anche i numeri qui sotto (misure del vetro). */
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
  if(usaVideo()){drawTrainVideo(tt,z,al);return}
  const s=W/H>=1.2?W/PW:H/PH,gw=PW*s,gh=PH*s,px=(W-gw)/2,py=(H-gh)/2;
  composeTrain();
  x.save();x.globalAlpha=al;x.translate(tt,0);x.translate(W/2,H/2);x.scale(z,z);x.translate(-W/2,-H/2);
  x.fillStyle=BT;x.fillRect(-W*2,-H*2,W*5,H*2+py);x.fillStyle=BB;x.fillRect(-W*2,py+gh,W*5,H*2);
  x.drawImage(tc,px,py,gw,gh);x.restore();
}

/* ---------- VIDEO (alternativa all’animazione) ----------
   Due copie dello stesso video: quando la prima sta per finire parte la seconda dall’inizio e si sovrappongono
   con una dissolvenza (DISSOLVENZA_VIDEO), poi la seconda continua da sola e la prima si riavvolge. */
let velTreno=1,vidMain=null,vidOther=null,vidOk=false;
function creaVideo(){
  const nuovo=()=>{const v=document.createElement('video');v.src=TRENO_VIDEO;v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';
    v.style.cssText='position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none';document.body.appendChild(v);return v};
  vidMain=nuovo();vidOther=nuovo();
  vidMain.addEventListener('loadeddata',()=>{vidOk=true;console.log('Video del treno caricato: '+vidMain.videoWidth+'x'+vidMain.videoHeight+', '+Math.round(vidMain.duration)+' secondi')});
  vidMain.addEventListener('error',()=>{vidOk=false;const c=vidMain.error?vidMain.error.code:0;
    console.log('Video del treno NON caricato ('+TRENO_VIDEO+'), codice '+c+(c===4?': file non trovato oppure formato non supportato (serve mp4 H.264)':c===3?': il video non si decodifica (serve mp4 H.264)':'')+'. Uso l’animazione.')});
  setTimeout(()=>{if(!vidOk)console.log('Il video del treno non si è ancora caricato dopo 8 secondi: controlla nome, cartella ('+TRENO_VIDEO+') e peso del file.')},8000);
}
if(TRENO_MODO==='video')creaVideo();
function usaVideo(){return TRENO_MODO==='video'&&vidOk}
function pausaVideo(){if(vidMain){vidMain.pause();vidOther.pause()}}
function aggiornaVideo(){
  const d=DISSOLVENZA_VIDEO,m=vidMain,o=vidOther,dur=m.duration;
  m.playbackRate=o.playbackRate=Math.max(.0625,velTreno);    // il treno rallenta e si ferma insieme al video
  if(velTreno<.03){pausaVideo();return}
  if(m.paused)m.play().catch(()=>{});
  if(o.paused&&o.currentTime>0&&o.currentTime<d)o.play().catch(()=>{});
  if(dur&&isFinite(dur)){
    if(m.currentTime>dur-d&&o.paused&&o.readyState>=2){o.currentTime=0;o.play().catch(()=>{})}
    if(!o.paused&&o.currentTime>=d){m.pause();m.currentTime=0;vidMain=o;vidOther=m}
    if(m.ended&&o.paused){m.currentTime=0;m.play().catch(()=>{})}
  }
}
function drawTrainVideo(tt,z,al){
  aggiornaVideo();
  const m=vidMain,o=vidOther,vw=m.videoWidth||16,vh=m.videoHeight||9,s=Math.max(W/vw,H/vh),w=vw*s,h=vh*s,px=(W-w)/2,py=(H-h)/2;
  x.save();x.globalAlpha=al;x.translate(tt,0);x.translate(W/2,H/2);x.scale(z,z);x.translate(-W/2,-H/2);
  x.drawImage(m,px,py,w,h);
  const k=cl(o.currentTime/DISSOLVENZA_VIDEO);
  if(k>0&&o.readyState>=2){x.globalAlpha=al*k;x.drawImage(o,px,py,w,h)}
  x.restore();
}
