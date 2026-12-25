import type { ReactNode } from "react";
import type { ComponentIcon } from "./types";

export type BentoCard = {
  id: string;
  placement: string;
  title?: string;
  summary?: string;
  attribution?: string;
  icon?: ComponentIcon;
  demo?: "composer" | "user-card" | "starlight" | "folder-stack";
  content: ReactNode;
  expandedContent: ReactNode;
  details: ReactNode;
};

// Populate each slot independently; the remaining cards are intentionally empty.
const emptyCard = (id: string, placement: string): BentoCard => ({
  id, placement, content: null, expandedContent: null, details: null,
});

export const vibeCards: BentoCard[] = [
  {
    ...emptyCard("magica-composer", "vibe-one"),
    title: "Magica Composer",
    attribution: "For Magica",
    summary: "An interactive composer with attachments, contextual menus, and thoughtful motion.",
    icon: "prompt",
    demo: "composer",
  },
  {
    ...emptyCard("hicollege-user-card", "vibe-two"),
    title: "HiCollege UserCard",
    attribution: "For HiCollege",
    summary: "Two sides of a personality: a light Work face and a dark Fun face with a 3D flip.",
    icon: "reactions",
    demo: "user-card",
  },
  {
    ...emptyCard("starlights", "vibe-three"),
    title: "Starlights",
    attribution: "For HiCollege",
    summary: "An animated onboarding collage with staggered entrances, floating artwork, and spring interactions.",
    icon: "sparkles",
    demo: "starlight",
  },
  {
    ...emptyCard("folder-stack", "vibe-four"),
    title: "Folder Stack",
    attribution: "Miscellaneous",
    summary: "A colorful folder stack with individual hover lifts and tactile interactions.",
    icon: "folder",
    demo: "folder-stack",
  },
  emptyCard("playground-slot-5", "vibe-five"),
  emptyCard("playground-slot-6", "vibe-six"),
];
