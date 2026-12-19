// Lê os artigos do repositório cpzjunior/writings no momento do build.
// Localmente, procura a pasta ../writings (clone ao lado deste repositório).
// No GitHub Actions, o workflow faz o checkout em .content/writings e define WRITINGS_DIR.

import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { LANGS, README_FILE } from '../i18n.js';

const DIR = path.resolve(process.env.WRITINGS_DIR || '../writings');

// Resumo: parágrafo no início do artigo com um destes rótulos ("**Resumo:** ..." ou "**Resumo**: ...").
const SUMMARY = /^\*\*(?:Resumo|Resumen|Summary|Abstract|Riassunto|Riepilogo|Sintesi)\s*:?\*\*\s*:?\s*(.+)$/i;

let cache;

function parse(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  let i = 0;

  // Remove a barra de idiomas (tabela no topo) e linhas em branco iniciais.
  while (i < lines.length && (lines[i].trim() === '' || lines[i].trim().startsWith('|'))) i++;

  let title = '';
  if (lines[i]?.startsWith('# ')) {
    title = lines[i].slice(2).trim();
    i++;
  }

  // Subtítulo: primeira linha em itálico logo após o título.
  while (i < lines.length && lines[i].trim() === '') i++;
  let subtitle = '';
  const m = lines[i]?.trim().match(/^_(.+)_$/) || lines[i]?.trim().match(/^\*(.+)\*$/);
  if (m) {
    subtitle = m[1].trim();
    i++;
  }

  // Só para a busca; o resumo continua no corpo do artigo.
  const summary = lines.slice(i, i + 10).map((l) => l.trim().match(SUMMARY)?.[1]).find(Boolean) || '';

  const body = lines.slice(i).join('\n');
  return { title, subtitle, summary: summary.replace(/[`*_]/g, ''), html: marked.parse(body) };
}

/** Lista de artigos, do mais novo para o mais antigo. */
export function getWritings() {
  if (cache) return cache;

  if (!fs.existsSync(DIR)) {
    console.warn(`[writings] Pasta não encontrada: ${DIR}. O site será gerado sem artigos.`);
    return (cache = []);
  }

  cache = fs
    .readdirSync(DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^\d+-/.test(d.name))
    .map((d) => {
      const [, num, slug] = d.name.match(/^(\d+)-(.+)$/);
      const langs = {};
      for (const lang of LANGS) {
        const file = path.join(DIR, d.name, README_FILE[lang]);
        if (!fs.existsSync(file)) continue;
        langs[lang] = parse(fs.readFileSync(file, 'utf8'));
        if (!langs[lang].summary) console.warn(`[writings] Resumo não encontrado: ${d.name}/${README_FILE[lang]}`);
      }
      const hasAi = fs.existsSync(path.join(DIR, d.name, 'README.ai.md'));
      return { folder: d.name, number: Number(num), slug, langs, hasAi };
    })
    .filter((w) => Object.keys(w.langs).length > 0)
    .sort((a, b) => b.number - a.number);

  return cache;
}
