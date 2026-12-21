import type { SiteStickerName } from "@/components/shared/site-sticker";

export const githubRepoStickers: readonly SiteStickerName[] = [
  "sun-burst",
  "solid-star",
  "starfish",
  "lightning-bolt",
  "flower-red",
  "six-star",
  "pink-dino",
  "flower-yellow",
  "red-crab",
  "spiral",
  "asterisk",
  "star-outline",
];

export const githubSectionConfig = {
  title: "Design, build, iterate",
  description: "I explore interactions, build reusable components, and refine the details in code. Here’s a year of that work on GitHub.",
  summaryLabels: ["Contributions", "Active days", "Best day"],
  username: "TarunHasija",
  profileUrl: "https://github.com/TarunHasija",
  calendarLabel: "Daily GitHub contributions",
  minWeeks: 57,
  keyboardHint:
    "Use arrow keys to explore days. Left and right move by week. Home and End move to the first and last week in a row. Control Home and Control End move to the first and last day.",
  less: "Less",
  more: "More",
  legend: "0, 1, 2, 3, 4+ contributions",
  unavailable: "GitHub activity is temporarily unavailable.",
  contribution: "contribution",
  contributions: "contributions",
  newRepository: "New repo",
  newRepositories: "New repos",
  star: "star",
  stars: "stars",
  weekdays: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
} as const;
