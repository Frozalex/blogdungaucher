'use strict';
const byId=id=>document.getElementById(id);
let board, session, token='', clockOffset=0, pending=false, openedDuel=false;
const elapsed=ms=>{const sec=Math.max(0,Math.floor(ms/1000));return [Math.floor(sec/60),sec%60].map(n=>String(n).padStart(2,'0')).join(':')};
const field=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el};
const say=text=>{byId('feedback').textContent=text};
function cells(tr,values,tag='td'){for(const v of values)tr.append(field(tag,v));return tr}
async function api(url,options={}) {
  const headers=new Headers(options.headers);
  if(token)headers.set('Authorization','Bearer '+token);
  const res=await fetch('/olympus/api/'+url,{...options,headers,cache:'no-store'});
  if(!res.ok){const msg=await res.json().catch(()=>({}));throw Error(msg.message||'Connexion interrompue. Réessayez.')}
  return res;
}
const post=(path,data)=>api(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(r=>r.json());
function tick(){
  if(!board)return;
  const now=Date.now()+clockOffset;
  const end=board.winner!==null || (board.deadline!==null && now>=board.deadline);
  byId('phase').textContent=board.start===null?'Avant le départ':board.duel===null?'Temps du parcours':board.winner!==null?'Duel gagné en':end?'Duel terminé':'Duel · temps restant';
  const win=board.teams.find(t=>t.team===board.winner)?.steps[4];
  byId('clock').textContent=elapsed(board.start===null?0:board.duel===null?now-board.start:win ? win.at-board.duel : board.deadline-now);
  if(session?.role==='team') {
    const n=Number(byId('stage').value),mine=board.teams.find(t=>t.team===session.team),rec=mine?.steps[n-1];
    const locked=board.start===null || (n===5 ? board.duel===null || end : board.duel!==null);
    byId('submit').disabled=pending || locked || (rec && rec.status!=='rejected');
  }
}
function controls(){
  byId('login').hidden=!!session;byId('private').hidden=!session;
  byId('send').hidden=session?.role!=='team';byId('jury').hidden=session?.role!=='jury';
  if(!session || !board)return;
  byId('who').textContent=session.role==='jury'?'Arbitrage':session.name;
  if(session.role==='team'){
    const select=byId('stage'),mine=board.teams.find(t=>t.team===session.team);
    const previous=select.value;
    select.replaceChildren(...board.flags.map((name,i)=>{
      const r=mine.steps[i];const status=r?.status;
      const option=field('option',(i+1)+'. '+name+(status==='accepted'?' (validé)':status==='pending'?' (remis)':status==='rejected'?' (rejeté)':''));
      option.value=String(i+1);return option;
    }));
    if(previous)select.value=previous;
    if(board.duel!==null && !openedDuel){select.value='5';openedDuel=true}
    choose();return;
  }
  byId('begin').disabled=board.start!==null;
  byId('final').disabled=board.start===null||board.duel!==null;
  const q=byId('queue');q.replaceChildren();
  if(!board.next)return;
  const r=board.next, t=board.teams.find(t=>t.team===r.team);
  q.append(field('p',t.name+' · remise à '+elapsed(r.at-board.duel)+' de duel'));
  for(const [label,act] of [['Télécharger le .pkt',async()=>{
    const blob=await (await api('preuve/'+r.id)).blob(),url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download='Olympus-remise-'+r.id+'.pkt';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  }],['Valider',()=>post('decision',{id:r.id,accept:true})],['Rejeter',()=>post('decision',{id:r.id,accept:false})]]){
    const b=field('button',label);b.onclick=async()=>{b.disabled=true;try{await act();await refresh()}catch(e){say(e.message)}finally{b.disabled=false}};q.append(b);
  }
}
function choose(){const duel=byId('stage').value==='5';byId('word').hidden=duel;byId('upload').hidden=!duel;byId('answer').required=!duel;byId('proof').required=duel;tick()}
function render(data){
  if(board && data.revision<board.revision)return;
  board=data;clockOffset=data.now-Date.now();
  byId('board').replaceChildren(...data.teams.map(t=>{
    const last=Math.max(0,...t.steps.filter(r=>r?.status==='accepted').map(r=>r.at));
    return cells(document.createElement('tr'),[t.rank,t.name,t.score,last?elapsed(last-data.start):'Aucun']);
  }));
  const table=document.createElement('table');
  table.append(cells(document.createElement('tr'),['Épreuve',...data.teams.map(t=>t.name)],'th'));
  data.flags.forEach((f,i)=>{const row=data.teams.map(t=>{
    const r=t.steps[i];if(!r)return 'À faire';
    const mark=r.status==='pending'?(data.winner===null?'À vérifier':'Remis'):r.status==='rejected'?'Rejeté':'Validé';
    return mark+' · '+elapsed(r.at-data.start);
  });table.append(cells(document.createElement('tr'),[f,...row]))});
  byId('times').replaceChildren(table);controls();tick();
}
async function refresh(){render(await (await api('classement')).json())}
function setSession(info,key) {
  session=info;token=key;openedDuel=false;
  try{if(key)sessionStorage.setItem('olympus-access',key);else sessionStorage.removeItem('olympus-access')}catch{}
  controls();tick();
}
async function login(key){token=key;try{setSession(await (await api('session')).json(),key);say('Connexion établie.')}catch(e){setSession(null,'');say(e.message)}}
byId('login').onsubmit=async e=>{e.preventDefault();const input=byId('key');await login(input.value.trim());input.value=''};
byId('logout').onclick=()=>{setSession(null,'');byId('answer').value='';byId('proof').value='';say('Déconnexion effectuée.')};
byId('stage').onchange=choose;
byId('send').onsubmit=async e=>{
  e.preventDefault();if(pending)return;pending=true;tick();
  try{
    const flag=Number(byId('stage').value);let receipt;
    if(flag===5){
      const file=byId('proof').files[0];
      if(!file || !/\.pkt$/i.test(file.name) || !file.size || file.size>4194304)throw Error('Choisissez un fichier .pkt de 4 Mio maximum.');
      receipt=await (await api('duel',{method:'POST',headers:{'Content-Type':'application/octet-stream'},body:file})).json();
    }else{receipt=await post('flag',{flag,code:byId('answer').value})}
    say((flag===5?'Remise enregistrée':'Flag validé')+' à '+elapsed(receipt.at-board.start)+' de jeu.');
    byId('answer').value='';byId('proof').value='';await refresh();
  }catch(e){say(e.message)}finally{pending=false;tick()}
};
for(const [id,phase] of [['begin','start'],['final','duel']])byId(id).onclick=async()=>{
  if(phase==='duel' && !confirm('Clore les quatre premiers flags et lancer les 15 minutes du duel ?'))return;
  try{await post('depart',{phase});await refresh()}catch(e){say(e.message)}
};
let online=false;
const stream=new EventSource('/olympus/api/direct');
stream.onmessage=e=>{render(JSON.parse(e.data));online=true;byId('live').textContent='En direct'};
stream.onerror=()=>{online=false;byId('live').textContent='Reconnexion au direct…'};
async function fallback(){if(!online){try{await refresh();if(!online)byId('live').textContent='Actualisation automatique'}catch{if(!online)byId('live').textContent='Direct indisponible'}}}
fallback();setInterval(fallback,3000);setInterval(tick,250);
try{const saved=sessionStorage.getItem('olympus-access');if(saved)login(saved)}catch{}
