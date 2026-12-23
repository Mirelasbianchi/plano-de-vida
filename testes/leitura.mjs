// A leitura bíblica só avança quando é marcada: dia pulado repete o mesmo capítulo.
import assert from 'node:assert/strict';
const m = new Map();
globalThis.localStorage = { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
const { capDe, marca, recarrega, feito } = await import('../app/js/dados.js');
const { capitulo } = await import('../app/js/biblia.js');
const t = d => capitulo(capDe(d)).titulo;
const abre = () => recarrega(); // fecha e abre o app

assert.equal(t('2026-12-23'), 'Marcos 1');
marca('2026-12-23', 'biblia', true); abre();
assert.equal(t('2026-12-23'), 'Marcos 1');
// Pula vários dias, inclusive a virada do ano, marcando só outras atividades.
for (const d of ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01', '2027-01-10']) {
  marca(d, 'manha', true); abre();
  assert.equal(t(d), 'Marcos 2'); assert.ok(!feito(d, 'biblia'));
}
marca('2027-01-10', 'biblia', true); abre();
assert.equal(t('2027-01-10'), 'Marcos 2');
assert.equal(t('2027-01-11'), 'Marcos 3');
// Marcou por engano e desmarcou: o capítulo volta.
marca('2027-01-11', 'biblia', true); marca('2027-01-11', 'biblia', false); abre();
assert.equal(t('2027-01-11'), 'Marcos 3'); assert.equal(t('2027-01-12'), 'Marcos 3');
console.log('leitura: sem falhas');
