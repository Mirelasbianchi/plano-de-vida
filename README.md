<h1 align="center">🕯️ Plano de Vida</h1>

<p align="center">Aplicativo para acompanhar um plano de vida espiritual católico, dia a dia.<br>Funciona sem internet e guarda o progresso só no aparelho de cada pessoa.</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/PWA-5A0FC8?style=flat-square&logo=pwa&logoColor=white" alt="PWA">
</p>

<p align="center"><img src="docs/hoje.png" alt="Tela de hoje no celular, com o dia litúrgico e o caminho do plano do dia" width="320"></p>

---

## ✨ O que tem

- 🌅 **Plano do dia** com seis práticas: oração da manhã, leitura espiritual, Angelus ou Regina Caeli, leitura bíblica, terço e oração da noite.
- ➕ **Orações próprias**, com nome e texto, que passam a aparecer todos os dias.
- 🐟 **Abstinência de carne**, com as sextas em que uma solenidade libera.
- 📅 **Dia litúrgico** no calendário do Brasil, com tempo, cor e ano litúrgico.
- 📖 **Bíblia completa** no próprio aplicativo, disponível sem internet.
- 📊 **Acompanhamento** do progresso, salvo só no aparelho.

## 🚀 Como rodar

O aplicativo não tem etapa de construção:

```bash
git clone https://github.com/Mirelasbianchi/plano-de-vida.git
cd plano-de-vida
python -m http.server 8000 --directory app
```

Depois, abra http://localhost:8000.

## 🧪 Testes

```bash
node testes/liturgia.mjs    # calendário litúrgico
node testes/biblia.mjs      # integridade dos livros
node testes/leitura.mjs     # leitura em dias pulados
node testes/abstinencia.mjs # sextas sem carne e solenidades
node testes/oracoes.mjs     # orações criadas pela pessoa
```

## 📁 Estrutura

```
plano-de-vida/
├── app/            # o aplicativo publicado
│   ├── biblia/     # um arquivo por livro
│   ├── js/         # liturgia, orações, leituras e telas
│   └── sw.js       # funcionamento sem internet
├── ferramentas/    # geram os ícones e os arquivos da Bíblia
└── testes/
```

**Ao atualizar:** a cada mudança em `app/`, aumente o número de `CACHE` em `app/sw.js`. Os celulares recebem a nova versão normalmente na segunda abertura com internet.

## 🙏 Créditos

- Bíblia Figueiredo, edição Toma e Lê ([tomaele.com.br](https://tomaele.com.br)). Tradução do Pe. António Pereira de Figueiredo. Licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br). O texto foi apenas dividido em um arquivo por livro.
- Terço: Comunidade Católica Vida Nova, no Spotify.

---

<p align="center">Feito por <a href="https://github.com/Mirelasbianchi"><b>Mirela Bianchi</b></a> · <a href="https://www.linkedin.com/in/mirela-bianchi-608601254/">LinkedIn</a></p>
