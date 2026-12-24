/* OASI – lo sfondo dopo la discesa, i tuoi disegni a livelli (MY_LAYERS) che si dispiegano, i puntini di luce. */
const stack=[];
function add(img,o){stack.push(Object.assign({img,a:1,dl:0,i:stack.length},o))}
MY_LAYERS.forEach(l=>{const im=new Image();im.src=l.src;im.onload=()=>add(im,{x:l.x,y:l.y,w:l.w,hh:l.hh,depth:l.depth||40,dl:l.dl||.4})});
function drawItem(it){
  const k=cl((t-openT-it.dl)/2.2);if(k<=0)return;
  const e=1+2.4*(k-1)**3+1.4*(k-1)**2,ee=Math.min(e,1),ov=Math.max(1,e);
  let w,h;if(it.hh){h=it.hh*H;w=h*it.img.width/it.img.height}else{w=it.w*W;h=w*it.img.height/it.img.width}
  x.save();x.globalAlpha=Math.min(1,k*4)*it.a;x.translate(it.x*W+mx*it.depth*D,it.y*H+my*it.depth*.6*D);
  x.rotate((1-k)*.15*(it.i%2?1:-1));x.scale((.55+.45*ee)*ov,Math.max(.03,Math.cos((1-ee)*1.5))*ov);
  x.drawImage(it.img,-w/2,-h,w,h);x.restore();
}
const motes=Array.from({length:46},()=>({x:Math.random(),y:R(.1,.98),p:R(0,9),s:R(.2,.6),r:Math.random()}));
function drawOasis(tx){
  const im=IM.garden;x.save();x.translate(tx,0);
  if(im.naturalWidth){const s=W*1.1/im.width,w=im.width*s,h=im.height*s;x.drawImage(im,W/2+mx*18*D-w/2,H/2+my*10*D-h*.6,w,h)}
  stack.filter(i=>i.depth<30).sort((a,b)=>a.depth-b.depth).forEach(drawItem);
  motes.forEach(m=>{x.globalAlpha=.35+.65*Math.sin(t*m.s*3+m.p)**2;const px=m.x*W+Math.sin(t*m.s+m.p)*30*D+mx*10*D,py=((m.y-t*.012*m.s+9)%1)*H,z=(4+5*m.r)*D;x.drawImage(glow,px-z/2,py-z/2,z,z)});x.globalAlpha=1;
  drawCreatures();
  stack.filter(i=>i.depth>=30).sort((a,b)=>a.depth-b.depth).forEach(drawItem);
  if(typeof drawRami==='function')drawRami();   // rami e foglie in primo piano (js/rami.js)
  x.restore();
}
