import { motion } from "framer-motion";
import type { Meal, OfferMeal } from "../types";
import { SmartImage } from "./SmartImage";

export function MatchModal({
  yours,
  theirs,
  onMessage,
  onKeepSwiping,
}: {
  yours: OfferMeal;
  theirs: Meal;
  onMessage: () => void;
  onKeepSwiping: () => void;
}) {
  return (
    <motion.div
      className="match-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="match-title"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.05 }}
      >
        It’s a match!
      </motion.div>
      <p className="match-sub">
        You and {theirs.cook} both want what the other made.
      </p>

      <div className="match-meals">
        <motion.div
          className="match-meal"
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.18 }}
        >
          <SmartImage
            src={yours.photo}
            emoji={yours.emoji}
            className="match-thumb"
          />
          <div className="label">Your {yours.dish}</div>
        </motion.div>

        <motion.div
          className="match-arrows"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.42, type: "spring", stiffness: 400 }}
        >
          🔁
        </motion.div>

        <motion.div
          className="match-meal"
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.18 }}
        >
          <SmartImage
            src={theirs.photo}
            emoji={theirs.emoji}
            className="match-thumb"
          />
          <div className="label">
            {theirs.cook}’s {theirs.dish}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="match-actions"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.55 }}
      >
        <button className="btn btn-primary" onClick={onMessage}>
          Message {theirs.cook}
        </button>
        <button className="btn btn-ghost" onClick={onKeepSwiping}>
          Keep swiping
        </button>
      </motion.div>
    </motion.div>
  );
}
