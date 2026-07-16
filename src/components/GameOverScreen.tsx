import { motion } from "framer-motion";
import { roleLabel, type Winner } from "../game";
import type { Action, State } from "../state";

interface Props {
  state: State;
  dispatch: React.Dispatch<Action>;
}

const winnerText: Record<Exclude<Winner, null>, { title: string; emoji: string }> = {
  civil: { title: "Les Civils gagnent !", emoji: "😇" },
  undercover: { title: "Les Undercover gagnent !", emoji: "🕶️" },
  mrwhite: { title: "Mister White gagne !", emoji: "🕵️" },
};

export function GameOverScreen({ state, dispatch }: Props) {
  const w = state.winner ? winnerText[state.winner] : null;

  return (
    <div className="gameover">
      <div className="confetti" aria-hidden>
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.span
            key={i}
            className="confetti__piece"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 420, opacity: [0, 1, 1, 0], rotate: 360 }}
            transition={{
              duration: 2.4 + (i % 5) * 0.3,
              repeat: Infinity,
              delay: (i % 8) * 0.2,
            }}
            style={{ left: `${(i * 4.1) % 100}%` }}
          />
        ))}
      </div>

      <motion.div
        className="gameover__banner"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
      >
        <span className="gameover__emoji">{w?.emoji}</span>
        <h1 className="gameover__title">{w?.title}</h1>
      </motion.div>

      <div className="wordpair">
        <span className="wordpair__item wordpair__item--civil">
          Civils : <b>{state.wordPair.civil}</b>
        </span>
        <span className="wordpair__item wordpair__item--undercover">
          Undercover : <b>{state.wordPair.undercover}</b>
        </span>
      </div>

      <ul className="roster">
        {state.players.map((p) => (
          <li
            key={p.id}
            className={`roster__item roster__item--${p.role} ${
              p.eliminated ? "roster__item--out" : ""
            }`}
          >
            <span className="roster__name">{p.name}</span>
            <span className="roster__role">{roleLabel[p.role]}</span>
          </li>
        ))}
      </ul>

      <div className="gameover__actions">
        <button
          className="btn btn--primary btn--lg"
          onClick={() => dispatch({ type: "REPLAY" })}
        >
          Rejouer
        </button>
        <button className="btn btn--ghost" onClick={() => dispatch({ type: "NEW_GAME" })}>
          Nouvelle configuration
        </button>
      </div>
    </div>
  );
}
