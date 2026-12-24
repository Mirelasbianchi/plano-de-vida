// Orações criadas pela pessoa: aparecem todo dia a partir da criação e não mexem no passado.
import assert from 'node:assert/strict';
const m = new Map();
globalThis.localStorage = { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
// Um progresso salvo pela versão anterior precisa continuar igual.
m.set('plano-de-vida', JSON.stringify({ v: 1, dias: { '2026-12-23': { manha: 1, biblia: 1, cap: 0 } }, proximoCap: 1, idioma: 'la', inicio: '2026-12-23' }));
const D = await import('../app/js/dados.js');
assert.equal(D.quantos('2026-12-23'), 2); assert.equal(D.E.idioma, 'la'); assert.equal(D.E.proximoCap, 1);

D.guardaExtra('', { nome: 'São José', texto: 'a\nb', depois: 'manha' }, '2026-12-24'); D.recarrega();
const { id } = D.E.extras[0];
assert.equal(D.itensDe('2026-12-23').length, 6);
assert.equal(D.itensDe('2026-12-24')[1], id); assert.equal(D.itensDe('2027-06-01').length, 7);
D.marca('2026-12-24', id, true); D.marca('2026-12-26', id, true); D.recarrega();
assert.ok(D.feito('2026-12-24', id));
D.guardaExtra(id, { nome: 'Outro', texto: '', depois: 'noite' }, '2026-12-25'); D.recarrega();
assert.equal(D.E.extras.length, 1); assert.equal(D.E.extras[0].desde, '2026-12-24');
D.importa(JSON.stringify(D.E)); assert.ok(D.feito('2026-12-24', id));
D.tiraExtra(id, '2026-12-26'); D.recarrega();
assert.ok(D.feito('2026-12-24', id)); assert.equal(D.itensDe('2026-12-25').length, 7); assert.equal(D.itensDe('2026-12-26').length, 6);
console.log('oracoes: sem falhas');
