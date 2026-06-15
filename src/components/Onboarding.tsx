import { useState } from "react";
import { ALLERGENS, type Allergen, type Profile } from "../types";
import { OFFER_MEALS } from "../data/meals";
import { SmartImage } from "./SmartImage";

export function Onboarding({ onDone }: { onDone: (p: Profile) => void }) {
  const [name, setName] = useState("");
  const [offerId, setOfferId] = useState<string | null>(null);
  const [allergens, setAllergens] = useState<Allergen[]>([]);

  const toggle = (a: Allergen) =>
    setAllergens((cur) =>
      cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a],
    );

  const ready = name.trim().length > 0 && offerId !== null;

  const submit = () => {
    const offer = OFFER_MEALS.find((m) => m.id === offerId);
    if (!ready || !offer) return;
    onDone({ name: name.trim(), offer, allergens });
  };

  return (
    <>
      <div className="topbar">
        <span className="brand">
          <span className="swap">Swap</span>
        </span>
      </div>
      <p className="tagline">You cooked once. Trade it for variety.</p>

      <div className="onboard">
        <div className="section-label">Your name</div>
        <input
          className="input"
          placeholder="e.g. Alex"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="off"
        />

        <div className="section-label">What did you meal prep?</div>
        <div className="offer-grid">
          {OFFER_MEALS.map((m) => (
            <div
              key={m.id}
              className={`offer-card ${offerId === m.id ? "selected" : ""}`}
              onClick={() => setOfferId(m.id)}
            >
              <SmartImage
                src={m.photo}
                emoji={m.emoji}
                className="offer-thumb"
              />
              <div className="offer-name">{m.dish}</div>
            </div>
          ))}
        </div>

        <div className="section-label">Any allergies?</div>
        <div className="chips">
          {ALLERGENS.map((a) => (
            <button
              key={a}
              className={`chip ${allergens.includes(a) ? "on" : ""}`}
              onClick={() => toggle(a)}
              type="button"
            >
              {a}
            </button>
          ))}
        </div>
        <p className="allergen-note">
          We’ll hide any meal that contains these. You’ll never see it.
        </p>

        <div className="onboard-footer">
          <button className="btn btn-primary" disabled={!ready} onClick={submit}>
            Start swiping →
          </button>
        </div>
      </div>
    </>
  );
}
