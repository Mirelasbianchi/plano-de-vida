// Tudo fica no próprio aparelho (localStorage).
const CHAVE = 'plano-de-vida';
const ISO = /^\d{4}-\d{2}-\d{2}$/;
export const ITENS = ['manha', 'leitura', 'angelus', 'biblia', 'terco', 'noite'];
const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const inteiro = (x, min, max, pad) => Number.isInteger(x) && x >= min && x <= max ? x : pad;

/** Normaliza qualquer entrada (inclusive backup importado) para um estado válido. */
function normaliza(bruto) {
  const b = obj(bruto), e = { v: 1, dias: {}, proximoCap: 0, idioma: b.idioma === 'la' ? 'la' : 'pt', inicio: null };
  for (const [d, reg] of Object.entries(obj(b.dias))) {
    if (!ISO.test(d)) continue;
    const r = {};
    for (const i of ITENS) if (obj(reg)[i]) r[i] = 1;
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
export const quantos = d => ITENS.filter(i => feito(d, i)).length;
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
