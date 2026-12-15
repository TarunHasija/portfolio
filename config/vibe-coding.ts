import type { ReactNode } from "react";

export type BentoCard = {
  id: string;
  placement: string;
  title?: string;
  demo?: "composer";
  content: ReactNode;
  expandedContent: ReactNode;
  details: ReactNode;
};

// Populate each slot independently; the remaining cards are intentionally empty.
const emptyCard = (id: string, placement: string): BentoCard => ({
  id, placement, content: null, expandedContent: null, details: null,
});

export const vibeCards: BentoCard[] = [
  { ...emptyCard("vibe-1", "vibe-one"), title: "Composer", demo: "composer" },
  emptyCard("vibe-2", "vibe-two"),
  emptyCard("vibe-3", "vibe-three"),
  emptyCard("vibe-4", "vibe-four"),
  emptyCard("vibe-5", "vibe-five"),
  emptyCard("vibe-6", "vibe-six"),
];
