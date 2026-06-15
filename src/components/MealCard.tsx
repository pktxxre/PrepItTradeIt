import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useAnimationControls,
} from "framer-motion";
import { ALLERGENS, type Meal } from "../types";
import { SmartImage } from "./SmartImage";

type Dir = "like" | "nope";
const THRESHOLD = 110;

export function MealCard({
  meal,
  isTop,
  command,
  onSwipe,
}: {
  meal: Meal;
  isTop: boolean;
  command: Dir | null;
  onSwipe: (dir: Dir) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-16, 16]);
  const likeOpacity = useTransform(x, [20, 130], [0, 1]);
  const nopeOpacity = useTransform(x, [-130, -20], [1, 0]);
  const controls = useAnimationControls();

  const flyOut = (dir: Dir) => {
    controls
      .start({
        x: dir === "like" ? 650 : -650,
        opacity: 0,
        transition: { duration: 0.32, ease: "easeOut" },
      })
      .then(() => onSwipe(dir));
  };

  // Button-driven swipes: parent sets `command` on the top card.
  useEffect(() => {
    if (isTop && command) flyOut(command);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [command, isTop]);

  const safeFor = meal.allergens.length === 0;

  return (
    <motion.div
      className="card"
      style={isTop ? { x, rotate } : undefined}
      animate={controls}
      drag={isTop ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.6}
      onDragEnd={(_, info) => {
        if (info.offset.x > THRESHOLD) flyOut("like");
        else if (info.offset.x < -THRESHOLD) flyOut("nope");
      }}
      initial={isTop ? { scale: 1 } : { scale: 0.95, y: 14 }}
    >
      <SmartImage
        src={meal.photo}
        emoji={meal.emoji}
        className="card-photo"
        fallbackClassName="card-photo-fallback"
      />
      <div className="card-scrim" />

      {isTop && (
        <>
          <motion.div className="stamp like" style={{ opacity: likeOpacity }}>
            WANT
          </motion.div>
          <motion.div className="stamp nope" style={{ opacity: nopeOpacity }}>
            PASS
          </motion.div>
        </>
      )}

      <div className="card-info">
        <h2 className="card-dish">{meal.dish}</h2>
        <div className="card-meta">
          <span>{meal.cook}</span>
          <span className="dot">•</span>
          <span>{meal.distanceMi} mi</span>
          <span className="dot">•</span>
          <span>made today</span>
        </div>
        <div className="ingredients">{meal.ingredients.join(" · ")}</div>
        <div className="allergen-badges">
          {safeFor ? (
            <span className="badge safe">no listed allergens</span>
          ) : (
            ALLERGENS.filter((a) => meal.allergens.includes(a)).map((a) => (
              <span className="badge" key={a}>
                {a}
              </span>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
}
