import { motion } from "framer-motion";
import type { Action, State } from "../state";

interface Props {
  state: State;
  dispatch: React.Dispatch<Action>;
}

export function OrderScreen({ state, dispatch }: Props) {
  return (
    <div className="order">
      <h2 className="title">Ordre de passage</h2>
      <p className="hint">
        Chacun son tour, décrivez votre mot à voix haute sans le dire — soyez
        malin !
      </p>

      <ol className="order-list">
        {state.order.map((p, i) => (
          <motion.li
            key={p.id}
            className="order-item"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <span className="order-item__num">{i + 1}</span>
            <span className="order-item__name">{p.name}</span>
          </motion.li>
        ))}
      </ol>

      <button
        className="btn btn--primary btn--lg"
        onClick={() => dispatch({ type: "GO_DISCUSS" })}
      >
        Commencer les discussions
      </button>
    </div>
  );
}
