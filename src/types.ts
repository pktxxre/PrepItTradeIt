// The controlled allergen vocabulary. Onboarding checklist and every seed
// meal's `allergens` array both draw from this exact set, so filtering is a
// plain set intersection — no free-text parsing, nothing to misfire on stage.
export const ALLERGENS = [
  "peanuts",
  "tree nuts",
  "dairy",
  "eggs",
  "gluten",
  "soy",
  "shellfish",
  "fish",
  "sesame",
] as const;

export type Allergen = (typeof ALLERGENS)[number];

export interface Meal {
  id: string;
  cook: string;
  dish: string;
  emoji: string; // fallback when the photo can't load — demo never shows a broken image
  photo: string;
  distanceMi: number;
  ingredients: string[];
  allergens: Allergen[];
  // When true, swiping right on this card always fires a match. Guaranteed-match
  // cards are kept allergen-free so the allergen filter can never remove them.
  willMatch: boolean;
  // Pre-scripted replies the cook sends in the post-match chat.
  replies: string[];
}

// The meals the user can pick to offer (display-only — shown in the match reveal).
export interface OfferMeal {
  id: string;
  dish: string;
  emoji: string;
  photo: string;
}

export interface Profile {
  name: string;
  offer: OfferMeal;
  allergens: Allergen[];
}
