// Lê as ideias do repositório cpzjunior/project-ideas no momento do build.
// Localmente, procura a pasta ../project-ideas (clone ao lado deste repositório).
// No GitHub Actions, o workflow faz o checkout em .content/project-ideas e define IDEAS_DIR.
//
// Estrutura esperada (ver CONTRIBUTING do repositório):
//   <categoria>/<ideia>/README.md e README.pt-BR.md
//   <categoria>/<nível>/<ideia>/README.md e README.pt-BR.md  → ex.: game-concepts/beginner/...
// O título vem do primeiro "# " e a descrição, do primeiro parágrafo depois do primeiro "## ".

import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { LINKS, T } from '../i18n.js';

const DIR = path.resolve(process.env.IDEAS_DIR || '../project-ideas');

// As ideias existem em inglês (README.md) e português (README.pt-BR.md).
// Espanhol e italiano usam o inglês.
const SOURCE = { en: 'en', es: 'en', it: 'en', 'pt-BR': 'pt-BR' };
const FILE = { en: 'README.md', 'pt-BR': 'README.pt-BR.md' };

let cache;

const plain = (s) => s.replace(/[`*_]/g, '');

// Blocos que não são parágrafo: títulos, tabelas, listas, citações, código e separadores.
const NOT_TEXT = /^(#|\||>|```|---|[-*+] |\d+\. )/;

function parseFile(file) {
  if (!fs.existsSync(file)) return null;
  const md = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const title = md.match(/^# (.+)$/m)?.[1].trim();
  const start = md.search(/^## /m);
  const desc = md
    .slice(Math.max(start, 0))
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .find((b) => b && !NOT_TEXT.test(b));
  if (!title || !desc) {
    console.warn(`[ideas] Título ou descrição não encontrados: ${path.relative(DIR, file)}`);
    if (!title) return null;
  }
  return { title, desc: (desc || '').replace(/\n/g, ' ') };
}

const subdirs = (rel) =>
  fs
    .readdirSync(path.join(DIR, rel), { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
    .map((d) => d.name)
    .sort();

const isIdea = (rel) => fs.existsSync(path.join(DIR, rel, FILE.en));

function load() {
  if (!fs.existsSync(DIR)) {
    console.warn(`[ideas] Pasta não encontrada: ${DIR}. A página de ideias não será gerada.`);
    return null;
  }

  const items = [];
  const levels = new Set();

  const add = (category, level, rel) => {
    const en = parseFile(path.join(DIR, rel, FILE.en));
    if (!en) return;
    const pt = parseFile(path.join(DIR, rel, FILE['pt-BR']));
    if (level) levels.add(level);
    items.push({
      category,
      level,
      rel,
      text: { en, 'pt-BR': pt || en },
      file: { en: FILE.en, 'pt-BR': pt ? FILE['pt-BR'] : FILE.en },
    });
  };

  for (const category of subdirs('')) {
    for (const name of subdirs(category)) {
      const rel = `${category}/${name}`;
      if (isIdea(rel)) add(category, '', rel);
      else for (const idea of subdirs(rel)) if (isIdea(`${rel}/${idea}`)) add(category, name, `${rel}/${idea}`);
    }
  }

  return { items, levels: [...levels] };
}

/**
 * Ideias prontas para a página de um idioma, agrupadas por categoria.
 * Retorna null quando o repositório não está disponível.
 */
export function getIdeas(lang) {
  if (cache === undefined) cache = load();
  if (!cache) return null;
  const src = SOURCE[lang];
  const otherSrc = src === 'en' ? 'pt-BR' : 'en';
  const { items, levels } = cache;

  // Categorias e níveis sem tradução no i18n aparecem com o nome da pasta.
  const categoryTitle = (key, l) => T[l].ideasCategories[key] || key;
  const levelTitle = (key, l) => T[l].ideasLevels[key] || key;

  const groups = [...new Set(items.map((it) => it.category))]
    .map((key) => ({
      key,
      title: categoryTitle(key, lang),
      items: items
        .filter((it) => it.category === key)
        .map((it) => {
          const t = it.text[src];
          const other = it.text[otherSrc];
          return {
            name: t.title,
            url: `${LINKS.ideasRepo}/blob/main/${encodeURI(it.rel)}/${it.file[src]}`,
            level: it.level,
            levelTitle: it.level && levelTitle(it.level, lang),
            descHtml: marked.parseInline(t.desc),
            // Texto extra para a busca: a versão no outro idioma.
            alt: plain([other.title, other.desc, categoryTitle(key, otherSrc)].join(' ')),
          };
        })
        .sort((a, b) => a.name.localeCompare(b.name, src)),
    }))
    .sort((a, b) => a.title.localeCompare(b.title, lang));

  return {
    groups,
    total: items.length,
    levels: levels
      .map((key) => ({ key, title: levelTitle(key, lang) }))
      .sort((a, b) => a.title.localeCompare(b.title, lang)),
  };
}
