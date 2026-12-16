import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';
import { flags, newRound, board, start, submit, judge, Refusal } from './moteur.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(process.env.OLYMPUS_DATA || './donnees');
const configFile = path.join(dir,'organisation.json');
const stateFile = path.join(dir,'classement.json');
const secret = () => randomBytes(18).toString('base64url');
if (process.argv[2] === 'init') {
  fs.mkdirSync(dir,{recursive:true, mode:0o700});
  const names = [process.argv[3] || 'Atlas', process.argv[4] || 'Titan'];
  const teams = names.map(name => ({name, access:secret(), flags:flags.slice(0,4).map(() => 'OLYMPUS{' + secret() + '}')}));
  fs.writeFileSync(configFile, JSON.stringify({jury:secret(), teams},null,2), {flag:'wx',mode:0o600});
  console.log('Fiche privée créée dans ' + configFile);
  process.exit(0);
}
const config = JSON.parse(fs.readFileSync(configFile,'utf8'));
if (config.teams?.length !== 2 || !Array.isArray(config.teams) || !config.teams.every(t =>
  typeof t.name === 'string' && t.name.trim() && Array.isArray(t.flags) && t.flags.length === 4 &&
  t.flags.every(f => typeof f === 'string' && f.trim() && f === f.trim())) ||
  ![config.jury,...config.teams.map(t=>t.access)].every(s=>typeof s === 'string' && s.length >= 16) ||
  new Set([config.jury,...config.teams.map(t=>t.access)]).size !== 3) throw Error('Fiche d’organisation invalide.');
const names = config.teams.map(t => t.name);
const digest = s => createHash('sha256').update(s).digest();
const equals = (a,b) => typeof a === 'string' && timingSafeEqual(digest(a),digest(b));
let state = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile,'utf8')) : newRound();
const clients = new Set();
const assets = new Map([
  ['/olympus/', ['index.html','text/html; charset=utf-8']],
  ['/olympus/app.js', ['app.js','text/javascript; charset=utf-8']],
  ['/olympus/style.css', ['style.css','text/css; charset=utf-8']]
].map(([url,[file,type]]) => [url,[fs.readFileSync(path.join(root,file)),type]]));
const output = () => JSON.stringify({...board(state,names),now:Date.now()});
const frame = () => 'data: ' + output() + '\n\n';

