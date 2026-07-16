import { useState } from "react";
import { motion } from "framer-motion";
import {
  civilsCount,
  defaultDistribution,
  validateSettings,
  type Settings,
} from "../game";

interface Props {
  settings: Settings;
  onStart: (settings: Settings) => void;
}

const MIN_PLAYERS = 3;
const MAX_PLAYERS = 20;

export function SetupScreen({ settings, onStart }: Props) {
  const [s, setS] = useState<Settings>(settings);

  const setPlayers = (players: number) => {
    const clamped = Math.max(MIN_PLAYERS, Math.min(MAX_PLAYERS, players));
    // On réapplique la répartition conseillée quand on change le nb de joueurs.
    setS({ players: clamped, ...defaultDistribution(clamped) });
  };

  const setUndercover = (n: number) =>
    setS((prev) => ({ ...prev, undercover: Math.max(0, n) }));
  const setMrwhite = (n: number) =>
    setS((prev) => ({ ...prev, mrwhite: Math.max(0, n) }));

  const error = validateSettings(s);
  const civils = civilsCount(s);

  return (
    <div className="setup">
      <motion.header
        className="brand"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
      >
        <div className="brand__mask">🎭</div>
        <h1 className="brand__title">UNDERCOVER</h1>
        <p className="brand__subtitle">Le party game de bluff</p>
      </motion.header>

      <section className="card panel">
        <Stepper
          label="Joueurs"
          value={s.players}
          min={MIN_PLAYERS}
          max={MAX_PLAYERS}
          onChange={setPlayers}
          accent="civil"
        />
        <Stepper
          label="Undercover"
          value={s.undercover}
          min={1}
          max={s.players - 1}
          onChange={setUndercover}
          accent="undercover"
        />
        <Stepper
          label="Mister White"
          value={s.mrwhite}
          min={0}
          max={s.players - 1}
          onChange={setMrwhite}
          accent="mrwhite"
        />

        <div className="repartition">
          <Chip label="Civils" value={civils} tone="civil" />
          <Chip label="Undercover" value={s.undercover} tone="undercover" />
          <Chip label="Mr White" value={s.mrwhite} tone="mrwhite" />
        </div>
      </section>

      {error && <p className="error">{error}</p>}

      <motion.button
        className="btn btn--primary btn--lg"
        disabled={!!error}
        onClick={() => onStart(s)}
        whileTap={{ scale: 0.96 }}
      >
        Lancer la partie
      </motion.button>

      <p className="hint">
        Un seul téléphone qui passe de main en main. Répartition conseillée
        pré-remplie, ajustable à volonté.
      </p>
    </div>
  );
}

interface StepperProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  accent: "civil" | "undercover" | "mrwhite";
}

function Stepper({ label, value, min, max, onChange, accent }: StepperProps) {
  return (
    <div className={`stepper stepper--${accent}`}>
      <span className="stepper__label">{label}</span>
      <div className="stepper__controls">
        <button
          className="stepper__btn"
          onClick={() => onChange(value - 1)}
          disabled={value <= min}
          aria-label={`Moins de ${label}`}
        >
          −
        </button>
        <span className="stepper__value">{value}</span>
        <button
          className="stepper__btn"
          onClick={() => onChange(value + 1)}
          disabled={value >= max}
          aria-label={`Plus de ${label}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

function Chip({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: string;
}) {
  return (
    <div className={`chip chip--${tone}`}>
      <span className="chip__value">{value}</span>
      <span className="chip__label">{label}</span>
    </div>
  );
}
