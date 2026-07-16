// Machine à états (reducer) de la partie.
import {
  buildDeck,
  checkWinner,
  defaultDistribution,
  randomComposition,
  speakingOrder,
  type Card,
  type Player,
  type Settings,
  type Winner,
} from "./game";
import { CATEGORIES, randomWordPair, type WordPair } from "./words";

export type Phase =
  | "setup"
  | "deal"
  | "order"
  | "discuss"
  | "vote"
  | "reveal"
  | "mrwhiteGuess"
  | "gameover";

export interface State {
  phase: Phase;
  settings: Settings;
  wordPair: WordPair;
  deck: Card[];
  players: Player[];
  order: Player[];
  round: number;
  lastEliminated: Player | null;
  mrwhiteGuessedRight: boolean;
  winner: Winner;
}

export type Action =
  | { type: "START"; settings: Settings }
  | { type: "CONFIRM_PICK"; cardIndex: number; name: string }
  | { type: "GO_DISCUSS" }
  | { type: "GO_VOTE" }
  | { type: "ELIMINATE"; playerId: number }
  | { type: "MRWHITE_GUESS"; guess: string }
  | { type: "CONTINUE" }
  | { type: "REPLAY" }
  | { type: "NEW_GAME" };

const defaultSettings: Settings = {
  players: 4,
  ...defaultDistribution(4),
  categories: CATEGORIES.map((c) => c.id),
  hiddenRoles: false,
};

/** Résout la composition concrète : tirée au sort si le mode mystère est actif. */
function resolveComposition(s: Settings): Settings {
  return s.hiddenRoles ? { ...s, ...randomComposition(s.players) } : s;
}

export function initialState(): State {
  return {
    phase: "setup",
    settings: defaultSettings,
    wordPair: { civil: "", undercover: "", category: "food" },
    deck: [],
    players: [],
    order: [],
    round: 1,
    lastEliminated: null,
    mrwhiteGuessedRight: false,
    winner: null,
  };
}

function normalize(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "START": {
      const settings = resolveComposition(action.settings);
      const wordPair = randomWordPair(settings.categories);
      const deck = buildDeck(settings, wordPair);
      return {
        ...initialState(),
        phase: "deal",
        settings,
        wordPair,
        deck,
      };
    }

    case "CONFIRM_PICK": {
      const deck = state.deck.map((c) =>
        c.index === action.cardIndex ? { ...c, owner: action.name } : c,
      );
      const card = deck.find((c) => c.index === action.cardIndex)!;
      const player: Player = {
        id: state.players.length,
        name: action.name,
        role: card.role,
        word: card.word,
        cardIndex: card.index,
        eliminated: false,
      };
      const players = [...state.players, player];
      const allTaken = players.length === state.settings.players;
      return {
        ...state,
        deck,
        players,
        phase: allTaken ? "order" : "deal",
        order: allTaken ? speakingOrder(players) : state.order,
      };
    }

    case "GO_DISCUSS":
      return { ...state, phase: "discuss" };

    case "GO_VOTE":
      return { ...state, phase: "vote" };

    case "ELIMINATE": {
      const players = state.players.map((p) =>
        p.id === action.playerId ? { ...p, eliminated: true } : p,
      );
      const eliminated = players.find((p) => p.id === action.playerId)!;
      if (eliminated.role === "mrwhite") {
        // Mister White éliminé : il tente de deviner le mot des civils.
        return {
          ...state,
          players,
          lastEliminated: eliminated,
          phase: "mrwhiteGuess",
        };
      }
      const winner = checkWinner(players);
      return {
        ...state,
        players,
        lastEliminated: eliminated,
        winner,
        phase: "reveal",
      };
    }

    case "MRWHITE_GUESS": {
      const right = normalize(action.guess) === normalize(state.wordPair.civil);
      if (right) {
        return {
          ...state,
          mrwhiteGuessedRight: true,
          winner: "mrwhite",
          phase: "reveal",
        };
      }
      const winner = checkWinner(state.players);
      return {
        ...state,
        mrwhiteGuessedRight: false,
        winner,
        phase: "reveal",
      };
    }

    case "CONTINUE": {
      if (state.winner) return { ...state, phase: "gameover" };
      return {
        ...state,
        round: state.round + 1,
        order: speakingOrder(state.players),
        lastEliminated: null,
        mrwhiteGuessedRight: false,
        phase: "discuss",
      };
    }

    case "REPLAY": {
      // Rejoue avec les mêmes réglages (composition re-tirée si mode mystère).
      const settings = resolveComposition(state.settings);
      const wordPair = randomWordPair(settings.categories);
      const deck = buildDeck(settings, wordPair);
      return {
        ...initialState(),
        phase: "deal",
        settings,
        wordPair,
        deck,
      };
    }

    case "NEW_GAME":
      return { ...initialState(), settings: state.settings };

    default:
      return state;
  }
}
