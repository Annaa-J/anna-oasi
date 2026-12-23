/* NUCLEO – strumenti di base: schermo (canvas), variabili comuni, caricamento immagini. */
const $=s=>document.querySelector(s),R=(a,b)=>a+Math.random()*(b-a),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const cv=$('#gl'),gl=cv.getContext('webgl',{antialias:false}),sc=document.createElement('canvas'),ov=$('#ov'),xo=ov.getContext('2d');
let x=sc.getContext('2d');   // x = dove si disegna lo sfondo; gli esserini usano xo (schermo separato, le onde non li toccano)
let W,H,D=Math.min(devicePixelRatio||1,1.5),mx=0,my=0,tmx=0,tmy=0,mu=[.5,.5],hv=0,openT=0,t=0,lt=0,scr=0,pxy=[-9,-9];
function size(){W=sc.width=cv.width=ov.width=innerWidth*D|0;H=sc.height=cv.height=ov.height=innerHeight*D|0;if(gl)gl.viewport(0,0,W,H)}
addEventListener('resize',size);size();
const S=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const IM={};['train','rib','hi','mask','garden'].forEach(k=>{const i=new Image();i.src=IMG[k];IM[k]=i});
const glow=S(32,32,c=>{const g=c.createRadialGradient(16,16,0,16,16,16);[[0,'rgba(255,255,255,1)'],[.12,'rgba(255,238,180,.95)'],[.3,'rgba(255,214,130,.28)'],[1,'rgba(255,214,130,0)']].forEach(a=>g.addColorStop(...a));c.fillStyle=g;c.fillRect(0,0,32,32)});
