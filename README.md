# Plano de Vida

Aplicativo (PWA) para acompanhar um plano de vida espiritual católico: oração da manhã, leitura espiritual, Angelus ou Regina Caeli, leitura bíblica, terço e oração da noite. Mostra também o dia litúrgico no calendário do Brasil.

Funciona sem internet e guarda o progresso só no aparelho de cada pessoa.

## Pastas

- `app/`: o aplicativo publicado, em HTML, CSS e JavaScript, sem etapa de construção.
- `testes/`: `node testes/liturgia.mjs` e `node testes/biblia.mjs`.
- `ferramentas/`: geram os ícones e os arquivos da Bíblia.

## Como atualizar

A cada mudança em `app/`, aumente o número de `CACHE` em `app/sw.js`. Os celulares recebem a nova versão normalmente na segunda abertura com internet.

## Créditos

- Bíblia Figueiredo, edição Toma e Lê ([tomaele.com.br](https://tomaele.com.br)). Tradução do Pe. António Pereira de Figueiredo. Licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br). O texto foi apenas dividido em um arquivo por livro.
- Terço: Comunidade Católica Vida Nova, no Spotify.
