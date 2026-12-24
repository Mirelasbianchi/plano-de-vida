import { liturgiaDe, abstinenciaDe, hojeISO, soma, num, iso, semanaDe, DIAS, MESES } from './liturgia.js';
import { ORACOES, MISTERIOS, MISTERIO_DO_DIA } from './oracoes.js';
import { CAPITULOS, NOMES, capitulo, texto, guardaTudo } from './biblia.js';
import { INDICACOES } from './livros.js';
import { E, ITENS, salva, recarrega, importa, feito, quantos, capDe, marca, extra, itensDe, guardaExtra, tiraExtra } from './dados.js';

const $ = s => document.querySelector(s), tela = $('#tela');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const I = {
  sol: '<circle cx="12" cy="13" r="4"/><path d="M12 3v3M4 13H2M22 13h-2M5.6 6.6l1.6 1.6M18.4 6.6l-1.6 1.6M3 20h18"/>',
  livro: '<path d="M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"/>',
  sino: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4M12 5V2M10.7 3.2h2.6"/>',
  biblia: '<path d="M5 4.5A2.5 2.5 0 0 1 7.500 2H19v20H7.500A2.500 2.500 0 0 1 5 19.500zM5 19.500A2.500 2.500 0 0 1 7.500 17H19M12 5v8M9.500 7.800h5"/>',
  terco: '<circle cx="12" cy="8" r="5.500" stroke-dasharray=".1 3.350" stroke-width="3"/><path d="M12 14.500V22M9.500 17.500h5"/>',
  lua: '<path d="M20 14.500A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10.500zM17 3v4M15 5h4"/>',
  ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', esq: '<path d="M15 5l-7 7 7 7"/>', dir: '<path d="M9 5l7 7-7 7"/>',
  vela: '<path d="M8 11h8v11H8zM12 11V8.500M12 2c1.800 2 2.500 3 2.500 4.200a2.500 2.500 0 0 1-5 0C9.500 5 10.200 4 12 2z"/>', mais: '<path d="M12 5v14M5 12h14"/>',
  cruz: '<path d="M12 2v20M6 8h12"/>', graf: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  aj: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const INFO = {
  manha: ['Oração da manhã', 'sol', 'Manhã'], leitura: ['Leitura espiritual', 'livro', 'Leitura'], angelus: ['Angelus', 'sino', 'Angelus'],
  biblia: ['Leitura bíblica', 'biblia', 'Bíblia'], terco: ['Terço do dia', 'terco', 'Terço'], noite: ['Oração da noite', 'lua', 'Noite']
};
const infoDe = i => INFO[i] || [extra(i).nome, 'vela', extra(i).nome];
const LEMBRETES = [
  ['Toda semana', [['Missa dominical', 'Santa Missa no domingo ou no sábado à tarde'], ['Missa durante a semana', 'Ao menos uma, além do domingo']]],
  ['Todo mês', [['Confissão', 'Bem feita, a cada 15 dias ou 1 mês'], ['Direção espiritual', 'A cada 15 dias ou 1 mês']]],
  ['Todo ano', [['Retiro espiritual', 'Um tempo de oração, silêncio e discernimento']]]
];

let hoje = hojeISO(), dia = hoje, periodo = 'semana', ref = hoje, novo = null, rolagem = 0, rotaAnterior = '';
if (!E.inicio) { E.inicio = hoje; salva(); }
navigator.storage?.persist?.();

const curta = d => `${+d.slice(8)}/${d.slice(5, 7)}`;
const longa = d => `${+d.slice(8)} de ${MESES[+d.slice(5, 7) - 1]} de ${d.slice(0, 4)}`;
const nomeItem = (i, d) => i === 'angelus' && liturgiaDe(d).pascal ? 'Regina Caeli' : infoDe(i)[0];
const misterio = d => MISTERIO_DO_DIA[semanaDe(d)];
let relogio;
function avisa(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(relogio); relogio = setTimeout(() => a.classList.remove('on'), 2600); }
const gravou = ok => { if (!ok) avisa('Não consegui salvar. Verifique o espaço do aparelho.'); return ok; };

// ---------- Hoje ----------
function blocoCarne() {
  const c = abstinenciaDe(dia), prox = [];
  for (let d = soma(dia, 1); prox.length < 8; d = soma(d, 1)) { const x = abstinenciaDe(d); if (x) prox.push([d, x]); }
  const curto = x => x.livre ? `Pode comer carne: ${esc(x.motivo)}` : x.jejum ? 'Sem carne, com jejum' : 'Sem carne';
  const aviso = !c ? '' : `<div class="preceito ${c.livre ? 'livre' : ''}"><p><b>${c.livre ? 'Sexta-feira em que pode comer carne' : c.jejum ? 'Dia de jejum e abstinência de carne' : 'Dia de abstinência de carne'}</b><br><span class="peq">${
    c.livre ? `Hoje a Igreja celebra uma solenidade: ${esc(c.motivo)}.`.replace('Hoje', dia === hoje ? 'Hoje' : 'Neste dia')
    : c.jejum ? 'Abstinência a partir dos 14 anos. Jejum dos 18 aos 59.'
    : 'A partir dos 14 anos. No Brasil, pode ser trocada por outra penitência, obra de caridade ou exercício de piedade.'}</span></p></div>`;
  return `${aviso}<details class="prece"><summary>Abstinência: próximos dias ${ic('dir')}</summary><ul class="carne">${prox.map(([d, x]) => `<li class="${x.livre ? 'livre' : ''}"><b>${curta(d)}</b><span>${curto(x)}</span></li>`).join('')}</ul></details>`;
}
function telaHoje() {
  const L = liturgiaDe(dia), futuro = dia > hoje, n = quantos(dia), itens = itensDe(dia), N = itens.length;
  const xs = itens.map((_, k) => k === N - 1 ? 50 : [50, 73, 64, 34, 27][k % 5]), passo = 136;
  const atual = futuro ? null : itens.find(i => !feito(dia, i));
  const linhas = xs.slice(1).map((x, k) => {
    const y0 = k * passo + 36, y1 = y0 + passo;
    return `<path class="${feito(dia, itens[k]) && feito(dia, itens[k + 1]) ? 'feito' : ''}" d="M${xs[k]} ${y0}C${xs[k]} ${y0 + 70} ${x} ${y1 - 70} ${x} ${y1}"/>`;
  }).join('');
  const sub = { angelus: 'Ao meio-dia', biblia: capitulo(capDe(dia)).titulo, terco: MISTERIOS[misterio(dia)].nome, leitura: 'Indicações de livros' };
  const s = semanaDe(dia);
  return `
  <div class="datas"><button data-a="dia" data-n="-1" aria-label="Dia anterior">${ic('esq')}</button>
    <p>${DIAS[s][0].toUpperCase() + DIAS[s].slice(1)}${dia !== hoje ? '<br><button class="link" data-a="hoje">Voltar para hoje</button>' : ''}</p>
    <button data-a="dia" data-n="1" aria-label="Próximo dia">${ic('dir')}</button></div>
  <header class="dia"><div class="n">${+dia.slice(8)}</div><div><p class="suave">${MESES[+dia.slice(5, 7) - 1]} de ${dia.slice(0, 4)}</p>
    <h1>${esc(L.nome)}</h1>${L.grau ? `<p class="grau">${L.grau}</p>` : ''}</div></header>
  <div class="lit">
    ${L.tambem ? `<p>Santo do dia: ${esc(L.tambem)}</p>` : ''}
    <p><span class="cor ${L.cor}"></span>${L.nome === L.linha ? L.tempo : L.linha}, cor litúrgica: ${L.cor}</p>
    <p>${L.diaDoAno}º dia do ano litúrgico ${L.anoLit}, Ano ${L.ciclo} (${L.evangelista})</p>
  </div>
  ${L.preceito ? `<div class="preceito"><p><b>Dia de preceito</b><br><span class="peq">Participe da Santa Missa.</span></p></div>` : ''}
  ${blocoCarne()}
  <details class="prece"><summary>Oração para viver este dia ${ic('dir')}</summary><p>${esc(L.prece)}</p></details>
  <div class="cab"><h2>Plano do dia</h2><span class="suave">${n} de ${N}</span></div>
  <div class="trilha" style="--h:${passo * N - 4}px"><svg viewBox="0 0 100 ${passo * N - 4}" preserveAspectRatio="none" aria-hidden="true">${linhas}</svg>
  ${itens.map((i, k) => {
    const f = feito(dia, i);
    return `<button class="no ${f ? 'feito' : ''} ${i === atual ? 'atual' : ''} ${novo === i ? 'novo' : ''}" style="--x:${xs[k]}%;--y:${k * passo + 4}px" data-a="abre" data-i="${i}">
      <span class="bola">${ic(infoDe(i)[1])}${f ? `<span class="ok">${ic('ok')}</span>` : ''}</span>
      <span class="rot">${esc(nomeItem(i, dia))}${sub[i] ? `<small>${esc(sub[i])}</small>` : ''}${f ? '<span class="sr">, feito</span>' : ''}</span></button>`;
  }).join('')}</div>
  ${dia >= hoje ? `<button class="no soma" data-a="nova"><span class="bola">${ic('mais')}</span><span class="rot">Adicionar oração</span></button>` : ''}
  <div class="fim ${n === N ? 'feito' : ''}">${ic('cruz')}<p>${n === N ? 'Plano do dia cumprido. Deo gratias!' : 'Tudo para a glória de Deus'}</p></div>`;
}

// ---------- Atividades ----------
function textoOracao(o) {
  const la = E.idioma === 'la', tudo = o.partes.every(p => p.la);
  const linha = t => {
    const m = /^([vrns]):(.*)$/s.exec(t);
    if (!m) return `<p>${esc(t)}</p>`;
    if (m[1] === 's') return `<h3>${esc(m[2])}</h3>`;
    if (m[1] === 'n') return `<p class="n">${esc(m[2])}</p>`;
    return `<p class="${m[1]}"><i class="s">${m[1] === 'v' ? '℣.' : '℟.'}</i>${esc(m[2])}</p>`;
  };
  return (tudo ? `<div class="idioma" role="group" aria-label="Idioma"><button data-a="idioma" data-l="pt" aria-pressed="${!la}">Português</button><button data-a="idioma" data-l="la" aria-pressed="${la}">Latim</button></div>` : '') +
    o.partes.map(p => `<section class="oracao"><h2>${esc(la && p.tl || p.t)}</h2>${p.la && !tudo ? `<button class="chip" data-a="idioma" data-l="${la ? 'pt' : 'la'}">${la ? 'Ver em português' : 'Ver em latim'}</button>` : ''}<div ${la && p.la ? 'lang="la"' : ''}>${(la && p.la || p.pt).map(linha).join('')}</div></section>`).join('');
}
function telaAtividade(i) {
  const f = feito(dia, i), futuro = dia > hoje;
  let corpo;
  if (i === 'manha' || i === 'noite') corpo = textoOracao(ORACOES[i]);
  if (i === 'angelus') corpo = textoOracao(ORACOES[liturgiaDe(dia).pascal ? 'regina' : 'angelus']);
  if (i === 'biblia') {
    const n = capDe(dia), c = capitulo(n), N = CAPITULOS.length;
    // Terminada a Bíblia, o dia da conclusão mostra 100% e a leitura seguinte recomeça do zero.
    const fechou = f && E.proximoCap > 0 && E.proximoCap % N === 0, lidos = fechou ? N : E.proximoCap % N;
    const vez = Math.floor(E.proximoCap / N) + (fechou ? 0 : 1);
    const pLivro = Math.round((c.cap - (f ? 0 : 1)) / c.total * 100);
    const prox = NOMES.slice(NOMES.indexOf(c.livro) + 1, NOMES.indexOf(c.livro) + 4);
    corpo = `<div class="lido"><p><b>${pct(lidos / N)}</b> da Bíblia${vez > 1 ? ` (${vez}ª leitura)` : ''}</p><p><b>${pLivro}%</b> de ${c.livro}</p></div>
      <article class="cap"><h2>${c.titulo}</h2><div id="cap" aria-live="polite"></div></article>
      <p class="depois">${prox.length ? `Depois de ${c.livro}: ${prox.join(', ')}` : 'Depois, a leitura recomeça em Marcos'}</p>`;
  }
  if (i === 'terco') {
    const m = MISTERIOS[misterio(dia)];
    corpo = `<div class="bloco"><h2>${m.nome}</h2><ol class="mist">${m.lista.map(x => `<li>${x}</li>`).join('')}</ol></div>
      <div class="bloco"><a class="bt aqua" target="_blank" rel="noopener" href="${m.audio}">Rezar com o áudio no Spotify</a></div>`;
  }
  if (i === 'leitura') corpo = blocoLivros();
  if (extra(i)) corpo = `<section class="oracao livre">${extra(i).texto ? `<p>${esc(extra(i).texto)}</p>` : '<p class="n">Nenhum texto foi escrito para esta oração.</p>'}</section><button class="chip" data-a="edita" data-i="${i}">Editar esta oração</button>`;
  return `<div class="topo"><button data-a="volta" aria-label="Voltar">${ic('esq')}</button><h1>${esc(nomeItem(i, dia))}</h1></div>
    ${dia !== hoje ? `<p class="suave" style="margin-bottom:14px">${longa(dia)}</p>` : ''}${corpo}<div style="height:50px"></div>
    <div class="acao"><div>${futuro ? '<button class="bt" disabled>Disponível no dia</button>'
      : f ? `<button class="bt vazio" data-a="volta">${ic('ok')}Já feito, voltar</button><button class="link" data-a="desmarca" data-i="${i}">Desmarcar</button>`
      : `<button class="bt" data-a="conclui" data-i="${i}">Concluir</button>`}</div></div>`;
}
function telaOracao(id) {
  const x = extra(id), depois = x?.depois || 'noite';
  return `<div class="topo"><button data-a="volta" aria-label="Voltar">${ic('esq')}</button><h1>${x ? 'Editar oração' : 'Nova oração'}</h1></div>
    <form id="form" data-i="${x ? id : ''}">
      <label>Nome<input name="nome" required maxlength="40" autocomplete="off" placeholder="Oração a São José" value="${esc(x?.nome || '')}"></label>
      <label>Texto da oração<textarea name="texto" rows="9" maxlength="10000" placeholder="Escreva ou cole aqui">${esc(x?.texto || '')}</textarea></label>
      <label>Lugar no caminho<select name="depois">${ITENS.map(i => `<option value="${i}" ${i === depois ? 'selected' : ''}>Depois de: ${INFO[i][0]}</option>`).join('')}</select></label>
      <p class="peq suave">${x ? 'A mudança vale para todos os dias.' : 'Ela aparece todos os dias no seu plano, a partir de hoje.'}</p>
      <button class="bt">Salvar</button>${x ? `<button type="button" class="link" data-a="tira" data-i="${id}">Tirar do plano</button>` : ''}
    </form>`;
}
const pct = x => (x * 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%';
const blocoLivros = () => `<p class="suave bloco">Escolha um título, procure o livro e leia um pouco por dia.</p>` + INDICACOES.map(([g, l]) =>
  `<section class="bloco"><h2>${g}</h2><ul class="livros">${l.map(([t, a]) => `<li><b>${t}</b><span class="suave peq">${a}</span></li>`).join('')}</ul></section>`).join('');

// ---------- Acompanhamento ----------
const inicioSemana = d => soma(d, -semanaDe(d));
const mais = (d, n) => { const m = +d.slice(0, 4) * 12 + +d.slice(5, 7) - 1 + n; return `${Math.floor(m / 12)}-${String(m % 12 + 1).padStart(2, '0')}-01`; };
function limites() {
  if (periodo === 'semana') { const a = inicioSemana(ref); return [a, soma(a, 6)]; }
  if (periodo === 'mes') { const a = ref.slice(0, 7) + '-01'; return [a, soma(mais(a, 1), -1)]; }
  return [ref.slice(0, 4) + '-01-01', ref.slice(0, 4) + '-12-31'];
}
const faixa = (a, b) => Array.from({ length: Math.max(0, num(b) - num(a) + 1) }, (_, i) => soma(a, i));
function telaProgresso() {
  const [a, b] = limites(), dias = faixa(a, b);
  const itens = [...ITENS, ...E.extras.map(x => x.id)].filter(i => dias.some(d => itensDe(d).includes(i)));
  const cheio = d => quantos(d) === itensDe(d).length;
  const contam = dias.filter(d => d <= hoje && (d >= E.inicio || quantos(d)));
  const titulo = periodo === 'semana' ? `${curta(a)} a ${curta(b)}` : periodo === 'mes' ? `${MESES[+a.slice(5, 7) - 1]} de ${a.slice(0, 4)}` : a.slice(0, 4);
  let vis = '';
  if (periodo === 'semana') vis = `<table><thead><tr><th scope="col"><span class="suave">Prática</span></th>${dias.map(d => `<th scope="col" class="${d === hoje ? 'hoje' : ''}" aria-label="${DIAS[semanaDe(d)]}">${'DSTQQSS'[semanaDe(d)]}<br>${+d.slice(8)}</th>`).join('')}</tr></thead><tbody>
    ${itens.map(i => `<tr><th scope="row">${esc(infoDe(i)[2])}</th>${dias.map(d => !itensDe(d).includes(i) ? '<td></td>' : `<td><span class="pt ${feito(d, i) ? 's' : d > hoje || d < E.inicio ? 'f' : ''}" role="img" aria-label="${feito(d, i) ? 'feito' : d > hoje ? 'por vir' : 'não feito'}"></span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  if (periodo === 'mes') vis = `<div class="mes">${[...'DSTQQSS'].map(x => `<span>${x}</span>`).join('')}${'<i></i>'.repeat(semanaDe(a))}${dias.map(d => `<button data-a="vaidia" data-d="${d}" class="${cheio(d) ? 'cheio' : ''} ${d === hoje ? 'hoje' : ''}" style="--p:${quantos(d) / itensDe(d).length * 100}%" ${d > hoje ? 'disabled' : ''} aria-label="${longa(d)}: ${quantos(d)} de ${itensDe(d).length}"><b>${+d.slice(8)}</b></button>`).join('')}</div>`;
  if (periodo === 'ano') vis = MESES.map((m, k) => {
    const ds = contam.filter(d => +d.slice(5, 7) === k + 1), tot = ds.reduce((s, d) => s + itensDe(d).length, 0), f = ds.reduce((s, d) => s + quantos(d), 0), p = tot ? Math.round(f / tot * 100) : 0;
    return `<div class="lin"><span>${m}</span><div class="barra"><i style="width:${p}%;background:var(--ouro)"></i></div><span>${tot ? p + '%' : ''}</span></div>`;
  }).join('');
  return `<h1>Acompanhamento</h1>
  <div class="periodo" role="group" aria-label="Período">${[['semana', 'Semana'], ['mes', 'Mês'], ['ano', 'Ano']].map(([k, n]) => `<button data-a="periodo" data-p="${k}" aria-pressed="${periodo === k}">${n}</button>`).join('')}</div>
  <div class="datas"><button data-a="ref" data-n="-1" aria-label="Período anterior">${ic('esq')}</button><p>${titulo}</p><button data-a="ref" data-n="1" aria-label="Próximo período" ${b >= hoje ? 'disabled' : ''}>${ic('dir')}</button></div>
  <section class="bloco">${vis}</section>
  ${periodo !== 'semana' ? `<section class="bloco"><h2>Por prática</h2>${contam.length ? itens.map(i => { const ds = contam.filter(d => itensDe(d).includes(i)), n = ds.filter(d => feito(d, i)).length; return ds.length ? `<div class="lin"><span>${esc(infoDe(i)[2])}</span><div class="barra"><i style="width:${n / ds.length * 100}%"></i></div><span>${n}/${ds.length}</span></div>` : ''; }).join('') : '<p class="suave">Sem registros neste período.</p>'}</section>` : ''}
  <section class="bloco"><h2>Para não esquecer</h2>${LEMBRETES.map(([q, l]) => `<h3 class="quando">${q}</h3><ul class="livros">${l.map(([t, x]) => `<li><b>${t}</b><span class="suave peq">${x}</span></li>`).join('')}</ul>`).join('')}</section>`;
}

// ---------- Ajustes ----------
function telaMais() {
  return `<div class="marca"><img src="icons/logo.svg" width="112" height="112" alt=""><h1>Plano de Vida</h1><p class="suave">Um dia de cada vez, com Deus.</p></div>
  <section class="bloco"><h2>Cópia de segurança</h2><p class="peq suave" style="margin-bottom:12px">Seu progresso fica só neste aparelho. Guarde uma cópia de vez em quando, principalmente antes de trocar de celular.</p>
    <div class="duas"><button class="bt vazio" data-a="exporta">Guardar cópia</button><button class="bt vazio" data-a="escolhe">Restaurar</button></div><input id="arq" data-m="arquivo" type="file" accept=".json,application/json" hidden></section>
  <section class="bloco"><h2>Instalar no celular</h2><p class="peq suave"><b>iPhone:</b> abra no Safari, toque em Compartilhar e em Adicionar à Tela de Início.<br><b>Android:</b> abra no Chrome, toque no menu e em Instalar app.</p></section>
  <section class="bloco"><h2>Quem criou</h2><p class="peq suave">Aplicativo criado por <b>Mirela Bianchi</b>.<br>Dúvidas ou sugestões: <a href="mailto:mirelaschneiderb@gmail.com">mirelaschneiderb@gmail.com</a></p></section>
  <section class="bloco"><h2>Sobre</h2><p class="peq suave">Calendário litúrgico do Brasil. As pequenas orações do dia são devocionais, não textos litúrgicos oficiais. Terço da Comunidade Católica Vida Nova, no Spotify.</p><p class="peq suave" style="margin-top:10px">Bíblia Figueiredo, edição Toma e Lê (<a href="https://tomaele.com.br" target="_blank" rel="noopener">tomaele.com.br</a>). Tradução do Pe. António Pereira de Figueiredo, a partir da Vulgata. Os Salmos seguem a numeração da Vulgata. Licença <a href="https://creativecommons.org/licenses/by/4.0/deed.pt-br" target="_blank" rel="noopener">CC BY 4.0</a>.</p></section>`;
}

async function mostraCapitulo() {
  const alvo = $('#cap'); if (!alvo) return;
  try {
    const v = await texto(capitulo(capDe(dia)));
    alvo.innerHTML = v.map((t, k) => `<p><sup>${k + 1}</sup>${esc(t)}</p>`).join('');
  } catch {
    alvo.innerHTML = '<p class="suave">Este capítulo ainda não foi guardado no aparelho. Conecte-se à internet uma vez para carregá-lo.</p><button class="bt vazio" data-a="redesenha">Tentar de novo</button>';
  }
}

// ---------- Navegação ----------
const rota = () => location.hash.slice(1) || 'hoje';
function desenha() {
  const r = rota(), [p, x] = r.split('/');
  const atividade = p === 'atividade' && itensDe(dia).includes(x), oracao = p === 'oracao' && (x === 'nova' || !!extra(x));
  const interna = atividade || oracao;
  const mudou = r !== rotaAnterior;
  if (mudou && rotaAnterior === 'hoje') rolagem = scrollY;
  document.body.classList.toggle('interna', interna);
  tela.innerHTML = atividade ? telaAtividade(x) : oracao ? telaOracao(x) : p === 'progresso' ? telaProgresso() : p === 'mais' ? telaMais() : telaHoje();
  if (atividade && x === 'biblia') mostraCapitulo();
  const aba = p === 'progresso' || p === 'mais' ? p : 'hoje';
  $('#abas').innerHTML = [['hoje', 'Hoje', 'cruz'], ['progresso', 'Acompanhamento', 'graf'], ['mais', 'Mais', 'aj']].map(([k, n, i]) => `<a href="#${k}" ${k === aba ? 'aria-current="page"' : ''}>${ic(i)}${n}</a>`).join('');
  if (mudou) { scrollTo(0, r === 'hoje' ? rolagem : 0); if (rotaAnterior) tela.focus({ preventScroll: true }); }
  rotaAnterior = r; novo = null;
}
const vai = r => { location.hash = r; };
// Não usa history.back(): os toques dentro do capítulo também entram no histórico.
const volta = () => location.replace('#hoje');

const ACOES = {
  dia: b => { dia = soma(dia, +b.dataset.n); desenha(); },
  hoje: () => { dia = hoje; desenha(); },
  vaidia: b => { dia = b.dataset.d; rolagem = 0; location.hash = 'hoje'; },
  abre: b => vai('atividade/' + b.dataset.i),
  nova: () => vai('oracao/nova'),
  edita: b => vai('oracao/' + b.dataset.i),
  tira: b => {
    if (!confirm('Tirar esta oração do plano? Ela some de hoje em diante, e o que você já rezou antes continua no acompanhamento.')) return;
    if (gravou(tiraExtra(b.dataset.i, hoje))) avisa('Oração tirada do plano');
    volta();
  },
  volta,
  conclui: b => { const i = b.dataset.i; if (!gravou(marca(dia, i, true))) return; novo = i; const n = i; avisa(quantos(dia) === itensDe(dia).length ? 'Plano do dia cumprido!' : 'Concluído'); volta(); novo = n; },
  desmarca: b => { gravou(marca(dia, b.dataset.i, false)); desenha(); },
  idioma: b => { E.idioma = b.dataset.l; gravou(salva()); desenha(); },
  periodo: b => { periodo = b.dataset.p; ref = hoje; desenha(); },
  ref: b => { const n = +b.dataset.n; ref = periodo === 'semana' ? soma(ref, 7 * n) : mais(ref, periodo === 'mes' ? n : 12 * n); desenha(); },
  redesenha: () => desenha(),
  exporta: async () => {
    const f = new File([JSON.stringify(E)], `plano-de-vida-${hoje}.json`, { type: 'application/json' });
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) {
      try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  },
  escolhe: () => $('#arq').click()
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) ACOES[b.dataset.a](b); });

document.addEventListener('change', async e => {
  const t = e.target, m = t.dataset.m;
  if (m === 'arquivo' && t.files[0]) {
    const txt = await t.files[0].text(); t.value = '';
    if (!confirm('Restaurar esta cópia substitui o progresso atual deste aparelho. Continuar?')) return;
    try { gravou(importa(txt)) && avisa('Cópia restaurada'); } catch { avisa('Este arquivo não é uma cópia deste aplicativo'); }
    desenha();
  }
});

document.addEventListener('submit', e => {
  if (e.target.id !== 'form') return;
  e.preventDefault();
  const f = new FormData(e.target), nome = f.get('nome').trim();
  if (!nome) return avisa('Dê um nome para a oração');
  if (!gravou(guardaExtra(e.target.dataset.i, { nome, texto: f.get('texto').trim(), depois: f.get('depois') }, hoje))) return;
  avisa('Oração salva'); volta();
});

addEventListener('hashchange', desenha);
addEventListener('storage', () => { recarrega(); desenha(); });
// O app pode ficar aberto de um dia para o outro.
function virouDia() { const h = hojeISO(); if (h === hoje) return; if (dia === hoje) dia = h; if (ref === hoje) ref = h; hoje = h; if (rota() === 'hoje' || rota() === 'progresso') desenha(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) virouDia(); });
setInterval(virouDia, 60000);

desenha();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // Só depois que o service worker assume é que os livros buscados ficam guardados.
  const guarda = () => setTimeout(() => guardaTudo().catch(() => {}), 3000);
  if (navigator.serviceWorker.controller) guarda(); else navigator.serviceWorker.addEventListener('controllerchange', guarda, { once: true });
}
