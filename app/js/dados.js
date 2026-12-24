// Tudo fica no próprio aparelho (localStorage).
const CHAVE = 'plano-de-vida';
const ISO = /^\d{4}-\d{2}-\d{2}$/;
export const ITENS = ['manha', 'leitura', 'angelus', 'biblia', 'terco', 'noite'];
const ID_EXTRA = /^x[a-z0-9]{4,24}$/;
const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const inteiro = (x, min, max, pad) => Number.isInteger(x) && x >= min && x <= max ? x : pad;

/** Normaliza qualquer entrada (inclusive backup importado) para um estado válido. */
function normaliza(bruto) {
  const b = obj(bruto), e = { v: 1, dias: {}, proximoCap: 0, idioma: b.idioma === 'la' ? 'la' : 'pt', inicio: null, extras: [] };
  // Orações criadas pela pessoa: valem todo dia a partir de `desde`; `fim` é o primeiro dia sem elas.
  for (const x of Array.isArray(b.extras) ? b.extras : []) {
    const o = obj(x), nome = typeof o.nome === 'string' ? o.nome.trim().slice(0, 40) : '';
    if (!ID_EXTRA.test(o.id) || !nome || !ISO.test(o.desde) || e.extras.some(y => y.id === o.id)) continue;
    e.extras.push({ id: o.id, nome, texto: typeof o.texto === 'string' ? o.texto.slice(0, 10000) : '', depois: ITENS.includes(o.depois) ? o.depois : 'noite', desde: o.desde, ...(ISO.test(o.fim) ? { fim: o.fim } : {}) });
  }
  for (const [d, reg] of Object.entries(obj(b.dias))) {
    if (!ISO.test(d)) continue;
    const r = {};
    for (const i of [...ITENS, ...e.extras.map(x => x.id)]) if (obj(reg)[i]) r[i] = 1;
    if (r.biblia) r.cap = inteiro(reg.cap, 0, 1e6, 0);
    if (Object.keys(r).length) e.dias[d] = r;
  }
  e.proximoCap = inteiro(b.proximoCap, 0, 1e6, 0);
  e.inicio = typeof b.inicio === 'string' && ISO.test(b.inicio) ? b.inicio : null;
  return e;
}

function ler() { try { return normaliza(JSON.parse(localStorage.getItem(CHAVE))); } catch { return normaliza({}); } }
export let E = ler();
export const recarrega = () => { E = ler(); };
export function salva() {
  try { localStorage.setItem(CHAVE, JSON.stringify(E)); return true; } catch { return false; }
}
export function importa(texto) {
  const b = JSON.parse(texto);
  if (!b || typeof b !== 'object' || b.v !== 1 || !b.dias) throw new Error('formato');
  E = normaliza(b);
  return salva();
}

// Quem entra pela primeira vez começa sempre em Marcos 1; o capítulo só avança quando é concluído.
export const feito = (d, i) => !!E.dias[d]?.[i];
export const extra = id => E.extras.find(x => x.id === id);
const vale = (x, d) => d >= x.desde && (!x.fim || d < x.fim);
/** As práticas de um dia, na ordem do caminho. */
export const itensDe = d => ITENS.flatMap(i => [i, ...E.extras.filter(x => x.depois === i && vale(x, d)).map(x => x.id)]);
export function guardaExtra(id, campos, hoje) {
  const x = extra(id);
  if (x) Object.assign(x, campos);
  else E.extras.push({ id: 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...campos, desde: hoje });
  return salva();
}
/** Tira a oração de hoje em diante; o que já foi rezado antes continua no acompanhamento. */
export function tiraExtra(id, hoje) {
  const x = extra(id);
  if (!x) return true;
  if (x.desde >= hoje) E.extras = E.extras.filter(y => y !== x); else x.fim = hoje;
  for (const d of Object.keys(E.dias)) if (d >= hoje) {
    delete E.dias[d][id];
    if (!Object.keys(E.dias[d]).length) delete E.dias[d];
  }
  return salva();
}
export const quantos = d => itensDe(d).filter(i => feito(d, i)).length;
export const capDe = d => feito(d, 'biblia') ? E.dias[d].cap : E.proximoCap;
export function marca(d, i, sim) {
  const r = E.dias[d] ??= {};
  if (sim && !r[i]) { r[i] = 1; if (i === 'biblia') r.cap = E.proximoCap++; }
  if (!sim && r[i]) {
    delete r[i];
    if (i === 'biblia') { if (r.cap === E.proximoCap - 1) E.proximoCap--; delete r.cap; }
    if (!Object.keys(r).length) delete E.dias[d];
  }
  return salva();
}
