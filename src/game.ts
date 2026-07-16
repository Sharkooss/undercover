// Types et logique pure du jeu Undercover (mode solo / pass-and-play)
import type { CategoryId } from "./words";

export type Role = "civil" | "undercover" | "mrwhite";

export interface Card {
  /** Position de la carte dans la pioche (0-indexé) */
  index: number;
  role: Role;
  /** Mot associé ("" pour Mister White) */
  word: string;
  /** Nom du joueur qui a pris la carte, null tant que libre */
  owner: string | null;
}

export interface Player {
  id: number;
  name: string;
  role: Role;
  word: string;
  cardIndex: number;
  eliminated: boolean;
}

export interface Settings {
  players: number;
  undercover: number;
  mrwhite: number;
  /** Catégories de mots retenues pour la partie (vide = toutes). */
  categories: CategoryId[];
  /** Mode mystère : la composition est tirée au sort et gardée secrète. */
  hiddenRoles: boolean;
}

export type Winner = "civil" | "undercover" | "mrwhite" | null;

/**
 * Répartition par défaut conseillée en fonction du nombre de joueurs.
 * [undercover, mrwhite]. Le reste = civils.
 */
export function defaultDistribution(total: number): { undercover: number; mrwhite: number } {
  const table: Record<number, [number, number]> = {
    3: [1, 0],
    4: [1, 0],
    5: [1, 1],
    6: [1, 1],
    7: [2, 1],
    8: [2, 1],
    9: [2, 1],
    10: [3, 1],
    11: [3, 1],
    12: [3, 2],
    13: [3, 2],
    14: [4, 2],
    15: [4, 2],
  };
  if (table[total]) {
    const [undercover, mrwhite] = table[total];
    return { undercover, mrwhite };
  }
  // Fallback pour les grandes tablées
  const undercover = Math.max(1, Math.round(total / 4));
  const mrwhite = total >= 6 ? 1 : 0;
  return { undercover, mrwhite };
}

export function civilsCount(s: Settings): number {
  return s.players - s.undercover - s.mrwhite;
}

/**
 * Tire au sort une composition équilibrée (mode rôles cachés).
 * Reste proche de la répartition conseillée (±1 imposteur) et garde toujours
 * les civils en majorité stricte au départ — donc jamais déséquilibré.
 */
export function randomComposition(total: number): { undercover: number; mrwhite: number } {
  const { undercover: du, mrwhite: dw } = defaultDistribution(total);
  const target = du + dw; // total d'imposteurs conseillé
  const impostorsMax = Math.ceil(total / 2) - 1; // civils majorité stricte
  const lo = Math.max(1, target - 1);
  const hi = Math.max(lo, Math.min(impostorsMax, target + 1));
  const impostors = lo + Math.floor(Math.random() * (hi - lo + 1));

  const allowWhite = total >= 5;
  const whiteMax = allowWhite ? Math.min(impostors - 1, total >= 9 ? 2 : 1) : 0;
  const mrwhite = whiteMax > 0 ? Math.floor(Math.random() * (whiteMax + 1)) : 0;
  const undercover = impostors - mrwhite;
  return { undercover, mrwhite };
}

/** Contrôle la validité d'une configuration avant de lancer la partie. */
export function validateSettings(s: Settings): string | null {
  if (s.players < 3) return "Il faut au moins 3 joueurs.";
  // En mode rôles cachés, la composition est tirée au sort (toujours valide).
  if (s.hiddenRoles) return null;
  if (s.undercover < 0 || s.mrwhite < 0) return "Valeurs invalides.";
  const civils = civilsCount(s);
  if (civils < 1) return "Il faut au moins 1 civil.";
  if (s.undercover < 1) return "Il faut au moins 1 undercover.";
  if (civils <= s.undercover + s.mrwhite)
    return "Les civils doivent être majoritaires au départ.";
  return null;
}

/** Mélange (Fisher–Yates) sans muter le tableau d'origine. */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Construit la pioche : une carte par joueur, rôle et mot déjà assignés,
 * positions mélangées. Chaque joueur choisira ensuite une carte au hasard.
 */
export function buildDeck(
  s: Settings,
  wordPair: { civil: string; undercover: string },
): Card[] {
  const roles: Role[] = [];
  for (let i = 0; i < s.undercover; i++) roles.push("undercover");
  for (let i = 0; i < s.mrwhite; i++) roles.push("mrwhite");
  while (roles.length < s.players) roles.push("civil");

  const shuffled = shuffle(roles);
  return shuffled.map((role, index) => ({
    index,
    role,
    word:
      role === "civil"
        ? wordPair.civil
        : role === "undercover"
          ? wordPair.undercover
          : "",
    owner: null,
  }));
}

/**
 * Détermine l'ordre de passage. Mister White (ou à défaut un undercover) ne
 * commence jamais pour ne pas être désavantagé/avantagé au premier tour.
 */
export function speakingOrder(players: Player[]): Player[] {
  const alive = shuffle(players.filter((p) => !p.eliminated));
  const idx = alive.findIndex((p) => p.role === "civil");
  if (idx > 0) {
    const [first] = alive.splice(idx, 1);
    alive.unshift(first);
  }
  return alive;
}

/** Vérifie s'il y a un gagnant après une élimination. */
export function checkWinner(players: Player[]): Winner {
  const alive = players.filter((p) => !p.eliminated);
  const civils = alive.filter((p) => p.role === "civil").length;
  const impostors = alive.filter((p) => p.role !== "civil").length;

  if (impostors === 0) return "civil";
  if (impostors >= civils) return "undercover";
  return null;
}

export const roleLabel: Record<Role, string> = {
  civil: "Civil",
  undercover: "Undercover",
  mrwhite: "Mister White",
};
