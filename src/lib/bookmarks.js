// Lê os bookmarks do repositório cpzjunior/bookmarks no momento do build.
// Localmente, procura a pasta ../bookmarks (clone ao lado deste repositório).
// No GitHub Actions, o workflow faz o checkout em .content/bookmarks e define BOOKMARKS_DIR.
//
// Estrutura esperada (ver CONTRIBUTING do repositório):
//   <assunto>/README.md e README.pt-BR.md          → ferramentas, repositórios, sites, cursos e listas
//   <mídia>/<assunto>/README.md e README.pt-BR.md  → artigos, vídeos etc.
// Cada entrada: "- [Título](url): Descrição." (mídias começam com 🇧🇷 ou 🇺🇸).

import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

const DIR = path.resolve(process.env.BOOKMARKS_DIR || '../bookmarks');

// Os bookmarks existem em inglês (README.md) e português (README.pt-BR.md).
// Espanhol e italiano usam o inglês.
const SOURCE = { en: 'en', es: 'en', it: 'en', 'pt-BR': 'pt-BR' };
const FILE = { en: 'README.md', 'pt-BR': 'README.pt-BR.md' };

const ENTRY = /^- (?:(🇧🇷|🇺🇸) )?\[(.+?)\]\((\S+?)\):\s*(.+)$/u;
const FLAG_LANG = { '🇧🇷': 'pt', '🇺🇸': 'en' };

let cache;

function parseFile(file) {
  if (!fs.existsSync(file)) return null;
  const lines = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').split('\n');
  let title = '';
  let topic = '';
  const entries = [];
  for (const line of lines) {
    if (line.startsWith('# ')) title = line.slice(2).trim();
    else if (line.startsWith('## ')) topic = line.slice(3).trim();
    else {
      const m = line.match(ENTRY);
      if (m) {
        const [, flag, name, url, desc] = m;
        entries.push({ flag: flag || '', lang: FLAG_LANG[flag] || '', name, url, desc: desc.trim(), topic });
      }
    }
  }
  return { title, entries };
}

const plain = (s) => s.replace(/[`*_]/g, '');

/** Lê uma pasta (assunto ou mídia/assunto) nos dois idiomas. */
function readFolder(rel) {
  const out = {};
  for (const l of Object.keys(FILE)) out[l] = parseFile(path.join(DIR, rel, FILE[l]));
  return out;
}

function load() {
  if (!fs.existsSync(DIR)) {
    console.warn(`[bookmarks] Pasta não encontrada: ${DIR}. A página de bookmarks não será gerada.`);
    return null;
  }

  const dirs = fs
    .readdirSync(DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
    .map((d) => d.name);

  // Pastas de mídia são as que têm subpastas com README (articles, videos, ...).
  const isMedia = (name) =>
    fs.readdirSync(path.join(DIR, name), { withFileTypes: true }).some(
      (d) => d.isDirectory() && fs.existsSync(path.join(DIR, name, d.name, 'README.md'))
    );
  const media = dirs.filter(isMedia).sort();
  const subjects = dirs.filter((d) => !media.includes(d)).sort();

  const subjectTitles = {};
  const mediaTitles = {};
  const items = [];
  let id = 0;

  const add = (subject, type, folderRel) => {
    const f = readFolder(folderRel);
    if (!f.en) return;
    f.en.entries.forEach((en, i) => {
      // As duas versões têm os mesmos links na mesma posição; confirma pela URL.
      const pt = f['pt-BR']?.entries.find((e) => e.url === en.url) || f['pt-BR']?.entries[i];
      const ptOk = pt && pt.url === en.url ? pt : null;
      items.push({
        id: id++,
        subject,
        type, // 'resource' ou o nome da pasta de mídia
        url: en.url,
        flag: en.flag,
        contentLang: en.lang,
        name: en.name,
        text: {
          en: { desc: en.desc, topic: en.topic },
          'pt-BR': ptOk ? { desc: ptOk.desc, topic: ptOk.topic } : { desc: en.desc, topic: en.topic },
        },
      });
    });
  };

  for (const s of subjects) {
    const f = readFolder(s);
    if (!f.en) continue;
    subjectTitles[s] = { en: f.en.title || s, 'pt-BR': f['pt-BR']?.title || f.en.title || s };
    add(s, 'resource', s);
  }

  for (const m of media) {
    const f = readFolder(m);
    mediaTitles[m] = { en: f.en?.title || m, 'pt-BR': f['pt-BR']?.title || f.en?.title || m };
    for (const s of fs.readdirSync(path.join(DIR, m)).sort()) {
      if (!fs.existsSync(path.join(DIR, m, s, 'README.md'))) continue;
      if (!subjectTitles[s]) {
        const sf = readFolder(path.join(m, s));
        subjectTitles[s] = { en: sf.en?.title || s, 'pt-BR': sf['pt-BR']?.title || sf.en?.title || s };
      }
      add(s, m, path.join(m, s));
    }
  }

  return { items, subjectTitles, mediaTitles, media };
}

/**
 * Bookmarks prontos para a página de um idioma, agrupados por assunto.
 * Retorna null quando o repositório não está disponível.
 */
export function getBookmarks(lang) {
  if (cache === undefined) cache = load();
  if (!cache) return null;
  const src = SOURCE[lang];
  const { items, subjectTitles, mediaTitles, media } = cache;

  const order = ['resource', ...media];
  const groups = Object.keys(subjectTitles)
    .map((key) => ({
      key,
      title: subjectTitles[key][src],
      items: items
        .filter((it) => it.subject === key)
        .sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type) || a.id - b.id)
        .map((it) => {
          const t = it.text[src];
          const other = it.text[src === 'en' ? 'pt-BR' : 'en'];
          return {
            name: it.name,
            url: it.url,
            flag: it.flag,
            contentLang: it.contentLang,
            type: it.type,
            topic: it.type === 'resource' ? t.topic : mediaTitles[it.type][src],
            descHtml: marked.parseInline(t.desc),
            // Texto extra para a busca: a versão no outro idioma, para "monitoramento" achar "monitoring".
            // (Nome, descrição, tópico e URL já estão no HTML visível do item.)
            alt: plain(
              [other.desc, other.topic, subjectTitles[key][src === 'en' ? 'pt-BR' : 'en']].join(' ')
            ),
          };
        }),
    }))
    .filter((g) => g.items.length > 0)
    .sort((a, b) => a.title.localeCompare(b.title, src));

  return {
    groups,
    total: items.length,
    media: media.map((m) => ({ key: m, title: mediaTitles[m][src] })),
  };
}
