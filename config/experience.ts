import type { ExperienceItem } from "@/config/types";

// Résumé is authoritative where public profiles differ:
// https://flowcv.com/resume/7eirnpehqq
// Additional role details: https://tarunhasija.notion.site/tarunhasija
export const experienceSectionConfig = { title: "Experience" };
export const experienceConfig: ExperienceItem[] = [
  {
    id: "galaxy",
    role: "UI/UX Designer Intern",
    company: "Galaxy",
    period: "May 2026 — Present",
    summary: "Designing AI and agentic product experiences across web and mobile, from early user flows to production UI.",
    highlights: [
      "Design chat, media-library, project-management, onboarding and AI-tool workflows.",
      "Create wireframes, visual designs and interactive prototypes that make complex workflows easier to navigate.",
      "Build and maintain design-system tokens, typography, spacing, reusable components and interaction guidelines.",
      "Refine navigation, information hierarchy and accessibility through UI reviews and feature redesigns.",
      "Work with product and engineering teams on feature definitions, design handoff and implementation QA.",
      "Contribute Flutter features and UI fixes to carry design details through to the shipped product.",
    ],
    order: 1,
  },
  {
    id: "misfits-engineer",
    role: "Software Engineer",
    company: "Misfits",
    period: "Aug 2025 — Apr 2026",
    summary: "Shipped Flutter product features and helped shape the app’s architecture, performance and user experience.",
    highlights: [
      "Delivered 150+ production pull requests across Flutter and Go, with an emphasis on maintainable code.",
      "Migrated state management from GetX to Riverpod with Clean Architecture for modular, scalable data flows.",
      "Built VenueBuddy by Misfits end to end using Flutter, GetX and MVC, with releases on the App Store and Google Play.",
      "Maintained VenueBuddy after launch through fixes and patch releases.",
      "Improved payment flows, file uploads, media handling and app performance, and assisted with Go API integrations.",
      "Collaborated with product, design and backend teams to refine interfaces and interaction patterns.",
    ],
    order: 2,
  },
  {
    id: "misfits-intern",
    role: "Flutter Developer Intern",
    company: "Misfits",
    period: "Jan 2025 — Aug 2025",
    summary: "Built mobile features and improved core user journeys through faster media loading, responsive layouts and consistent UI.",
    highlights: [
      "Delivered 70+ merged pull requests with production-ready Flutter code.",
      "Reduced image-loading time from 5–6 seconds to approximately 100ms through image sizing, caching and lazy loading.",
      "Implemented frontend features using GetX and Clean Architecture.",
      "Resolved layout issues and UI bugs across multiple screens to improve responsiveness and visual consistency.",
    ],
    order: 3,
  },
  {
    id: "quickgick",
    role: "Product Designer",
    company: "Quickgick",
    period: "Sep 2024 — Dec 2024",
    summary: "Led the design of the startup’s first website and mobile app, taking early ideas through research, flows and detailed interface design.",
    highlights: [
      "Conducted user research to understand needs and guide product-design decisions.",
      "Mapped user flows and created high-fidelity wireframes, mockups and interactive prototypes.",
      "Refined usability and visual direction across the website and mobile experience.",
      "Collaborated with developers to align the implementation with user needs and the brand’s direction.",
    ],
    order: 4,
  },
  {
    id: "hicollege",
    role: "Design Engineer",
    company: "HiCollege",
    period: "Jul 2024 — Sep 2024",
    summary: "Combined product design and Flutter development to build the first MVP of a student social app.",
    highlights: [
      "Surveyed students and used their feedback to shape user flows and product decisions.",
      "Owned Figma design from theme variables and reusable components to prototypes and animations.",
      "Translated designs into Flutter interfaces using GetX and MVC.",
      "Integrated backend communication using Protocol Buffers.",
      "Contributed across development, debugging, testing and performance improvements throughout the MVP lifecycle.",
    ],
    order: 5,
  },
  {
    id: "freelance",
    role: "Freelance Designer & Developer",
    company: "Independent",
    period: "Project-based",
    summary: "Independent design and development work shaped around each project's goals, from interface concepts to implementation.",
    highlights: [
      "Explore product ideas through user flows, interface design, and interactive prototypes.",
      "Build responsive interfaces and reusable components with attention to motion and detail.",
      "Work across design and code to turn concepts into usable experiences.",
    ],
    order: 6,
    // Hidden: no dates, clients or outcomes yet. Re-enable once it has them.
    enabled: false,
  },
];
