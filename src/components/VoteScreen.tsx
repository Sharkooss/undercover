import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Action, State } from "../state";

interface Props {
  state: State;
  dispatch: React.Dispatch<Action>;
}

export function VoteScreen({ state, dispatch }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const alive = state.players.filter((p) => !p.eliminated);
  const target = alive.find((p) => p.id === selected) ?? null;

  return (
    <div className="vote">
      <h2 className="title">Qui éliminer ?</h2>
      <p className="hint">Sélectionnez le joueur que le groupe souhaite éliminer.</p>

      <div className="vote-list">
        {alive.map((p) => (
          <motion.button
            key={p.id}
            className={`vote-item ${selected === p.id ? "vote-item--selected" : ""}`}
            onClick={() => setSelected(p.id)}
            whileTap={{ scale: 0.97 }}
          >
            <span className="vote-item__avatar">{p.name.charAt(0).toUpperCase()}</span>
            <span className="vote-item__name">{p.name}</span>
            {selected === p.id && <span className="vote-item__mark">🎯</span>}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {target && (
          <motion.div
            className="vote-confirm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <button
              className="btn btn--danger btn--lg"
              onClick={() => dispatch({ type: "ELIMINATE", playerId: target.id })}
            >
              Éliminer {target.name}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
