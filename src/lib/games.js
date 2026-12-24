// Jogos da seção Games, em ordem alfabética de título.
// A imagem fica em public/games/<slug>.jpg, com 640 x 360 px (um screenshot de gameplay).
// Para um jogo novo: adicione uma entrada aqui e a imagem em public/games/.
import { LINKS } from '../i18n.js';

const GAMES = [
  {
    slug: 'air-hockey-pro',
    title: "Air Hockey Pro",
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
    slug: 'minezone-pathfinder',
    title: "Minezone Pathfinder",
    summary: {
      'pt-BR': "Jogo didático de lógica e estratégia inspirado em Campo Minado, feito com MonoGame (C#/.NET), onde você usa números e um scanner limitado para traçar uma rota segura.",
      en: "A didactic logic and strategy game inspired by Minesweeper, built with MonoGame (C#/.NET), where you use numbers and a limited scanner to plot a safe route.",
      es: "Juego didáctico de lógica y estrategia inspirado en Buscaminas, hecho con MonoGame (C#/.NET), donde usas números y un escáner limitado para trazar una ruta segura.",
      it: "Gioco didattico di logica e strategia ispirato a Campo minato, realizzato con MonoGame (C#/.NET), dove usi i numeri e uno scanner limitato per tracciare un percorso sicuro.",
    },
  },
  {
    slug: 'paddle-grand-master',
    title: "Paddle Grand Master",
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
    title: "Seiji-Man",
    summary: {
      'pt-BR': "Jogo arcade didático de labirinto feito com MonoGame (C#/.NET), uma sátira política em que um político corrupto recolhe impostos, apaga provas e foge dos investigadores.",
      en: "A didactic maze arcade game built with MonoGame (C#/.NET), a political satire where a corrupt politician collects taxes, destroys evidence, and runs from investigators.",
      es: "Juego arcade didáctico de laberinto hecho con MonoGame (C#/.NET), una sátira política donde un político corrupto recauda impuestos, destruye pruebas y huye de los investigadores.",
      it: "Gioco arcade didattico di labirinto realizzato con MonoGame (C#/.NET), una satira politica dove un politico corrotto raccoglie tasse, distrugge prove e fugge dagli investigatori.",
    },
  },
  {
    slug: 'slinky-escape',
    title: "Slinky Escape",
    summary: {
      'pt-BR': "Jogo arcade didático de cobra feito com MonoGame (C#/.NET), onde uma cobra gulosa foge do terrário e come tudo pela casa, com modo história e partidas rápidas.",
      en: "A didactic snake arcade game built with MonoGame (C#/.NET), where a greedy snake escapes its terrarium and eats its way through the house, with a story mode and quick matches.",
      es: "Juego arcade didáctico de serpiente hecho con MonoGame (C#/.NET), donde una serpiente glotona escapa de su terrario y come todo por la casa, con modo historia y partidas rápidas.",
      it: "Gioco arcade didattico di serpente realizzato con MonoGame (C#/.NET), dove un serpente goloso fugge dal suo terrario e mangia di tutto per la casa, con modalità storia e partite rapide.",
    },
  },
];

export function getGames(lang) {
  return GAMES.map((g) => ({
    slug: g.slug,
    title: g.title,
    summary: g.summary[lang],
    image: `/games/${g.slug}.jpg`,
    repo: `${LINKS.github}/${g.slug}`,
    // O GitHub redireciona para a release mais recente (ignora pre-releases e rascunhos).
    release: `${LINKS.github}/${g.slug}/releases/latest`,
  })).sort((a, b) => a.title.localeCompare(b.title));
}
