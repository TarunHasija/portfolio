import type { SocialLink } from "@/config/types";

// Verified from the supplied LinkedIn profile and its linked public portfolio.
export const socialSectionConfig = { title: "Connect" };
export const socialsConfig: SocialLink[] = [
  { id: "linkedin", platform: "LinkedIn", handle: "Tarun Hasija", href: "https://www.linkedin.com/in/tarun-hasija9/", icon: "linkedin", action: "external", order: 1 },
  { id: "github", platform: "GitHub", handle: "@TarunHasija", href: "https://github.com/TarunHasija", icon: "github", action: "external", order: 2 },
  { id: "behance", platform: "Behance", handle: "@tarunhasija", href: "https://www.behance.net/tarunhasija", icon: "behance", action: "external", order: 3 },
  { id: "peerlist", platform: "Peerlist", handle: "@tarunhasija", href: "https://peerlist.io/tarunhasija", icon: "peerlist", action: "external", order: 4 },
  { id: "email", platform: "Email", handle: "ihasijatarun@gmail.com", href: "mailto:ihasijatarun@gmail.com", icon: "gmail", action: "mailto", tooltipDefault: "Send email", order: 5 },
  { id: "resume", platform: "Résumé", handle: "Download PDF", href: "/TarunHasija_resume.pdf", icon: "portfolio", action: "download", tooltipDefault: "Download résumé", order: 6 },
];
