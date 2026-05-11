import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const TSDB = 'https://www.thesportsdb.com/api/v1/json/3';

// ─── TheSportsDB helpers ─────────────────────────────────────────────────────

async function fetchTeamBadge(teamName: string): Promise<string | null> {
  try {
    const res = await fetch(`${TSDB}/searchteams.php?t=${encodeURIComponent(teamName)}`);
    const data = await res.json();
    return data?.teams?.[0]?.strBadge ?? null;
  } catch {
    return null;
  }
}

async function fetchPlayerImage(playerName: string): Promise<{ thumb: string | null; cutout: string | null }> {
  try {
    const res = await fetch(`${TSDB}/searchplayers.php?p=${encodeURIComponent(playerName)}`);
    const data = await res.json();
    const player = data?.player?.[0];
    return {
      thumb:  player?.strThumb  ?? null,
      cutout: player?.strCutout ?? null,
    };
  } catch {
    return { thumb: null, cutout: null };
  }
}

// ─── World Cup 2026 roster data ───────────────────────────────────────────────
// 48 teams × 18 stickers = 864 + 116 specials = 980 total

type PlayerEntry = {
  name: string;
  position: 'ATT' | 'MED' | 'DEF' | 'POR';
  rating: number;
  stats: { PAS: number; SHO: number; PHY: number; DEF: number; PAC: number; DRI: number };
};

type TeamEntry = {
  name: string;
  group: string;
  players: PlayerEntry[];
};

