import { motion } from "framer-motion";
import type { Action, State } from "../state";

interface Props {
  state: State;
  dispatch: React.Dispatch<Action>;
}

export function DiscussScreen({ state, dispatch }: Props) {
  const alive = state.players.filter((p) => !p.eliminated);

  return (
    <div className="discuss">
      <span className="round-badge">Manche {state.round}</span>
      <h2 className="title">Débat en cours</h2>
      <p className="hint">
        Chacun décrit son mot, on argumente, on accuse… puis on vote pour
        éliminer un suspect.
      </p>

      <motion.div
        className="pulse-icon"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        🗣️
      </motion.div>

      <div className="order-recap">
        <p className="order-recap__title">Ordre de passage</p>
        <div className="order-recap__names">
          {state.order.map((p, i) => (
            <span key={p.id} className="order-recap__name">
              {i + 1}. {p.name}
            </span>
          ))}
        </div>
      </div>

      <p className="counter">{alive.length} joueurs encore en lice</p>

      <button
        className="btn btn--danger btn--lg"
        onClick={() => dispatch({ type: "GO_VOTE" })}
      >
        Passer au vote
      </button>
    </div>
  );
}
