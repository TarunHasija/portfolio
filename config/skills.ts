import type { SkillCategoryConfig, SkillItem } from "@/config/types";

export const skillsSectionConfig = {
  title: "Skills & tools",
  categories: [
    { id: "language", label: "Design" },
    { id: "frontend", label: "Development" },
    { id: "backend", label: "Tools" },
  ] as SkillCategoryConfig[],
};
// `enabled: false` hides a chip without deleting it; remove the flag to show it again.
export const skillsConfig: SkillItem[] = [
  { id: "figma", name: "Figma", icon: "figma", category: "language", order: 1 },
  { id: "figjam", name: "FigJam", icon: "figma", category: "language", order: 1.5 },
  { id: "product-design", name: "Product design", icon: "design", category: "language", order: 2 },
  { id: "design-systems", name: "Design systems", icon: "systems", category: "language", order: 3 },
  { id: "prototyping", name: "Prototyping", icon: "prototyping", category: "language", order: 4 },
  { id: "ux-research", name: "UX research", icon: "research", category: "language", order: 5 },
  { id: "flutter", name: "Flutter", icon: "flutter", category: "frontend", order: 6 },
  { id: "dart", name: "Dart", icon: "dart", category: "frontend", order: 7 },
  { id: "firebase", name: "Firebase", icon: "firebase", category: "frontend", order: 8 },
  { id: "git", name: "Git", icon: "git", category: "frontend", order: 9, enabled: false },
  { id: "github", name: "GitHub", icon: "github", category: "frontend", order: 10, enabled: false },
  { id: "notion", name: "Notion", icon: "notion", category: "backend", order: 11, enabled: false },
  { id: "claude", name: "Claude", icon: "claude", category: "backend", order: 12 },
  { id: "design-md", name: "design.md", icon: "markdown", category: "backend", order: 13 },
  { id: "chatgpt", name: "ChatGPT", icon: "chatgpt", category: "backend", order: 14, enabled: false },
  { id: "agentic-ai", name: "Agentic AI", icon: "ai", category: "backend", order: 15, enabled: false },
];
