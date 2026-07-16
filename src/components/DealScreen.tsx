import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Card } from "../game";
import type { Action, State } from "../state";

interface Props {
  state: State;
  dispatch: React.Dispatch<Action>;
}

type Step = "name" | "word";

export function DealScreen({ state, dispatch }: Props) {
  const [picking, setPicking] = useState<Card | null>(null);
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");

  const taken = state.deck.filter((c) => c.owner).length;
  const total = state.settings.players;
  const usedNames = state.players.map((p) => p.name.toLowerCase());

  const openCard = (card: Card) => {
    if (card.owner) return;
    setPicking(card);
    setStep("name");
    setName("");
  };

  const confirmName = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (usedNames.includes(trimmed.toLowerCase())) return;
    setStep("word");
  };

  const memorized = () => {
    if (!picking) return;
    dispatch({ type: "CONFIRM_PICK", cardIndex: picking.index, name: name.trim() });
    setPicking(null);
  };

  const nameError =
    name.trim() && usedNames.includes(name.trim().toLowerCase())
      ? "Ce nom est déjà pris."
      : null;

  return (
    <div className="deal">
      <header className="deal__head">
        <h2 className="title">Choisissez une carte</h2>
        <p className="counter">
          {taken} / {total} joueurs prêts
        </p>
        <div className="progress">
          <motion.div
            className="progress__bar"
            animate={{ width: `${(taken / total) * 100}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
        </div>
        <p className="hint">Passez le téléphone au joueur suivant après chaque carte.</p>
      </header>

      <div className="cards-grid">
        {state.deck.map((card) => (
          <motion.button
            key={card.index}
            className={`gamecard ${card.owner ? "gamecard--taken" : ""}`}
            onClick={() => openCard(card)}
            disabled={!!card.owner}
            whileTap={card.owner ? {} : { scale: 0.94 }}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: card.index * 0.04, type: "spring", stiffness: 260, damping: 20 }}
          >
            {card.owner ? (
              <span className="gamecard__owner">
                <span className="gamecard__check">✓</span>
                {card.owner}
              </span>
            ) : (
              <span className="gamecard__face">{card.index + 1}</span>
            )}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {picking && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => step === "name" && setPicking(null)}
          >
            <motion.div
              className="modal"
              initial={{ scale: 0.85, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.85, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              {step === "name" ? (
                <>
                  <h3 className="modal__title">Quel est ton prénom ?</h3>
                  <input
                    className="input"
                    autoFocus
                    value={name}
                    maxLength={16}
                    placeholder="Ton prénom"
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && confirmName()}
                  />
                  {nameError && <p className="error">{nameError}</p>}
                  <div className="modal__actions">
                    <button className="btn btn--ghost" onClick={() => setPicking(null)}>
                      Annuler
                    </button>
                    <button
                      className="btn btn--primary"
                      onClick={confirmName}
                      disabled={!name.trim() || !!nameError}
                    >
                      Voir mon mot
                    </button>
                  </div>
                </>
              ) : (
                <WordReveal card={picking} name={name.trim()} onDone={memorized} />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function WordReveal({
  card,
  name,
  onDone,
}: {
  card: Card;
  name: string;
  onDone: () => void;
}) {
  const isWhite = card.word === "";
  return (
    <div className="reveal-word">
      <p className="reveal-word__hello">Salut {name} 👋</p>
      {isWhite ? (
        <motion.div
          className="word-box word-box--white"
          initial={{ rotateY: 90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
        >
          <span className="word-box__eyebrow">Tu es</span>
          <span className="word-box__word">Mister White</span>
          <span className="word-box__note">
            Pas de mot ! Écoute, bluffe et fais semblant d'en avoir un.
          </span>
        </motion.div>
      ) : (
        <motion.div
          className="word-box"
          initial={{ rotateY: 90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
        >
          <span className="word-box__eyebrow">Ton mot secret</span>
          <span className="word-box__word">{card.word}</span>
          <span className="word-box__note">Garde-le pour toi. Ne le montre à personne.</span>
        </motion.div>
      )}
      <button className="btn btn--primary btn--lg" onClick={onDone}>
        C'est mémorisé, je cache
      </button>
    </div>
  );
}
