| 🇺🇸 [en](README.md) | 🇧🇷 [pt-BR](README.pt-BR.md) |
|---|---|

# cpzjunior.github.io

Código-fonte do meu site pessoal: [cpzjunior.github.io](https://cpzjunior.github.io).

O site reúne uma breve apresentação, meus livros, meus jogos, páginas de busca nos meus escritos, favoritos e ideias de projetos, e meus projetos abertos, em inglês, espanhol, italiano e português. Minha trajetória profissional completa está no [LinkedIn](https://www.linkedin.com/in/cpzjunior), por isso não é repetida aqui.

É construído com [Astro](https://astro.build) como site estático e publicado no GitHub Pages pelo GitHub Actions.

## Estrutura

| Caminho | Descrição |
|---|---|
| `src/i18n.js` | Idiomas, rotas e todos os textos do site: apresentação, projetos e rótulos da interface. |
| `src/lib/writings.js` | Lê os artigos do repositório [writings](https://github.com/cpzjunior/writings) durante o build. |
| `src/lib/bookmarks.js` | Lê os links do repositório [bookmarks](https://github.com/cpzjunior/bookmarks) durante o build. |
| `src/lib/ideas.js` | Lê as ideias do repositório [project-ideas](https://github.com/cpzjunior/project-ideas) durante o build. |
| `src/lib/games.js` | Os jogos da seção Jogos. Cada um tem um screenshot de 640 × 360 em `public/games/<slug>.jpg`. |
| `src/lib/books.js` | Lista de livros e séries da página inicial, com textos e links. |
| `src/pages/[...path].astro` | Rota única que gera a página inicial, o índice de escritos, cada artigo e as páginas de favoritos e de ideias em todos os idiomas. |
| `src/pages/llms.txt.js` | Gera o `/llms.txt`, um resumo do site para sistemas de IA. |
| `src/components/` | Página inicial, artigo, rodapé e as páginas de escritos, favoritos e ideias. O `SearchScript.astro` contém a busca compartilhada pelas três. |
| `src/layouts/Base.astro` | HTML base, metadados, barra de idiomas e estilos globais. |
| `public/` | Foto de perfil, capas dos livros e favicon. |
| `.github/workflows/deploy.yml` | Build e publicação no GitHub Pages. |

## Idiomas

| Idioma | Caminho |
|---|---|
| Inglês | `/` |
| Espanhol | `/es/` |
| Italiano | `/it/` |
| Português | `/pt-br/` |

A barra de idiomas no topo de cada página leva à mesma página nos outros idiomas, inclusive nos artigos.

Os artigos são escritos originalmente em português no repositório writings. O site exibe cada um em todos os idiomas que têm tradução.

## Livros

Os livros ficam listados em `src/lib/books.js`, na ordem de exibição. Eles são agrupados por série, e todo livro usa o mesmo cartão. Livros avulsos ficam em um grupo próprio, cujo texto é opcional. Os arquivos PDF e EPUB ficam no repositório de cada livro.

### Adicionar um livro

1. Adicione as capas em `public/books/<slug>/<idioma>.jpg` (`en`, `es`, `it` e `pt-BR`), com 360 px de largura.
2. Adicione o livro à lista `books` do grupo dele, em `src/lib/books.js`, ou crie um grupo novo em `BOOKS`.

Um livro ainda sem edição recebe `upcoming: true` no lugar do `slug`: ele aparece como em preparação, só com o link do GitHub. Quando for publicado, adicione as capas e troque `upcoming` pelo `slug`.

## Escritos

Os artigos não ficam neste repositório. Durante o build, o site lê o [cpzjunior/writings](https://github.com/cpzjunior/writings):

- Cada pasta numerada (`NN-slug`) vira um artigo. As pastas são listadas do maior número para o menor.
- Cada `README.<idioma>.md` vira a página do artigo naquele idioma (o `README.md` é a versão em inglês).
- O título vem do primeiro cabeçalho `#`, e o subtítulo, da linha em itálico logo abaixo. A barra de idiomas no topo do arquivo é removida.
- Quando a pasta tem um `README.ai.md`, o artigo aponta para ele, e ele é listado no `/llms.txt`.
- O índice em `/pt-br/escritos/` tem busca por título, subtítulo e resumo (o parágrafo com o rótulo **Resumo** no início do artigo). Ela também encontra os títulos em português e inglês.

### Publicando um artigo novo

1. Faça o push da nova pasta no repositório writings.
2. Neste repositório, vá em **Actions → Deploy → Run workflow**.

## Favoritos

Os favoritos também não ficam neste repositório. Durante o build, o site lê o [cpzjunior/bookmarks](https://github.com/cpzjunior/bookmarks) e gera uma página de busca em `/pt-br/favoritos/` (`/bookmarks/`, `/es/marcadores/`, `/it/segnalibri/`):

- São lidos o `README.md` (inglês) e o `README.pt-BR.md` (português) de cada pasta; espanhol e italiano usam as descrições em inglês.
- As entradas são agrupadas por assunto. As pastas de mídia (`articles`, `videos`) entram no assunto correspondente.
- A busca roda no navegador, ignora acentos e encontra termos nos dois idiomas. Os filtros por tipo, assunto e idioma do conteúdo ficam na URL (`?q=postgres&type=videos&lang=pt`).

Para publicar favoritos novos, faça o push no repositório bookmarks e rode **Actions → Deploy → Run workflow** aqui.

## Ideias de projetos

As ideias também não ficam neste repositório. Durante o build, o site lê o [cpzjunior/project-ideas](https://github.com/cpzjunior/project-ideas) e gera uma página de busca em `/pt-br/ideias/` (`/ideas/`, `/es/ideas/`, `/it/idee/`):

- São lidos o `README.md` (inglês) e o `README.pt-BR.md` (português) de cada ideia; espanhol e italiano usam os textos em inglês.
- O título vem do cabeçalho `#`, e a descrição, do primeiro parágrafo depois do primeiro cabeçalho `##`.
- As ideias são agrupadas por categoria (pasta de primeiro nível). Subpastas como `beginner` e `advanced` viram níveis.
- A busca encontra termos nos dois idiomas. Os filtros por categoria e nível ficam na URL (`?q=magia&category=game-concepts&level=beginner`).
- Os nomes das categorias e dos níveis são traduzidos em `src/i18n.js`. Sem tradução, aparece o nome da pasta.

Para publicar ideias novas, faça o push no repositório project-ideas e rode **Actions → Deploy → Run workflow** aqui.

## Conteúdo legível por IA

O `/llms.txt` segue a mesma abordagem dos meus outros repositórios: descreve o site e liga cada artigo ao seu `README.ai.md`, uma representação comprimida em inglês que reduz a quantidade de texto que sistemas de IA precisam processar.

## Executando localmente

Clone os repositórios writings, bookmarks e project-ideas ao lado deste (`../writings`, `../bookmarks`, `../project-ideas`) e execute:

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # saída em dist/
```

Para ler o conteúdo de outra pasta, defina `WRITINGS_DIR`, `BOOKMARKS_DIR` ou `IDEAS_DIR`:

```bash
WRITINGS_DIR=/caminho/para/writings BOOKMARKS_DIR=/caminho/para/bookmarks IDEAS_DIR=/caminho/para/project-ideas npm run build
```

Sem a pasta de favoritos ou de ideias, o site é gerado sem a página correspondente.

## Publicação

Cada push na `main` gera e publica o site. Na primeira vez, ative em **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Contribuição

Sugestões e correções são bem-vindas, especialmente revisões das traduções. Abra uma issue ou envie um Pull Request descrevendo suas alterações.

## Licença

O código-fonte deste repositório está licenciado sob a [licença MIT](LICENSE).

Os artigos e os livros estão licenciados sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), conforme indicado em seus próprios repositórios.
