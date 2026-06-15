import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { Meal, Profile } from "./types";
import { MEALS } from "./data/meals";
import { Onboarding } from "./components/Onboarding";
import { SwipeDeck } from "./components/SwipeDeck";
import { MatchModal } from "./components/MatchModal";
import { Chat } from "./components/Chat";

type Screen = "onboard" | "deck" | "chat";

export function App() {
  const [screen, setScreen] = useState<Screen>("onboard");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [match, setMatch] = useState<Meal | null>(null);
  const [chatMeal, setChatMeal] = useState<Meal | null>(null);

  // Deterministic allergen filter: drop any meal whose allergen set intersects
  // the user's. Plain set intersection over a shared controlled vocabulary —
  // the user can never see, let alone swipe on, a meal they're allergic to.
  const deck = useMemo(() => {
    if (!profile) return [];
    const blocked = new Set(profile.allergens);
    return MEALS.filter((m) => !m.allergens.some((a) => blocked.has(a)));
  }, [profile]);

  const start = (p: Profile) => {
    setProfile(p);
    setScreen("deck");
  };

  return (
    <div className="app">
      {screen === "onboard" && <Onboarding onDone={start} />}

      {screen === "deck" && profile && (
        <>
          <div className="topbar">
            <span className="brand">
              <span className="swap">Swap</span>
            </span>
          </div>
          <SwipeDeck meals={deck} onMatch={(m) => setMatch(m)} />
        </>
      )}

      {screen === "chat" && chatMeal && (
        <Chat meal={chatMeal} onBack={() => setScreen("deck")} />
      )}

      <AnimatePresence>
        {match && profile && (
          <MatchModal
            yours={profile.offer}
            theirs={match}
            onMessage={() => {
              setChatMeal(match);
              setMatch(null);
              setScreen("chat");
            }}
            onKeepSwiping={() => setMatch(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
