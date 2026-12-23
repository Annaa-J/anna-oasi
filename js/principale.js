/* PRINCIPALE – i tempi del viaggio (treno ⇄ oasi) e il ciclo che disegna ogni fotogramma. Va caricato per ultimo. */
let state='train',ts=-99;
const ez=u=>u<.5?2*u*u:1-2*(1-u)**2;
function TS(){
  const u=t-ts,s=W/H>=1.2?W/PW:H/PH,zt=usaVideo()?ZOOM_VIDEO:Math.min(2.2,Math.max(1.5,(H/s)/(GH*.97),(W/s)/((GX1-GX0)*.96)));
  if(state==='oasis'){const a=ez(cl(u/1.4)),e=ez(cl((u-1.4)/2.2));return{z:1+(zt-1)*a,ta:1-e,sp:1-cl((u-1.4)/2.2)}}
  const e=ez(cl(u/2.2)),a=ez(cl((u-2.2)/1.4));return{z:zt-(zt-1)*a,ta:e,sp:ez(cl((u-1.6)/2.4))}
}
function loop(ts_){
  t=ts_/1000;const dt=Math.min(.1,t-lt);lt=t;mx+=(tmx-mx)*.06;my+=(tmy-my)*.06;
  const T=TS();scr+=dt*T.sp*70;velTreno=T.sp;stepCreatures(dt);
  x.fillStyle='#140a05';x.fillRect(0,0,W,H);xo.clearRect(0,0,W,H);
  if(T.ta<1)drawOasis(0);
  if(T.ta>0)drawTrain(0,T.z,T.ta);else pausaVideo();
  SECTIONS.forEach(s=>s.draw&&s.draw(dt));
  $('#spots').style.setProperty('--mx',mx);$('#spots').style.setProperty('--my',my);
  ov.style.opacity=(1-T.ta)*(1-(typeof tree!=='undefined'?tree.a:0));   // gli esserini svaniscono insieme all’oasi
  renderWaves();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
render();
