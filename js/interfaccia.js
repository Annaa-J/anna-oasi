/* INTERFACCIA – fermate del treno, icone nell’oasi, finestre delle sezioni, lingua, scendere e risalire. */
let cur=0,tm=[];
SECTIONS.filter(s=>s.pos).forEach((s,i)=>{
  const b=document.createElement('button');b.className='spot';b.style.cssText=`left:${s.pos[0]}%;top:${s.pos[1]}%;--i:${i}`;
  b.innerHTML=`<div class="orb">${s.icon}</div><span data-k="${s.id}"></span>`;b.onclick=()=>openSec(s.id);$('#spots').appendChild(b)});
function render(){
  document.documentElement.lang=lang;
  $('#h').textContent=tr('h');$('#sub').textContent=tr('sub');$('#back').textContent=tr('back');$('.say').textContent=tr('say');
  const stops=[{id:'oasi',name:tr('oasi')}].concat(SECTIONS.map(s=>({id:s.id,name:s.name[lang],off:s.enabled===false})));
  $('#stops').innerHTML=stops.map(s=>`<button class="stop" data-k="${s.id}"${s.off?' disabled':''}>${s.name}</button>`).join('');
  document.querySelectorAll('.spot span').forEach(e=>{const s=sezione(e.dataset.k);if(s)e.textContent=s.name[lang]});
  document.querySelectorAll('#lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
  if(cur){const s=sezione(cur);if(s&&!s.open)openPanel(s)}
  SECTIONS.forEach(s=>s.onLang&&s.onLang());
}
function openSec(id){const s=sezione(id);if(!s||s.enabled===false)return;s.open?s.open():openPanel(s)}
function openPanel(s){cur=s.id;
  const ch=s.chips?`<div class="chips">${s.chips[lang].map(c=>`<b>${c}</b>`).join('')}</div>`:'';
  $('#sheet').innerHTML=`<h2>${s.name[lang]}</h2><p>${s.text?s.text[lang]:''}</p>${ch}<button class="btn" id="cx">${tr('close')}</button>`;
  $('#panel').classList.add('show');$('#cx').onclick=closeP;$('#cx').focus()}
function closeP(){cur=0;$('#panel').classList.remove('show')}
function chiudiTutto(){closeP();SECTIONS.forEach(s=>s.close&&s.close())}
$('#panel').addEventListener('click',e=>{if(e.target.id==='panel')closeP()});
function descend(k){
  if(state!=='train')return;state='oasis';ts=t;openT=t+4.6;$('#intro').classList.add('leave');
  tm.push(setTimeout(()=>document.body.classList.add('open'),4600));
  if(k!=='oasi')tm.push(setTimeout(()=>openSec(k),6200));
}
function board(){
  if(state!=='oasis')return;tm.forEach(clearTimeout);tm=[];chiudiTutto();
  state='train';ts=t;document.body.classList.remove('open');$('#intro').classList.remove('leave');
}
$('#stops').onclick=e=>{const b=e.target.closest('.stop');if(b&&!b.disabled)descend(b.dataset.k)};
$('#back').onclick=board;
$('#lang').onclick=e=>{const b=e.target.closest('button');if(b){lang=b.dataset.l;render()}};
addEventListener('keydown',e=>{if(e.key==='Escape')chiudiTutto()});
