# cpzjunior.github.io

Personal website of Carlos Zanoveli: about, Decision Architecture Handbook, writings and projects, in Brazilian Portuguese, English, Spanish and Italian.

Built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions.

## How it works

- Articles come from [cpzjunior/writings](https://github.com/cpzjunior/writings) at build time. Each numbered folder becomes a page in every language that has a `README.<lang>.md`; title and subtitle come from the first `#` heading and the italic line below it.
- UI texts, about, handbook and projects live in `src/i18n.js`.
- English is served at `/`, the other languages at `/es/`, `/it/` and `/pt-br/`.
- `/llms.txt` lists the site for AI systems, pointing to each article's `README.ai.md`.

## Publishing a new article

1. Push the new folder to `cpzjunior/writings`.
2. Here, go to **Actions → Deploy → Run workflow**.

## Local development

Clone `writings` next to this repository (`../writings`), then:

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

To use another folder: `WRITINGS_DIR=/path/to/writings npm run build`.

## First-time setup

Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