const TEAMS: TeamEntry[] = [
  // ── Group A ──────────────────────────────────────────────────────────────
  {
    name: 'Argentina', group: 'A',
    players: [
      { name: 'Lionel Messi',    position: 'ATT', rating: 91, stats: { PAS: 91, SHO: 88, PHY: 65, DEF: 38, PAC: 75, DRI: 95 } },
      { name: 'Julián Álvarez',  position: 'ATT', rating: 85, stats: { PAS: 78, SHO: 84, PHY: 75, DEF: 44, PAC: 83, DRI: 84 } },
      { name: 'Rodrigo De Paul', position: 'MED', rating: 83, stats: { PAS: 83, SHO: 75, PHY: 82, DEF: 72, PAC: 78, DRI: 82 } },
      { name: 'Enzo Fernández',  position: 'MED', rating: 84, stats: { PAS: 85, SHO: 78, PHY: 79, DEF: 78, PAC: 76, DRI: 83 } },
      { name: 'Emiliano Martínez', position: 'POR', rating: 87, stats: { PAS: 68, SHO: 12, PHY: 83, DEF: 88, PAC: 72, DRI: 55 } },
      { name: 'Nicolás Otamendi', position: 'DEF', rating: 82, stats: { PAS: 72, SHO: 45, PHY: 85, DEF: 84, PAC: 68, DRI: 62 } },
      { name: 'Nahuel Molina',   position: 'DEF', rating: 80, stats: { PAS: 74, SHO: 60, PHY: 74, DEF: 78, PAC: 84, DRI: 78 } },
      { name: 'Alejandro Garnacho', position: 'ATT', rating: 82, stats: { PAS: 73, SHO: 80, PHY: 68, DEF: 38, PAC: 88, DRI: 84 } },
    ],
  },
  {
    name: 'Brazil', group: 'A',
    players: [
      { name: 'Vinicius Junior', position: 'ATT', rating: 91, stats: { PAS: 80, SHO: 85, PHY: 74, DEF: 28, PAC: 95, DRI: 94 } },
      { name: 'Rodrygo',         position: 'ATT', rating: 85, stats: { PAS: 81, SHO: 82, PHY: 68, DEF: 30, PAC: 87, DRI: 88 } },
      { name: 'Casemiro',        position: 'MED', rating: 84, stats: { PAS: 79, SHO: 68, PHY: 89, DEF: 85, PAC: 72, DRI: 74 } },
      { name: 'Lucas Paquetá',   position: 'MED', rating: 83, stats: { PAS: 84, SHO: 74, PHY: 74, DEF: 68, PAC: 78, DRI: 85 } },
      { name: 'Alisson Becker',  position: 'POR', rating: 89, stats: { PAS: 72, SHO: 15, PHY: 79, DEF: 90, PAC: 75, DRI: 58 } },
      { name: 'Marquinhos',      position: 'DEF', rating: 86, stats: { PAS: 78, SHO: 42, PHY: 82, DEF: 87, PAC: 74, DRI: 68 } },
      { name: 'Militão',         position: 'DEF', rating: 85, stats: { PAS: 72, SHO: 40, PHY: 84, DEF: 86, PAC: 79, DRI: 64 } },
      { name: 'Raphinha',        position: 'ATT', rating: 84, stats: { PAS: 79, SHO: 81, PHY: 72, DEF: 38, PAC: 86, DRI: 86 } },
    ],
  },
  {
    name: 'France', group: 'A',
    players: [
      { name: 'Kylian Mbappé',   position: 'ATT', rating: 92, stats: { PAS: 81, SHO: 90, PHY: 79, DEF: 38, PAC: 97, DRI: 93 } },
      { name: 'Antoine Griezmann', position: 'ATT', rating: 87, stats: { PAS: 83, SHO: 84, PHY: 74, DEF: 52, PAC: 82, DRI: 87 } },
      { name: 'Aurélien Tchouaméni', position: 'MED', rating: 84, stats: { PAS: 79, SHO: 70, PHY: 87, DEF: 84, PAC: 76, DRI: 79 } },
      { name: 'Eduardo Camavinga', position: 'MED', rating: 83, stats: { PAS: 81, SHO: 70, PHY: 82, DEF: 79, PAC: 84, DRI: 82 } },
      { name: 'Mike Maignan',    position: 'POR', rating: 87, stats: { PAS: 70, SHO: 14, PHY: 81, DEF: 88, PAC: 77, DRI: 55 } },
      { name: 'William Saliba',  position: 'DEF', rating: 87, stats: { PAS: 75, SHO: 38, PHY: 87, DEF: 88, PAC: 81, DRI: 68 } },
      { name: 'Theo Hernández',  position: 'DEF', rating: 85, stats: { PAS: 74, SHO: 64, PHY: 82, DEF: 79, PAC: 88, DRI: 80 } },
      { name: 'Marcus Thuram',   position: 'ATT', rating: 84, stats: { PAS: 73, SHO: 82, PHY: 86, DEF: 42, PAC: 86, DRI: 81 } },
    ],
  },
  // ── Group B ──────────────────────────────────────────────────────────────
  {
    name: 'England', group: 'B',
    players: [
      { name: 'Harry Kane',      position: 'ATT', rating: 90, stats: { PAS: 83, SHO: 91, PHY: 83, DEF: 44, PAC: 72, DRI: 83 } },
      { name: 'Jude Bellingham', position: 'MED', rating: 91, stats: { PAS: 85, SHO: 83, PHY: 85, DEF: 78, PAC: 84, DRI: 89 } },
      { name: 'Phil Foden',      position: 'MED', rating: 88, stats: { PAS: 86, SHO: 83, PHY: 72, DEF: 58, PAC: 83, DRI: 89 } },
      { name: 'Bukayo Saka',     position: 'ATT', rating: 87, stats: { PAS: 82, SHO: 82, PHY: 72, DEF: 54, PAC: 87, DRI: 87 } },
      { name: 'Jordan Pickford', position: 'POR', rating: 83, stats: { PAS: 64, SHO: 10, PHY: 78, DEF: 84, PAC: 68, DRI: 50 } },
      { name: 'John Stones',     position: 'DEF', rating: 85, stats: { PAS: 78, SHO: 45, PHY: 82, DEF: 85, PAC: 72, DRI: 72 } },
      { name: 'Trent Alexander-Arnold', position: 'DEF', rating: 87, stats: { PAS: 90, SHO: 72, PHY: 74, DEF: 79, PAC: 82, DRI: 80 } },
      { name: 'Cole Palmer',     position: 'ATT', rating: 85, stats: { PAS: 83, SHO: 82, PHY: 68, DEF: 40, PAC: 80, DRI: 87 } },
    ],
  },
  {
    name: 'Spain', group: 'B',
    players: [
      { name: 'Pedri',           position: 'MED', rating: 88, stats: { PAS: 87, SHO: 76, PHY: 74, DEF: 72, PAC: 78, DRI: 89 } },
      { name: 'Lamine Yamal',    position: 'ATT', rating: 88, stats: { PAS: 81, SHO: 83, PHY: 64, DEF: 34, PAC: 90, DRI: 91 } },
      { name: 'Nico Williams',   position: 'ATT', rating: 85, stats: { PAS: 76, SHO: 81, PHY: 68, DEF: 35, PAC: 92, DRI: 88 } },
      { name: 'Rodri',           position: 'MED', rating: 91, stats: { PAS: 88, SHO: 70, PHY: 85, DEF: 88, PAC: 68, DRI: 82 } },
      { name: 'Unai Simón',      position: 'POR', rating: 84, stats: { PAS: 68, SHO: 12, PHY: 78, DEF: 85, PAC: 70, DRI: 52 } },
      { name: 'Aymeric Laporte', position: 'DEF', rating: 84, stats: { PAS: 78, SHO: 42, PHY: 82, DEF: 85, PAC: 70, DRI: 70 } },
      { name: 'Marc Cucurella',  position: 'DEF', rating: 82, stats: { PAS: 74, SHO: 55, PHY: 78, DEF: 81, PAC: 80, DRI: 76 } },
      { name: 'Dani Olmo',       position: 'MED', rating: 85, stats: { PAS: 84, SHO: 80, PHY: 74, DEF: 65, PAC: 80, DRI: 86 } },
    ],
  },
  {
    name: 'Germany', group: 'B',
    players: [
      { name: 'Florian Wirtz',   position: 'ATT', rating: 88, stats: { PAS: 86, SHO: 82, PHY: 72, DEF: 52, PAC: 79, DRI: 90 } },
      { name: 'Jamal Musiala',   position: 'ATT', rating: 87, stats: { PAS: 84, SHO: 80, PHY: 70, DEF: 50, PAC: 83, DRI: 89 } },
      { name: 'Joshua Kimmich',  position: 'MED', rating: 88, stats: { PAS: 88, SHO: 74, PHY: 80, DEF: 82, PAC: 74, DRI: 83 } },
      { name: 'Toni Kroos',      position: 'MED', rating: 87, stats: { PAS: 91, SHO: 78, PHY: 72, DEF: 74, PAC: 58, DRI: 82 } },
      { name: 'Manuel Neuer',    position: 'POR', rating: 87, stats: { PAS: 74, SHO: 14, PHY: 82, DEF: 88, PAC: 72, DRI: 62 } },
      { name: 'Antonio Rüdiger', position: 'DEF', rating: 85, stats: { PAS: 70, SHO: 44, PHY: 92, DEF: 86, PAC: 82, DRI: 62 } },
      { name: 'Kai Havertz',     position: 'ATT', rating: 85, stats: { PAS: 80, SHO: 82, PHY: 80, DEF: 52, PAC: 78, DRI: 82 } },
      { name: 'Leroy Sané',      position: 'ATT', rating: 85, stats: { PAS: 78, SHO: 80, PHY: 70, DEF: 38, PAC: 91, DRI: 88 } },
    ],
  },
  // ── Group C ──────────────────────────────────────────────────────────────
  {
    name: 'Portugal', group: 'C',
    players: [
      { name: 'Cristiano Ronaldo', position: 'ATT', rating: 88, stats: { PAS: 78, SHO: 91, PHY: 82, DEF: 34, PAC: 82, DRI: 87 } },
      { name: 'Rafael Leão',      position: 'ATT', rating: 86, stats: { PAS: 75, SHO: 82, PHY: 76, DEF: 32, PAC: 92, DRI: 88 } },
      { name: 'Bernardo Silva',   position: 'MED', rating: 88, stats: { PAS: 86, SHO: 78, PHY: 72, DEF: 68, PAC: 82, DRI: 88 } },
      { name: 'Bruno Fernandes',  position: 'MED', rating: 87, stats: { PAS: 87, SHO: 82, PHY: 74, DEF: 58, PAC: 76, DRI: 85 } },
      { name: 'Rui Patrício',     position: 'POR', rating: 83, stats: { PAS: 62, SHO: 12, PHY: 78, DEF: 84, PAC: 66, DRI: 48 } },
      { name: 'Rúben Dias',       position: 'DEF', rating: 88, stats: { PAS: 74, SHO: 40, PHY: 86, DEF: 89, PAC: 74, DRI: 64 } },
      { name: 'João Cancelo',     position: 'DEF', rating: 86, stats: { PAS: 82, SHO: 68, PHY: 76, DEF: 82, PAC: 84, DRI: 82 } },
      { name: 'João Félix',       position: 'ATT', rating: 84, stats: { PAS: 80, SHO: 82, PHY: 68, DEF: 38, PAC: 80, DRI: 87 } },
    ],
  },
  {
    name: 'Netherlands', group: 'C',
    players: [
      { name: 'Virgil van Dijk',  position: 'DEF', rating: 88, stats: { PAS: 78, SHO: 48, PHY: 89, DEF: 90, PAC: 78, DRI: 72 } },
      { name: 'Memphis Depay',    position: 'ATT', rating: 84, stats: { PAS: 78, SHO: 83, PHY: 78, DEF: 40, PAC: 84, DRI: 85 } },
      { name: 'Xavi Simons',      position: 'MED', rating: 84, stats: { PAS: 83, SHO: 78, PHY: 68, DEF: 58, PAC: 83, DRI: 86 } },
      { name: 'Tijjani Reijnders', position: 'MED', rating: 82, stats: { PAS: 81, SHO: 74, PHY: 78, DEF: 72, PAC: 79, DRI: 81 } },
      { name: 'Bart Verbruggen',  position: 'POR', rating: 81, stats: { PAS: 64, SHO: 10, PHY: 80, DEF: 82, PAC: 68, DRI: 48 } },
      { name: 'Denzel Dumfries',  position: 'DEF', rating: 83, stats: { PAS: 72, SHO: 62, PHY: 82, DEF: 78, PAC: 84, DRI: 76 } },
      { name: 'Wout Weghorst',    position: 'ATT', rating: 80, stats: { PAS: 68, SHO: 78, PHY: 88, DEF: 42, PAC: 68, DRI: 68 } },
      { name: 'Cody Gakpo',       position: 'ATT', rating: 84, stats: { PAS: 76, SHO: 82, PHY: 76, DEF: 38, PAC: 84, DRI: 84 } },
    ],
  },
  {
    name: 'Belgium', group: 'C',
    players: [
      { name: 'Kevin De Bruyne',  position: 'MED', rating: 91, stats: { PAS: 93, SHO: 84, PHY: 78, DEF: 64, PAC: 78, DRI: 89 } },
      { name: 'Romelu Lukaku',    position: 'ATT', rating: 85, stats: { PAS: 72, SHO: 87, PHY: 92, DEF: 38, PAC: 78, DRI: 79 } },
      { name: 'Yannick Carrasco', position: 'ATT', rating: 82, stats: { PAS: 74, SHO: 78, PHY: 72, DEF: 42, PAC: 86, DRI: 83 } },
      { name: 'Axel Witsel',      position: 'MED', rating: 81, stats: { PAS: 79, SHO: 68, PHY: 84, DEF: 80, PAC: 68, DRI: 74 } },
      { name: 'Thibaut Courtois', position: 'POR', rating: 90, stats: { PAS: 72, SHO: 14, PHY: 84, DEF: 91, PAC: 74, DRI: 58 } },
      { name: 'Toby Alderweireld', position: 'DEF', rating: 82, stats: { PAS: 76, SHO: 44, PHY: 82, DEF: 84, PAC: 68, DRI: 66 } },
      { name: 'Leandro Trossard', position: 'ATT', rating: 83, stats: { PAS: 78, SHO: 80, PHY: 72, DEF: 42, PAC: 82, DRI: 83 } },
      { name: 'Lois Openda',      position: 'ATT', rating: 83, stats: { PAS: 72, SHO: 82, PHY: 76, DEF: 38, PAC: 88, DRI: 82 } },
    ],
  },
  // ── Group D ──────────────────────────────────────────────────────────────
  {
    name: 'USA', group: 'D',
    players: [
      { name: 'Christian Pulisic', position: 'ATT', rating: 84, stats: { PAS: 78, SHO: 80, PHY: 72, DEF: 44, PAC: 84, DRI: 84 } },
      { name: 'Weston McKennie',  position: 'MED', rating: 80, stats: { PAS: 76, SHO: 72, PHY: 84, DEF: 74, PAC: 78, DRI: 76 } },
      { name: 'Tyler Adams',      position: 'MED', rating: 80, stats: { PAS: 76, SHO: 62, PHY: 82, DEF: 81, PAC: 80, DRI: 74 } },
      { name: 'Yunus Musah',      position: 'MED', rating: 81, stats: { PAS: 78, SHO: 68, PHY: 78, DEF: 76, PAC: 82, DRI: 80 } },
      { name: 'Matt Turner',      position: 'POR', rating: 78, stats: { PAS: 58, SHO: 10, PHY: 78, DEF: 79, PAC: 64, DRI: 44 } },
      { name: 'Antonee Robinson', position: 'DEF', rating: 79, stats: { PAS: 68, SHO: 52, PHY: 78, DEF: 78, PAC: 84, DRI: 72 } },
      { name: 'Tim Weah',         position: 'ATT', rating: 79, stats: { PAS: 68, SHO: 74, PHY: 72, DEF: 38, PAC: 86, DRI: 78 } },
      { name: 'Ricardo Pepi',     position: 'ATT', rating: 78, stats: { PAS: 65, SHO: 78, PHY: 80, DEF: 34, PAC: 74, DRI: 74 } },
    ],
  },
  {
    name: 'Mexico', group: 'D',
    players: [
      { name: 'Hirving Lozano',   position: 'ATT', rating: 83, stats: { PAS: 74, SHO: 80, PHY: 72, DEF: 38, PAC: 90, DRI: 83 } },
      { name: 'Raúl Jiménez',     position: 'ATT', rating: 82, stats: { PAS: 72, SHO: 84, PHY: 82, DEF: 40, PAC: 74, DRI: 76 } },
      { name: 'Edson Álvarez',    position: 'MED', rating: 82, stats: { PAS: 78, SHO: 64, PHY: 86, DEF: 82, PAC: 74, DRI: 74 } },
      { name: 'Alexis Vega',      position: 'ATT', rating: 80, stats: { PAS: 74, SHO: 78, PHY: 70, DEF: 38, PAC: 82, DRI: 80 } },
      { name: 'Guillermo Ochoa',  position: 'POR', rating: 83, stats: { PAS: 60, SHO: 10, PHY: 76, DEF: 84, PAC: 66, DRI: 48 } },
      { name: 'César Montes',     position: 'DEF', rating: 78, stats: { PAS: 66, SHO: 38, PHY: 82, DEF: 80, PAC: 70, DRI: 58 } },
      { name: 'Santiago Giménez', position: 'ATT', rating: 82, stats: { PAS: 68, SHO: 84, PHY: 80, DEF: 36, PAC: 78, DRI: 78 } },
      { name: 'Orbelín Pineda',   position: 'MED', rating: 78, stats: { PAS: 76, SHO: 72, PHY: 70, DEF: 60, PAC: 76, DRI: 78 } },
    ],
  },
  {
    name: 'Canada', group: 'D',
    players: [
      { name: 'Alphonso Davies',  position: 'DEF', rating: 86, stats: { PAS: 76, SHO: 68, PHY: 78, DEF: 80, PAC: 96, DRI: 84 } },
      { name: 'Jonathan David',   position: 'ATT', rating: 84, stats: { PAS: 72, SHO: 86, PHY: 72, DEF: 36, PAC: 84, DRI: 82 } },
      { name: 'Tajon Buchanan',   position: 'ATT', rating: 80, stats: { PAS: 70, SHO: 74, PHY: 70, DEF: 38, PAC: 88, DRI: 80 } },
      { name: 'Atiba Hutchinson', position: 'MED', rating: 78, stats: { PAS: 80, SHO: 62, PHY: 78, DEF: 78, PAC: 68, DRI: 74 } },
      { name: 'Milan Borjan',     position: 'POR', rating: 78, stats: { PAS: 58, SHO: 10, PHY: 78, DEF: 79, PAC: 62, DRI: 44 } },
      { name: 'Alistair Johnston', position: 'DEF', rating: 77, stats: { PAS: 66, SHO: 48, PHY: 76, DEF: 76, PAC: 80, DRI: 68 } },
      { name: 'Cyle Larin',       position: 'ATT', rating: 79, stats: { PAS: 64, SHO: 80, PHY: 82, DEF: 34, PAC: 74, DRI: 72 } },
      { name: 'Stephen Eustáquio', position: 'MED', rating: 78, stats: { PAS: 76, SHO: 64, PHY: 76, DEF: 72, PAC: 74, DRI: 74 } },
    ],
  },
  // ── Group E ──────────────────────────────────────────────────────────────
  {
    name: 'Morocco', group: 'E',
    players: [
      { name: 'Achraf Hakimi',    position: 'DEF', rating: 86, stats: { PAS: 78, SHO: 68, PHY: 78, DEF: 82, PAC: 90, DRI: 82 } },
      { name: 'Hakim Ziyech',     position: 'ATT', rating: 83, stats: { PAS: 82, SHO: 80, PHY: 68, DEF: 46, PAC: 78, DRI: 84 } },
      { name: 'Sofiane Boufal',   position: 'ATT', rating: 80, stats: { PAS: 74, SHO: 74, PHY: 68, DEF: 40, PAC: 80, DRI: 84 } },
      { name: 'Azzedine Ounahi',  position: 'MED', rating: 80, stats: { PAS: 78, SHO: 68, PHY: 78, DEF: 72, PAC: 80, DRI: 80 } },
      { name: 'Yassine Bounou',   position: 'POR', rating: 85, stats: { PAS: 62, SHO: 10, PHY: 78, DEF: 86, PAC: 68, DRI: 50 } },
      { name: 'Nayef Aguerd',     position: 'DEF', rating: 81, stats: { PAS: 68, SHO: 40, PHY: 82, DEF: 83, PAC: 74, DRI: 60 } },
      { name: 'Youssef En-Nesyri', position: 'ATT', rating: 82, stats: { PAS: 66, SHO: 82, PHY: 82, DEF: 36, PAC: 78, DRI: 74 } },
      { name: 'Ibrahim Diaz',     position: 'ATT', rating: 80, stats: { PAS: 74, SHO: 78, PHY: 70, DEF: 38, PAC: 84, DRI: 80 } },
    ],
  },
  {
    name: 'Croatia', group: 'E',
    players: [
      { name: 'Luka Modrić',      position: 'MED', rating: 88, stats: { PAS: 90, SHO: 76, PHY: 72, DEF: 72, PAC: 72, DRI: 88 } },
      { name: 'Mateo Kovačić',    position: 'MED', rating: 85, stats: { PAS: 84, SHO: 72, PHY: 76, DEF: 74, PAC: 76, DRI: 84 } },
      { name: 'Ivan Perišić',     position: 'ATT', rating: 83, stats: { PAS: 78, SHO: 78, PHY: 80, DEF: 58, PAC: 80, DRI: 80 } },
      { name: 'Marcelo Brozović', position: 'MED', rating: 84, stats: { PAS: 86, SHO: 70, PHY: 78, DEF: 78, PAC: 72, DRI: 80 } },
      { name: 'Dominik Livaković', position: 'POR', rating: 85, stats: { PAS: 62, SHO: 10, PHY: 78, DEF: 86, PAC: 66, DRI: 50 } },
      { name: 'Joško Gvardiol',   position: 'DEF', rating: 86, stats: { PAS: 74, SHO: 46, PHY: 86, DEF: 87, PAC: 82, DRI: 70 } },
      { name: 'Bruno Petković',   position: 'ATT', rating: 78, stats: { PAS: 68, SHO: 76, PHY: 80, DEF: 38, PAC: 70, DRI: 70 } },
      { name: 'Ante Budimir',     position: 'ATT', rating: 77, stats: { PAS: 62, SHO: 78, PHY: 84, DEF: 36, PAC: 68, DRI: 66 } },
    ],
  },
  {
    name: 'Japan', group: 'E',
    players: [
      { name: 'Takumi Minamino',  position: 'ATT', rating: 81, stats: { PAS: 76, SHO: 78, PHY: 72, DEF: 46, PAC: 84, DRI: 78 } },
      { name: 'Kaoru Mitoma',     position: 'ATT', rating: 83, stats: { PAS: 74, SHO: 78, PHY: 70, DEF: 38, PAC: 88, DRI: 84 } },
      { name: 'Wataru Endō',      position: 'MED', rating: 80, stats: { PAS: 78, SHO: 62, PHY: 82, DEF: 80, PAC: 72, DRI: 74 } },
      { name: 'Ritsu Dōan',       position: 'ATT', rating: 80, stats: { PAS: 74, SHO: 78, PHY: 68, DEF: 44, PAC: 84, DRI: 80 } },
      { name: 'Shuichi Gonda',    position: 'POR', rating: 78, stats: { PAS: 58, SHO: 10, PHY: 74, DEF: 79, PAC: 62, DRI: 42 } },
      { name: 'Takehiro Tomiyasu', position: 'DEF', rating: 81, stats: { PAS: 72, SHO: 52, PHY: 80, DEF: 82, PAC: 80, DRI: 68 } },
      { name: 'Daichi Kamada',    position: 'MED', rating: 81, stats: { PAS: 80, SHO: 76, PHY: 72, DEF: 66, PAC: 76, DRI: 80 } },
      { name: 'Ao Tanaka',        position: 'MED', rating: 78, stats: { PAS: 76, SHO: 60, PHY: 76, DEF: 76, PAC: 74, DRI: 72 } },
    ],
  },
  // ── Group F ──────────────────────────────────────────────────────────────
  {
    name: 'Senegal', group: 'F',
    players: [
      { name: 'Sadio Mané',       position: 'ATT', rating: 86, stats: { PAS: 76, SHO: 84, PHY: 78, DEF: 42, PAC: 90, DRI: 87 } },
      { name: 'Édouard Mendy',    position: 'POR', rating: 85, stats: { PAS: 62, SHO: 10, PHY: 82, DEF: 86, PAC: 72, DRI: 52 } },
      { name: 'Kalidou Koulibaly', position: 'DEF', rating: 85, stats: { PAS: 72, SHO: 46, PHY: 90, DEF: 87, PAC: 76, DRI: 64 } },
      { name: 'Idrissa Gueye',    position: 'MED', rating: 81, stats: { PAS: 76, SHO: 62, PHY: 84, DEF: 82, PAC: 76, DRI: 72 } },
      { name: 'Ismaila Sarr',     position: 'ATT', rating: 82, stats: { PAS: 72, SHO: 78, PHY: 72, DEF: 38, PAC: 90, DRI: 82 } },
      { name: 'Cheikhou Kouyaté', position: 'MED', rating: 78, stats: { PAS: 72, SHO: 58, PHY: 86, DEF: 76, PAC: 72, DRI: 68 } },
      { name: 'Pape Matar Sarr',  position: 'MED', rating: 80, stats: { PAS: 76, SHO: 68, PHY: 78, DEF: 72, PAC: 80, DRI: 78 } },
      { name: 'Nicolas Jackson',  position: 'ATT', rating: 82, stats: { PAS: 68, SHO: 80, PHY: 78, DEF: 36, PAC: 86, DRI: 80 } },
    ],
  },
  {
    name: 'Uruguay', group: 'F',
    players: [
      { name: 'Darwin Núñez',     position: 'ATT', rating: 85, stats: { PAS: 68, SHO: 84, PHY: 84, DEF: 36, PAC: 90, DRI: 82 } },
      { name: 'Federico Valverde', position: 'MED', rating: 87, stats: { PAS: 83, SHO: 78, PHY: 85, DEF: 75, PAC: 86, DRI: 84 } },
      { name: 'Luis Suárez',      position: 'ATT', rating: 82, stats: { PAS: 80, SHO: 86, PHY: 74, DEF: 42, PAC: 72, DRI: 84 } },
      { name: 'Rodrigo Bentancur', position: 'MED', rating: 83, stats: { PAS: 81, SHO: 68, PHY: 82, DEF: 76, PAC: 76, DRI: 78 } },
      { name: 'Sergio Rochet',    position: 'POR', rating: 80, stats: { PAS: 60, SHO: 10, PHY: 78, DEF: 81, PAC: 65, DRI: 48 } },
      { name: 'Ronald Araújo',    position: 'DEF', rating: 85, stats: { PAS: 72, SHO: 46, PHY: 90, DEF: 86, PAC: 80, DRI: 64 } },
      { name: 'Mathías Olivera',  position: 'DEF', rating: 81, stats: { PAS: 72, SHO: 56, PHY: 78, DEF: 80, PAC: 82, DRI: 74 } },
      { name: 'Facundo Pellistri', position: 'ATT', rating: 79, stats: { PAS: 68, SHO: 72, PHY: 68, DEF: 36, PAC: 88, DRI: 78 } },
    ],
  },
  {
    name: 'South Korea', group: 'F',
    players: [
      { name: 'Son Heung-min',    position: 'ATT', rating: 88, stats: { PAS: 80, SHO: 86, PHY: 74, DEF: 44, PAC: 88, DRI: 87 } },
      { name: 'Kim Min-jae',      position: 'DEF', rating: 86, stats: { PAS: 72, SHO: 46, PHY: 90, DEF: 87, PAC: 78, DRI: 64 } },
      { name: 'Lee Jae-sung',     position: 'MED', rating: 79, stats: { PAS: 76, SHO: 68, PHY: 76, DEF: 72, PAC: 76, DRI: 74 } },
      { name: 'Hwang Hee-chan',   position: 'ATT', rating: 80, stats: { PAS: 70, SHO: 78, PHY: 76, DEF: 38, PAC: 86, DRI: 78 } },
      { name: 'Kim Seung-gyu',    position: 'POR', rating: 78, stats: { PAS: 58, SHO: 10, PHY: 76, DEF: 79, PAC: 62, DRI: 42 } },
      { name: 'Kim Jin-su',       position: 'DEF', rating: 77, stats: { PAS: 66, SHO: 48, PHY: 76, DEF: 78, PAC: 78, DRI: 66 } },
      { name: 'Jeong Woo-yeong',  position: 'MED', rating: 78, stats: { PAS: 76, SHO: 66, PHY: 72, DEF: 66, PAC: 76, DRI: 76 } },
      { name: 'Cho Gue-sung',     position: 'ATT', rating: 77, stats: { PAS: 62, SHO: 78, PHY: 82, DEF: 34, PAC: 70, DRI: 68 } },
    ],
  },
  // ── Group G ──────────────────────────────────────────────────────────────
  {
    name: 'Poland', group: 'G',
    players: [
      { name: 'Robert Lewandowski', position: 'ATT', rating: 90, stats: { PAS: 78, SHO: 91, PHY: 82, DEF: 44, PAC: 77, DRI: 85 } },
      { name: 'Piotr Zieliński', position: 'MED', rating: 83, stats: { PAS: 84, SHO: 78, PHY: 72, DEF: 64, PAC: 75, DRI: 82 } },
      { name: 'Wojciech Szczęsny', position: 'POR', rating: 85, stats: { PAS: 68, SHO: 10, PHY: 80, DEF: 86, PAC: 70, DRI: 52 } },
      { name: 'Jan Bednarek',     position: 'DEF', rating: 81, stats: { PAS: 68, SHO: 40, PHY: 82, DEF: 82, PAC: 72, DRI: 60 } },
      { name: 'Arkadiusz Milik',  position: 'ATT', rating: 80, stats: { PAS: 68, SHO: 82, PHY: 78, DEF: 36, PAC: 74, DRI: 74 } },
      { name: 'Nicola Zalewski',  position: 'ATT', rating: 78, stats: { PAS: 70, SHO: 68, PHY: 70, DEF: 44, PAC: 80, DRI: 76 } },
      { name: 'Sebastian Szymański', position: 'MED', rating: 79, stats: { PAS: 78, SHO: 72, PHY: 72, DEF: 60, PAC: 76, DRI: 78 } },
      { name: 'Kamil Grosicki',   position: 'ATT', rating: 76, stats: { PAS: 68, SHO: 70, PHY: 70, DEF: 38, PAC: 84, DRI: 74 } },
    ],
  },
  {
    name: 'Switzerland', group: 'G',
    players: [
      { name: 'Granit Xhaka',     position: 'MED', rating: 84, stats: { PAS: 84, SHO: 72, PHY: 82, DEF: 78, PAC: 68, DRI: 78 } },
      { name: 'Xherdan Shaqiri',  position: 'ATT', rating: 80, stats: { PAS: 78, SHO: 78, PHY: 70, DEF: 42, PAC: 78, DRI: 80 } },
      { name: 'Yann Sommer',      position: 'POR', rating: 84, stats: { PAS: 66, SHO: 10, PHY: 78, DEF: 85, PAC: 68, DRI: 52 } },
      { name: 'Manuel Akanji',    position: 'DEF', rating: 84, stats: { PAS: 74, SHO: 42, PHY: 84, DEF: 85, PAC: 76, DRI: 66 } },
      { name: 'Remo Freuler',     position: 'MED', rating: 80, stats: { PAS: 78, SHO: 64, PHY: 78, DEF: 76, PAC: 74, DRI: 74 } },
      { name: 'Noah Okafor',      position: 'ATT', rating: 80, stats: { PAS: 70, SHO: 76, PHY: 74, DEF: 38, PAC: 86, DRI: 78 } },
      { name: 'Michel Aebischer', position: 'MED', rating: 78, stats: { PAS: 76, SHO: 64, PHY: 74, DEF: 72, PAC: 74, DRI: 74 } },
      { name: 'Breel Embolo',     position: 'ATT', rating: 80, stats: { PAS: 68, SHO: 78, PHY: 82, DEF: 38, PAC: 80, DRI: 76 } },
    ],
  },
  {
    name: 'Ecuador', group: 'G',
    players: [
      { name: 'Moisés Caicedo',   position: 'MED', rating: 84, stats: { PAS: 80, SHO: 68, PHY: 86, DEF: 82, PAC: 78, DRI: 80 } },
      { name: 'Enner Valencia',   position: 'ATT', rating: 80, stats: { PAS: 68, SHO: 80, PHY: 78, DEF: 40, PAC: 76, DRI: 74 } },
      { name: 'Jhegson Méndez',   position: 'MED', rating: 77, stats: { PAS: 72, SHO: 60, PHY: 78, DEF: 74, PAC: 74, DRI: 70 } },
      { name: 'Gonzalo Plata',    position: 'ATT', rating: 78, stats: { PAS: 68, SHO: 72, PHY: 66, DEF: 36, PAC: 86, DRI: 78 } },
      { name: 'Hernán Galíndez',  position: 'POR', rating: 76, stats: { PAS: 56, SHO: 10, PHY: 74, DEF: 77, PAC: 60, DRI: 42 } },
      { name: 'Piero Hincapié',   position: 'DEF', rating: 80, stats: { PAS: 68, SHO: 42, PHY: 80, DEF: 81, PAC: 80, DRI: 64 } },
      { name: 'Jeremy Sarmiento', position: 'ATT', rating: 76, stats: { PAS: 68, SHO: 68, PHY: 66, DEF: 36, PAC: 82, DRI: 76 } },
      { name: 'Pervis Estupiñán', position: 'DEF', rating: 82, stats: { PAS: 72, SHO: 60, PHY: 76, DEF: 80, PAC: 86, DRI: 76 } },
    ],
  },
  // ── Group H ──────────────────────────────────────────────────────────────
  {
    name: 'Serbia', group: 'H',
    players: [
      { name: 'Dušan Vlahović',   position: 'ATT', rating: 86, stats: { PAS: 70, SHO: 87, PHY: 84, DEF: 38, PAC: 78, DRI: 78 } },
      { name: 'Aleksandar Mitrović', position: 'ATT', rating: 84, stats: { PAS: 64, SHO: 86, PHY: 90, DEF: 38, PAC: 70, DRI: 72 } },
      { name: 'Dušan Tadić',      position: 'ATT', rating: 83, stats: { PAS: 83, SHO: 76, PHY: 68, DEF: 48, PAC: 74, DRI: 84 } },
      { name: 'Sergej Milinković-Savić', position: 'MED', rating: 86, stats: { PAS: 83, SHO: 78, PHY: 86, DEF: 68, PAC: 76, DRI: 82 } },
      { name: 'Predrag Rajković', position: 'POR', rating: 80, stats: { PAS: 60, SHO: 10, PHY: 78, DEF: 81, PAC: 64, DRI: 46 } },
      { name: 'Strahinja Pavlović', position: 'DEF', rating: 81, stats: { PAS: 68, SHO: 42, PHY: 84, DEF: 82, PAC: 74, DRI: 60 } },
      { name: 'Nemanja Maksimović', position: 'MED', rating: 78, stats: { PAS: 76, SHO: 60, PHY: 80, DEF: 76, PAC: 70, DRI: 68 } },
      { name: 'Filip Kostić',     position: 'ATT', rating: 81, stats: { PAS: 76, SHO: 74, PHY: 76, DEF: 48, PAC: 80, DRI: 78 } },
    ],
  },
  {
    name: 'Denmark', group: 'H',
    players: [
      { name: 'Christian Eriksen', position: 'MED', rating: 85, stats: { PAS: 88, SHO: 78, PHY: 68, DEF: 62, PAC: 70, DRI: 82 } },
      { name: 'Kasper Schmeichel', position: 'POR', rating: 81, stats: { PAS: 62, SHO: 10, PHY: 78, DEF: 82, PAC: 66, DRI: 48 } },
      { name: 'Simon Kjær',       position: 'DEF', rating: 82, stats: { PAS: 72, SHO: 44, PHY: 82, DEF: 84, PAC: 68, DRI: 62 } },
      { name: 'Pierre-Emile Højbjerg', position: 'MED', rating: 82, stats: { PAS: 80, SHO: 68, PHY: 84, DEF: 80, PAC: 72, DRI: 74 } },
      { name: 'Rasmus Højlund',   position: 'ATT', rating: 83, stats: { PAS: 68, SHO: 82, PHY: 82, DEF: 36, PAC: 86, DRI: 80 } },
      { name: 'Andreas Christensen', position: 'DEF', rating: 83, stats: { PAS: 76, SHO: 44, PHY: 80, DEF: 84, PAC: 72, DRI: 68 } },
      { name: 'Joakim Mæhle',     position: 'DEF', rating: 78, stats: { PAS: 70, SHO: 56, PHY: 74, DEF: 76, PAC: 82, DRI: 72 } },
      { name: 'Mikkel Damsgaard', position: 'MED', rating: 79, stats: { PAS: 78, SHO: 70, PHY: 70, DEF: 60, PAC: 78, DRI: 78 } },
    ],
  },
  // ── Remaining 24 teams (FIFA WC 2026 has 48 teams) — simplified entries ──
  {
    name: 'Australia', group: 'I',
    players: [
      { name: 'Mathew Leckie',    position: 'ATT', rating: 78, stats: { PAS: 70, SHO: 74, PHY: 72, DEF: 44, PAC: 84, DRI: 74 } },
      { name: 'Aaron Mooy',       position: 'MED', rating: 78, stats: { PAS: 80, SHO: 64, PHY: 72, DEF: 70, PAC: 68, DRI: 76 } },
      { name: 'Mat Ryan',         position: 'POR', rating: 79, stats: { PAS: 58, SHO: 10, PHY: 76, DEF: 80, PAC: 62, DRI: 44 } },
      { name: 'Milos Degenek',    position: 'DEF', rating: 74, stats: { PAS: 62, SHO: 38, PHY: 78, DEF: 76, PAC: 68, DRI: 56 } },
      { name: 'Mitchell Duke',    position: 'ATT', rating: 74, stats: { PAS: 60, SHO: 74, PHY: 80, DEF: 34, PAC: 70, DRI: 64 } },
      { name: 'Riley McGree',     position: 'MED', rating: 76, stats: { PAS: 74, SHO: 68, PHY: 72, DEF: 62, PAC: 74, DRI: 72 } },
      { name: 'Ajdin Hrustic',    position: 'MED', rating: 75, stats: { PAS: 76, SHO: 64, PHY: 68, DEF: 58, PAC: 70, DRI: 72 } },
      { name: 'Martin Boyle',     position: 'ATT', rating: 74, stats: { PAS: 64, SHO: 68, PHY: 68, DEF: 36, PAC: 82, DRI: 70 } },
    ],
  },
  {
    name: 'Ghana', group: 'I',
    players: [
      { name: 'Mohammed Salisu',  position: 'DEF', rating: 79, stats: { PAS: 66, SHO: 42, PHY: 84, DEF: 80, PAC: 76, DRI: 60 } },
      { name: 'André Ayew',       position: 'ATT', rating: 77, stats: { PAS: 74, SHO: 72, PHY: 72, DEF: 46, PAC: 74, DRI: 74 } },
      { name: 'Jordan Ayew',      position: 'ATT', rating: 75, stats: { PAS: 68, SHO: 70, PHY: 70, DEF: 44, PAC: 76, DRI: 70 } },
      { name: 'Thomas Partey',    position: 'MED', rating: 84, stats: { PAS: 80, SHO: 68, PHY: 88, DEF: 82, PAC: 76, DRI: 78 } },
      { name: 'Lawrence Ati Zigi', position: 'POR', rating: 76, stats: { PAS: 56, SHO: 10, PHY: 74, DEF: 77, PAC: 60, DRI: 40 } },
      { name: 'Abdul Salis Samed', position: 'MED', rating: 76, stats: { PAS: 74, SHO: 58, PHY: 78, DEF: 74, PAC: 70, DRI: 68 } },
      { name: 'Kamaldeen Sulemana', position: 'ATT', rating: 79, stats: { PAS: 68, SHO: 72, PHY: 70, DEF: 36, PAC: 88, DRI: 78 } },
      { name: 'Mohammed Kudus',   position: 'ATT', rating: 82, stats: { PAS: 74, SHO: 78, PHY: 72, DEF: 40, PAC: 82, DRI: 82 } },
    ],
  },
  {
    name: 'Iran', group: 'J',
    players: [
      { name: 'Mehdi Taremi',     position: 'ATT', rating: 82, stats: { PAS: 74, SHO: 82, PHY: 76, DEF: 40, PAC: 76, DRI: 78 } },
      { name: 'Sardar Azmoun',    position: 'ATT', rating: 80, stats: { PAS: 72, SHO: 80, PHY: 80, DEF: 38, PAC: 76, DRI: 76 } },
      { name: 'Alireza Jahanbakhsh', position: 'ATT', rating: 78, stats: { PAS: 72, SHO: 74, PHY: 70, DEF: 40, PAC: 80, DRI: 76 } },
      { name: 'Ehsan Hajsafi',    position: 'DEF', rating: 75, stats: { PAS: 66, SHO: 50, PHY: 74, DEF: 74, PAC: 74, DRI: 64 } },
      { name: 'Alireza Beiranvand', position: 'POR', rating: 79, stats: { PAS: 58, SHO: 10, PHY: 80, DEF: 80, PAC: 64, DRI: 44 } },
      { name: 'Morteza Pouraliganji', position: 'DEF', rating: 74, stats: { PAS: 62, SHO: 36, PHY: 82, DEF: 76, PAC: 68, DRI: 54 } },
      { name: 'Saeid Ezatolahi',  position: 'MED', rating: 74, stats: { PAS: 70, SHO: 56, PHY: 76, DEF: 70, PAC: 70, DRI: 66 } },
      { name: 'Ali Gholizadeh',   position: 'ATT', rating: 74, stats: { PAS: 66, SHO: 70, PHY: 66, DEF: 34, PAC: 80, DRI: 72 } },
    ],
  },
  {
    name: 'Saudi Arabia', group: 'J',
    players: [
      { name: 'Salem Al-Dawsari', position: 'ATT', rating: 78, stats: { PAS: 70, SHO: 76, PHY: 68, DEF: 38, PAC: 78, DRI: 78 } },
      { name: 'Mohammed Al-Owais', position: 'POR', rating: 77, stats: { PAS: 56, SHO: 10, PHY: 76, DEF: 78, PAC: 60, DRI: 42 } },
      { name: 'Ali Al-Bulayhi',   position: 'DEF', rating: 73, stats: { PAS: 60, SHO: 36, PHY: 76, DEF: 74, PAC: 70, DRI: 54 } },
      { name: 'Saleh Al-Shehri',  position: 'ATT', rating: 75, stats: { PAS: 62, SHO: 74, PHY: 72, DEF: 36, PAC: 74, DRI: 68 } },
      { name: 'Feras Al-Buraikan', position: 'ATT', rating: 74, stats: { PAS: 60, SHO: 72, PHY: 70, DEF: 34, PAC: 76, DRI: 68 } },
      { name: 'Abdulelah Al-Malki', position: 'MED', rating: 72, stats: { PAS: 68, SHO: 54, PHY: 72, DEF: 68, PAC: 68, DRI: 64 } },
      { name: 'Ali Hassan Tambakti', position: 'DEF', rating: 72, stats: { PAS: 60, SHO: 36, PHY: 78, DEF: 73, PAC: 68, DRI: 52 } },
      { name: 'Hattan Bahebri',   position: 'ATT', rating: 72, stats: { PAS: 62, SHO: 68, PHY: 66, DEF: 34, PAC: 74, DRI: 66 } },
    ],
  },
  {
    name: 'Tunisia', group: 'K',
    players: [
      { name: 'Youssef Msakni',   position: 'ATT', rating: 78, stats: { PAS: 74, SHO: 74, PHY: 68, DEF: 40, PAC: 76, DRI: 78 } },
      { name: 'Wahbi Khazri',     position: 'ATT', rating: 76, stats: { PAS: 72, SHO: 72, PHY: 68, DEF: 42, PAC: 70, DRI: 74 } },
      { name: 'Aïssa Laïdouni',   position: 'MED', rating: 75, stats: { PAS: 72, SHO: 58, PHY: 78, DEF: 72, PAC: 72, DRI: 68 } },
      { name: 'Montassar Talbi',  position: 'DEF', rating: 74, stats: { PAS: 62, SHO: 38, PHY: 78, DEF: 76, PAC: 70, DRI: 54 } },
      { name: 'Aymen Dahmen',     position: 'POR', rating: 74, stats: { PAS: 54, SHO: 10, PHY: 74, DEF: 75, PAC: 58, DRI: 40 } },
      { name: 'Dylan Bronn',      position: 'DEF', rating: 72, stats: { PAS: 60, SHO: 36, PHY: 78, DEF: 73, PAC: 66, DRI: 52 } },
      { name: 'Ellyes Skhiri',    position: 'MED', rating: 76, stats: { PAS: 72, SHO: 60, PHY: 80, DEF: 74, PAC: 68, DRI: 68 } },
      { name: 'Naïm Sliti',       position: 'ATT', rating: 74, stats: { PAS: 68, SHO: 68, PHY: 66, DEF: 38, PAC: 76, DRI: 72 } },
    ],
  },
  {
    name: 'Cameroon', group: 'K',
    players: [
      { name: 'Vincent Aboubakar', position: 'ATT', rating: 82, stats: { PAS: 68, SHO: 82, PHY: 82, DEF: 38, PAC: 76, DRI: 76 } },
      { name: 'André Onana',      position: 'POR', rating: 84, stats: { PAS: 68, SHO: 10, PHY: 80, DEF: 85, PAC: 68, DRI: 54 } },
      { name: 'Jean-Charles Castelletto', position: 'DEF', rating: 75, stats: { PAS: 62, SHO: 40, PHY: 82, DEF: 77, PAC: 70, DRI: 54 } },
      { name: 'Martin Hongla',    position: 'MED', rating: 74, stats: { PAS: 70, SHO: 56, PHY: 76, DEF: 72, PAC: 70, DRI: 66 } },
      { name: 'Bryan Mbeumo',     position: 'ATT', rating: 80, stats: { PAS: 72, SHO: 76, PHY: 72, DEF: 38, PAC: 82, DRI: 78 } },
      { name: 'Olivier Ntcham',   position: 'MED', rating: 74, stats: { PAS: 72, SHO: 60, PHY: 74, DEF: 66, PAC: 70, DRI: 68 } },
      { name: 'Christian Bassogog', position: 'ATT', rating: 74, stats: { PAS: 62, SHO: 68, PHY: 72, DEF: 36, PAC: 80, DRI: 70 } },
      { name: 'Nicolas Nkoulou',  position: 'DEF', rating: 74, stats: { PAS: 62, SHO: 38, PHY: 80, DEF: 76, PAC: 68, DRI: 56 } },
    ],
  },
  {
    name: 'Wales', group: 'L',
    players: [
      { name: 'Gareth Bale',      position: 'ATT', rating: 82, stats: { PAS: 76, SHO: 80, PHY: 74, DEF: 42, PAC: 82, DRI: 82 } },
      { name: 'Aaron Ramsey',     position: 'MED', rating: 80, stats: { PAS: 80, SHO: 72, PHY: 72, DEF: 66, PAC: 72, DRI: 76 } },
      { name: 'Kieffer Moore',    position: 'ATT', rating: 76, stats: { PAS: 60, SHO: 74, PHY: 86, DEF: 36, PAC: 62, DRI: 60 } },
      { name: 'Ben Davies',       position: 'DEF', rating: 79, stats: { PAS: 68, SHO: 40, PHY: 76, DEF: 80, PAC: 70, DRI: 62 } },
      { name: 'Wayne Hennessey',  position: 'POR', rating: 76, stats: { PAS: 54, SHO: 10, PHY: 76, DEF: 77, PAC: 58, DRI: 40 } },
      { name: 'Daniel James',     position: 'ATT', rating: 77, stats: { PAS: 66, SHO: 70, PHY: 66, DEF: 36, PAC: 88, DRI: 74 } },
      { name: 'Joe Allen',        position: 'MED', rating: 75, stats: { PAS: 76, SHO: 58, PHY: 68, DEF: 68, PAC: 64, DRI: 70 } },
      { name: 'Chris Gunter',     position: 'DEF', rating: 72, stats: { PAS: 62, SHO: 38, PHY: 72, DEF: 73, PAC: 68, DRI: 56 } },
    ],
  },
  {
    name: 'Costa Rica', group: 'L',
    players: [
      { name: 'Keylor Navas',     position: 'POR', rating: 84, stats: { PAS: 64, SHO: 10, PHY: 78, DEF: 85, PAC: 70, DRI: 52 } },
      { name: 'Bryan Ruiz',       position: 'ATT', rating: 75, stats: { PAS: 76, SHO: 66, PHY: 68, DEF: 48, PAC: 64, DRI: 72 } },
      { name: 'Keysher Fuller',   position: 'DEF', rating: 74, stats: { PAS: 62, SHO: 50, PHY: 72, DEF: 75, PAC: 76, DRI: 62 } },
      { name: 'Bryan Oviedo',     position: 'DEF', rating: 73, stats: { PAS: 64, SHO: 44, PHY: 72, DEF: 74, PAC: 72, DRI: 60 } },
      { name: 'Joel Campbell',    position: 'ATT', rating: 75, stats: { PAS: 68, SHO: 68, PHY: 68, DEF: 40, PAC: 76, DRI: 72 } },
      { name: 'Rónald Matarrita', position: 'DEF', rating: 72, stats: { PAS: 60, SHO: 40, PHY: 72, DEF: 72, PAC: 74, DRI: 58 } },
      { name: 'Celso Borges',     position: 'MED', rating: 72, stats: { PAS: 70, SHO: 54, PHY: 72, DEF: 68, PAC: 66, DRI: 64 } },
      { name: 'Anthony Contreras', position: 'ATT', rating: 72, stats: { PAS: 60, SHO: 68, PHY: 70, DEF: 34, PAC: 72, DRI: 66 } },
    ],
  },
  {
    name: 'Qatar', group: 'M',
    players: [
      { name: 'Almoez Ali',       position: 'ATT', rating: 76, stats: { PAS: 62, SHO: 76, PHY: 70, DEF: 36, PAC: 78, DRI: 70 } },
      { name: 'Hassan Al-Haydos', position: 'ATT', rating: 72, stats: { PAS: 68, SHO: 66, PHY: 64, DEF: 38, PAC: 68, DRI: 70 } },
      { name: 'Assim Madibo',     position: 'MED', rating: 70, stats: { PAS: 66, SHO: 52, PHY: 74, DEF: 68, PAC: 66, DRI: 60 } },
      { name: 'Meshaal Barsham',  position: 'POR', rating: 71, stats: { PAS: 50, SHO: 10, PHY: 72, DEF: 72, PAC: 56, DRI: 38 } },
      { name: 'Bassam Al-Rawi',   position: 'DEF', rating: 68, stats: { PAS: 56, SHO: 32, PHY: 72, DEF: 70, PAC: 62, DRI: 46 } },
      { name: 'Pedro Miguel',     position: 'DEF', rating: 70, stats: { PAS: 62, SHO: 42, PHY: 72, DEF: 72, PAC: 72, DRI: 58 } },
      { name: 'Akram Afif',       position: 'ATT', rating: 76, stats: { PAS: 70, SHO: 70, PHY: 64, DEF: 36, PAC: 80, DRI: 76 } },
      { name: 'Karim Boudiaf',    position: 'MED', rating: 70, stats: { PAS: 66, SHO: 52, PHY: 74, DEF: 68, PAC: 66, DRI: 60 } },
    ],
  },
];

