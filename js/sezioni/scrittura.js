/* SEZIONE SCRITTURA – "L’albero di carta".
   I testi del tuo sito di scrittura sono appesi ai 4 rami; toccando un ramo la vista si avvicina e compaiono i titoli.
   TREE = categorie e titoli (nome del file della pagina + titolo). BR = forma dei rami. */
const SITO_SCRITTURA='https://annaa-j.github.io/';
const TT={it:{tn0:'Scegli un ramo',tn1:'Tocca un foglio per leggerlo',tbk:'Tutti i rami'},
          en:{tn0:'Choose a branch',tn1:'Touch a sheet to read it (texts are in Italian)',tbk:'All branches'}};
const tt=k=>TT[lang][k];
const TREE=[['Racconti','Stories',[['un-uomo-cammina','Un uomo cammina'],['prima','Prima'],['brucia','Brucia'],['come-chi-cerca-riparo','Come chi cerca riparo']]],
['Robe :)','Stuff :)',[['mamma','Mamma'],['piromane','Piromane'],['mentre-ti-guardo','Mentre ti guardo'],['non-ci-sto','Non ci sto'],['se-solo','Se solo'],['bbaciami','Bbaciami'],['pizzica','Pizzica'],['piccola','Piccola'],['che-noia','Che noia'],['stupida-io','Stupida io'],['stupida-metro','Stupida metro']]],
['Robe ?','Stuff ?',[['variabilità-mimetica','Variabilità mimetica'],['svarione','Svarione'],['fame','Fame'],['capita','Capita'],['non-ho-una-voce','Non ho una voce'],['prendimi','Prendimi'],['talvolta','Talvolta'],['senza-una-storia-da-raccontare','Senza una storia da raccontare'],['frasette-e-disordine','Frasette e disordine']]],
['Poesie','Poems',[['schegge','Schegge'],['perle','Perle'],['piangi-bimba','Piangi bimba'],['quasi-uno','Quasi uno'],['primavera','Primavera'],['goccia','Goccia'],['amanti','Amanti'],['non-sono-io','Non sono io'],['bimbo','Bimbo'],['malinconia','Malinconia']]]];
const BR=[[[490,430],[270,430],[40,300]],[[492,380],[330,330],[240,90]],[[510,430],[730,430],[960,300]],[[508,380],[640,300],[900,110]]],BI=[1,2,3,0],RO=[-24,28,-52,56];
const tree={a:0,tg:0,f:-1,lf:0,zp:0,ft:0,hits:[]};
const qb=(c,u)=>{const o=1-u;return[o*o*c[0][0]+2*o*u*c[1][0]+u*u*c[2][0],o*o*c[0][1]+2*o*u*c[1][1]+u*u*c[2][1]]};
function hitAt(px,py){for(let i=tree.hits.length-1;i>=0;i--){const h=tree.hits[i];
  if(h.type==='t'){const[a,b,w,hh]=h.r;if(px>=a&&px<=a+w&&py>=b&&py<=b+hh)return h}
  else if(h.pts.some(p=>Math.hypot(p[0]-px,p[1]-py)<h.rad))return h}return null}
