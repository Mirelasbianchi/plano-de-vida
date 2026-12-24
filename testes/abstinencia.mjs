// Sextas sem carne e as solenidades que liberam.
import assert from 'node:assert/strict';
import { abstinenciaDe as A, soma, semanaDe } from '../app/js/liturgia.js';
const livre = d => A(d)?.livre;

assert.equal(A('2026-12-24'), null);           // quinta
assert.equal(livre('2026-12-25'), true);       // Natal
assert.equal(livre('2027-01-01'), true);       // Santa Maria, Mãe de Deus
assert.equal(livre('2027-01-08'), false);
assert.equal(A('2027-02-10').jejum, true);     // Cinzas
assert.equal(livre('2027-03-19'), true);       // São José, dentro da Quaresma
assert.equal(A('2027-03-26').jejum, true);     // Sexta-feira Santa
assert.equal(livre('2027-04-02'), true);       // Oitava da Páscoa
assert.equal(livre('2027-04-09'), false);
assert.equal(livre('2027-06-04'), true);       // Sagrado Coração
assert.equal(livre('2029-11-02'), false);      // Finados não é solenidade
assert.equal(livre('2030-11-01'), false);      // Todos os Santos passa para o domingo no Brasil
assert.equal(livre('2026-08-14'), false);
// Toda sexta tem resposta e, fora das Cinzas, nenhum outro dia tem.
for (let d = '2024-01-01'; d < '2060-01-01'; d = soma(d, 1)) if (semanaDe(d) !== 3) assert.equal(!!A(d), semanaDe(d) === 5, d);
console.log('abstinencia: sem falhas');
