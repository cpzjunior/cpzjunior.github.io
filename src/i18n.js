// Idiomas, rotas e textos do site.
// O inglês é servido na raiz; os demais idiomas ficam em /es/, /it/ e /pt-br/.
// (Os textos originais dos artigos continuam sendo os pt-BR, no repositório writings.)

export const LANGS = ['en', 'es', 'it', 'pt-BR'];
export const DEFAULT_LANG = 'en';

// Ordem da barra de idiomas (a mesma dos READMEs dos repositórios).
export const LANG_BAR = ['en', 'es', 'it', 'pt-BR'];

const PREFIX = { en: '', es: '/es', it: '/it', 'pt-BR': '/pt-br' };
const SECTION = { 'pt-BR': 'escritos', en: 'writings', es: 'escritos', it: 'scritti' };

export const homeUrl = (lang) => `${PREFIX[lang]}/`;
export const writingsUrl = (lang) => `${PREFIX[lang]}/${SECTION[lang]}/`;
export const articleUrl = (lang, slug) => `${PREFIX[lang]}/${SECTION[lang]}/${slug}/`;
export const routeParts = (lang) => ({ prefix: PREFIX[lang].replace('/', ''), section: SECTION[lang] });

const BOOKMARKS_SECTION = { 'pt-BR': 'favoritos', en: 'bookmarks', es: 'marcadores', it: 'segnalibri' };
export const bookmarksUrl = (lang) => `${PREFIX[lang]}/${BOOKMARKS_SECTION[lang]}/`;
export const bookmarksSection = (lang) => BOOKMARKS_SECTION[lang];

const IDEAS_SECTION = { 'pt-BR': 'ideias', en: 'ideas', es: 'ideas', it: 'idee' };
export const ideasUrl = (lang) => `${PREFIX[lang]}/${IDEAS_SECTION[lang]}/`;
export const ideasSection = (lang) => IDEAS_SECTION[lang];

// Site próprio, publicado pelo repositório tech-tools, com os mesmos idiomas.
export const techToolsUrl = (lang) => `/tech-tools${PREFIX[lang]}/`;

// Site próprio, publicado pelo repositório tech-breaking-news, só em inglês e pt-BR (es e it usam o inglês).
export const techNewsUrl = (lang) => `/tech-breaking-news${lang === 'pt-BR' ? PREFIX[lang] : ''}/`;

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/cpzjunior',
  github: 'https://github.com/cpzjunior',
  medium: 'https://medium.com/@cpzjunior',
  substack: 'https://cpzjunior.substack.com',
  instagram: 'https://www.instagram.com/cpzjunior',
  itch: 'https://cpzjunior.itch.io/',
  x: 'https://x.com/cpzjunior',
  youtube: 'https://www.youtube.com/@cpzjunior',
  email: 'mailto:cpzjunior@gmail.com',
  writingsRepo: 'https://github.com/cpzjunior/writings',
  handbookRepo: 'https://github.com/cpzjunior/decision-architecture-handbook',
  universumRepo: 'https://github.com/cpzjunior/universum-arcanum',
  bookmarksRepo: 'https://github.com/cpzjunior/bookmarks',
  ideasRepo: 'https://github.com/cpzjunior/project-ideas',
  siteRepo: 'https://github.com/cpzjunior/cpzjunior.github.io',
};

// Sufixo dos arquivos em cada repositório (README.md é o inglês).
export const README_FILE = {
  'pt-BR': 'README.pt-BR.md',
  en: 'README.md',
  es: 'README.es.md',
  it: 'README.it.md',
};

