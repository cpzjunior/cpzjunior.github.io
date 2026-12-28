// Jogos da seção Games, em ordem alfabética de título.
// A imagem fica em public/games/<slug>.png, com 630 x 500 px (a cover do jogo).
// Para um jogo novo: adicione uma entrada aqui e a imagem em public/games/.
import { LINKS } from '../i18n.js';

const GAMES = [
  {
    slug: 'air-hockey-pro',
    title: "Air Hockey Pro: The Path to Glory",
    summary: {
      'pt-BR': "Jogo arcade de hóquei no ar feito com MonoGame (C#/.NET), com carreira, mesas especiais, boosts e partidas rápidas.",
      en: "An air hockey arcade game built with MonoGame (C#/.NET), featuring a career mode, special tables, boost shots, and quick matches.",
      es: "Juego arcade de hockey de aire hecho con MonoGame (C#/.NET), con modo carrera, mesas especiales, tiros potenciados y partidas rápidas.",
      it: "Gioco arcade di air hockey realizzato con MonoGame (C#/.NET), con carriera, tavoli speciali, colpi potenziati e partite rapide.",
    },
  },
  {
    slug: 'crappy-bird',
    title: "Crappy Bird: Poop Bombing",
    summary: {
      'pt-BR': "Jogo arcade didático de voo infinito feito com MonoGame (C#/.NET), onde um pombo urbano voa, lança bombas e coleciona itens cosméticos.",
      en: "A didactic endless-flight arcade game built with MonoGame (C#/.NET), where a city pigeon flies, drops bombs, and collects cosmetics.",
      es: "Juego arcade didáctico de vuelo infinito hecho con MonoGame (C#/.NET), donde una paloma urbana vuela, lanza bombas y colecciona cosméticos.",
      it: "Gioco arcade didattico di volo infinito realizzato con MonoGame (C#/.NET), dove un piccione urbano vola, lancia bombe e colleziona cosmetici.",
    },
  },
  {
    slug: 'dice-conquest',
    title: "Dice Conquest: The High Roller’s War",
    summary: {
      'pt-BR': "Jogo de estratégia e conquista por turnos feito com MonoGame (C#/.NET), onde você expande territórios, comanda exércitos baseados em dados e enfrenta forças rivais em terrenos variados.",
      en: "A turn-based strategy and conquest game built with MonoGame (C#/.NET), where you expand territories, command dice-based armies, and battle opposing forces across varied terrain.",
      es: "Juego de estrategia y conquista por turnos hecho con MonoGame (C#/.NET), donde expandes territorios, comandas ejércitos basados en dados y luchas contra fuerzas rivales en terrenos variados.",
      it: "Gioco di strategia e conquista a turni realizzato con MonoGame (C#/.NET), dove espandi territori, comandi eserciti basati sui dadi e affronti forze rivali su terreni diversi.",
    },
  },
  {
    slug: 'elemental-bombs',
    title: "Elemental Bombs: Chain Reactions",
    summary: {
      'pt-BR': "Jogo de ação e quebra-cabeça feito com MonoGame (C#/.NET), onde você usa bombas elementais para alterar ambientes destrutíveis, provocar reações em cadeia e derrotar inimigos.",
      en: "An action and puzzle game built with MonoGame (C#/.NET), where you use elemental bombs to manipulate destructible environments, trigger chain reactions, and defeat enemies.",
      es: "Juego de acción y puzles hecho con MonoGame (C#/.NET), donde usas bombas elementales para modificar entornos destructibles, provocar reacciones en cadena y derrotar enemigos.",
      it: "Gioco d'azione e rompicapo realizzato con MonoGame (C#/.NET), dove usi bombe elementali per modificare ambienti distruttibili, provocare reazioni a catena e sconfiggere i nemici.",
    },
  },
  {
    slug: 'extreme-ironing-championship',
    title: "Extreme Ironing Championship: Flat Out Peril",
    summary: {
      'pt-BR': "Jogo de esporte e aventura feito com MonoGame (C#/.NET), onde você compete em desafios extremos de passar roupa em ambientes perigosos, combinando atividades físicas, precisão e apresentações criativas.",
      en: "A sports and adventure game built with MonoGame (C#/.NET), where you compete in extreme ironing challenges across dangerous environments, combining physical activities with precision ironing and creative performances.",
      es: "Juego de deportes y aventura hecho con MonoGame (C#/.NET), donde compites en desafíos extremos de planchado en ambientes peligrosos, combinando actividades físicas, precisión y actuaciones creativas.",
      it: "Gioco sportivo e d'avventura realizzato con MonoGame (C#/.NET), dove gareggi in sfide estreme di stiratura in ambienti pericolosi, combinando attività fisiche, precisione e performance creative.",
    },
  },
  {
    slug: 'galactic-border-control',
    title: "Galactic Border Control: Human Quarantine",
    summary: {
      'pt-BR': "Jogo satírico de gestão espacial feito com MonoGame (C#/.NET), onde você aplica a quarentena intergaláctica da Terra, inspeciona cargas suspeitas, confisca tecnologia alienígena e monitora atividades humanas.",
      en: "A satirical sci-fi management game built with MonoGame (C#/.NET), where you enforce Earth's intergalactic quarantine, inspect suspicious cargo, confiscate alien technology, and monitor human activities.",
      es: "Juego satírico de gestión de ciencia ficción hecho con MonoGame (C#/.NET), donde haces cumplir la cuarentena intergaláctica de la Tierra, inspeccionas cargas sospechosas, confiscas tecnología alienígena y vigilas actividades humanas.",
      it: "Gioco satirico di gestione fantascientifica realizzato con MonoGame (C#/.NET), dove fai rispettare la quarantena intergalattica della Terra, controlli merci sospette, sequestri tecnologia aliena e sorvegli le attività umane.",
    },
  },
  {
    slug: 'infinite-backrooms-manager',
    title: "Infinite Backrooms Manager: Entity-Proof Audit",
    summary: {
      'pt-BR': "Jogo didático de minijogos absurdos no Backrooms feito com MonoGame (C#/.NET), onde você protege uma caneca viva, foge da escuridão e enfrenta criaturas e tarefas bizarras durante o expediente.",
      en: "A didactic game of absurd minigames set in the Backrooms, built with MonoGame (C#/.NET), where you protect a living mug, outrun the dark, and face bizarre creatures and tasks during your shift.",
      es: "Juego didáctico de minijuegos absurdos en los Backrooms hecho con MonoGame (C#/.NET), donde proteges una taza viviente, huyes de la oscuridad y enfrentas criaturas y tareas bizarras durante tu turno.",
      it: "Gioco didattico di minigiochi assurdi nei Backrooms realizzato con MonoGame (C#/.NET), dove proteggi una tazza vivente, fuggi dall'oscurità e affronti creature e compiti bizzarri durante il turno.",
    },
  },
  {
    slug: 'minezone-pathfinder',
    title: "Minezone Pathfinder: Creating the Safe Route",
    summary: {
      'pt-BR': "Jogo didático de lógica e estratégia inspirado em Campo Minado, feito com MonoGame (C#/.NET), onde você usa números e um scanner limitado para traçar uma rota segura.",
      en: "A didactic logic and strategy game inspired by Minesweeper, built with MonoGame (C#/.NET), where you use numbers and a limited scanner to plot a safe route.",
      es: "Juego didáctico de lógica y estrategia inspirado en Buscaminas, hecho con MonoGame (C#/.NET), donde usas números y un escáner limitado para trazar una ruta segura.",
      it: "Gioco didattico di logica e strategia ispirato a Campo minato, realizzato con MonoGame (C#/.NET), dove usi i numeri e uno scanner limitato per tracciare un percorso sicuro.",
    },
  },
  {
    slug: 'paddle-grand-master',
    title: "Paddle Grand Master: The World Circuit",
    summary: {
      'pt-BR': "Jogo arcade inspirado no Pong, feito com MonoGame (C#/.NET), com campeonato, rivais com estilos próprios e código documentado como série didática.",
      en: "A Pong-inspired arcade game built with MonoGame (C#/.NET), with a championship, rivals with their own styles, and code documented as a teaching series.",
      es: "Juego arcade inspirado en Pong, hecho con MonoGame (C#/.NET), con campeonato, rivales con estilo propio y código documentado como serie didáctica.",
      it: "Gioco arcade ispirato a Pong, realizzato con MonoGame (C#/.NET), con campionato, rivali dallo stile proprio e codice documentato come serie didattica.",
    },
  },
  {
    slug: 'parasite-shooter',
    title: "Parasite Shooter: Microscopic Menace",
    summary: {
      'pt-BR': "Jogo didático de tiro top-down feito com MonoGame (C#/.NET), onde você controla um parasita, infecta células e enfrenta o sistema imunológico de um hospedeiro.",
      en: "A didactic top-down shooter built with MonoGame (C#/.NET), where you play as a parasite, infect cells, and face a host's immune system.",
      es: "Juego didáctico de disparos desde arriba hecho con MonoGame (C#/.NET), donde controlas a un parásito, infectas células y te enfrentas al sistema inmunitario de un huésped.",
      it: "Gioco sparatutto dall'alto didattico realizzato con MonoGame (C#/.NET), dove controlli un parassita, infetti le cellule e affronti il sistema immunitario dell'ospite.",
    },
  },
  {
    slug: 'seiji-man',
    title: "Seiji-Man: Public Money Dash",
    summary: {
      'pt-BR': "Jogo arcade didático de labirinto feito com MonoGame (C#/.NET), uma sátira política em que um político corrupto recolhe impostos, apaga provas e foge dos investigadores.",
      en: "A didactic maze arcade game built with MonoGame (C#/.NET), a political satire where a corrupt politician collects taxes, destroys evidence, and runs from investigators.",
      es: "Juego arcade didáctico de laberinto hecho con MonoGame (C#/.NET), una sátira política donde un político corrupto recauda impuestos, destruye pruebas y huye de los investigadores.",
      it: "Gioco arcade didattico di labirinto realizzato con MonoGame (C#/.NET), una satira politica dove un politico corrotto raccoglie tasse, distrugge prove e fugge dagli investigatori.",
    },
  },
  {
    slug: 'shared-stack-duel',
    title: "Shared Stack Duel: One Board, Two Rivals",
    summary: {
      'pt-BR': "Jogo competitivo de quebra-cabeça com blocos feito com MonoGame (C#/.NET), onde dois jogadores compartilham um tabuleiro, alternam peças em queda e manipulam o campo para superar o adversário.",
      en: "A competitive block-stacking puzzle game built with MonoGame (C#/.NET), where two players share a single board, take turns placing falling pieces, and manipulate the playing field to outlast their opponent.",
      es: "Juego competitivo de puzles de apilamiento hecho con MonoGame (C#/.NET), donde dos jugadores comparten un tablero, colocan piezas que caen por turnos y manipulan el campo para superar al rival.",
      it: "Gioco competitivo di rompicapo con blocchi realizzato con MonoGame (C#/.NET), dove due giocatori condividono una tavola, posizionano a turno pezzi in caduta e modificano il campo per resistere più a lungo dell'avversario.",
    },
  },
  {
    slug: 'slinky-escape',
    title: "Slinky Escape: No Cage Can Hold My Hunger",
    summary: {
      'pt-BR': "Jogo arcade didático de cobra feito com MonoGame (C#/.NET), onde uma cobra gulosa foge do terrário e come tudo pela casa, com modo história e partidas rápidas.",
      en: "A didactic snake arcade game built with MonoGame (C#/.NET), where a greedy snake escapes its terrarium and eats its way through the house, with a story mode and quick matches.",
      es: "Juego arcade didáctico de serpiente hecho con MonoGame (C#/.NET), donde una serpiente glotona escapa de su terrario y come todo por la casa, con modo historia y partidas rápidas.",
      it: "Gioco arcade didattico di serpente realizzato con MonoGame (C#/.NET), dove un serpente goloso fugge dal suo terrario e mangia di tutto per la casa, con modalità storia e partite rapide.",
    },
  },
  {
    slug: 'the-counterspy',
    title: "The Counterspy: Infiltrate, Disguise, Discover",
    summary: {
      'pt-BR': "Jogo de infiltração e espionagem feito com MonoGame (C#/.NET), onde você invade edifícios corporativos, se disfarça de funcionário, investiga atividades suspeitas e identifica agentes infiltrados sem ser descoberto.",
      en: "A stealth and espionage game built with MonoGame (C#/.NET), where you infiltrate corporate buildings, disguise yourself as an employee, investigate suspicious activities, and identify undercover agents without getting caught.",
      es: "Juego de sigilo y espionaje hecho con MonoGame (C#/.NET), donde te infiltras en edificios corporativos, te disfrazas de empleado, investigas actividades sospechosas e identificas agentes encubiertos sin ser descubierto.",
      it: "Gioco di furtività e spionaggio realizzato con MonoGame (C#/.NET), dove ti infiltri in edifici aziendali, ti travesti da dipendente, indaghi attività sospette e identifichi agenti segreti senza farti scoprire.",
    },
  },
  {
    slug: 'to-the-moon-and-beyond',
    title: "To the Moon and Beyond: One Leap For My Cheese",
    summary: {
      'pt-BR': "Jogo casual de plataforma vertical feito com MonoGame (C#/.NET), onde você usa um pogo e física de baixa gravidade para saltar entre meteoritos, dominar impulsos especiais e perseguir seu queijo perdido no espaço.",
      en: "A casual vertical platformer built with MonoGame (C#/.NET), where you use a pogo stick and low-gravity physics to jump across meteorites, master special bounces, and chase your lost cheese into space.",
      es: "Juego casual de plataformas verticales hecho con MonoGame (C#/.NET), donde usas un pogo y física de baja gravedad para saltar entre meteoritos, dominar rebotes especiales y perseguir tu queso perdido en el espacio.",
      it: "Gioco casual di piattaforme verticali realizzato con MonoGame (C#/.NET), dove usi un pogo e la fisica di bassa gravità per saltare tra meteoriti, padroneggiare rimbalzi speciali e inseguire il tuo formaggio perduto nello spazio.",
    },
  },
  {
    slug: 'trebucket-siege',
    title: "Trebucket Siege: Ballistic Warfare in Motion",
    summary: {
      'pt-BR': "Jogo de ação e estratégia feito com MonoGame (C#/.NET), onde você comanda trabucos móveis, calcula trajetórias balísticas, destrói fortificações inimigas e defende suas máquinas de cerco contra ameaças.",
      en: "An action and strategy game built with MonoGame (C#/.NET), where you command mobile trebuchets, calculate ballistic trajectories, destroy enemy fortifications, and defend your siege engines against active threats.",
      es: "Juego de acción y estrategia hecho con MonoGame (C#/.NET), donde comandas trebuchets móviles, calculas trayectorias balísticas, destruyes fortificaciones enemigas y defiendes tus máquinas de asedio contra amenazas activas.",
      it: "Gioco d'azione e strategia realizzato con MonoGame (C#/.NET), dove comandi trabucchi mobili, calcoli traiettorie balistiche, distruggi fortificazioni nemiche e difendi le tue macchine d'assedio dalle minacce.",
    },
  },
  {
    slug: 'varzea-soccer',
    title: "Varzea Soccer: Inglourious Ballers",
    summary: {
      'pt-BR': "Jogo de futebol arcade pastelão feito com MonoGame (C#/.NET), onde você leva um time de bairro do churrasco de domingo ao título mundial em campo de terra, com uma vaca no meio e nenhum juiz à vista.",
      en: "A slapstick arcade football game built with MonoGame (C#/.NET), where you take a neighborhood team from the Sunday barbecue to the world title on a dirt pitch, with a cow in the middle and no referee in sight.",
      es: "Juego de fútbol arcade lleno de payasadas hecho con MonoGame (C#/.NET), donde llevas a un equipo de barrio del asado del domingo al título mundial en una cancha de tierra, con una vaca en el medio y ningún árbitro a la vista.",
      it: "Gioco di calcio arcade pieno di gag realizzato con MonoGame (C#/.NET), dove porti una squadra di quartiere dalla grigliata della domenica al titolo mondiale su un campo di terra, con una mucca in mezzo e nessun arbitro in vista.",
    },
  },
];

export function getGames(lang) {
  return GAMES.map((g) => ({
    slug: g.slug,
    title: g.title,
    summary: g.summary[lang],
    image: `/games/${g.slug}.png`,
    repo: `${LINKS.github}/${g.slug}`,
    // A página no itch.io tem o mesmo nome do repositório.
    play: `${LINKS.itch}${g.slug}`,
  })).sort((a, b) => a.title.localeCompare(b.title));
}
