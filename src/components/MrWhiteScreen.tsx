import { useState } from "react";
import { motion } from "framer-motion";
import type { Action, State } from "../state";

interface Props {
  state: State;
  dispatch: React.Dispatch<Action>;
}

export function MrWhiteScreen({ state, dispatch }: Props) {
  const [guess, setGuess] = useState("");
  const eliminated = state.lastEliminated;

  return (
    <div className="mrwhite">
      <motion.div
        className="mrwhite__icon"
        initial={{ rotate: -10, scale: 0.8 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
      >
        🕵️
      </motion.div>
      <h2 className="title">{eliminated?.name} était Mister White !</h2>
      <p className="hint">
        Dernière chance : devine le mot des civils pour voler la victoire.
      </p>

      <input
        className="input input--center"
        autoFocus
        value={guess}
        placeholder="Le mot des civils…"
        onChange={(e) => setGuess(e.target.value)}
        onKeyDown={(e) =>
          e.key === "Enter" && guess.trim() && dispatch({ type: "MRWHITE_GUESS", guess })
        }
      />

      <button
        className="btn btn--primary btn--lg"
        disabled={!guess.trim()}
        onClick={() => dispatch({ type: "MRWHITE_GUESS", guess })}
      >
        Valider ma réponse
      </button>
      <button
        className="btn btn--ghost"
        onClick={() => dispatch({ type: "MRWHITE_GUESS", guess: "" })}
      >
        Passer (aucune idée)
      </button>
    </div>
  );
}
