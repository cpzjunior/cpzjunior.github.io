// Livros da seção Books, agrupados por série e na ordem de exibição.
// Todo livro usa o mesmo cartão. Com upcoming: true, ele aparece como "em preparação", sem capa, PDF nem EPUB.
// As capas ficam em public/books/<slug>/<idioma>.jpg, com 360 px de largura.
import { LINKS, README_FILE } from '../i18n.js';

// Monta os links de um livro: pasta no repositório e prefixo dos arquivos em output/.
const bookLinks = (repo, folder, file) => ({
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
    title: {
      'pt-BR': 'Arquitetura de Decisão',
      en: 'Decision Architecture',
      es: 'Arquitectura de Decisión',
      it: 'Architettura delle Decisioni',
    },
    text: {
      'pt-BR': 'Arquitetura de software, projetos, startups, organizações e decisões pessoais lidam com os mesmos elementos: contexto, objetivos, restrições, alternativas, incertezas e consequências. A série propõe uma linguagem comum para reconhecer essa estrutura e a aplica a contextos específicos.',
      en: 'Software architecture, projects, startups, organizations, and personal choices all deal with the same elements: context, objectives, constraints, alternatives, uncertainty, and consequences. The series offers a common language to recognize that structure and applies it to specific contexts.',
      es: 'La arquitectura de software, los proyectos, las startups, las organizaciones y las decisiones personales comparten los mismos elementos: contexto, objetivos, restricciones, alternativas, incertidumbre y consecuencias. La serie propone un lenguaje común para reconocer esa estructura y lo aplica a contextos específicos.',
      it: 'Architettura software, progetti, startup, organizzazioni e scelte personali condividono gli stessi elementi: contesto, obiettivi, vincoli, alternative, incertezze e conseguenze. La serie propone un linguaggio comune per riconoscere questa struttura e lo applica a contesti specifici.',
    },
    books: [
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
        ...bookLinks(LINKS.handbookRepo, '', 'decision-architecture-handbook'),
      },
      {
        upcoming: true,
        title: {
          'pt-BR': 'Guia do Arquiteto na Era das IAs',
          en: 'The Architect in the Age of AIs',
          es: 'Guía del Arquitecto en la Era de las IA',
          it: "Guida dell'Architetto nell'Era delle IA",
        },
        subtitle: {
          'pt-BR': 'Quando o software também decide',
          en: 'When software also decides',
          es: 'Cuando el software también decide',
          it: 'Quando anche il software decide',
        },
        ...bookLinks(`${LINKS.github}/the-architect-in-the-age-of-ais`, '', 'the-architect-in-the-age-of-ais'),
      },
      {
        upcoming: true,
        title: {
          'pt-BR': 'Guia do Arquiteto-Gestor',
          en: 'The Architect-Manager Handbook',
          es: 'Guía del Arquitecto-Gestor',
          it: "Guida dell'Architetto-Manager",
        },
        subtitle: {
          'pt-BR': 'Entre o projeto e o sistema',
          en: 'Between the project and the system',
          es: 'Entre el proyecto y el sistema',
          it: 'Tra il progetto e il sistema',
        },
        ...bookLinks(`${LINKS.github}/the-architect-manager-handbook`, '', 'the-architect-manager-handbook'),
      },
      {
        upcoming: true,
        title: {
          'pt-BR': 'Guia do Arquiteto-Empreendedor',
          en: 'The Architect-Entrepreneur Handbook',
          es: 'Guía del Arquitecto-Emprendedor',
          it: "Guida dell'Architetto-Imprenditore",
        },
        subtitle: {
          'pt-BR': 'Projetar empresas como se projetam sistemas',
          en: 'Designing companies the way we design systems',
          es: 'Diseñar empresas como se diseñan sistemas',
          it: 'Progettare aziende come si progettano sistemi',
        },
        ...bookLinks(`${LINKS.github}/the-architect-entrepreneur-handbook`, '', 'the-architect-entrepreneur-handbook'),
      },
    ],
  },
  {
    title: 'Universum Arcanum',
    // Com url, o título no começo do texto vira link. Por isso, o texto precisa começar pelo título.
    url: LINKS.universumRepo,
    text: {
      'pt-BR':
        'Universum Arcanum é o meu universo de fantasia sombria, contado em obras escritas por seus próprios habitantes. O Codex Existentiae, em quatro livros, trata da Existência, da Criação, da magia e da sociedade arcana. Os demais livros são relatos independentes sobre personagens e acontecimentos desse mundo. Todos os narradores são personagens fictícios.',
      en: 'Universum Arcanum is my dark fantasy universe, told through works written by its own inhabitants. The Codex Existentiae, in four books, covers Existence, Creation, magic, and arcane society. The other books are standalone accounts of characters and events from that world. All narrators are fictional characters.',
      es: 'Universum Arcanum es mi universo de fantasía oscura, contado en obras escritas por sus propios habitantes. El Codex Existentiae, en cuatro libros, trata de la Existencia, la Creación, la magia y la sociedad arcana. Los demás libros son relatos independientes sobre personajes y acontecimientos de ese mundo. Todos los narradores son personajes ficticios.',
      it: "Universum Arcanum è il mio universo dark fantasy, raccontato in opere scritte dai suoi stessi abitanti. Il Codex Existentiae, in quattro libri, tratta dell'Esistenza, della Creazione, della magia e della società arcana. Gli altri libri sono racconti indipendenti su personaggi e avvenimenti di quel mondo. Tutti i narratori sono personaggi immaginari.",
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
      {
        slug: 'de-antimago-commentarii-inquisitoris',
        title: 'De Antimago',
        subtitle: {
          'pt-BR': 'Commentarii Inquisitoris: Apontamentos do Investigador',
          en: 'Commentarii Inquisitoris: Notes of the Investigator',
          es: 'Commentarii Inquisitoris: Apuntes del Investigador',
          it: "Commentarii Inquisitoris: Appunti dell'Inquirente",
        },
        ...bookLinks(LINKS.universumRepo, 'opera-complementaria/de-antimago/commentarii-inquisitoris/', 'de-antimago-commentarii-inquisitoris'),
      },
      {
        slug: 'de-ultimo-imperatore-relatio-ex-cineribus',
        title: 'De Ultimo Imperatore',
        subtitle: {
          'pt-BR': 'Relatio ex Cineribus: Relato das Cinzas',
          en: 'Relatio ex Cineribus: An Account from the Ashes',
          es: 'Relatio ex Cineribus: Relato de las Cenizas',
          it: 'Relatio ex Cineribus: Racconto dalle Ceneri',
        },
        ...bookLinks(LINKS.universumRepo, 'opera-complementaria/de-ultimo-imperatore/relatio-ex-cineribus/', 'de-ultimo-imperatore-relatio-ex-cineribus'),
      },
    ],
  },
];

// Um texto pode ser único (título em latim) ou variar por idioma.
const pick = (value, lang) => (value && typeof value === 'object' ? value[lang] : value);

const localize = (book, lang) => ({
  title: pick(book.title, lang),
  subtitle: pick(book.subtitle, lang),
  upcoming: book.upcoming,
  cover: book.slug && `/books/${book.slug}/${lang}.jpg`,
  readme: book.readme(lang),
  ai: book.ai,
  pdf: book.pdf(lang),
  epub: book.epub(lang),
});

export function getBooks(lang) {
  return BOOKS.map((group) => ({
    title: pick(group.title, lang),
    url: group.url,
    text: pick(group.text, lang),
    books: group.books.map((book) => localize(book, lang)),
  }));
}