function reply(res, status, value, type='application/json; charset=utf-8') {
  res.writeHead(status,{'Content-Type':type});
  res.end(Buffer.isBuffer(value) ? value : JSON.stringify(value));
}
function atom(file,data) {
  const temp = file + '.tmp';
  const fd = fs.openSync(temp,'w',0o600);
  try { fs.writeFileSync(fd,data); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
  fs.renameSync(temp,file);
}
function change(action,proof) {
  const next = structuredClone(state);
  const result = action(next);
  if (JSON.stringify(next) === JSON.stringify(state)) return result;
  next.revision += 1;
  if (proof) atom(path.join(dir,'remise-' + result.id + '.pkt'),proof);
  atom(stateFile,JSON.stringify(next));
  state = next;
  const event = frame();
  for (const client of clients) if (!client.write(event)) client.destroy();
  return result;
}
async function body(req,limit) {
  if (Number(req.headers['content-length']) > limit) throw new Refusal('Fichier trop volumineux.',413);
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Refusal('Envoi trop volumineux.',413);
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
function identity(req) {
  const line = req.headers.authorization || '';
  if (!line.startsWith('Bearer ')) throw new Refusal('Code d’accès requis.',401);
  const token = line.slice(7);
  if (equals(token,config.jury)) return {role:'jury'};
  const team = config.teams.findIndex(t=>equals(token,t.access));
  if (team < 0) throw new Refusal('Code d’accès incorrect.',401);
  return {role:'team',team,name:names[team]};
}
const failures = new Map();
async function handle(req,res) {
  const url = new URL(req.url,'http://localhost').pathname;
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Robots-Tag','noindex, nofollow');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'");
  if (req.method === 'GET') {
    if (url === '/olympus') { res.writeHead(308,{Location:'/olympus/'}); return res.end(); }
    if (assets.has(url)) { const [bytes,type] = assets.get(url); return reply(res,200,bytes,type); }
    if (url === '/olympus/api/classement') return reply(res,200,Buffer.from(output()));
    if (url === '/olympus/api/direct') {
      res.writeHead(200,{'Content-Type':'text/event-stream','X-Accel-Buffering':'no'});
      res.write('retry: 1500\n'+frame());
      clients.add(res);
      const pulse = setInterval(()=>{ if (!res.write(': direct\n\n')) res.destroy(); },15000);
      res.on('close',()=>{clearInterval(pulse);clients.delete(res);});
      return;
    }
  }
  if (!url.startsWith('/olympus/api/')) throw new Refusal('Page introuvable.',404);
  const who = identity(req);
  if (req.method === 'GET' && url === '/olympus/api/session') return reply(res,200,who);
  const match = url.match(/^\/olympus\/api\/preuve\/(\d+)$/);
  if (req.method === 'GET' && match) {
    if (who.role !== 'jury') throw new Refusal('Accès réservé au jury.',403);
    const id = Number(match[1]);
    if (!state.receipts.some(r=>r.id===id && r.flag===5)) throw new Refusal('Fichier introuvable.',404);
    res.setHeader('Content-Disposition','attachment; filename="Olympus-remise-'+id+'.pkt"');
    return reply(res,200,fs.readFileSync(path.join(dir,'remise-'+id+'.pkt')),'application/octet-stream');
  }
  if (req.method !== 'POST') throw new Refusal('Opération inconnue.',404);
  if (url === '/olympus/api/duel' && who.role === 'team') {
    if (req.headers['content-type'] !== 'application/octet-stream') throw new Refusal('Fichier .pkt attendu.',415);
    const bytes = await body(req,4*1024*1024);
    if (!bytes.length) throw new Refusal('Le fichier est vide.',400);
    return reply(res,200,change(next=>submit(next,who.team,5,true,Date.now()),bytes));
  }
  if (!(req.headers['content-type'] || '').startsWith('application/json')) throw new Refusal('JSON attendu.',415);
  const bytes = await body(req,4096);
  let data;
  try {data=JSON.parse(bytes.toString());} catch {throw new Refusal('Envoi illisible.',400);}
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Refusal('Envoi invalide.',400);
  const now=Date.now();
  if (url === '/olympus/api/flag' && who.role === 'team') {
    if (!Number.isInteger(data.flag) || data.flag<1 || data.flag>4) throw new Refusal('Flag inconnu.',400);
    const last = failures.get(who.team) || 0;
    if (now-last < 1000) throw new Refusal('Patientez une seconde avant de réessayer.',429);
    const matches=equals(typeof data.code==='string' ? data.code.trim() : null,config.teams[who.team].flags[data.flag-1]);
    try { return reply(res,200,change(next=>submit(next,who.team,data.flag,matches,now))); }
    catch (e) {if(e.status===422) failures.set(who.team,now);throw e;}
  }
  if (who.role !== 'jury') throw new Refusal('Accès réservé au jury.',403);
  if (url === '/olympus/api/depart' && ['start','duel'].includes(data.phase))
    return reply(res,200,change(next=>start(next,data.phase,now)));
  if (url === '/olympus/api/decision' && typeof data.accept==='boolean' && Number.isInteger(data.id))
    return reply(res,200,change(next=>judge(next,data.id,data.accept)));
  throw new Refusal('Opération inconnue.',404);
}
const server=http.createServer((req,res)=>handle(req,res).catch(error=>{
  if (!(error instanceof Refusal)) console.error('Erreur Olympus',error.code || error.name);
  if (res.headersSent) return res.destroy();
  reply(res,error.status || 500,{message:error instanceof Refusal ? error.message : 'Enregistrement indisponible. Réessayez.'});
}));
server.requestTimeout=30000;
server.listen(Number(process.env.PORT || 3084),process.env.HOST || '127.0.0.1',()=>console.log('Olympus écoute sur le port '+server.address().port));
