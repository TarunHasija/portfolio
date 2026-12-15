import type { Project } from "@/config/types";

export const projectsSectionConfig = { title: "Work", liveButtonLabel: "View project", sourceButtonLabel: "Source code" };
// Design years are Behance publication years; code-project years use repository creation.
// These are portfolio dates, not inferred app launch dates.
export const projectsConfig: Project[] = [
  {
    id: "therapist-enroute", title: "Therapist Enroute", tagline: "At-home therapy booking · UI/UX case study",
    description: "A mobile experience for discovering therapists and booking at-home therapy sessions.",
    content: "A UI/UX design case study for discovering therapists and booking at-home sessions. The design explores a more accessible and comfortable way to find mental-wellness support.\n\nPublished on Behance in May 2026. This is a design case study, not a claim of a released app.\n\n[View the full case study](https://www.behance.net/gallery/248855957/Therapist-Enroute-At-Home-Therapy-Booking-App).",
    image: "/images/projects/therapist-enroute.webp", imageAlt: "Therapist Enroute case study by Tarun Hasija", imageTone: "dark",
    liveUrl: "https://www.behance.net/gallery/248855957/Therapist-Enroute-At-Home-Therapy-Booking-App",
    tags: ["UI/UX", "Product design", "Figma"], year: 2026, status: "published", category: "Design case study", order: 1,
  },
  {
    id: "ui-ux-mastery", title: "UI/UX Mastery", tagline: "An interactive design handbook",
    description: "A reading app for a UI/UX handbook, with searchable topics, bookmarks and saved learning progress.",
    content: "An interactive UI/UX handbook built with Next.js, TypeScript, Tailwind and MDX. It includes topic search, learning paths, reading preferences, bookmarks and locally saved progress.\n\nThe public repository documents the content structure and reader implementation.\n\n[View the source](https://github.com/TarunHasija/ui-ux-mastery).",
    image: "/images/projects/ui-ux-mastery.svg", imageAlt: "UI/UX Mastery handbook project cover", imageTone: "dark",
    liveUrl: "https://ui-ux-mastery-lilac.vercel.app", githubUrl: "https://github.com/TarunHasija/ui-ux-mastery",
    tags: ["Next.js", "TypeScript", "Tailwind", "MDX"], year: 2026, status: "shipped", category: "Design & development", order: 3,
  },
  {
    id: "rentease", title: "RentEase", tagline: "A rental property finder · UI/UX design",
    description: "A mobile rental-property discovery interface, with homepage and listing UI.",
    content: "A mobile UI/UX design project for rental-property discovery. The public portfolio presents the homepage and listing interface.\n\nPublished on Behance in May 2025.\n\n[View the full design](https://www.behance.net/gallery/225062465/RentEase-Smart-Simple-Rental-Property-Finder-App).",
    image: "/images/projects/rentease.webp", imageAlt: "RentEase property-finder design by Tarun Hasija", imageTone: "dark",
    liveUrl: "https://www.behance.net/gallery/225062465/RentEase-Smart-Simple-Rental-Property-Finder-App",
    tags: ["UI/UX", "Figma", "Mobile design"], year: 2025, status: "published", category: "Interface design", order: 4,
  },
  {
    id: "ecommerce", title: "E-Commerce App", tagline: "Homepage & explore UI",
    description: "A mobile e-commerce interface exploring the homepage and product-discovery experience.",
    content: "A Figma mobile-app interface project focused on an e-commerce homepage and explore screen.\n\nPublished on Behance in April 2025.\n\n[View the full design](https://www.behance.net/gallery/223832971/E-Commerce-App-Design-Homepage-Explore-UI).",
    image: "/images/projects/ecommerce.webp", imageAlt: "E-Commerce homepage and explore UI by Tarun Hasija", imageTone: "dark",
    liveUrl: "https://www.behance.net/gallery/223832971/E-Commerce-App-Design-Homepage-Explore-UI",
    tags: ["Figma", "UI/UX", "E-commerce"], year: 2025, status: "published", category: "Interface design", order: 5,
  },

  {
    id: "oryzn", title: "Oryzn", tagline: "Time visualization & homescreen widgets",
    description: "A personal Android app that makes the passing of time visible through dot grids and homescreen widgets.",
    content: "## Design and development\n\nI designed Oryzn in Figma and built it in Flutter. Year, month and day views make time visible as a dot grid.\n\n## At a glance\n\n- Nine homescreen widgets across three sizes\n- Schedules, reminders and life statistics\n- Personalizable dots, colors and themes\n- Background widget updates and ongoing releases\n\nAvailable on Google Play. The public source documents Flutter, Riverpod and home_widget.\n\n[Read the full design case study](https://www.behance.net/gallery/248173375/Oryzn-Time-Visualization-App-UI-UX-Case-Study).",
    image: "/images/projects/oryzn.webp", imageAlt: "Oryzn time visualization app by Tarun Hasija", imageTone: "dark",
    liveUrl: "https://play.google.com/store/apps/details?id=com.oryzn.app", githubUrl: "https://github.com/TarunHasija/oryzn",
    tags: ["Product design", "Figma", "Flutter", "Dart", "Riverpod"], year: 2026, status: "shipped", category: "Design & development", order: 2,
  },
  {
    id: "gymvita", title: "GymVita Connect", tagline: "Fitness management for members & owners",
    description: "A Flutter and Firebase app for workout plans, nutrition and body-data tracking.",
    content: "A fitness app connecting members and gym owners, with workout and nutrition plans, body-data tracking and real-time updates. Built with Flutter, GetX, Firebase and API integrations.\n\n[View the portfolio overview](https://tarunhasija.notion.site/tarunhasija).",
    image: "/images/projects/gymvita.svg", imageAlt: "GymVita Connect project cover", imageTone: "dark",
    githubUrl: "https://github.com/TarunHasija/gymvita-connect", tags: ["Flutter", "Firebase", "GetX"], year: 2024, status: "shipped", category: "Mobile development", order: 6,
  },
  {
    id: "attendance", title: "Attendance Management", tagline: "Employee check-ins & attendance tracking",
    description: "An employee attendance app with check-in/out times, location tracking and a calendar view.",
    content: "A Flutter and Firebase app for employee attendance, including check-in and check-out times, location tracking, profile management and a calendar view.\n\n[View the portfolio overview](https://tarunhasija.notion.site/tarunhasija).",
    image: "/images/projects/attendance.svg", imageAlt: "Attendance Management project cover", imageTone: "dark",
    githubUrl: "https://github.com/TarunHasija/Attendance-Management-system", tags: ["Flutter", "Firebase"], year: 2024, status: "shipped", category: "Mobile development", order: 7,
  },
  {
    id: "news-dev", title: "News.Dev", tagline: "News search & category browsing",
    description: "A Flutter news app using NewsAPI.org for current stories, search and categories.",
    content: "A Flutter news reader powered by NewsAPI.org, with category browsing, search and a simple interface for reading current stories.\n\n[View the portfolio overview](https://tarunhasija.notion.site/tarunhasija).",
    image: "/images/projects/news-dev.svg", imageAlt: "News.Dev project cover", imageTone: "dark",
    githubUrl: "https://github.com/TarunHasija/News.Dev", tags: ["Flutter", "API integration"], year: 2024, status: "shipped", category: "Mobile development", order: 8,
  },
];