function treeView(){
  const s0=Math.min(W/1000,H/640)*.96,ox0=(W-1000*s0)/2,oy0=(H-640*s0)/2;
  if(tree.zp<.001)return[s0,ox0,oy0];
  const b=BR[BI[tree.lf]],xs=b.map(p=>p[0]),ys=b.map(p=>p[1]),bw=Math.max(...xs)-Math.min(...xs)+260,bh=Math.max(...ys)-Math.min(...ys)+220,
    sf=Math.min(W/bw,H/bh,s0*2.6),cx=(Math.max(...xs)+Math.min(...xs))/2,cy=(Math.max(...ys)+Math.min(...ys))/2,e=tree.zp*tree.zp*(3-2*tree.zp);
  return[s0+(sf-s0)*e,ox0+(W/2-cx*sf-ox0)*e,oy0+(H/2-cy*sf+H*.03-oy0)*e];
}
function drawTree(dt){
  tree.a+=(tree.tg-tree.a)*Math.min(1,dt*4);tree.zp+=((tree.f>=0?1:0)-tree.zp)*Math.min(1,dt*3.2);
  if(tree.a<.01)return;
  const hov=hitAt(pxy[0],pxy[1]);tree.hits=[];
  const[s,ox,oy]=treeView(),e=tree.zp*tree.zp*(3-2*tree.zp),fi=tree.lf,F='"Cormorant Garamond",Georgia,serif';
  x.save();x.globalAlpha=tree.a;
  const g=x.createRadialGradient(W/2,H,0,W/2,H,H*1.2);g.addColorStop(0,'#5a3410');g.addColorStop(1,'#140805');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.translate(ox,oy);x.scale(s,s);
  x.fillStyle='#6b4222';x.beginPath();x.moveTo(455,640);x.bezierCurveTo(475,540,482,450,488,330);x.lineTo(512,330);x.bezierCurveTo(518,450,525,540,545,640);x.fill();
  TREE.forEach((c,ci)=>{
    const b=BR[BI[ci]],isF=tree.f>=0&&ci===fi,dim=tree.zp>.01&&ci!==fi?1-.75*e:1,hc=hov&&hov.type==='c'&&hov.ci===ci;
    x.globalAlpha=tree.a*dim;x.lineCap='round';
    x.beginPath();x.moveTo(...b[0]);x.quadraticCurveTo(...b[1],...b[2]);
    x.strokeStyle=hc?'#8a5a2b':'#5a3a1a';x.lineWidth=12;x.stroke();x.strokeStyle=hc?'rgba(255,230,160,.9)':'rgba(233,162,59,.5)';x.lineWidth=2.5;x.stroke();
    x.font=`italic 24px ${F}`;x.textAlign='center';x.fillStyle=hc?'#fff3cf':'#ffd27a';x.fillText(lang==='it'?c[0]:c[1],b[2][0],b[2][1]-20);
    if(!isF){const pts=[];for(let u=0;u<=1.001;u+=.1){const p=qb(b,u);pts.push([ox+p[0]*s,oy+p[1]*s])}
      const w=x.measureText(lang==='it'?c[0]:c[1]).width;for(let u=-w/2;u<=w/2;u+=20)pts.push([ox+(b[2][0]+u)*s,oy+(b[2][1]-26)*s]);
      tree.hits.push({type:'c',ci,pts,rad:22*D})}
    if(ci===fi&&tree.zp>.3){
      x.font=`italic 13px ${F}`;const n=c[2].length;
      c[2].forEach((it,i)=>{const u=.12+.84*i/Math.max(1,n-1),[px,py]=qb(b,u),dy=RO[i%4],w=x.measureText(it[1]).width+20,ty=py+dy-11,k=cl((t-tree.ft-.5-i*.09)/.7);if(k<=0)return;
        const ek=1-(1-k)**3,th=hov&&hov.type==='t'&&hov.href===it[0];
        x.save();x.globalAlpha=tree.a*ek;x.strokeStyle='#c9944a';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px,py+dy);x.stroke();
        x.translate(px,ty);x.scale(1,.05+.95*ek);x.fillStyle=th?'#fff3cf':'#f3e2bd';x.beginPath();x.roundRect?x.roundRect(-w/2,0,w,22,3):x.rect(-w/2,0,w,22);x.fill();
        x.fillStyle='#3b2310';x.textAlign='center';x.fillText(it[1],0,15);x.restore();
        if(k>.6)tree.hits.push({type:'t',href:it[0],r:[ox+(px-w/2)*s,oy+ty*s,w*s,22*s]})})}
  });
  x.restore();
}
function openTree(){cur='scrittura';tree.tg=1;tree.f=-1;document.body.classList.add('treeon');updTree()}
function closeTree(){tree.tg=0;tree.f=-1;document.body.classList.remove('treeon');if(cur==='scrittura')cur=0}
function updTree(){$('#tback').style.display=tree.f>=0?'block':'none';$('#tnote').textContent=tt(tree.f>=0?'tn1':'tn0');$('#tback').textContent=tt('tbk');$('#tclose').textContent=tr('close')}
$('#tclose').onclick=closeTree;
$('#tback').onclick=()=>{tree.f=-1;updTree()};
addEventListener('pointerdown',e=>{
  if(tree.a>.5&&!e.target.closest('button,a')){const h=hitAt(e.clientX*D,e.clientY*D);
    if(h){if(h.type==='t')window.open(SITO_SCRITTURA+encodeURI(h.href)+'.html','_blank','noopener');else if(tree.f!==h.ci){tree.f=tree.lf=h.ci;tree.ft=t;updTree()}}}});
registraSezione({id:'scrittura',order:1,pos:[68,42],
  icon:'<svg viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M9 9h6M9 13h6"/></svg>',
  name:{it:'L’albero di carta',en:'The paper tree'},open:openTree,close:closeTree,draw:drawTree,onLang:updTree});
