import type { Project } from "@/config/types";

export const projectsSectionConfig = { title: "Work", liveButtonLabel: "View project", sourceButtonLabel: "Source code" };
// Design years are Behance publication years; app years use repository creation.
// These are portfolio dates, not inferred app launch dates.
export const projectsConfig: Project[] = [
  {
    id: "therapist-enroute", title: "Therapist Enroute", tagline: "At-home therapy booking · UI/UX case study",
    description: "A mobile experience for discovering therapists and booking at-home therapy sessions.",
    content: "A UI/UX design case study for discovering therapists and booking at-home sessions. The design explores a more accessible and comfortable way to find mental-wellness support.\n\nPublished on Behance in May 2026. This is a design case study, not a claim of a released app.\n\n[View the full case study](https://www.behance.net/gallery/248855957/Therapist-Enroute-At-Home-Therapy-Booking-App).",
    image: "/images/projects/therapist-enroute.webp", imageAlt: "Therapist Enroute case study by Tarun Hasija", imageTone: "dark",
    liveUrl: "https://www.behance.net/gallery/248855957/Therapist-Enroute-At-Home-Therapy-Booking-App",
    tags: ["UI/UX", "Product design", "Figma"], previewTags: ["HealthTech", "B2C", "Mobile App UI", "Booking Flow"], year: 2026, status: "published", category: "Design case study", order: 1,
  },
  {
    id: "rentease", title: "RentEase", tagline: "A rental property finder · UI/UX design",
    description: "A mobile rental-property discovery interface, with homepage and listing UI.",
    content: "A mobile UI/UX design project for rental-property discovery. The public portfolio presents the homepage and listing interface.\n\nPublished on Behance in May 2025.\n\n[View the full design](https://www.behance.net/gallery/225062465/RentEase-Smart-Simple-Rental-Property-Finder-App).",
    image: "/images/projects/rentease.webp", imageAlt: "RentEase property-finder design by Tarun Hasija", imageTone: "dark",
    liveUrl: "https://www.behance.net/gallery/225062465/RentEase-Smart-Simple-Rental-Property-Finder-App",
    tags: ["UI/UX", "Figma", "Mobile design"], previewTags: ["B2C", "Marketplace", "Mobile App UI"], year: 2025, status: "published", category: "Interface design", order: 4,
  },
  {
    id: "ecommerce", title: "E-Commerce App", tagline: "Homepage & explore UI",
    description: "A mobile e-commerce interface exploring the homepage and product-discovery experience.",
    content: "A Figma mobile-app interface project focused on an e-commerce homepage and explore screen.\n\nPublished on Behance in April 2025.\n\n[View the full design](https://www.behance.net/gallery/223832971/E-Commerce-App-Design-Homepage-Explore-UI).",
    image: "/images/projects/ecommerce.webp", imageAlt: "E-Commerce homepage and explore UI by Tarun Hasija", imageTone: "dark",
    liveUrl: "https://www.behance.net/gallery/223832971/E-Commerce-App-Design-Homepage-Explore-UI",
    tags: ["Figma", "UI/UX", "E-commerce"], previewTags: ["E-Commerce", "Mobile App UI", "B2C"], year: 2025, status: "published", category: "Interface design", order: 5,
  },

  {
    id: "oryzn", title: "Oryzn", tagline: "Time visualization & homescreen widgets",
    description: "A personal Android app that makes the passing of time visible through dot grids and homescreen widgets.",
    content: "## Design and development\n\nI designed Oryzn in Figma and built it in Flutter. Year, month and day views make time visible as a dot grid.\n\n## At a glance\n\n- Nine homescreen widgets across three sizes\n- Schedules, reminders and life statistics\n- Personalizable dots, colors and themes\n- Background widget updates and ongoing releases\n\nAvailable on Google Play. The public source documents Flutter, Riverpod and home_widget.\n\n[Read the full design case study](https://www.behance.net/gallery/248173375/Oryzn-Time-Visualization-App-UI-UX-Case-Study).",
    image: "/images/projects/oryzn.webp", imageAlt: "Oryzn time visualization app by Tarun Hasija", imageTone: "dark",
    liveUrl: "https://play.google.com/store/apps/details?id=com.oryzn.app", githubUrl: "https://github.com/TarunHasija/oryzn",
    tags: ["Product design", "Figma", "Flutter", "Dart", "Riverpod"], previewTags: ["Productivity", "Mobile App UI", "B2C", "Personal Tool"], year: 2026, status: "shipped", category: "Design & development", order: 2,
  },
];
