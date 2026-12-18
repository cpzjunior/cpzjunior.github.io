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

// Site próprio, publicado pelo repositório tech-tools, com os mesmos idiomas.
export const techToolsUrl = (lang) => `/tech-tools${PREFIX[lang]}/`;

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/cpzjunior',
  github: 'https://github.com/cpzjunior',
  medium: 'https://medium.com/@cpzjunior',
  substack: 'https://cpzjunior.substack.com',
  email: 'mailto:cpzjunior@gmail.com',
  writingsRepo: 'https://github.com/cpzjunior/writings',
  handbookRepo: 'https://github.com/cpzjunior/decision-architecture-handbook',
  bookmarksRepo: 'https://github.com/cpzjunior/bookmarks',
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
    title: 'Arquiteto de soluções e líder técnico',
    metaDescription:
      'Carlos Zanoveli: arquiteto de soluções e líder técnico. Escritos sobre arquitetura, inteligência artificial, gestão, empreendedorismo e decisões.',
    about: 'Sobre',
    aboutText: [
      'Sou arquiteto de soluções e líder técnico, com mais de 15 anos de experiência em desenvolvimento de software, arquitetura e gestão de projetos. Hoje trabalho com pagamentos e serviços bancários (BaaS) no mercado financeiro, conduzindo iniciativas estratégicas em ambientes de microsserviços, cloud e integrações via API.',
      'Me interessa entender como decisões são tomadas, em sistemas, em empresas e na vida. É sobre isso que escrevo: arquitetura, inteligência artificial, gestão, empreendedorismo e o que aprendo tentando equilibrar tudo isso. Boa parte desses textos vira projeto aberto no GitHub.',
      'Fundei e presidi a ONG Se Doar, que por quase cinco anos conectou pessoas e empresas a projetos sociais, somando cerca de 2.400 horas de voluntariado. Fora do trabalho, gosto de games, RPG e música.',
    ],
    education:
      'Sou formado em Ciência da Computação pela Unicamp, com MBAs em Gestão de Projetos (USP/Esalq) e Arquitetura de Soluções (FIAP).',
    career: 'Trajetória completa no LinkedIn',
    handbook: 'Guia de Arquitetura de Decisão',
    books: 'Livros',
    handbookTitle: 'Guia de Arquitetura de Decisão',
    handbookSubtitle: 'Uma abordagem prática para estruturar, compreender, registrar e evoluir decisões.',
    handbookText:
      'Arquitetura de software, projetos, startups, organizações e decisões pessoais lidam com os mesmos elementos: contexto, objetivos, restrições, alternativas, incertezas e consequências. O guia propõe uma linguagem comum para reconhecer essa estrutura antes de escolher o método.',
    readOnGithub: 'Ler no GitHub',
    writings: 'Escritos',
    latest: 'Mais recentes',
    allWritings: (n) => `Ver todos os ${n} escritos`,
    writingsIntro:
      'Textos sobre tecnologia, arquitetura de software, inteligência artificial, gestão, empreendedorismo e outros assuntos que considero valer a exploração.',
    alsoOn: 'Também publicados no',
    and: 'e no',
    techToolsText: 'Ferramentas simples de tecnologia que rodam inteiramente no seu navegador: nada do que você digita ou gera é enviado para outro lugar.',
    techToolsLink: 'Ver as ferramentas',
    projects: 'Projetos',
    projectList: [
      ["air-hockey-pro", "Air Hockey Pro", "Jogo arcade de hóquei no ar feito com MonoGame (C#/.NET), com carreira, mesas especiais, boosts e partidas rápidas."],
      ['brazilian-lottery-platform', 'Brazilian Lottery Platform', 'Aplicação .NET 10 com APIs REST e MCP para dados históricos e geração de jogos das loterias brasileiras.'],
      ['bookmarks', 'Bookmarks', 'Coleção curada de links, ferramentas e referências que merecem ser descobertos e guardados.'],
      ['crappy-bird', 'Crappy Bird: Poop Bombing', 'Jogo arcade didático de voo infinito feito com MonoGame (C#/.NET), onde um pombo urbano voa, lança bombas e coleciona itens cosméticos.'],
      ["decision-architecture-handbook", "Decision Architecture Handbook", "Guia prático para estruturar, compreender, registrar e evoluir decisões, com edições em PDF e EPUB e uma skill para IA."],
      ['market-price', 'Market Price', 'Módulo PowerShell para consultar cotações do mercado pelo terminal: moedas, criptomoedas, ações e índices como o Ibovespa, sem cadastro.'],
      ["paddle-grand-master", "Paddle Grand Master", "Jogo arcade inspirado no Pong, feito com MonoGame (C#/.NET), com campeonato, rivais com estilos próprios e código documentado como série didática."],
      ['project-ideas', 'Project Ideas', 'Biblioteca aberta de ideias para jogos, negócios, serviços, iniciativas sem fins lucrativos e propostas legislativas.'],
      ["repo-sync", "Repo Sync", "Módulo PowerShell para gerenciar vários repositórios Git de uma vez: status, pull em lote seguro e arquivos não commitados nem ignorados."],
      ['skills', 'Skills', 'Coleção de skills para agentes de IA, organizadas por domínio e compatíveis com o formato aberto Agent Skills.'],
      ['tech-tools', 'Tech Tools', 'Ferramentas simples de tecnologia que rodam inteiramente no navegador, sem rastreamento e fáceis de adicionar a outros sites.'],
      ['universum-arcanum', 'Universum Arcanum', 'Universo de fantasia sombria revelado por documentos escritos pelos próprios habitantes.'],
      ["writings", "Writings", "Os escritos deste site, com o original em português, traduções e versões comprimidas para IA."],
    ],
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
    title: 'Solutions architect and technical leader',
    metaDescription:
      'Carlos Zanoveli: solutions architect and technical leader. Writings on architecture, artificial intelligence, management, entrepreneurship, and decisions.',
    about: 'About',
    aboutText: [
      "I'm a solutions architect and technical leader with over 15 years of experience in software development, architecture, and project management. I currently work with payments and Banking as a Service (BaaS) in the financial industry, leading strategic initiatives built on microservices, cloud, and API integrations.",
      "I'm interested in how decisions are made, in systems, in companies, and in life. That's what I write about: architecture, artificial intelligence, management, entrepreneurship, and what I learn while trying to balance all of it. Many of these writings become open projects on GitHub.",
      'I founded and chaired the NGO Se Doar, which for almost five years connected people and companies with social projects, adding up to about 2,400 volunteer hours. Outside work, I enjoy games, RPGs, and music.',
    ],
    education:
      'I hold a BSc in Computer Science from Unicamp and MBAs in Project Management (USP/Esalq) and Solutions Architecture (FIAP).',
    career: 'Full career history on LinkedIn',
    handbook: 'Decision Architecture Handbook',
    books: 'Books',
    handbookTitle: 'Decision Architecture Handbook',
    handbookSubtitle: 'A practical approach to structuring, understanding, documenting, and evolving decisions.',
    handbookText:
      'Software architecture, projects, startups, organizations, and personal choices all deal with the same elements: context, objectives, constraints, alternatives, uncertainty, and consequences. The handbook offers a common language to recognize that structure before choosing a method.',
    readOnGithub: 'Read on GitHub',
    writings: 'Writings',
    latest: 'Latest',
    allWritings: (n) => `See all ${n} writings`,
    writingsIntro:
      'Writings on technology, software architecture, artificial intelligence, management, entrepreneurship, and other subjects I find worth exploring.',
    alsoOn: 'Also published on',
    and: 'and',
    techToolsText: 'Simple technology tools that run entirely in your browser: nothing you enter or generate is sent anywhere.',
    techToolsLink: 'See the tools',
    projects: 'Projects',
    projectList: [
      ["air-hockey-pro", "Air Hockey Pro", "An air hockey arcade game built with MonoGame (C#/.NET), featuring a career mode, special tables, boost shots, and quick matches."],
      ['brazilian-lottery-platform', 'Brazilian Lottery Platform', 'A .NET 10 application with REST APIs and MCP for Brazilian lottery history and game generation.'],
      ['bookmarks', 'Bookmarks', 'A curated collection of links, tools, and references worth discovering and keeping.'],
      ['crappy-bird', 'Crappy Bird: Poop Bombing', 'A didactic endless-flight arcade game built with MonoGame (C#/.NET), where a city pigeon flies, drops bombs, and collects cosmetics.'],
      ["decision-architecture-handbook", "Decision Architecture Handbook", "A practical guide to structuring, understanding, documenting, and evolving decisions, with PDF and EPUB editions and an AI skill."],
      ['market-price', 'Market Price', 'A PowerShell module for quick market quotes from the terminal: currencies, crypto, stocks, and indexes such as Ibovespa, with no sign-up required.'],
      ["paddle-grand-master", "Paddle Grand Master", "A Pong-inspired arcade game built with MonoGame (C#/.NET), with a championship, rivals with their own styles, and code documented as a teaching series."],
      ['project-ideas', 'Project Ideas', 'An open library of ideas for games, businesses, services, nonprofit initiatives, and legislative proposals.'],
      ["repo-sync", "Repo Sync", "A PowerShell module for managing many Git repositories at once: status overview, safe bulk pull, and files neither committed nor ignored."],
      ['skills', 'Skills', 'A collection of agent skills organized by domain and compatible with the open Agent Skills format.'],
      ['tech-tools', 'Tech Tools', 'Simple technology tools that run entirely in the browser, with no tracking, and are easy to add to other sites.'],
      ['universum-arcanum', 'Universum Arcanum', 'A dark fantasy universe revealed through documents written by its own inhabitants.'],
      ["writings", "Writings", "The writings on this site, with the Portuguese originals, translations, and compressed versions for AI."],
    ],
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
    title: 'Arquitecto de soluciones y líder técnico',
    metaDescription:
      'Carlos Zanoveli: arquitecto de soluciones y líder técnico. Escritos sobre arquitectura, inteligencia artificial, gestión, emprendimiento y decisiones.',
    about: 'Sobre mí',
    aboutText: [
      'Soy arquitecto de soluciones y líder técnico, con más de 15 años de experiencia en desarrollo de software, arquitectura y gestión de proyectos. Actualmente trabajo con pagos y servicios bancarios (BaaS) en el mercado financiero, liderando iniciativas estratégicas en entornos de microservicios, cloud e integraciones mediante API.',
      'Me interesa entender cómo se toman las decisiones, en los sistemas, en las empresas y en la vida. Sobre eso escribo: arquitectura, inteligencia artificial, gestión, emprendimiento y lo que aprendo intentando equilibrar todo eso. Buena parte de estos textos se convierte en proyectos abiertos en GitHub.',
      'Fundé y presidí la ONG Se Doar, que durante casi cinco años conectó a personas y empresas con proyectos sociales, sumando cerca de 2.400 horas de voluntariado. Fuera del trabajo, me gustan los videojuegos, el rol y la música.',
    ],
    education:
      'Soy licenciado en Ciencias de la Computación por la Unicamp, con MBA en Gestión de Proyectos (USP/Esalq) y en Arquitectura de Soluciones (FIAP).',
    career: 'Trayectoria completa en LinkedIn',
    handbook: 'Guía de Arquitectura de Decisiones',
    books: 'Libros',
    handbookTitle: 'Guía de Arquitectura de Decisiones',
    handbookSubtitle: 'Un enfoque práctico para estructurar, comprender, registrar y evolucionar decisiones.',
    handbookText:
      'La arquitectura de software, los proyectos, las startups, las organizaciones y las decisiones personales comparten los mismos elementos: contexto, objetivos, restricciones, alternativas, incertidumbres y consecuencias. La guía propone un lenguaje común para reconocer esa estructura antes de elegir el método.',
    readOnGithub: 'Leer en GitHub',
    writings: 'Escritos',
    latest: 'Más recientes',
    allWritings: (n) => `Ver los ${n} escritos`,
    writingsIntro:
      'Textos sobre tecnología, arquitectura de software, inteligencia artificial, gestión, emprendimiento y otros temas que considero dignos de explorar.',
    alsoOn: 'También publicados en',
    and: 'y en',
    techToolsText: 'Herramientas tecnológicas sencillas que funcionan por completo en tu navegador: nada de lo que introduces o generas se envía a ningún sitio.',
    techToolsLink: 'Ver las herramientas',
    projects: 'Proyectos',
    projectList: [
      ["air-hockey-pro", "Air Hockey Pro", "Juego arcade de hockey de aire hecho con MonoGame (C#/.NET), con modo carrera, mesas especiales, tiros potenciados y partidas rápidas."],
      ['brazilian-lottery-platform', 'Brazilian Lottery Platform', 'Aplicación .NET 10 con APIs REST y MCP para datos históricos y generación de juegos de las loterías brasileñas.'],
      ['bookmarks', 'Bookmarks', 'Colección curada de enlaces, herramientas y referencias que vale la pena descubrir y guardar.'],
      ['crappy-bird', 'Crappy Bird: Poop Bombing', 'Juego arcade didáctico de vuelo infinito hecho con MonoGame (C#/.NET), donde una paloma urbana vuela, lanza bombas y colecciona cosméticos.'],
      ["decision-architecture-handbook", "Decision Architecture Handbook", "Guía práctica para estructurar, comprender, registrar y evolucionar decisiones, con ediciones en PDF y EPUB y una skill para IA."],
      ['market-price', 'Market Price', 'Módulo de PowerShell para consultar cotizaciones del mercado desde la terminal: divisas, criptomonedas, acciones e índices como el Ibovespa, sin necesidad de registrarse.'],
      ["paddle-grand-master", "Paddle Grand Master", "Juego arcade inspirado en Pong, hecho con MonoGame (C#/.NET), con campeonato, rivales con estilo propio y código documentado como serie didáctica."],
      ['project-ideas', 'Project Ideas', 'Biblioteca abierta de ideas para juegos, negocios, servicios, iniciativas sin fines de lucro y propuestas legislativas.'],
      ["repo-sync", "Repo Sync", "Módulo de PowerShell para gestionar varios repositorios Git a la vez: estado, pull en lote seguro y archivos ni confirmados ni ignorados."],
      ['skills', 'Skills', 'Colección de skills para agentes de IA, organizadas por dominio y compatibles con el formato abierto Agent Skills.'],
      ['tech-tools', 'Tech Tools', 'Herramientas tecnológicas sencillas que funcionan por completo en el navegador, sin rastreo y fáciles de añadir a otros sitios.'],
      ['universum-arcanum', 'Universum Arcanum', 'Universo de fantasía oscura revelado a través de documentos escritos por sus propios habitantes.'],
      ["writings", "Writings", "Los escritos de este sitio, con el original en portugués, traducciones y versiones comprimidas para IA."],
    ],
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
    title: 'Architetto di soluzioni e leader tecnico',
    metaDescription:
      "Carlos Zanoveli: architetto di soluzioni e leader tecnico. Scritti su architettura, intelligenza artificiale, management, imprenditorialità e decisioni.",
    about: 'Chi sono',
    aboutText: [
      "Sono un architetto di soluzioni e leader tecnico, con oltre 15 anni di esperienza in sviluppo software, architettura e gestione di progetti. Oggi lavoro con pagamenti e servizi bancari (BaaS) nel mercato finanziario, guidando iniziative strategiche in ambienti a microservizi, cloud e integrazioni tramite API.",
      "Mi interessa capire come si prendono le decisioni, nei sistemi, nelle aziende e nella vita. È di questo che scrivo: architettura, intelligenza artificiale, management, imprenditorialità e ciò che imparo cercando di bilanciare tutto questo. Molti di questi testi diventano progetti aperti su GitHub.",
      "Ho fondato e presieduto la ONG Se Doar, che per quasi cinque anni ha messo in contatto persone e aziende con progetti sociali, per un totale di circa 2.400 ore di volontariato. Fuori dal lavoro, mi piacciono i videogiochi, i giochi di ruolo e la musica.",
    ],
    education:
      "Sono laureato in Informatica all'Unicamp, con MBA in Project Management (USP/Esalq) e in Architettura delle Soluzioni (FIAP).",
    career: 'Percorso completo su LinkedIn',
    handbook: "Guida all'Architettura delle Decisioni",
    books: 'Libri',
    handbookTitle: "Guida all'Architettura delle Decisioni",
    handbookSubtitle: 'Un approccio pratico per strutturare, comprendere, documentare ed evolvere le decisioni.',
    handbookText:
      "Architettura software, progetti, startup, organizzazioni e scelte personali condividono gli stessi elementi: contesto, obiettivi, vincoli, alternative, incertezze e conseguenze. La guida propone un linguaggio comune per riconoscere questa struttura prima di scegliere il metodo.",
    readOnGithub: 'Leggi su GitHub',
    writings: 'Scritti',
    latest: 'I più recenti',
    allWritings: (n) => `Vedi tutti i ${n} scritti`,
    writingsIntro:
      "Testi su tecnologia, architettura software, intelligenza artificiale, management, imprenditorialità e altri temi che ritengo valga la pena esplorare.",
    alsoOn: 'Pubblicati anche su',
    and: 'e su',
    techToolsText: 'Semplici strumenti tecnologici che funzionano interamente nel tuo browser: nulla di ciò che inserisci o generi viene inviato altrove.',
    techToolsLink: 'Vedi gli strumenti',
    projects: 'Progetti',
    projectList: [
      ["air-hockey-pro", "Air Hockey Pro", "Gioco arcade di air hockey realizzato con MonoGame (C#/.NET), con carriera, tavoli speciali, colpi potenziati e partite rapide."],
      ['brazilian-lottery-platform', 'Brazilian Lottery Platform', 'Applicazione .NET 10 con API REST e MCP per lo storico e la generazione di giocate delle lotterie brasiliane.'],
      ['bookmarks', 'Bookmarks', 'Una raccolta curata di link, strumenti e riferimenti che vale la pena scoprire e conservare.'],
      ['crappy-bird', 'Crappy Bird: Poop Bombing', 'Gioco arcade didattico di volo infinito realizzato con MonoGame (C#/.NET), dove un piccione urbano vola, lancia bombe e colleziona cosmetici.'],
      ["decision-architecture-handbook", "Decision Architecture Handbook", "Una guida pratica per strutturare, comprendere, documentare ed evolvere le decisioni, con edizioni PDF ed EPUB e una skill per l'IA."],
      ['market-price', 'Market Price', 'Modulo PowerShell per consultare le quotazioni di mercato dal terminale: valute, criptovalute, azioni e indici come Ibovespa, senza registrazione.'],
      ["paddle-grand-master", "Paddle Grand Master", "Gioco arcade ispirato a Pong, realizzato con MonoGame (C#/.NET), con campionato, rivali dallo stile proprio e codice documentato come serie didattica."],
      ['project-ideas', 'Project Ideas', 'Una biblioteca aperta di idee per giochi, aziende, servizi, iniziative non profit e proposte legislative.'],
      ["repo-sync", "Repo Sync", "Modulo PowerShell per gestire più repository Git insieme: stato, pull in blocco sicuro e file né committati né ignorati."],
      ['skills', 'Skills', 'Una raccolta di skill per agenti IA, organizzate per dominio e compatibili con il formato aperto Agent Skills.'],
      ['tech-tools', 'Tech Tools', 'Semplici strumenti tecnologici che funzionano interamente nel browser, senza tracciamento e facili da aggiungere ad altri siti.'],
      ['universum-arcanum', 'Universum Arcanum', 'Un universo dark fantasy rivelato attraverso documenti scritti dai suoi stessi abitanti.'],
      ["writings", "Writings", "Gli scritti di questo sito, con gli originali in portoghese, le traduzioni e le versioni compresse per l'IA."],
    ],
    back: 'Indietro',
    readOtherLangs: 'Questo testo in',
    sourceNote: 'Fonte, cronologia e versione per IA su',
    aiVersion: 'versione per IA',
    footer: 'Contenuti con licenza CC BY 4.0.',
    sourceCode: 'Codice sorgente',
  },
};