export const T = {
  'pt-BR': {
    bookmarksMedia: { articles: 'Artigos', videos: 'Vídeos' },
    bookmarks: 'Favoritos',
    bookmarksIntro: 'Coleção curada de links, ferramentas, referências, artigos e vídeos que merecem ser descobertos e guardados.',
    bookmarksHomeText: 'Pesquise na minha coleção curada de ferramentas, repositórios, artigos e vídeos.',
    bookmarksPlaceholder: 'Pesquisar por nome, assunto ou descrição…',
    bookmarksSearch: 'Pesquisar',
    bookmarksAllTypes: 'Todos os tipos',
    bookmarksResources: 'Ferramentas e sites',
    bookmarksAllSubjects: 'Todos os assuntos',
    bookmarksAnyLang: 'Qualquer idioma',
    bookmarksPt: 'Conteúdo em português',
    bookmarksEn: 'Conteúdo em inglês',
    bookmarksCount: (n, total) => (n === total ? `${total} favoritos` : `${n} de ${total} favoritos`),
    bookmarksEmpty: 'Nenhum favorito encontrado. Tente outras palavras ou limpe os filtros.',
    bookmarksClear: 'Limpar filtros',
    bookmarksNote: '',
    bookmarksSource: 'Coleção mantida no',
    ideas: 'Ideias de Projetos',
    ideasIntro: 'Biblioteca aberta de ideias para jogos, negócios, serviços, iniciativas sem fins lucrativos e propostas legislativas.',
    ideasHomeText: 'Pesquise na minha biblioteca aberta de ideias para jogos, serviços, iniciativas sociais e propostas legislativas.',
    ideasPlaceholder: 'Pesquisar por título ou descrição…',
    ideasAllCategories: 'Todas as categorias',
    ideasCategories: { 'game-concepts': 'Conceitos de jogos', 'game-mechanics': 'Mecânicas de jogos', legislative: 'Propostas legislativas', 'non-profit': 'Sem fins lucrativos', services: 'Serviços' },
    ideasAllLevels: 'Todos os níveis',
    ideasLevels: { beginner: 'Iniciante', advanced: 'Avançado' },
    ideasCount: (n, total) => (n === total ? `${total} ideias` : `${n} de ${total} ideias`),
    ideasEmpty: 'Nenhuma ideia encontrada. Tente outras palavras ou limpe os filtros.',
    ideasNote: '',
    ideasSource: 'Biblioteca mantida no',
    title: 'Arquiteto de soluções e líder técnico',
    metaDescription:
      'Carlos Zanoveli: arquiteto de soluções e líder técnico. Escritos sobre arquitetura, inteligência artificial, gestão, empreendedorismo e decisões.',
    about: 'Sobre',
    aboutText: [
      'Sou arquiteto de soluções e líder técnico, com mais de 15 anos de experiência em desenvolvimento de software, arquitetura e gestão de projetos. Hoje trabalho no mercado financeiro, conduzindo iniciativas estratégicas em ambientes de microsserviços, cloud e integrações via API.',
      'Me interessa entender como decisões são tomadas, em sistemas, em empresas e na vida. É sobre isso que escrevo: arquitetura, inteligência artificial, gestão, empreendedorismo e o que aprendo tentando equilibrar tudo isso. Boa parte desses textos vira projeto aberto no GitHub.',
      'Fundei e presidi a ONG Se Doar, que por quase cinco anos conectou pessoas e empresas a projetos sociais, somando cerca de 2.400 horas de voluntariado. Fora do trabalho, gosto de games, RPG e música.',
    ],
    education:
      'Sou formado em Ciência da Computação pela Unicamp, com MBAs em Gestão de Projetos (USP/Esalq) e Arquitetura de Soluções (FIAP).',
    career: 'Trajetória completa no LinkedIn',
    books: 'Livros',
    upcoming: 'Em preparação',
    writings: 'Escritos',
    latest: 'Mais recentes',
    allWritings: (n) => `Ver todos os ${n} escritos`,
    writingsPlaceholder: 'Pesquisar por título, subtítulo ou resumo…',
    writingsCount: (n, total) => (n === total ? `${total} escritos` : `${n} de ${total} escritos`),
    writingsEmpty: 'Nenhum escrito encontrado. Tente outras palavras.',
    writingsClear: 'Limpar pesquisa',
    writingsIntro:
      'Textos sobre tecnologia, arquitetura de software, inteligência artificial, gestão, empreendedorismo e outros assuntos que considero valer a exploração.',
    alsoOn: 'Também publicados no',
    and: 'e no',
    techNewsText: 'Resumos de uma linha das notícias de tecnologia, com foco em cibersegurança e vazamentos de dados, sempre com link para a fonte original.',
    techNewsLink: 'Ver as notícias',
    techToolsText: 'Ferramentas simples de tecnologia que rodam inteiramente no seu navegador: nada do que você digita ou gera é enviado para outro lugar.',
    techToolsLink: 'Ver as ferramentas',
    games: 'Jogos',
    otherProjects: 'Outros Projetos',
    projectList: [
      ['brazilian-lottery-platform', 'Brazilian Lottery Platform', 'Aplicação .NET 10 com APIs REST e MCP para dados históricos e geração de jogos das loterias brasileiras.'],
      ['repo-stars', 'Repo Stars', 'Módulo PowerShell para listar, filtrar e exportar estrelas do GitHub para CSV, Markdown ou URLs, incluindo repositórios arquivados e inativos.'],
      ["repo-sync", "Repo Sync", "Módulo PowerShell para gerenciar vários repositórios Git de uma vez: status, pull em lote seguro e arquivos não commitados nem ignorados."],
      ['skills', 'Skills', 'Coleção de skills para agentes de IA, organizadas por domínio e compatíveis com o formato aberto Agent Skills.'],
      ['market-price', 'Market Price', 'Aplicação web compacta para acompanhar preços de mercado e calcular moedas em uma única página. Sem conta, sem chave de API.'],
    ],
    workingOn: 'No que estou trabalhando',
    workingOnList: {
      books: [
        'Publicação gratuita do "Guia de Arquitetura de Decisão" e da coleção "Codex Existentiae" (Universum Arcanum) nas lojas e plataformas que não cobram por isso: Draft2Digital, Google Play Livros, Leanpub, Zenodo, Internet Archive, etc. Previsão: Q1 2027.',
        'Escrita e publicação, nos mesmos canais, de mais dois livros do Universum Arcanum, com títulos a definir. Previsão: Q1 2027.',
        'Escrita e publicação, também nesses canais, do "Guia do Arquiteto-Gestor", do "Guia do Arquiteto-Empreendedor" e do "Guia do Arquiteto na Era das IAs". Previsão: Q2 2027.',
      ],
      games: [
        'Publicação gratuita de jogos MonoGame no itch.io. Previsão: Q1 2027.',
        'Seleção de novos jogos, entre os mais simples do repositório project-ideas, para implementar e publicar conforme o tempo disponível. Meta: cerca de um por quadrimestre.',
      ],
      otherProjects: [
        'Implementação do projeto social-medias, para organizar minhas redes sociais. Previsão: Q1 2027.',
      ],
    },
    back: 'Voltar',
    readOtherLangs: 'Este texto em',
    sourceNote: 'Fonte, histórico e versão para IA no',
    aiVersion: 'versão para IA',
    footer: 'Conteúdo sob licença CC BY 4.0.',
    sourceCode: 'Código-fonte',
  },

  en: {
    bookmarksMedia: { articles: 'Articles', videos: 'Videos' },
    bookmarks: 'Bookmarks',
    bookmarksIntro: 'A curated collection of links, tools, references, articles, and videos worth discovering and keeping.',
    bookmarksHomeText: 'Search my curated collection of tools, repositories, articles, and videos.',
    bookmarksPlaceholder: 'Search by name, subject, or description…',
    bookmarksSearch: 'Search',
    bookmarksAllTypes: 'All types',
    bookmarksResources: 'Tools and websites',
    bookmarksAllSubjects: 'All subjects',
    bookmarksAnyLang: 'Any language',
    bookmarksPt: 'Portuguese content',
    bookmarksEn: 'English content',
    bookmarksCount: (n, total) => (n === total ? `${total} bookmarks` : `${n} of ${total} bookmarks`),
    bookmarksEmpty: 'No bookmarks found. Try other words or clear the filters.',
    bookmarksClear: 'Clear filters',
    bookmarksNote: '',
    bookmarksSource: 'Collection maintained on',
    ideas: 'Project Ideas',
    ideasIntro: 'An open library of ideas for games, businesses, services, nonprofit initiatives, and legislative proposals.',
    ideasHomeText: 'Search my open library of ideas for games, services, social initiatives, and legislative proposals.',
    ideasPlaceholder: 'Search by title or description…',
    ideasAllCategories: 'All categories',
    ideasCategories: { 'game-concepts': 'Game concepts', 'game-mechanics': 'Game mechanics', legislative: 'Legislative proposals', 'non-profit': 'Nonprofit', services: 'Services' },
    ideasAllLevels: 'All levels',
    ideasLevels: { beginner: 'Beginner', advanced: 'Advanced' },
    ideasCount: (n, total) => (n === total ? `${total} ideas` : `${n} of ${total} ideas`),
    ideasEmpty: 'No ideas found. Try other words or clear the filters.',
    ideasNote: '',
    ideasSource: 'Library maintained on',
    title: 'Solutions architect and technical leader',
    metaDescription:
      'Carlos Zanoveli: solutions architect and technical leader. Writings on architecture, artificial intelligence, management, entrepreneurship, and decisions.',
    about: 'About',
    aboutText: [
      "I'm a solutions architect and technical leader with over 15 years of experience in software development, architecture, and project management. I currently work in the financial industry, leading strategic initiatives built on microservices, cloud, and API integrations.",
      "I'm interested in how decisions are made, in systems, in companies, and in life. That's what I write about: architecture, artificial intelligence, management, entrepreneurship, and what I learn while trying to balance all of it. Many of these writings become open projects on GitHub.",
      'I founded and chaired the NGO Se Doar, which for almost five years connected people and companies with social projects, adding up to about 2,400 volunteer hours. Outside work, I enjoy games, RPGs, and music.',
    ],
    education:
      'I hold a BSc in Computer Science from Unicamp and MBAs in Project Management (USP/Esalq) and Solutions Architecture (FIAP).',
    career: 'Full career history on LinkedIn',
    books: 'Books',
    upcoming: 'In progress',
    writings: 'Writings',
    latest: 'Latest',
    allWritings: (n) => `See all ${n} writings`,
    writingsPlaceholder: 'Search by title, subtitle, or summary…',
    writingsCount: (n, total) => (n === total ? `${total} writings` : `${n} of ${total} writings`),
    writingsEmpty: 'No writings found. Try other words.',
    writingsClear: 'Clear search',
    writingsIntro:
      'Writings on technology, software architecture, artificial intelligence, management, entrepreneurship, and other subjects I find worth exploring. ',
    alsoOn: 'Also published on',
    and: 'and',
    techNewsText: 'One-line summaries of technology news, focused on cybersecurity and data breaches, always linking to the original source.',
    techNewsLink: 'See the news',
    techToolsText: 'Simple technology tools that run entirely in your browser: nothing you enter or generate is sent anywhere.',
    techToolsLink: 'See the tools',
    games: 'Games',
    otherProjects: 'Other Projects',
    projectList: [
      ['brazilian-lottery-platform', 'Brazilian Lottery Platform', 'A .NET 10 application with REST APIs and MCP for Brazilian lottery history and game generation.'],
      ['repo-stars', 'Repo Stars', 'A PowerShell module to list, filter, and export GitHub stars to CSV, Markdown, or plain URLs, including archived and inactive repositories.'],
      ["repo-sync", "Repo Sync", "A PowerShell module for managing many Git repositories at once: status overview, safe bulk pull, and files neither committed nor ignored."],
      ['skills', 'Skills', 'A collection of agent skills organized by domain and compatible with the open Agent Skills format.'],
      ['market-price', 'Market Price', 'A compact market watchlist and currency calculator in a single web page. No account, no API key.'],
    ],
    workingOn: 'What I\'m Working On',
    workingOnList: {
      books: [
        'Publishing the "Decision Architecture Handbook" and the "Codex Existentiae" collection (Universum Arcanum) for free on stores and platforms that don\'t charge authors: Draft2Digital, Google Play Books, Leanpub, Zenodo, Internet Archive, etc. Expected: Q1 2027.',
        'Writing two more Universum Arcanum books, titles to be defined, and publishing them through the same channels. Expected: Q1 2027.',
        'Writing "The Architect-Manager Handbook", "The Architect-Entrepreneur Handbook", and "The Architect in the Age of AIs", also to be published through these channels. Expected: Q2 2027.',
      ],
      games: [
        'Publishing MonoGame games for free on itch.io. Expected: Q1 2027.',
        'Selecting new games, among the simplest in the project-ideas repository, to implement and publish as time allows. Goal: around one every four months.',
      ],
      otherProjects: [
        'Implementing the social-medias project to organize my social networks. Expected: Q1 2027.',
      ],
    },
    back: 'Back',
    readOtherLangs: 'This text in',
    sourceNote: 'Source, history, and AI version on',
    aiVersion: 'AI version',
    footer: 'Content licensed under CC BY 4.0.',
    sourceCode: 'Source code',
  },

  es: {
    bookmarksMedia: { articles: 'Artículos', videos: 'Vídeos' },
    bookmarks: 'Marcadores',
    bookmarksIntro: 'Colección curada de enlaces, herramientas, referencias, artículos y vídeos que vale la pena descubrir y guardar.',
    bookmarksHomeText: 'Busca en mi colección curada de herramientas, repositorios, artículos y vídeos.',
    bookmarksPlaceholder: 'Buscar por nombre, tema o descripción…',
    bookmarksSearch: 'Buscar',
    bookmarksAllTypes: 'Todos los tipos',
    bookmarksResources: 'Herramientas y sitios',
    bookmarksAllSubjects: 'Todos los temas',
    bookmarksAnyLang: 'Cualquier idioma',
    bookmarksPt: 'Contenido en portugués',
    bookmarksEn: 'Contenido en inglés',
    bookmarksCount: (n, total) => (n === total ? `${total} marcadores` : `${n} de ${total} marcadores`),
    bookmarksEmpty: 'No se encontraron marcadores. Prueba con otras palabras o limpia los filtros.',
    bookmarksClear: 'Limpiar filtros',
    bookmarksNote: 'Las descripciones están en inglés. La búsqueda también acepta términos en portugués.',
    bookmarksSource: 'Colección mantenida en',
    ideas: 'Ideas de Proyectos',
    ideasIntro: 'Biblioteca abierta de ideas para juegos, negocios, servicios, iniciativas sin fines de lucro y propuestas legislativas.',
    ideasHomeText: 'Busca en mi biblioteca abierta de ideas para juegos, servicios, iniciativas sociales y propuestas legislativas.',
    ideasPlaceholder: 'Buscar por título o descripción…',
    ideasAllCategories: 'Todas las categorías',
    ideasCategories: { 'game-concepts': 'Conceptos de juegos', 'game-mechanics': 'Mecánicas de juego', legislative: 'Propuestas legislativas', 'non-profit': 'Sin fines de lucro', services: 'Servicios' },
    ideasAllLevels: 'Todos los niveles',
    ideasLevels: { beginner: 'Principiante', advanced: 'Avanzado' },
    ideasCount: (n, total) => (n === total ? `${total} ideas` : `${n} de ${total} ideas`),
    ideasEmpty: 'No se encontraron ideas. Prueba con otras palabras o limpia los filtros.',
    ideasNote: 'Las ideas están en inglés. La búsqueda también acepta términos en portugués.',
    ideasSource: 'Biblioteca mantenida en',
    title: 'Arquitecto de soluciones y líder técnico',
    metaDescription:
      'Carlos Zanoveli: arquitecto de soluciones y líder técnico. Escritos sobre arquitectura, inteligencia artificial, gestión, emprendimiento y decisiones.',
    about: 'Sobre mí',
    aboutText: [
      'Soy arquitecto de soluciones y líder técnico, con más de 15 años de experiencia en desarrollo de software, arquitectura y gestión de proyectos. Actualmente trabajo en el mercado financiero, liderando iniciativas estratégicas en entornos de microservicios, cloud e integraciones mediante API.',
      'Me interesa entender cómo se toman las decisiones, en los sistemas, en las empresas y en la vida. Sobre eso escribo: arquitectura, inteligencia artificial, gestión, emprendimiento y lo que aprendo intentando equilibrar todo eso. Buena parte de estos textos se convierte en proyectos abiertos en GitHub.',
      'Fundé y presidí la ONG Se Doar, que durante casi cinco años conectó a personas y empresas con proyectos sociales, sumando cerca de 2.400 horas de voluntariado. Fuera del trabajo, me gustan los videojuegos, el rol y la música.',
    ],
    education:
      'Soy licenciado en Ciencias de la Computación por la Unicamp, con MBA en Gestión de Proyectos (USP/Esalq) y en Arquitectura de Soluciones (FIAP).',
    career: 'Trayectoria completa en LinkedIn',
    books: 'Libros',
    upcoming: 'En preparación',
    writings: 'Escritos',
    latest: 'Más recientes',
    allWritings: (n) => `Ver los ${n} escritos`,
    writingsPlaceholder: 'Buscar por título, subtítulo o resumen…',
    writingsCount: (n, total) => (n === total ? `${total} escritos` : `${n} de ${total} escritos`),
    writingsEmpty: 'No se encontraron escritos. Prueba con otras palabras.',
    writingsClear: 'Limpiar búsqueda',
    writingsIntro:
      'Textos sobre tecnología, arquitectura de software, inteligencia artificial, gestión, emprendimiento y otros temas que considero dignos de explorar.',
    alsoOn: 'También publicados en',
    and: 'y en',
    techNewsText: 'Resúmenes de una línea de noticias de tecnología, centrados en ciberseguridad y filtraciones de datos, siempre con enlace a la fuente original.',
    techNewsLink: 'Ver las noticias (en inglés)',
    techToolsText: 'Herramientas tecnológicas sencillas que funcionan por completo en tu navegador: nada de lo que introduces o generas se envía a ningún sitio.',
    techToolsLink: 'Ver las herramientas',
    games: 'Juegos',
    otherProjects: 'Otros Proyectos',
    projectList: [
      ['brazilian-lottery-platform', 'Brazilian Lottery Platform', 'Aplicación .NET 10 con APIs REST y MCP para datos históricos y generación de juegos de las loterías brasileñas.'],
      ['repo-stars', 'Repo Stars', 'Módulo de PowerShell para listar, filtrar y exportar estrellas de GitHub a CSV, Markdown o URLs, incluidos repositorios archivados e inactivos.'],
      ["repo-sync", "Repo Sync", "Módulo de PowerShell para gestionar varios repositorios Git a la vez: estado, pull en lote seguro y archivos ni confirmados ni ignorados."],
      ['skills', 'Skills', 'Colección de skills para agentes de IA, organizadas por dominio y compatibles con el formato abierto Agent Skills.'],
      ['market-price', 'Market Price', 'Aplicación web compacta para seguir precios de mercado y calcular monedas en una sola página. Sin cuenta, sin clave de API.'],
    ],
    workingOn: 'En qué estoy trabajando',
    workingOnList: {
      books: [
        'Publicación gratuita de la "Guía de Arquitectura de Decisiones" y de la colección "Codex Existentiae" (Universum Arcanum) en las tiendas y plataformas que no cobran por ello: Draft2Digital, Google Play Libros, Leanpub, Zenodo, Internet Archive, etc. Previsión: Q1 2027.',
        'Escritura y publicación, en los mismos canales, de dos libros más del Universum Arcanum, con títulos por definir. Previsión: Q1 2027.',
        'Escritura y publicación, también en estos canales, de la "Guía del Arquitecto-Gestor", la "Guía del Arquitecto-Emprendedor" y la "Guía del Arquitecto en la Era de las IA". Previsión: Q2 2027.',
      ],
      games: [
        'Publicación gratuita de juegos MonoGame en itch.io. Previsión: Q1 2027.',
        'Selección de nuevos juegos, entre los más sencillos del repositorio project-ideas, para implementar y publicar según el tiempo disponible. Meta: alrededor de uno cada cuatro meses.',
      ],
      otherProjects: [
        'Implementación del proyecto social-medias para organizar mis redes sociales. Previsión: Q1 2027.',
      ],
    },
    back: 'Volver',
    readOtherLangs: 'Este texto en',
    sourceNote: 'Fuente, historial y versión para IA en',
    aiVersion: 'versión para IA',
    footer: 'Contenido bajo licencia CC BY 4.0.',
    sourceCode: 'Código fuente',
  },

  it: {
    bookmarksMedia: { articles: 'Articoli', videos: 'Video' },
    bookmarks: 'Segnalibri',
    bookmarksIntro: 'Una raccolta curata di link, strumenti, riferimenti, articoli e video che vale la pena scoprire e conservare.',
    bookmarksHomeText: 'Cerca nella mia raccolta curata di strumenti, repository, articoli e video.',
    bookmarksPlaceholder: 'Cerca per nome, argomento o descrizione…',
    bookmarksSearch: 'Cerca',
    bookmarksAllTypes: 'Tutti i tipi',
    bookmarksResources: 'Strumenti e siti',
    bookmarksAllSubjects: 'Tutti gli argomenti',
    bookmarksAnyLang: 'Qualsiasi lingua',
    bookmarksPt: 'Contenuti in portoghese',
    bookmarksEn: 'Contenuti in inglese',
    bookmarksCount: (n, total) => (n === total ? `${total} segnalibri` : `${n} di ${total} segnalibri`),
    bookmarksEmpty: 'Nessun segnalibro trovato. Prova con altre parole o azzera i filtri.',
    bookmarksClear: 'Azzera filtri',
    bookmarksNote: 'Le descrizioni sono in inglese. La ricerca accetta anche termini in portoghese.',
    bookmarksSource: 'Raccolta mantenuta su',
    ideas: 'Idee di Progetto',
    ideasIntro: 'Una biblioteca aperta di idee per giochi, aziende, servizi, iniziative non profit e proposte legislative.',
    ideasHomeText: 'Cerca nella mia biblioteca aperta di idee per giochi, servizi, iniziative sociali e proposte legislative.',
    ideasPlaceholder: 'Cerca per titolo o descrizione…',
    ideasAllCategories: 'Tutte le categorie',
    ideasCategories: { 'game-concepts': 'Concept di giochi', 'game-mechanics': 'Meccaniche di gioco', legislative: 'Proposte legislative', 'non-profit': 'Non profit', services: 'Servizi' },
    ideasAllLevels: 'Tutti i livelli',
    ideasLevels: { beginner: 'Principiante', advanced: 'Avanzato' },
    ideasCount: (n, total) => (n === total ? `${total} idee` : `${n} di ${total} idee`),
    ideasEmpty: 'Nessuna idea trovata. Prova con altre parole o azzera i filtri.',
    ideasNote: 'Le idee sono in inglese. La ricerca accetta anche termini in portoghese.',
    ideasSource: 'Biblioteca mantenuta su',
    title: 'Architetto di soluzioni e leader tecnico',
    metaDescription:
      "Carlos Zanoveli: architetto di soluzioni e leader tecnico. Scritti su architettura, intelligenza artificiale, management, imprenditorialità e decisioni.",
    about: 'Chi sono',
    aboutText: [
      "Sono un architetto di soluzioni e leader tecnico, con oltre 15 anni di esperienza in sviluppo software, architettura e gestione di progetti. Oggi lavoro nel mercato finanziario, guidando iniziative strategiche in ambienti a microservizi, cloud e integrazioni tramite API.",
      "Mi interessa capire come si prendono le decisioni, nei sistemi, nelle aziende e nella vita. È di questo che scrivo: architettura, intelligenza artificiale, management, imprenditorialità e ciò che imparo cercando di bilanciare tutto questo. Molti di questi testi diventano progetti aperti su GitHub.",
      "Ho fondato e presieduto la ONG Se Doar, che per quasi cinque anni ha messo in contatto persone e aziende con progetti sociali, per un totale di circa 2.400 ore di volontariato. Fuori dal lavoro, mi piacciono i videogiochi, i giochi di ruolo e la musica.",
    ],
    education:
      "Sono laureato in Informatica all'Unicamp, con MBA in Project Management (USP/Esalq) e in Architettura delle Soluzioni (FIAP).",
    career: 'Percorso completo su LinkedIn',
    books: 'Libri',
    upcoming: 'In preparazione',
    writings: 'Scritti',
    latest: 'I più recenti',
    allWritings: (n) => `Vedi tutti i ${n} scritti`,
    writingsPlaceholder: 'Cerca per titolo, sottotitolo o riassunto…',
    writingsCount: (n, total) => (n === total ? `${total} scritti` : `${n} di ${total} scritti`),
    writingsEmpty: 'Nessuno scritto trovato. Prova con altre parole.',
    writingsClear: 'Azzera ricerca',
    writingsIntro:
      "Testi su tecnologia, architettura software, intelligenza artificiale, management, imprenditorialità e altri temi che ritengo valga la pena esplorare.",
    alsoOn: 'Pubblicati anche su',
    and: 'e su',
    techNewsText: 'Riassunti di una riga delle notizie di tecnologia, incentrati su cybersicurezza e violazioni di dati, sempre con link alla fonte originale.',
    techNewsLink: 'Vedi le notizie (in inglese)',
    techToolsText: 'Semplici strumenti tecnologici che funzionano interamente nel tuo browser: nulla di ciò che inserisci o generi viene inviato altrove.',
    techToolsLink: 'Vedi gli strumenti',
    games: 'Giochi',
    otherProjects: 'Altri Progetti',
    projectList: [
      ['brazilian-lottery-platform', 'Brazilian Lottery Platform', 'Applicazione .NET 10 con API REST e MCP per lo storico e la generazione di giocate delle lotterie brasiliane.'],
      ['repo-stars', 'Repo Stars', 'Modulo PowerShell per elencare, filtrare ed esportare le stelle GitHub in CSV, Markdown o URL, inclusi i repository archiviati e inattivi.'],
      ["repo-sync", "Repo Sync", "Modulo PowerShell per gestire più repository Git insieme: stato, pull in blocco sicuro e file né committati né ignorati."],
      ['skills', 'Skills', 'Una raccolta di skill per agenti IA, organizzate per dominio e compatibili con il formato aperto Agent Skills.'],
      ['market-price', 'Market Price', 'Applicazione web compatta per monitorare i prezzi di mercato e calcolare valute in una singola pagina. Senza account, senza chiave API.'],
    ],
    workingOn: 'A cosa sto lavorando',
    workingOnList: {
      books: [
        'Pubblicazione gratuita della "Guida all\'Architettura delle Decisioni" e della collana "Codex Existentiae" (Universum Arcanum) negli store e sulle piattaforme che non richiedono costi di pubblicazione: Draft2Digital, Google Play Libri, Leanpub, Zenodo, Internet Archive, ecc. Previsione: Q1 2027.',
        'Scrittura e pubblicazione, sugli stessi canali, di altri due libri dell\'Universum Arcanum, con titoli da definire. Previsione: Q1 2027.',
        'Scrittura e pubblicazione, sempre su questi canali, della "Guida dell\'Architetto-Manager", della "Guida dell\'Architetto-Imprenditore" e della "Guida dell\'Architetto nell\'Era delle IA". Previsione: Q2 2027.',
      ],
      games: [
        'Pubblicazione gratuita di giochi MonoGame su itch.io. Previsione: Q1 2027.',
        'Selezione di nuovi giochi, tra i più semplici del repository project-ideas, da implementare e pubblicare in base al tempo disponibile. Obiettivo: circa uno ogni quattro mesi.',
      ],
      otherProjects: [
        'Implementazione del progetto social-medias per organizzare i miei social network. Previsione: Q1 2027.',
      ],
    },
    back: 'Indietro',
    readOtherLangs: 'Questo testo in',
    sourceNote: 'Fonte, cronologia e versione per IA su',
    aiVersion: 'versione per IA',
    footer: 'Contenuti con licenza CC BY 4.0.',
    sourceCode: 'Codice sorgente',
  },
};
