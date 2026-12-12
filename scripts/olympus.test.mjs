import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { newRound, start, submit, judge, board, duelDuration } from '../deploy/olympus/moteur.mjs';

test('ordre de remise, doubles clics et limite du duel',()=>{
  const s=newRound(); start(s,'start',1000);
  submit(s,0,1,true,2000);submit(s,1,1,true,2000);
  assert.equal(submit(s,0,1,true,2010).at,2000);
  assert.equal(board(s,['A','B']).teams[0].team,0);
  start(s,'duel',3000);
  const a=submit(s,0,5,true,3001),b=submit(s,1,5,true,3002);
  assert.throws(()=>judge(s,b.id,true));
  judge(s,a.id,false);
  assert.throws(()=>submit(s,0,5,true,3000+duelDuration));
  judge(s,b.id,true);
  assert.equal(board(s,['A','B']).teams[0].score,3);
  assert.equal(board(s,['A','B']).winner,1);
});

test('envoi réel, diffusion à un spectateur, preuve privée et reprise après redémarrage', {timeout:20000}, async t=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'olympus-test-'));
  const server=fileURLToPath(new URL('../deploy/olympus/serveur.mjs',import.meta.url));
  const env={...process.env,PORT:'0',HOST:'127.0.0.1',OLYMPUS_DATA:dir};
  execFileSync(process.execPath,[server,'init'],{env});
  const config=JSON.parse(await fs.readFile(path.join(dir,'organisation.json'),'utf8'));
  let proc,base;
  async function launch(){
    proc=spawn(process.execPath,[server],{env,stdio:['ignore','pipe','inherit']});
    const [chunk]=await once(proc.stdout,'data');
    base='http://127.0.0.1:'+String(chunk).trim().match(/(\d+)$/)[1]+'/olympus/';
  }
  async function stop(){if(proc && proc.exitCode===null && proc.signalCode===null){const exited=once(proc,'exit');proc.kill();await exited}}
  const ac=new AbortController();
  t.after(async()=>{ac.abort();await stop();await fs.rm(dir,{force:true,recursive:true})});
  await launch();
  const api=(p,token,body)=>fetch(base+'api/'+p,{method:body===undefined?'GET':'POST',
    headers:{...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json'},
    body:body===undefined?undefined:JSON.stringify(body)});
  const a=config.teams[0],j=config.jury;
  assert.equal((await fetch(base)).status,200);
  assert.equal((await api('depart',a.access,{phase:'start'})).status,403);
  assert.equal((await api('depart',j,{phase:'start'})).status,200);
  const live=await fetch(base+'api/direct',{signal:ac.signal});
  const reader=live.body.getReader();
  await reader.read();
  const result=await Promise.all([1,2].map(()=>api('flag',a.access,{flag:1,code:a.flags[0],score:9000,at:1}).then(r=>r.json())));
  assert.equal(result[0].id,result[1].id);
  assert.ok(result[0].at>1);
  const event=new TextDecoder().decode((await reader.read()).value);
  assert.match(event,/"score":1/);assert.ok(!event.includes(a.access));assert.ok(!event.includes(a.flags[0]));
  ac.abort();
  assert.equal((await api('flag',a.access,{flag:2,code:'incorrect'})).status,422);
  await api('depart',j,{phase:'duel'});
  const put=file=>fetch(base+'api/duel',{method:'POST',headers:{Authorization:'Bearer '+a.access,'Content-Type':'application/octet-stream'},body:file});
  const proof=await (await put('premier fichier')).json();
  assert.equal((await (await put('deuxième fichier')).json()).id,proof.id);
  assert.equal((await api('preuve/'+proof.id,a.access)).status,403);
  assert.equal(await (await api('preuve/'+proof.id,j)).text(),'premier fichier');
  await api('decision',j,{id:proof.id,accept:true});
  await stop();await launch();
  const data=await (await api('classement')).json();
  assert.equal(data.teams[0].score,3);
  assert.equal(data.teams[0].steps[0].at,result[0].at);
});
