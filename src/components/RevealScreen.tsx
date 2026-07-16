import { motion } from "framer-motion";
import { roleLabel } from "../game";
import type { Action, State } from "../state";

interface Props {
  state: State;
  dispatch: React.Dispatch<Action>;
}

const roleEmoji: Record<string, string> = {
  civil: "😇",
  undercover: "🕶️",
  mrwhite: "🕵️",
};

export function RevealScreen({ state, dispatch }: Props) {
  const p = state.lastEliminated;
  if (!p) return null;

  const hasWinner = !!state.winner;

  return (
    <div className="reveal">
      <h2 className="title">{p.name} est éliminé</h2>

      <motion.div
        className={`role-card role-card--${p.role}`}
        initial={{ rotateY: 180, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 14 }}
      >
        <span className="role-card__emoji">{roleEmoji[p.role]}</span>
        <span className="role-card__role">{roleLabel[p.role]}</span>
        {p.word && <span className="role-card__word">Mot : {p.word}</span>}
      </motion.div>

      {state.mrwhiteGuessedRight && (
        <motion.p
          className="reveal__flash reveal__flash--win"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          🎯 Il a deviné le mot des civils !
        </motion.p>
      )}

      <button
        className="btn btn--primary btn--lg"
        onClick={() => dispatch({ type: "CONTINUE" })}
      >
        {hasWinner ? "Voir le résultat" : "Manche suivante"}
      </button>
    </div>
  );
}