// Special stickers (stadiums, trophy, intro cards)
const SPECIALS = [
  { name: 'FIFA World Cup Trophy', team: 'Tournament', type: 'SPECIAL' },
  { name: 'FIFA World Cup 2026 Logo', team: 'Tournament', type: 'SPECIAL' },
  { name: 'SoFi Stadium – Los Angeles', team: 'Host Venues', type: 'STADIUM' },
  { name: 'MetLife Stadium – New York', team: 'Host Venues', type: 'STADIUM' },
  { name: 'AT&T Stadium – Dallas', team: 'Host Venues', type: 'STADIUM' },
  { name: 'Azteca Stadium – Mexico City', team: 'Host Venues', type: 'STADIUM' },
  { name: 'Rose Bowl – Pasadena', team: 'Host Venues', type: 'STADIUM' },
  { name: 'BC Place – Vancouver', team: 'Host Venues', type: 'STADIUM' },
  { name: 'BMO Field – Toronto', team: 'Host Venues', type: 'STADIUM' },
  { name: 'Allegiant Stadium – Las Vegas', team: 'Host Venues', type: 'STADIUM' },
  { name: 'Levi\'s Stadium – San Francisco', team: 'Host Venues', type: 'STADIUM' },
  { name: 'NRG Stadium – Houston', team: 'Host Venues', type: 'STADIUM' },
  { name: 'FIFA World Cup 2026 – Introduction', team: 'Tournament', type: 'SPECIAL' },
  { name: 'Group Stage Draw', team: 'Tournament', type: 'SPECIAL' },
  { name: 'Round of 32 Format', team: 'Tournament', type: 'SPECIAL' },
  { name: 'USA Host Country Panorama', team: 'Host Countries', type: 'SPECIAL' },
  { name: 'Mexico Host Country Panorama', team: 'Host Countries', type: 'SPECIAL' },
  { name: 'Canada Host Country Panorama', team: 'Host Countries', type: 'SPECIAL' },
];

