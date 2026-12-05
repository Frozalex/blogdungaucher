export const flags = ['IP du routeur', 'Réseau monté', 'DHCP sur la VM', 'Code source', 'Duel Packet Tracer'];
export const duelDuration = 15 * 60 * 1000;

export function newRound() {
  return { revision: 0, start: null, duel: null, receipts: [] };
}

export class Refusal extends Error {
  constructor(message, status = 409) {
    super(message);
    this.status = status;
  }
}

function winner(state) {
  return state.receipts.find(r => r.flag === 5 && r.status === 'accepted');
}

export function start(state, phase, now) {
  if (phase === 'duel' && state.start === null) throw new Refusal('Lancez d’abord le parcours.');
  if (state[phase] === null) state[phase] = now;
  return { at: state[phase] };
}

export function submit(state, team, flag, matches, now) {
  if (!Number.isInteger(flag) || flag < 1 || flag > 5) throw new Refusal('Épreuve inconnue.', 400);
  const old = state.receipts.find(r => r.team === team && r.flag === flag && r.status !== 'rejected');
  if (old) return old;
  if (state.start === null) throw new Refusal('Le parcours n’a pas encore commencé.');
  if (flag === 5) {
    if (state.duel === null) throw new Refusal('Le duel n’a pas encore commencé.');
    if (now >= state.duel + duelDuration || winner(state)) throw new Refusal('Les remises du duel sont closes.');
  } else {
    if (state.duel !== null) throw new Refusal('La phase des quatre flags est terminée.');
    if (!matches) throw new Refusal('Ce flag est incorrect.', 422);
  }
  const receipt = { id: state.receipts.length + 1, team, flag, at: now, status: flag === 5 ? 'pending' : 'accepted' };
  state.receipts.push(receipt);
  return receipt;
}

export function judge(state, id, accept) {
  const receipt = state.receipts.find(r => r.id === id && r.flag === 5);
  if (!receipt) throw new Refusal('Remise inconnue.', 404);
  const result = accept ? 'accepted' : 'rejected';
  if (receipt.status === result) return receipt;
  if (winner(state)) throw new Refusal('Le duel est déjà attribué.');
  const first = state.receipts.find(r => r.flag === 5 && r.status === 'pending');
  if (first !== receipt) throw new Refusal('Traitez d’abord la première remise en attente.');
  receipt.status = result;
  return receipt;
}

export function board(state, names) {
  const won = winner(state);
  const teams = names.map((name, team) => {
    const receipts = state.receipts.filter(r => r.team === team);
    const main = receipts.filter(r => r.flag < 5);
    const duel = won?.team === team ? 2 : 0;
    const steps = flags.map((_, i) => receipts.filter(r => r.flag === i + 1).at(-1) ?? null);
    return { team, name, main: main.length, score: main.length + duel, steps, lastOrder: main.at(-1)?.id ?? 0 };
  });
  const compare = (a,b) => b.score - a.score || b.main - a.main || a.lastOrder - b.lastOrder;
  teams.sort(compare);
  teams.forEach((t,i) => { t.rank = i && !compare(teams[i-1], t) ? teams[i-1].rank : i + 1; });
  return { revision: state.revision, flags, start: state.start, duel: state.duel, deadline: state.duel === null ? null : state.duel + duelDuration,
    winner: won?.team ?? null, teams, next: won ? null : state.receipts.find(r => r.status === 'pending') ?? null };
}
