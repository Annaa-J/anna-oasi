/* PUNTATORE – mouse e tocco: muovono le onde e lo sfondo (parallasse). */
let lx=0,ly=0,lr=0;
addEventListener('pointermove',e=>{
  mu=[e.clientX/innerWidth,1-e.clientY/innerHeight];hv=1;pxy=[e.clientX*D,e.clientY*D];tmx=(e.clientX/innerWidth-.5)*-2;tmy=(e.clientY/innerHeight-.5)*-2;
  if(Math.hypot(e.clientX-lx,e.clientY-ly)>40&&t-lr>.09){lx=e.clientX;ly=e.clientY;lr=t;ripple(mu[0],mu[1],.7)}});
addEventListener('pointerdown',e=>{mu=[e.clientX/innerWidth,1-e.clientY/innerHeight];hv=1;pxy=[e.clientX*D,e.clientY*D];ripple(mu[0],mu[1],1.0)});
addEventListener('pointerup',e=>{if(e.pointerType==='touch')hv=0});
document.addEventListener('pointerleave',()=>hv=0);
