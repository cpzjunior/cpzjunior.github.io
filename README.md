| 🇺🇸 [en](README.md) | 🇧🇷 [pt-BR](README.pt-BR.md) |
|---|---|

# cpzjunior.github.io

Source code of my personal website: [cpzjunior.github.io](https://cpzjunior.github.io).

The site brings together a short introduction, the Decision Architecture Handbook, my writings, and my open projects, in English, Spanish, Italian, and Brazilian Portuguese. My full career history lives on [LinkedIn](https://www.linkedin.com/in/cpzjunior), so it is not repeated here.

It is built with [Astro](https://astro.build) as a static site and published to GitHub Pages by GitHub Actions.

## Structure

| Path | Description |
|---|---|
| `src/i18n.js` | Languages, routes, and every text on the site: about, handbook, projects, and interface labels. |
| `src/lib/writings.js` | Reads the articles from the [writings](https://github.com/cpzjunior/writings) repository at build time. |
| `src/pages/[...path].astro` | Single route that generates the home page, the writings index, and each article in every language. |
| `src/pages/llms.txt.js` | Generates `/llms.txt`, a summary of the site for AI systems. |
| `src/components/` | Home page, writings index, article, and footer. |
| `src/layouts/Base.astro` | Base HTML, metadata, language bar, and global styles. |
| `public/` | Profile photo, handbook covers, and favicon. |
| `.github/workflows/deploy.yml` | Build and deployment to GitHub Pages. |

## Languages

| Language | Path |
|---|---|
| English | `/` |
| Spanish | `/es/` |
| Italian | `/it/` |
| Brazilian Portuguese | `/pt-br/` |

The language bar at the top of each page links to the same page in the other languages, including articles.

The articles are originally written in Brazilian Portuguese in the writings repository. The site shows each one in every language that has a translation.

## Writings

Articles are not stored in this repository. At build time, the site reads [cpzjunior/writings](https://github.com/cpzjunior/writings):

- Each numbered folder (`NN-slug`) becomes an article. Folders are listed from the highest number to the lowest.
- Each `README.<lang>.md` becomes the article's page in that language (`README.md` is the English version).
- The title comes from the first `#` heading, and the subtitle from the italic line right below it. The language bar at the top of the file is removed.
- When the folder has a `README.ai.md`, the article links to it and it is listed in `/llms.txt`.

### Publishing a new article

1. Push the new folder to the writings repository.
2. In this repository, go to **Actions → Deploy → Run workflow**.

## AI-readable content

`/llms.txt` follows the same approach as my other repositories: it describes the site and links each article to its `README.ai.md`, a compressed English representation that reduces the amount of text AI systems need to process.

## Running locally

Clone the writings repository next to this one (`../writings`) and run:

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

To read the articles from another folder, set `WRITINGS_DIR`:

```bash
WRITINGS_DIR=/path/to/writings npm run build
```

## Deployment

Every push to `main` builds and publishes the site. The first time, enable it under **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Contributing

Suggestions and fixes are welcome, especially reviews of the translations. Open an issue or submit a Pull Request describing your changes.

## License

The source code of this repository is licensed under the [MIT License](LICENSE).

The articles and the Decision Architecture Handbook are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), as stated in their own repositories.
