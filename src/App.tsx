import { useReducer } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { initialState, reducer } from "./state";
import { SetupScreen } from "./components/SetupScreen";
import { DealScreen } from "./components/DealScreen";
import { OrderScreen } from "./components/OrderScreen";
import { DiscussScreen } from "./components/DiscussScreen";
import { VoteScreen } from "./components/VoteScreen";
import { MrWhiteScreen } from "./components/MrWhiteScreen";
import { RevealScreen } from "./components/RevealScreen";
import { GameOverScreen } from "./components/GameOverScreen";

const screenVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

export function App() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  return (
    <div className="app">
      <div className="app__bg" aria-hidden />
      <AnimatePresence mode="wait">
        <motion.main
          key={state.phase}
          className="screen"
          variants={screenVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          {state.phase === "setup" && (
            <SetupScreen
              settings={state.settings}
              onStart={(settings) => dispatch({ type: "START", settings })}
            />
          )}
          {state.phase === "deal" && (
            <DealScreen state={state} dispatch={dispatch} />
          )}
          {state.phase === "order" && (
            <OrderScreen state={state} dispatch={dispatch} />
          )}
          {state.phase === "discuss" && (
            <DiscussScreen state={state} dispatch={dispatch} />
          )}
          {state.phase === "vote" && (
            <VoteScreen state={state} dispatch={dispatch} />
          )}
          {state.phase === "mrwhiteGuess" && (
            <MrWhiteScreen state={state} dispatch={dispatch} />
          )}
          {state.phase === "reveal" && (
            <RevealScreen state={state} dispatch={dispatch} />
          )}
          {state.phase === "gameover" && (
            <GameOverScreen state={state} dispatch={dispatch} />
          )}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
