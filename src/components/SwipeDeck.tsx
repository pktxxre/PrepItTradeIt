import { useState } from "react";
import type { Meal } from "../types";
import { MealCard } from "./MealCard";

type Dir = "like" | "nope";

export function SwipeDeck({
  meals,
  onMatch,
}: {
  meals: Meal[];
  onMatch: (meal: Meal) => void;
}) {
  const [index, setIndex] = useState(0);
  const [command, setCommand] = useState<Dir | null>(null);

  const handleSwipe = (dir: Dir) => {
    const meal = meals[index];
    setCommand(null);
    setIndex((i) => i + 1);
    if (dir === "like" && meal?.willMatch) onMatch(meal);
  };

  if (index >= meals.length) {
    return (
      <div className="center-screen">
        <div className="big">🍱</div>
        <h2>You’re all caught up</h2>
        <p>Check back when more cooks near you finish their prep.</p>
      </div>
    );
  }

  // Render a small stack: top card last in the DOM so it sits on top.
  const stack = meals.slice(index, index + 3).reverse();

  return (
    <div className="deck-wrap">
      <div className="deck">
        {stack.map((meal) => {
          const isTop = meal.id === meals[index].id;
          return (
            <MealCard
              key={meal.id}
              meal={meal}
              isTop={isTop}
              command={isTop ? command : null}
              onSwipe={handleSwipe}
            />
          );
        })}
      </div>

      <div className="deck-actions">
        <button
          className="round nope"
          onClick={() => setCommand("nope")}
          aria-label="Pass"
        >
          ✕
        </button>
        <button
          className="round like"
          onClick={() => setCommand("like")}
          aria-label="Want to trade"
        >
          ♥
        </button>
      </div>
    </div>
  );
}
