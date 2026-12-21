import type {
  FooterConfig,
  PersonalInfo,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";

export const siteUrl = "http://localhost:3000";

export const personalClientConfig: PersonalInfo = {
  fullName: "Tarun Hasija",
  firstName: "Tarun",
  avatar: {
    src: "/images/projects/profile.webp",
    alt: "Tarun Hasija",
    fallback: "TH",
  },
  location: {
    label: "Greater Delhi Area, India",
    timeZone: "Asia/Kolkata",
  },
  githubUsername: "TarunHasija",
};

export const bannerClientConfig: PortfolioConfig["banner"] = {
  imageSrc: "/images/profile-banner-cutout.webp",
  imageAlt: "Paper cutouts of a keyboard, notebook, paper plane, and coffee cup",
  openSourceUrl: "https://github.com/TarunHasija",
  openSourceTooltip: "Explore my GitHub projects",
  themeToggleLabel: "Toggle theme",
  themeShortcut: "D",
  themeTooltip: "Toggle theme",
};

export const footerClientConfig: FooterConfig = {
  quote: "Design is not just what it looks like and feels like. Design is how it works.",
  attribution: "Steve Jobs",
  credit: "Made with <3 and lots of tea",
  artwork: {
    src: "/images/footer-garden-strip.webp",
    width: 1264,
    height: 600,
  },
};

export const trazoColophonConfig: TrazoColophonConfig = {
  label: "Explore the Trazo sticker library",
  ctaLabel: "Explore Trazo",
  href: "https://trazo.akoder.xyz/library",
};
