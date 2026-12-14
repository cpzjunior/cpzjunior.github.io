| 🇺🇸 [en](README.md) | 🇧🇷 [pt-BR](README.pt-BR.md) |
|---|---|

# cpzjunior.github.io

Código-fonte do meu site pessoal: [cpzjunior.github.io](https://cpzjunior.github.io).

O site reúne uma breve apresentação, o Guia de Arquitetura de Decisão, meus escritos, uma página de busca nos meus favoritos e meus projetos abertos, em inglês, espanhol, italiano e português. Minha trajetória profissional completa está no [LinkedIn](https://www.linkedin.com/in/cpzjunior), por isso não é repetida aqui.

É construído com [Astro](https://astro.build) como site estático e publicado no GitHub Pages pelo GitHub Actions.

## Estrutura

| Caminho | Descrição |
|---|---|
| `src/i18n.js` | Idiomas, rotas e todos os textos do site: apresentação, guia, projetos e rótulos da interface. |
| `src/lib/writings.js` | Lê os artigos do repositório [writings](https://github.com/cpzjunior/writings) durante o build. |
| `src/lib/bookmarks.js` | Lê os links do repositório [bookmarks](https://github.com/cpzjunior/bookmarks) durante o build. |
| `src/pages/[...path].astro` | Rota única que gera a página inicial, o índice de escritos, cada artigo e a página de favoritos em todos os idiomas. |
| `src/pages/llms.txt.js` | Gera o `/llms.txt`, um resumo do site para sistemas de IA. |
| `src/components/` | Página inicial, índice de escritos, artigo, busca de favoritos e rodapé. |
| `src/layouts/Base.astro` | HTML base, metadados, barra de idiomas e estilos globais. |
| `public/` | Foto de perfil, capas do guia e favicon. |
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

## Escritos

Os artigos não ficam neste repositório. Durante o build, o site lê o [cpzjunior/writings](https://github.com/cpzjunior/writings):

- Cada pasta numerada (`NN-slug`) vira um artigo. As pastas são listadas do maior número para o menor.
- Cada `README.<idioma>.md` vira a página do artigo naquele idioma (o `README.md` é a versão em inglês).
- O título vem do primeiro cabeçalho `#`, e o subtítulo, da linha em itálico logo abaixo. A barra de idiomas no topo do arquivo é removida.
- Quando a pasta tem um `README.ai.md`, o artigo aponta para ele, e ele é listado no `/llms.txt`.

### Publicando um artigo novo

1. Faça o push da nova pasta no repositório writings.
2. Neste repositório, vá em **Actions → Deploy → Run workflow**.

## Favoritos

Os favoritos também não ficam neste repositório. Durante o build, o site lê o [cpzjunior/bookmarks](https://github.com/cpzjunior/bookmarks) e gera uma página de busca em `/pt-br/favoritos/` (`/bookmarks/`, `/es/marcadores/`, `/it/segnalibri/`):

- São lidos o `README.md` (inglês) e o `README.pt-BR.md` (português) de cada pasta; espanhol e italiano usam as descrições em inglês.
- As entradas são agrupadas por assunto. As pastas de mídia (`articles`, `videos`) entram no assunto correspondente.
- A busca roda no navegador, ignora acentos e encontra termos nos dois idiomas. Os filtros por tipo, assunto e idioma do conteúdo ficam na URL (`?q=postgres&type=videos&lang=pt`).

Para publicar favoritos novos, faça o push no repositório bookmarks e rode **Actions → Deploy → Run workflow** aqui.

## Conteúdo legível por IA

O `/llms.txt` segue a mesma abordagem dos meus outros repositórios: descreve o site e liga cada artigo ao seu `README.ai.md`, uma representação comprimida em inglês que reduz a quantidade de texto que sistemas de IA precisam processar.

## Executando localmente

Clone os repositórios writings e bookmarks ao lado deste (`../writings`, `../bookmarks`) e execute:

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # saída em dist/
```

Para ler os artigos ou os favoritos de outra pasta, defina `WRITINGS_DIR` ou `BOOKMARKS_DIR`:

```bash
WRITINGS_DIR=/caminho/para/writings BOOKMARKS_DIR=/caminho/para/bookmarks npm run build
```

Sem a pasta de favoritos, o site é gerado sem a página de favoritos.

## Publicação

Cada push na `main` gera e publica o site. Na primeira vez, ative em **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Contribuição

Sugestões e correções são bem-vindas, especialmente revisões das traduções. Abra uma issue ou envie um Pull Request descrevendo suas alterações.

## Licença

O código-fonte deste repositório está licenciado sob a [licença MIT](LICENSE).

Os artigos e o Guia de Arquitetura de Decisão estão licenciados sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), conforme indicado em seus próprios repositórios.