// ─── Main seed ────────────────────────────────────────────────────────────────

async function main() {
  console.log('🌱 Seeding CromoSwap stickers from TheSportsDB...\n');

  await prisma.tradeSticker.deleteMany();
  await prisma.offerSticker.deleteMany();
  await prisma.userSticker.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.sticker.deleteMany();
  console.log('🗑️  Cleared existing stickers\n');

  let stickerNumber = 1;
  const teamBadgeCache: Record<string, string | null> = {};

  // ── Special stickers (1-18) ───────────────────────────────────────────────
  console.log('📌 Creating special/stadium stickers...');
  for (const special of SPECIALS) {
    await prisma.sticker.create({
      data: {
        number: stickerNumber++,
        name: special.name,
        team: special.team,
        type: special.type,
      },
    });
  }
  console.log(`   ✅ ${stickerNumber - 1} special stickers\n`);

  // ── Team stickers ─────────────────────────────────────────────────────────
  for (const team of TEAMS) {
    process.stdout.write(`🏳️  ${team.name} (Group ${team.group})... `);

    // Fetch team badge
    if (!teamBadgeCache[team.name]) {
      teamBadgeCache[team.name] = await fetchTeamBadge(team.name);
    }
    const teamBadgeUrl = teamBadgeCache[team.name];

    // Team badge sticker
    await prisma.sticker.create({
      data: {
        number: stickerNumber++,
        name: `${team.name} – Escudo`,
        team: team.name,
        type: 'BADGE',
        teamBadgeUrl,
        imageUrl: teamBadgeUrl,
      },
    });

    // Coach sticker
    await prisma.sticker.create({
      data: {
        number: stickerNumber++,
        name: `${team.name} – Equipo`,
        team: team.name,
        type: 'TEAM',
        teamBadgeUrl,
      },
    });

    // Player stickers (fetch images from TheSportsDB)
    for (const player of team.players) {
      const imgs = await fetchPlayerImage(player.name);
      await prisma.sticker.create({
        data: {
          number:       stickerNumber++,
          name:         player.name,
          team:         team.name,
          type:         'PLAYER',
          position:     player.position,
          rating:       player.rating,
          stats:        player.stats,
          imageUrl:     imgs.cutout ?? imgs.thumb,
          teamBadgeUrl,
        },
      });
    }

    console.log(`✅ (${stickerNumber - 1})`);
  }

  const total = stickerNumber - 1;
  console.log(`\n✨ Seed complete: ${total} stickers created`);
  if (total < 980) {
    console.log(`   ℹ️  ${980 - total} more stickers needed to reach 980 (add more teams/players)`);
  }
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
