| 🇺🇸 [en](README.md) | 🇧🇷 [pt-BR](README.pt-BR.md) |
|---|---|

# cpzjunior.github.io

Source code of my personal website: [cpzjunior.github.io](https://cpzjunior.github.io).

The site brings together a short introduction, my books, my games, searchable pages of my writings, bookmarks, and project ideas, and my open projects, in English, Spanish, Italian, and Brazilian Portuguese. My full career history lives on [LinkedIn](https://www.linkedin.com/in/cpzjunior), so it is not repeated here.

It is built with [Astro](https://astro.build) as a static site and published to GitHub Pages by GitHub Actions.

## Structure

| Path | Description |
|---|---|
| `src/i18n.js` | Languages, routes, and every text on the site: about, projects, and interface labels. |
| `src/lib/writings.js` | Reads the articles from the [writings](https://github.com/cpzjunior/writings) repository at build time. |
| `src/lib/bookmarks.js` | Reads the links from the [bookmarks](https://github.com/cpzjunior/bookmarks) repository at build time. |
| `src/lib/ideas.js` | Reads the ideas from the [project-ideas](https://github.com/cpzjunior/project-ideas) repository at build time. |
| `src/lib/games.js` | The games in the Games section. Each one has a 640 × 360 screenshot in `public/games/<slug>.jpg`. |
| `src/lib/books.js` | List of books and series shown on the home page, with their texts and links. |
| `src/pages/[...path].astro` | Single route that generates the home page, the writings index, each article, and the bookmarks and ideas pages in every language. |
| `src/pages/llms.txt.js` | Generates `/llms.txt`, a summary of the site for AI systems. |
| `src/components/` | Home page, article, footer, and the writings, bookmarks, and ideas pages. `SearchScript.astro` holds the search shared by the three. |
| `src/layouts/Base.astro` | Base HTML, metadata, language bar, and global styles. |
| `public/` | Profile photo, book covers, and favicon. |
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

## Books

The books are listed in `src/lib/books.js`, in display order. They are grouped by series, and every book uses the same card. Standalone books go in a group of their own, whose text is optional. The PDF and EPUB files stay in each book's repository.

### Adding a book

1. Add the covers to `public/books/<slug>/<lang>.jpg` (`en`, `es`, `it`, and `pt-BR`), 360 px wide.
2. Add the book to the `books` list of its group in `src/lib/books.js`, or create a new group in `BOOKS`.

A book without an edition yet takes `upcoming: true` instead of `slug`: it is shown as in progress, with only the GitHub link. When it is published, add the covers and replace `upcoming` with the `slug`.

## Writings

Articles are not stored in this repository. At build time, the site reads [cpzjunior/writings](https://github.com/cpzjunior/writings):

- Each numbered folder (`NN-slug`) becomes an article. Folders are listed from the highest number to the lowest.
- Each `README.<lang>.md` becomes the article's page in that language (`README.md` is the English version).
- The title comes from the first `#` heading, and the subtitle from the italic line right below it. The language bar at the top of the file is removed.
- When the folder has a `README.ai.md`, the article links to it and it is listed in `/llms.txt`.
- The index at `/writings/` is searchable by title, subtitle, and summary (the paragraph labeled **Summary** at the start of the article). It also matches the Portuguese and English titles.

### Publishing a new article

1. Push the new folder to the writings repository.
2. In this repository, go to **Actions → Deploy → Run workflow**.

## Bookmarks

The bookmarks are not stored in this repository either. At build time, the site reads [cpzjunior/bookmarks](https://github.com/cpzjunior/bookmarks) and generates a search page at `/bookmarks/` (`/es/marcadores/`, `/it/segnalibri/`, `/pt-br/favoritos/`):

- Each folder's `README.md` (English) and `README.pt-BR.md` (Portuguese) are read; Spanish and Italian use the English descriptions.
- Entries are grouped by subject. Media folders (`articles`, `videos`) are merged into the matching subject.
- The search runs in the browser, ignores accents, and matches both languages. Filters by type, subject, and content language are kept in the URL (`?q=postgres&type=videos&lang=pt`).

To publish new bookmarks, push them to the bookmarks repository and run **Actions → Deploy → Run workflow** here.

## Project ideas

The ideas are not stored in this repository either. At build time, the site reads [cpzjunior/project-ideas](https://github.com/cpzjunior/project-ideas) and generates a search page at `/ideas/` (`/es/ideas/`, `/it/idee/`, `/pt-br/ideias/`):

- Each idea's `README.md` (English) and `README.pt-BR.md` (Portuguese) are read; Spanish and Italian use the English text.
- The title comes from the `#` heading, and the description from the first paragraph after the first `##` heading.
- Ideas are grouped by category (top-level folder). Subfolders such as `beginner` and `advanced` become levels.
- The search matches both languages. Filters by category and level are kept in the URL (`?q=magic&category=game-concepts&level=beginner`).
- Category and level names are translated in `src/i18n.js`. Without a translation, the folder name is shown.

To publish new ideas, push them to the project-ideas repository and run **Actions → Deploy → Run workflow** here.

## AI-readable content

`/llms.txt` follows the same approach as my other repositories: it describes the site and links each article to its `README.ai.md`, a compressed English representation that reduces the amount of text AI systems need to process.

## Running locally

Clone the writings, bookmarks, and project-ideas repositories next to this one (`../writings`, `../bookmarks`, `../project-ideas`) and run:

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

To read the content from another folder, set `WRITINGS_DIR`, `BOOKMARKS_DIR`, or `IDEAS_DIR`:

```bash
WRITINGS_DIR=/path/to/writings BOOKMARKS_DIR=/path/to/bookmarks IDEAS_DIR=/path/to/project-ideas npm run build
```

Without the bookmarks or project-ideas folder, the site is built without the corresponding page.

## Deployment

Every push to `main` builds and publishes the site. The first time, enable it under **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Contributing

Suggestions and fixes are welcome, especially reviews of the translations. Open an issue or submit a Pull Request describing your changes.

## License

The source code of this repository is licensed under the [MIT License](LICENSE).

The articles and the books are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), as stated in their own repositories.
