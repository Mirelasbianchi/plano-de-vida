import { SANTOS } from './santos.js';

// ---------- datas: sempre 'AAAA-MM-DD', contas em dias inteiros (sem fuso) ----------
const DIA = 86400000;
export const num = iso => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / DIA;
export const iso = n => new Date(n * DIA).toISOString().slice(0, 10);
export const soma = (d, n) => iso(num(d) + n);
export const semanaDe = d => (num(d) + 4) % 7; // 0 = domingo
export const hojeISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
export const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const maiuscula = s => s[0].toUpperCase() + s.slice(1);

const dt = (a, m, d) => num(`${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
const dow = n => (n + 4) % 7;
const domingoDe = n => n - dow(n);           // domingo que abre a semana
const domingoApos = n => n + ((7 - dow(n)) % 7); // o próprio dia, se for domingo

function pascoa(a) {
  const g = a % 19, c = Math.floor(a / 100), e = Math.floor(c / 4), f = c % 4;
  const h = (19 * g + c - e - Math.floor((c - Math.floor((c + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * f + 2 * Math.floor((a % 100) / 4) - h - (a % 100) % 4) % 7;
  const m = Math.floor((g + 11 * h + 22 * l) / 451);
  const t = h + l - 7 * m + 114;
  return dt(a, Math.floor(t / 31), (t % 31) + 1);
}
const advento = a => domingoDe(dt(a, 12, 24)) - 21;

const PRECES = {
  'mae-de-deus': 'Santa Maria, Mãe de Deus, tomai pela mão este ano que começa e guardai-nos na paz.',
  epifania: 'Senhor, guiai-me pela vossa estrela e recebei o ouro do meu amor, o incenso da minha oração e a mirra dos meus sacrifícios.',
  batismo: 'Pai, que no Jordão chamastes Jesus de Filho amado, renovai em mim a graça do meu Batismo.',
  cinzas: 'Senhor, sou pó, mas pó amado por Vós. Dai-me começar esta Quaresma com o coração sincero.',
  jose: 'São José, homem justo e silencioso, guardai a minha família e ensinai-me a obedecer a Deus.',
  anunciacao: 'Maria, emprestai-me o vosso sim: faça-se em mim segundo a palavra do Senhor.',
  ramos: 'Hosana ao Filho de Davi! Senhor, que eu não Vos aclame hoje para Vos abandonar amanhã.',
  ceia: 'Senhor, que lavastes os pés dos discípulos e Vos destes em alimento, ensinai-me a amar até o fim.',
  paixao: 'Nós Vos adoramos, Senhor Jesus Cristo, e Vos bendizemos, porque pela vossa santa Cruz remistes o mundo.',
  'sabado-santo': 'Senhor, no silêncio do sepulcro, espero convosco e com Maria a manhã da Ressurreição.',
  pascoa: 'Cristo ressuscitou, aleluia! Senhor, tirai a pedra do meu coração e fazei-me viver vida nova.',
  misericordia: 'Jesus, do vosso lado aberto jorra a misericórdia. Eu confio em Vós!',
  ascensao: 'Senhor, que subistes ao Céu e ficais conosco todos os dias, elevai o meu coração para onde estais.',
  pentecostes: 'Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor.',
  'mae-da-igreja': 'Maria, Mãe da Igreja, permanecei em oração conosco, como no Cenáculo.',
  trindade: 'Glória ao Pai, e ao Filho, e ao Espírito Santo. Santíssima Trindade, habitai em mim.',
  corpus: 'Senhor Jesus, vivo e presente na Hóstia santa, eu Vos adoro. Dai-me sempre fome de Vós.',
  sagrado: 'Jesus, manso e humilde de coração, fazei o meu coração semelhante ao vosso.',
  imaculado: 'Imaculado Coração de Maria, ensinai-me a guardar e meditar tudo no coração.',
  batista: 'São João Batista, ajudai-me a preparar os caminhos do Senhor na minha vida.',
  'pedro-paulo': 'São Pedro e São Paulo, colunas da Igreja, firmai a minha fé e rogai pelo Papa.',
  assuncao: 'Maria, elevada ao Céu em corpo e alma, não me deixeis esquecer para onde caminho.',
  aparecida: 'Nossa Senhora Aparecida, Mãe e padroeira, cobri o Brasil e a minha família com o vosso manto.',
  todos: 'Todos os Santos e Santas de Deus, rogai por mim e lembrai-me de que fui feito para a santidade.',
  finados: 'Dai-lhes, Senhor, o descanso eterno, e brilhe para eles a vossa luz. Descansem em paz.',
  rei: 'Cristo Rei, reinai no meu coração, na minha casa e no meu trabalho. Venha a nós o vosso Reino!',
  imaculada: 'Ó Maria concebida sem pecado, rogai por nós que recorremos a vós.',
  natal: 'Menino Jesus, Deus conosco, fazei do meu coração a vossa manjedoura.',
  familia: 'Jesus, Maria e José, fazei da minha família um lugar de comunhão, oração e perdão.'
};
const TEMPO_PRECES = {
  Advento: ['Vinde, Senhor Jesus! Acendei em mim a esperança desta nova semana.', 'Senhor, acordai o meu coração distraído, para que eu perceba a vossa chegada.', 'Senhor, preparai em mim o caminho: abaixai o meu orgulho e levantai o meu desânimo.', 'Maria, Senhora da espera, ensinai-me a aguardar com confiança.', 'Senhor, que a pressa destes dias não me roube o silêncio de Vos esperar.', 'Vinde, Senhor, e curai o que ainda está ferido em mim.', 'Maria, levai-me convosco a Belém, passo a passo.'],
  Natal: ['Glória a Deus nas alturas! Senhor, dai-me a alegria simples dos pastores.', 'Verbo feito carne, ficai na minha casa e nas minhas conversas de hoje.', 'Menino Jesus, tornai-me pequeno para caber junto de Vós.', 'Senhor, que eu guarde estes mistérios no coração, como Maria.', 'Luz que brilha nas trevas, iluminai os que hoje se sentem sós.', 'Jesus, que nascestes pobre, libertai-me do que é supérfluo.', 'Maria, mostrai-me Jesus e ensinai-me a adorá-Lo.'],
  Quaresma: ['Senhor, conduzi-me ao deserto e falai ao meu coração.', 'Senhor, dai-me hoje um jejum que me faça mais atento aos outros.', 'Criai em mim, ó Deus, um coração puro.', 'Senhor, mostrai-me o que preciso deixar para Vos seguir melhor.', 'Senhor, que a minha esmola seja discreta e a minha oração, sincera.', 'Senhor Jesus, pela vossa Paixão, dai-me dor dos meus pecados e confiança no perdão.', 'Mãe dolorosa, acompanhai-me no caminho até a Páscoa.'],
  'Semana Santa': ['', 'Senhor, que eu derrame a vossos pés o melhor que tenho, como Maria de Betânia.', 'Senhor, conheceis a minha fraqueza: olhai para mim como olhastes para Pedro.', 'Senhor, livrai-me de Vos trocar por qualquer moeda.', '', '', ''],
  Páscoa: ['Senhor ressuscitado, este é o dia que fizestes: enchei-me de alegria. Aleluia!', 'Ficai conosco, Senhor, porque anoitece. Aleluia!', 'Senhor ressuscitado, entrai pelas portas fechadas do meu medo. Aleluia!', 'Senhor, aquecei o meu coração com a vossa Palavra, como em Emaús. Aleluia!', 'Senhor, que eu Vos reconheça ao partir do pão. Aleluia!', 'Pelas vossas chagas gloriosas, Senhor, curai as minhas feridas. Aleluia!', 'Rainha do Céu, dai-me a vossa alegria pascal. Aleluia!'],
  'Tempo Comum': ['Senhor, este dia é vosso: que eu descanse em Vós e Vos dê graças.', 'Senhor, abençoai o trabalho desta semana e fazei dele uma oração.', 'Senhor, que eu Vos encontre hoje nas coisas pequenas e repetidas.', 'São José, ensinai-me a fidelidade escondida de cada dia.', 'Senhor Jesus, presente na Eucaristia, sede hoje a minha força.', 'Senhor, lembro a vossa Paixão: que eu Vos ofereça com amor o que me custar hoje.', 'Maria, neste sábado, ensinai-me a dizer sim como vós.']
};
const ANTIFONAS_O = {
  17: 'Ó Sabedoria do Altíssimo, vinde ensinar-nos o caminho da prudência!',
  18: 'Ó Adonai, guia do vosso povo, vinde resgatar-nos com o poder do vosso braço!',
  19: 'Ó Raiz de Jessé, sinal erguido entre os povos, vinde libertar-nos, não tardeis!',
  20: 'Ó Chave de Davi, vinde abrir a prisão de quem vive nas trevas!',
  21: 'Ó Sol nascente, esplendor da luz eterna, vinde iluminar-nos!',
  22: 'Ó Rei das nações, pedra que une os povos, vinde salvar o homem que formastes do barro!',
  23: 'Ó Emanuel, Deus conosco, esperança das nações, vinde salvar-nos!',
  24: 'Senhor, esta noite vinde nascer em mim: encontrai a porta aberta.'
};

const cacheAno = new Map();
function ano(a) {
  if (cacheAno.has(a)) return cacheAno.get(a);
  const p = pascoa(a), t = new Map(), natal = dt(a, 12, 25);
  const adv = advento(a), epif = domingoApos(dt(a, 1, 2));
  const bat = epif >= dt(a, 1, 7) ? epif + 1 : epif + 7;
  const poe = (n, nome, grau, cor, prece) => t.set(n, { nome, grau, cor, prece: PRECES[prece] });
  const S = 'Solenidade', F = 'Festa', M = 'Memória';

  poe(dt(a, 1, 1), 'Santa Maria, Mãe de Deus', S, 'branco', 'mae-de-deus');
  poe(epif, 'Epifania do Senhor', S, 'branco', 'epifania');
  poe(bat, 'Batismo do Senhor', F, 'branco', 'batismo');
  poe(p - 46, 'Quarta-feira de Cinzas', 'Início da Quaresma', 'roxo', 'cinzas');

  let jose = dt(a, 3, 19);
  if (jose >= p - 7 && jose <= p) jose = p - 8; else if (dow(jose) === 0) jose++;
  let anun = dt(a, 3, 25);
  if (anun >= p - 7 && anun <= p + 7) anun = p + 8; else if (dow(anun) === 0) anun++;
  poe(jose, 'São José, esposo da Virgem Maria', S, 'branco', 'jose');
  poe(anun, 'Anunciação do Senhor', S, 'branco', 'anunciacao');

  poe(p - 7, 'Domingo de Ramos e da Paixão do Senhor', 'Semana Santa', 'vermelho', 'ramos');
  poe(p - 3, 'Quinta-feira Santa: Ceia do Senhor', 'Tríduo Pascal', 'branco', 'ceia');
  poe(p - 2, 'Sexta-feira da Paixão do Senhor', 'Tríduo Pascal', 'vermelho', 'paixao');
  poe(p - 1, 'Sábado Santo', 'Tríduo Pascal', 'roxo', 'sabado-santo');
  poe(p, 'Domingo de Páscoa na Ressurreição do Senhor', S, 'branco', 'pascoa');
  poe(p + 7, 'Domingo da Divina Misericórdia', '2º domingo da Páscoa', 'branco', 'misericordia');
  poe(p + 42, 'Ascensão do Senhor', S, 'branco', 'ascensao');
  poe(p + 49, 'Pentecostes', S, 'vermelho', 'pentecostes');
  poe(p + 50, 'Bem-aventurada Virgem Maria, Mãe da Igreja', M, 'branco', 'mae-da-igreja');
  poe(p + 56, 'Santíssima Trindade', S, 'branco', 'trindade');
  poe(p + 60, 'Santíssimo Corpo e Sangue de Cristo (Corpus Christi)', S, 'branco', 'corpus');
  poe(p + 69, 'Imaculado Coração de Maria', M, 'branco', 'imaculado');
  poe(p + 68, 'Sagrado Coração de Jesus', S, 'branco', 'sagrado');

  const batista = dt(a, 6, 24);
  // Se cair no Corpus Christi (2038) ou no Sagrado Coração (2022, 2033), passa para a véspera.
  poe(batista === p + 60 || batista === p + 68 ? batista - 1 : batista, 'Nascimento de São João Batista', S, 'branco', 'batista');
  poe(domingoApos(dt(a, 6, 28)), 'São Pedro e São Paulo, apóstolos', S, 'vermelho', 'pedro-paulo');
  poe(domingoApos(dt(a, 8, 15)), 'Assunção de Nossa Senhora', S, 'branco', 'assuncao');
  poe(dt(a, 10, 12), 'Nossa Senhora da Conceição Aparecida, padroeira do Brasil', S, 'branco', 'aparecida');
  const todos = dt(a, 11, 1);
  // No sábado, o domingo seguinte já é Finados: a solenidade fica no dia 1º.
  poe(dow(todos) === 6 ? todos : domingoApos(todos), 'Todos os Santos', S, 'branco', 'todos');
  poe(dt(a, 11, 2), 'Comemoração de Todos os Fiéis Defuntos', 'Finados', 'roxo', 'finados');
  poe(adv - 7, 'Nosso Senhor Jesus Cristo, Rei do Universo', S, 'branco', 'rei');
  poe(dt(a, 12, 8), 'Imaculada Conceição de Nossa Senhora', S, 'branco', 'imaculada');
  poe(natal, 'Natal do Senhor', S, 'branco', 'natal');
  poe(dow(natal) === 0 ? natal + 5 : domingoApos(natal), 'Sagrada Família de Jesus, Maria e José', F, 'branco', 'familia');

  const r = { p, t, adv, bat, epif, natal };
  cacheAno.set(a, r);
  return r;
}

const DO_SENHOR = new Set(['02-02', '08-06', '09-14', '11-09']); // festas que substituem o domingo comum
const GRAUS = { F: 'Festa', M: 'Memória', m: 'Memória facultativa' };

function tempoDe(n, a, A) {
  const s = dow(n), feira = maiuscula(DIAS[s]);
  const semana = (k, de) => s === 0 ? `${k}º domingo ${de}` : `${feira} da ${k}ª semana ${de}`;
  const [, mes, dia] = iso(n).split('-').map(Number);
  if (n >= A.natal) return { tempo: 'Natal', nome: 'Tempo do Natal', cor: 'branco', linha: n === A.natal ? 'Natal' : `${feira} na Oitava do Natal` };
  if (n >= A.adv) {
    const k = Math.floor((n - A.adv) / 7) + 1;
    return { tempo: 'Advento', nome: 'Advento', cor: s === 0 && k === 3 ? 'rosa' : 'roxo', linha: semana(k, 'do Advento'), fim: mes === 12 && dia >= 17 ? dia : 0 };
  }
  if (n <= A.bat) return { tempo: 'Natal', nome: 'Tempo do Natal', cor: 'branco', linha: n === dt(a, 1, 1) ? 'Oitava do Natal' : n > A.epif ? `${feira} depois da Epifania` : `${feira} do Tempo do Natal` };
  if (n < A.p - 46) return comum(Math.floor((n - domingoDe(A.bat)) / 7) + 1);
  if (n < A.p - 42) return { tempo: 'Quaresma', nome: 'Quaresma', cor: 'roxo', linha: s === 3 ? 'Início da Quaresma' : `${feira} depois das Cinzas` };
  if (n < A.p - 7) {
    const k = Math.floor((n - (A.p - 42)) / 7) + 1;
    return { tempo: 'Quaresma', nome: 'Quaresma', cor: s === 0 && k === 4 ? 'rosa' : 'roxo', linha: semana(k, 'da Quaresma') };
  }
  if (n < A.p) return { tempo: 'Semana Santa', nome: n >= A.p - 3 ? 'Tríduo Pascal' : 'Semana Santa', cor: 'roxo', linha: s === 0 ? 'Domingo de Ramos' : `${feira} da Semana Santa` };
  if (n <= A.p + 49) {
    const k = Math.floor((n - A.p) / 7) + 1;
    return { tempo: 'Páscoa', nome: 'Tempo Pascal', cor: 'branco', oitava: n <= A.p + 7, linha: n < A.p + 7 && n > A.p ? `${feira} na Oitava da Páscoa` : n === A.p + 49 ? 'Conclusão do Tempo Pascal' : semana(k, 'da Páscoa') };
  }
  return comum(34 - (A.adv - 7 - domingoDe(n)) / 7);
  function comum(k) { return { tempo: 'Tempo Comum', nome: 'Tempo Comum', cor: 'verde', linha: semana(k, 'do Tempo Comum') }; }
}

/**
 * Abstinência de carne (cân. 1251): Quarta-feira de Cinzas e todas as sextas, menos as que caem em solenidade.
 * Só solenidade libera, festa e memória não. Os dias da Oitava da Páscoa contam como solenidades.
 * Devolve null fora desses dias; `livre` indica a sexta em que se pode comer carne.
 */
export function abstinenciaDe(data) {
  const n = num(data), a = +data.slice(0, 4), A = ano(a), sexta = dow(n) === 5;
  if (n === A.p - 46 || n === A.p - 2) return { livre: false, jejum: true };
  if (!sexta) return null;
  const cel = A.t.get(n);
  if (cel?.grau === 'Solenidade') return { livre: true, motivo: cel.nome };
  if (tempoDe(n, a, A).oitava) return { livre: true, motivo: 'Oitava da Páscoa' };
  return { livre: false, jejum: false };
}

/** Tudo o que se mostra sobre um dia: celebração, tempo, cor, preceito e pequena oração. */
export function liturgiaDe(data) {
  const n = num(data), a = +data.slice(0, 4), A = ano(a), md = data.slice(5);
  const s = dow(n), tempo = tempoDe(n, a, A), santo = SANTOS[md], movel = A.t.get(n);
  const domingo = s === 0;
  const privilegiado = tempo.tempo === 'Quaresma' || tempo.tempo === 'Semana Santa' || tempo.oitava || tempo.fim || n > A.natal; // oitavas incluídas

  let c, tambem = '';
  if (movel) {
    c = movel;
    // Uma festa fixa vence uma memória móvel (ex.: Visitação e Mãe da Igreja).
    if (movel.grau === 'Memória' && santo?.grau === 'F') { c = deSanto(santo); tambem = movel.nome; }
    else if (santo) tambem = santo.nome;
  } else if (domingo) {
    if (santo && DO_SENHOR.has(md) && tempo.tempo === 'Tempo Comum') c = deSanto(santo);
    else { c = deTempo(); if (santo) tambem = santo.nome; }
  } else if (santo && (santo.grau === 'F' ? !tempo.oitava && tempo.tempo !== 'Semana Santa' : !privilegiado)) {
    c = deSanto(santo);
  } else { c = deTempo(); if (santo) tambem = santo.nome; }

  function deSanto(x) { return { nome: x.nome, grau: GRAUS[x.grau], cor: x.cor, prece: x.prece }; }
  function deTempo() {
    const lista = TEMPO_PRECES[tempo.tempo];
    return { nome: tempo.linha, grau: '', cor: tempo.cor, prece: tempo.fim ? ANTIFONAS_O[tempo.fim] : lista[s] };
  }

  const inicio = n >= A.adv ? A.adv : ano(a - 1).adv;
  const anoLit = n >= A.adv ? a + 1 : a;
  const ciclo = ['C', 'A', 'B'][anoLit % 3];
  const preceitos = { '01-01': 1, '12-08': 1, '12-25': 1 };
  return {
    ...c, tambem, tempo: tempo.nome, linha: tempo.linha,
    preceito: domingo || !!preceitos[md] || n === A.p + 60,
    pascal: tempo.tempo === 'Páscoa',
    diaDoAno: n - inicio + 1, anoLit: `${anoLit - 1}–${anoLit}`, ciclo,
    evangelista: { A: 'São Mateus', B: 'São Marcos', C: 'São Lucas' }[ciclo]
  };
}
