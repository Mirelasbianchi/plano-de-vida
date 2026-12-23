"""Divide o biblia.json da Bíblia Figueiredo (edição Toma e Lê, CC BY 4.0) em um arquivo por livro.
Uso: python ferramentas/biblia.py caminho/biblia.json"""
import json,sys,os
b=json.load(open(sys.argv[1],encoding='utf-8')); L={x['livro']:x for x in b['livros']}
NT='MRK MAT LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split()
AT='GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH TOB JDT EST 1MA 2MA JOB PSA PRO ECC SNG WIS SIR ISA JER LAM BAR EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL'.split()
assert sorted(NT+AT)==sorted(L)
os.makedirs('app/biblia',exist_ok=True)
for c,x in L.items():
    json.dump([[v['texto'] for v in k['versiculos']] for k in x['capitulos']],open(f'app/biblia/{c}.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
linhas=lambda cs:',\n'.join('  '+', '.join(f"['{L[c]['nome']}', '{c}', {len(L[c]['capitulos'])}]" for c in cs[i:i+4]) for i in range(0,len(cs),4))
open('app/js/biblia.js','w',encoding='utf-8',newline='\n').write(f'''// Gerado por ferramentas/biblia.py. Ordem de leitura do plano: [nome, arquivo, capítulos].
// Texto: Bíblia Figueiredo, edição Toma e Lê (tomaele.com.br), versão {b['versao']}, licença CC BY 4.0.
const LIVROS = [
{linhas(NT)},
  // Antigo Testamento
{linhas(AT)}
];
export const CAPITULOS = LIVROS.flatMap(([livro, arq, total]) => Array.from({{ length: total }}, (_, i) => ({{
  livro, arq, cap: i + 1, total, titulo: `${{livro === 'Salmos' ? 'Salmo' : livro}} ${{i + 1}}`
}})));
export const NOMES = LIVROS.map(l => l[0]);
export const capitulo = i => CAPITULOS[i % CAPITULOS.length];

const abertos = new Map();
/** Versículos de um capítulo, em ordem. */
export async function texto({{ arq, cap }}) {{
  if (!abertos.has(arq)) {{
    const r = await fetch(`biblia/${{arq}}.json`);
    if (!r.ok) throw new Error(r.status);
    abertos.set(arq, await r.json());
  }}
  return abertos.get(arq)[cap - 1];
}}
/** Guarda a Bíblia inteira no aparelho, aos poucos, para ler sem internet. */
export async function guardaTudo() {{
  for (const [, arq] of LIVROS) {{
    const u = `biblia/${{arq}}.json`;
    if (!await caches.match(u)) await fetch(u);
  }}
}}
''')
