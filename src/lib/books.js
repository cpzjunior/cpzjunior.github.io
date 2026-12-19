// Livros da seção Books, na ordem de exibição.
// Um livro avulso tem title, subtitle e text; uma série tem title, text e a lista books.
// As capas ficam em public/books/<slug>/<idioma>.jpg, com 360 px de largura.
import { LINKS, README_FILE } from '../i18n.js';

// Monta os links de um livro: pasta no repositório e prefixo dos arquivos em output/.
const bookLinks = (repo, folder, file) => ({
  repo,
  readme: (lang) => `${repo}/blob/main/${folder}${README_FILE[lang]}`,
  ai: `${repo.replace('https://github.com', 'https://raw.githubusercontent.com')}/main/${folder}README.ai.md`,
  pdf: (lang) => `${repo}/raw/main/${folder}output/${file}-${lang}.pdf`,
  epub: (lang) => `${repo}/raw/main/${folder}output/${file}-${lang}.epub`,
});

const codexBook = (slug, title, subtitle) => ({
  slug,
  title,
  subtitle,
  ...bookLinks(LINKS.universumRepo, `opera-canonica/codex-existentiae/${slug}/`, `codex-existentiae-${slug}`),
});

const BOOKS = [
  {
    slug: 'decision-architecture-handbook',
    title: {
      'pt-BR': 'Guia de Arquitetura de Decisão',
      en: 'Decision Architecture Handbook',
      es: 'Guía de Arquitectura de Decisiones',
      it: "Guida all'Architettura delle Decisioni",
    },
    subtitle: {
      'pt-BR': 'Uma abordagem prática para estruturar, compreender, registrar e evoluir decisões.',
      en: 'A practical approach to structuring, understanding, documenting, and evolving decisions.',
      es: 'Un enfoque práctico para estructurar, comprender, registrar y evolucionar decisiones.',
      it: 'Un approccio pratico per strutturare, comprendere, documentare ed evolvere le decisioni.',
    },
    text: {
      'pt-BR': 'Arquitetura de software, projetos, startups, organizações e decisões pessoais lidam com os mesmos elementos: contexto, objetivos, restrições, alternativas, incertezas e consequências. O guia propõe uma linguagem comum para reconhecer essa estrutura antes de escolher o método.',
      en: 'Software architecture, projects, startups, organizations, and personal choices all deal with the same elements: context, objectives, constraints, alternatives, uncertainty, and consequences. The handbook offers a common language to recognize that structure before choosing a method.',
      es: 'La arquitectura de software, los proyectos, las startups, las organizaciones y las decisiones personales comparten los mismos elementos: contexto, objetivos, restricciones, alternativas, incertidumbres y consecuencias. La guía propone un lenguaje común para reconocer esa estructura antes de elegir el método.',
      it: "Architettura software, progetti, startup, organizzazioni e scelte personali condividono gli stessi elementi: contesto, obiettivi, vincoli, alternative, incertezze e conseguenze. La guida propone un linguaggio comune per riconoscere questa struttura prima di scegliere il metodo.",
    },
    ...bookLinks(LINKS.handbookRepo, '', 'decision-architecture-handbook'),
  },
  {
    title: 'Codex Existentiae',
    text: {
      'pt-BR':
        'Tratado em quatro livros sobre a Existência, a Criação, a magia e a sociedade arcana. Escrito na voz do Arquimago Asterion Valerius, personagem fictício, faz parte do Universum Arcanum, meu universo de fantasia sombria.',
      en: 'A treatise in four books on Existence, Creation, magic, and arcane society. Written in the voice of Archmage Asterion Valerius, a fictional character, it is part of Universum Arcanum, my dark fantasy universe.',
      es: 'Tratado en cuatro libros sobre la Existencia, la Creación, la magia y la sociedad arcana. Escrito en la voz del Archimago Asterion Valerius, personaje ficticio, forma parte del Universum Arcanum, mi universo de fantasía oscura.',
      it: "Trattato in quattro libri sull'Esistenza, la Creazione, la magia e la società arcana. Scritto con la voce dell'Arcimago Asterion Valerius, personaggio immaginario, fa parte dell'Universum Arcanum, il mio universo dark fantasy.",
    },
    books: [
      codexBook('01-de-natura-existentiae', 'I. De Natura Existentiae', {
        'pt-BR': 'Sobre a Natureza da Existência',
        en: 'On the Nature of Existence',
        es: 'Sobre la Naturaleza de la Existencia',
        it: "Sulla Natura dell'Esistenza",
      }),
      codexBook('02-de-origine-creationis', 'II. De Origine Creationis', {
        'pt-BR': 'Sobre a Origem da Criação',
        en: 'On the Origin of Creation',
        es: 'Sobre el Origen de la Creación',
        it: "Sull'Origine della Creazione",
      }),
      codexBook('03-ars-magica', 'III. Ars Magica', {
        'pt-BR': 'A Arte da Magia',
        en: 'The Art of Magic',
        es: 'El Arte de la Magia',
        it: "L'Arte della Magia",
      }),
      codexBook('04-de-societate-arcana', 'IV. De Societate Arcana', {
        'pt-BR': 'Sobre a Sociedade Arcana',
        en: 'On Arcane Society',
        es: 'Sobre la Sociedad Arcana',
        it: 'Sulla Società Arcana',
      }),
    ],
  },
];

// Um texto pode ser único (título em latim) ou variar por idioma.
const pick = (value, lang) => (value && typeof value === 'object' ? value[lang] : value);

const localize = (book, lang) => ({
  title: pick(book.title, lang),
  subtitle: pick(book.subtitle, lang),
  text: pick(book.text, lang),
  cover: `/books/${book.slug}/${lang}.jpg`,
  repo: book.repo,
  readme: book.readme(lang),
  ai: book.ai,
  pdf: book.pdf(lang),
  epub: book.epub(lang),
});

export function getBooks(lang) {
  return BOOKS.map((item) =>
    item.books
      ? { title: pick(item.title, lang), text: pick(item.text, lang), books: item.books.map((b) => localize(b, lang)) }
      : localize(item, lang)
  );
}
