import {
  bannerClientConfig,
  footerClientConfig,
  personalClientConfig,
  siteUrl,
  trazoColophonConfig as trazoColophon,
} from "@/config/site-client";
import { socialsConfig } from "@/config/socials";
import type {
  AboutGreetings,
  AboutItem,
  FooterConfig,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";
import { BookmarkCheckIcon } from "@/components/shared/site-icons";

export const aboutGreetings: AboutGreetings = {
  morning: "Good morning !",
  afternoon: "Good afternoon !",
  evening: "Good evening !",
};

// Profile: https://www.linkedin.com/in/tarun-hasija9/
// Supporting role dates and education: https://peerlist.io/tarunhasija/resume
export const aboutItems: AboutItem[] = [
  { id: "design-build", lead: "I'm Tarun, a designer who also codes.", illustration: "browser", body: "I work across UI/UX and Flutter, from Figma prototypes to the interfaces people use." },
  { id: "current", lead: "At Galaxy.ai / Magica,", illustration: "notebook", body: "I work on AI product experiences and design-system consistency, and contribute to frontend implementation." },
  { id: "approach", lead: "My focus is the connection between design and development:", illustration: "plane", body: "clear user journeys, reusable components and thoughtful interactions." },
  { id: "education", lead: "Bachelor of Computer Applications (IT),", illustration: "notebook", body: "Vivekananda Institute of Professional Studies, 2022–2025. CGPA: 9.136." },
];

export const footerConfig: FooterConfig = footerClientConfig;

export const trazoColophonConfig: TrazoColophonConfig = trazoColophon;

export const siteConfig: PortfolioConfig = {
  meta: {
    url: siteUrl,
    title: "Tarun Hasija",
    titleTemplate: "%s | Tarun Hasija",
    shortTitle: "Tarun Hasija",
    description:
      "Tarun Hasija — UI/UX designer and Flutter developer, connecting product design, design systems and production interfaces.",
    keywords: ["Tarun Hasija", "UI/UX Designer", "Design Engineer", "Product Design", "Design Systems", "Figma", "Flutter", "Dart", "Galaxy.ai", "Magica", "India"],
    authors: [{ name: "Tarun Hasija", url: siteUrl }],
    creator: "Tarun Hasija",
    publisher: "Tarun Hasija",
    classification: "Portfolio",
    category: "technology",
    locale: "en_US",
    ogImage: {
      url: "/opengraph-image?v=3",
      width: 1200,
      height: 630,
      alt: "Tarun Hasija over blue dithered clouds",
    },
    icon: "/favicon.svg",
    appleIcon: "/apple-touch-icon.png",
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    manifest: {
      name: "Tarun Hasija",
      short_name: "Tarun",
      description: "Tarun Hasija — UI/UX designer and Flutter developer, connecting product design, design systems and production interfaces.",
      start_url: "/",
      display: "standalone",
      background_color: "#fafafa",
      theme_color: "#18181b",
      icons: [
        {
          src: "/favicon.svg",
          sizes: "any",
          type: "image/svg+xml",
        },
        {
          src: "/android-chrome-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/android-chrome-512x512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    },
    robots: {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    sitemap: [
      { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ],
  },
  personal: personalClientConfig,
  sectionOrder: [
    "projects",
    "socials",
    "components",
    "skills",
    "about",
    "experience",
    "insights",
    "github",
    "testimonials",
    "bookshelf",
    "bookmarks",
    "certifications",
  ],
  sectionFlags: {
    socials: true,
    skills: true,
    components: true,
    about: true,
    testimonials: false,
    projects: true,
    bookmarks: true,
    bookshelf: true,
    certifications: true,
    insights: true,
    experience: true,
    services: false,
    workflow: false,
    github: true,
    contact: false,
  },
  banner: bannerClientConfig,
  about: {
    title: "Hello there !",
    body: aboutItems.map(({ lead, body }) => `${lead} ${body}`).join(" "),
  },
  services: {
    title: "What I build best",
    items: [
      "Founder-led SaaS MVPs with auth, onboarding, payments, dashboards, and admin tools.",
      "Internal tools and back-office workflows that need clear roles, clean data models, and fast delivery.",
      "Next.js products that need one strong feature shipped or a messy flow rebuilt without overengineering.",
    ],
  },
  workflow: {
    title: "How I run a project",
    items: [
      {
        label: "Scope",
        description:
          "We agree on one core workflow, fixed deliverables, and what is explicitly out of scope.",
        icon: "scope",
      },
      {
        label: "Communication",
        description:
          "You get short async updates, working demos, and clear blockers instead of vague progress.",
        icon: "communication",
      },
      {
        label: "Handoff",
        description:
          "I ship clean code, deployment support, and next-step recommendations after the first release.",
        icon: "handoff",
      },
    ],
  },
  contact: {
    title: "Let's connect",
    description: "Find me on LinkedIn or get in touch by email.",
    pricing: [],
    channels: socialsConfig.filter((item) => ["email", "linkedin"].includes(item.id)),
  },
  bookmarks: {
    title: "Design resources",
    items: [
      { id: "material", title: "Material Design", domain: "m3.material.io", url: "https://m3.material.io/", icon: BookmarkCheckIcon },
      { id: "apple-hig", title: "Apple Human Interface Guidelines", domain: "developer.apple.com", url: "https://developer.apple.com/design/human-interface-guidelines/", icon: BookmarkCheckIcon },
      { id: "carbon", title: "IBM Carbon Design System", domain: "carbondesignsystem.com", url: "https://carbondesignsystem.com/", icon: BookmarkCheckIcon },
      { id: "baseweb", title: "Uber Base Web", domain: "baseweb.design", url: "https://baseweb.design/", icon: BookmarkCheckIcon },
    ],
  },
  certifications: {
    title: "Certificates",
    // Public LinkedIn listings; links open the profile rather than inventing credential URLs.
    items: [
      {
            "id": "microsoft",
            "title": "Microsoft Learn Student Ambassador",
            "domain": "Microsoft",
            "date": "Jun 2024",
            "url": "https://www.linkedin.com/in/tarun-hasija9/#licenses_and_certifications",
            icon: BookmarkCheckIcon
      },
      {
            "id": "hackwithindia",
            "title": "HackWithIndia Hackathon",
            "domain": "HackwithIndia",
            "date": "Apr 2024",
            "url": "https://www.linkedin.com/in/tarun-hasija9/#licenses_and_certifications",
            icon: BookmarkCheckIcon
      },
      {
            "id": "vihaan",
            "title": "Vihaan007 Hackathon",
            "domain": "IEEE DTU",
            "date": "Apr 2024",
            "url": "https://www.linkedin.com/in/tarun-hasija9/#licenses_and_certifications",
            icon: BookmarkCheckIcon
      },
      {
            "id": "figma-ux",
            "title": "Figma for User Interface and User Experience UIUX Design",
            "domain": "Udemy",
            "date": "Feb 2024",
            "url": "https://www.linkedin.com/in/tarun-hasija9/#licenses_and_certifications",
            icon: BookmarkCheckIcon
      },
      {
            "id": "postman",
            "title": "Postman API Fundamentals Student Expert",
            "domain": "Postman",
            "date": "Feb 2024",
            "url": "https://www.linkedin.com/in/tarun-hasija9/#licenses_and_certifications",
            icon: BookmarkCheckIcon
      },
      {
            "id": "arcade",
            "title": "The Arcade Trivia February 2024 Week 1",
            "domain": "Google Cloud Skills Boost",
            "date": "Feb 2024",
            "url": "https://www.linkedin.com/in/tarun-hasija9/#licenses_and_certifications",
            icon: BookmarkCheckIcon
      },
      {
            "id": "prompt-engineering",
            "title": "Complete ChatGPT & Bing Prompt Engineering Masterclass 2023",
            "domain": "Udemy",
            "date": "Dec 2023",
            "url": "https://www.linkedin.com/in/tarun-hasija9/#licenses_and_certifications",
            icon: BookmarkCheckIcon
      },
      {
            "id": "codemystique",
            "title": "CodeMystique Coding Supreme Challenge \u2014 Participation",
            "domain": "Unstop",
            "date": "Nov 2023",
            "url": "https://www.linkedin.com/in/tarun-hasija9/#licenses_and_certifications",
            icon: BookmarkCheckIcon
      },
      {
            "id": "devfusion",
            "title": "Hackathon DevFusion",
            "domain": "BVCOE New Delhi",
            "date": "Nov 2023",
            "url": "https://www.linkedin.com/in/tarun-hasija9/#licenses_and_certifications",
            icon: BookmarkCheckIcon
      },
      {
            "id": "generative-ai",
            "title": "Introduction to Generative AI",
            "domain": "Google Cloud Skills Boost",
            "date": "Nov 2023",
            "url": "https://www.linkedin.com/in/tarun-hasija9/#licenses_and_certifications",
            icon: BookmarkCheckIcon
      }
],
  },
};
