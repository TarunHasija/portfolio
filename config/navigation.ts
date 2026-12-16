import type { SiteNavigationItem } from "@/config/types";

export const navigationConfig = {
  label: "Site navigation",
  menu: "Menu",
  close: "Close navigation",
  search: "Open command palette",
  backToTop: "Back to top",
  githubLabel: "View Tarun Hasija on GitHub (opens in a new tab)",
};

export const navigationItems: SiteNavigationItem[] = [
  { id: "home", label: "Home", href: "/", icon: "home", order: 0 },
  { id: "components", label: "Playground", href: "/vibe-coding", icon: "stack", order: 1 },
  { id: "about", label: "About", href: "/#about", icon: "testimonial", order: 2 },
  { id: "connect", label: "Connect", href: "/#socials", icon: "sparkles", order: 3 },
];
