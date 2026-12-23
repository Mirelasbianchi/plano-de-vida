// Gerado por ferramentas/biblia.py. Ordem de leitura do plano: [nome, arquivo, capítulos].
// Texto: Bíblia Figueiredo, edição Toma e Lê (tomaele.com.br), versão 0.9.0, licença CC BY 4.0.
const LIVROS = [
  ['Marcos', 'MRK', 16], ['Mateus', 'MAT', 28], ['Lucas', 'LUK', 24], ['João', 'JHN', 21],
  ['Atos dos Apóstolos', 'ACT', 28], ['Romanos', 'ROM', 16], ['1 Coríntios', '1CO', 16], ['2 Coríntios', '2CO', 13],
  ['Gálatas', 'GAL', 6], ['Efésios', 'EPH', 6], ['Filipenses', 'PHP', 4], ['Colossenses', 'COL', 4],
  ['1 Tessalonicenses', '1TH', 5], ['2 Tessalonicenses', '2TH', 3], ['1 Timóteo', '1TI', 6], ['2 Timóteo', '2TI', 4],
  ['Tito', 'TIT', 3], ['Filêmon', 'PHM', 1], ['Hebreus', 'HEB', 13], ['Tiago', 'JAS', 5],
  ['1 Pedro', '1PE', 5], ['2 Pedro', '2PE', 3], ['1 João', '1JN', 5], ['2 João', '2JN', 1],
  ['3 João', '3JN', 1], ['Judas', 'JUD', 1], ['Apocalipse', 'REV', 22],
  // Antigo Testamento
  ['Gênesis', 'GEN', 50], ['Êxodo', 'EXO', 40], ['Levítico', 'LEV', 27], ['Números', 'NUM', 36],
  ['Deuteronômio', 'DEU', 34], ['Josué', 'JOS', 24], ['Juízes', 'JDG', 21], ['Rute', 'RUT', 4],
  ['1 Samuel', '1SA', 31], ['2 Samuel', '2SA', 24], ['1 Reis', '1KI', 22], ['2 Reis', '2KI', 25],
  ['1 Crônicas', '1CH', 29], ['2 Crônicas', '2CH', 36], ['Esdras', 'EZR', 10], ['Neemias', 'NEH', 13],
  ['Tobias', 'TOB', 14], ['Judite', 'JDT', 16], ['Ester', 'EST', 16], ['1 Macabeus', '1MA', 16],
  ['2 Macabeus', '2MA', 15], ['Jó', 'JOB', 42], ['Salmos', 'PSA', 150], ['Provérbios', 'PRO', 31],
  ['Eclesiastes', 'ECC', 12], ['Cântico dos Cânticos', 'SNG', 8], ['Sabedoria', 'WIS', 19], ['Eclesiástico', 'SIR', 51],
  ['Isaías', 'ISA', 66], ['Jeremias', 'JER', 52], ['Lamentações', 'LAM', 5], ['Baruc', 'BAR', 6],
  ['Ezequiel', 'EZK', 48], ['Daniel', 'DAN', 14], ['Oseias', 'HOS', 14], ['Joel', 'JOL', 3],
  ['Amós', 'AMO', 9], ['Abdias', 'OBA', 1], ['Jonas', 'JON', 4], ['Miqueias', 'MIC', 7],
  ['Naum', 'NAM', 3], ['Habacuc', 'HAB', 3], ['Sofonias', 'ZEP', 3], ['Ageu', 'HAG', 2],
  ['Zacarias', 'ZEC', 14], ['Malaquias', 'MAL', 4]
];
export const CAPITULOS = LIVROS.flatMap(([livro, arq, total]) => Array.from({ length: total }, (_, i) => ({
  livro, arq, cap: i + 1, total, titulo: `${livro === 'Salmos' ? 'Salmo' : livro} ${i + 1}`
})));
export const NOMES = LIVROS.map(l => l[0]);
export const capitulo = i => CAPITULOS[i % CAPITULOS.length];

const abertos = new Map();
/** Versículos de um capítulo, em ordem. */
export async function texto({ arq, cap }) {
  if (!abertos.has(arq)) {
    const r = await fetch(`biblia/${arq}.json`);
    if (!r.ok) throw new Error(r.status);
    abertos.set(arq, await r.json());
  }
  return abertos.get(arq)[cap - 1];
}
/** Guarda a Bíblia inteira no aparelho, aos poucos, para ler sem internet. */
export async function guardaTudo() {
  for (const [, arq] of LIVROS) {
    const u = `biblia/${arq}.json`;
    if (!await caches.match(u)) await fetch(u);
  }
}
