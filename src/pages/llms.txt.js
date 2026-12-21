// /llms.txt: resumo do site para sistemas de IA, apontando para as versões README.ai.md.
import { LINKS, T, articleUrl, bookmarksUrl, ideasUrl } from '../i18n.js';
import { getWritings } from '../lib/writings.js';
import { getBooks } from '../lib/books.js';
import { getGames } from '../lib/games.js';

export function GET({ site }) {
  const t = T.en;
  const abs = (p) => new URL(p, site).href;
  const raw = (folder) => `https://raw.githubusercontent.com/cpzjunior/writings/main/${folder}/README.ai.md`;

  const lines = [
    '# Carlos Zanoveli',
    '',
    `> ${t.aboutText[0]}`,
    '',
    t.aboutText[1],
    '',
    'The site root is in English; Spanish, Italian and Brazilian Portuguese versions live under /es/, /it/ and /pt-br/. Articles are originally written in Brazilian Portuguese.',
    'Each writing also has a compressed English representation for AI systems (README.ai.md), linked below.',
    '',
    '## Profiles',
    '',
    `- [LinkedIn](${LINKS.linkedin})`,
    `- [GitHub](${LINKS.github})`,
    `- [Medium](${LINKS.medium})`,
    `- [Substack](${LINKS.substack})`,
    '',
    '## Bookmarks',
    '',
    `- [Searchable bookmarks](${abs(bookmarksUrl('en'))}): ${t.bookmarksIntro}`,
    `- [Repository](${LINKS.bookmarksRepo}): Markdown source, in English and Brazilian Portuguese.`,
    '',
    '## Books',
    '',
    ...getBooks('en').flatMap((group) => [
      `### ${group.title}`,
      '',
      ...(group.text ? [group.text, ''] : []),
      ...group.books.map((b) => `- [${b.title}](${b.readme}) ([AI version](${b.ai}))${b.upcoming ? ' (in progress)' : ''}: ${b.subtitle}`),
      '',
    ]),
    '## Games',
    '',
    ...getGames('en').map((g) => `- [${g.title}](${g.repo}) ([last release](${g.release})): ${g.summary}`),
    '',
    '## Project ideas',
    '',
    `- [Searchable project ideas](${abs(ideasUrl('en'))}): ${t.ideasIntro}`,
    `- [Repository](${LINKS.ideasRepo}): Markdown source, in English and Brazilian Portuguese.`,
    '',
    '## Writings',
    '',
    ...getWritings()
      .filter((w) => w.langs.en)
      .map((w) => {
        const page = abs(articleUrl('en', w.slug));
        const ai = w.hasAi ? ` ([AI version](${raw(w.folder)}))` : '';
        return `- [${w.langs.en.title}](${page})${ai}${w.langs.en.subtitle ? `: ${w.langs.en.subtitle}` : ''}`;
      }),
    '',
    '## Other projects',
    '',
    ...[...t.projectList].sort((a, b) => a[1].localeCompare(b[1])).map(([repo, name, desc]) => `- [${name}](${LINKS.github}/${repo}): ${desc}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
