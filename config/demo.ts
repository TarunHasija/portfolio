import type { InsightReport } from "@/config/types";
import type { Contribution } from "@/lib/github/github";

/** Deterministic, local sample data. These are not this project's live metrics. */
export const demo = {
  label: "Sample data",
  recordedAt: "2026-12-02",
  stars: "98",
  visitors: 20_392,
} as const;

export const demoInsights: InsightReport = {
  points: [
    { date: "2026-11-26", visitors: 284, pageviews: 803 },
    { date: "2026-11-27", visitors: 161, pageviews: 418 },
    { date: "2026-11-28", visitors: 147, pageviews: 440 },
    { date: "2026-11-29", visitors: 129, pageviews: 302 },
    { date: "2026-11-30", visitors: 258, pageviews: 719 },
    { date: "2026-12-01", visitors: 105, pageviews: 602 },
    { date: "2026-12-02", visitors: 179, pageviews: 441 },
  ],
  summary: { visitors: 1263, sessions: 1873, pageviews: 3725, averageEngagedSeconds: 45 },
  previous: { visitors: 2496, sessions: 3418, pageviews: 7028, averageEngagedSeconds: 51 },
};

// Seeded sample calendar: stable between renders and across server/client clocks.
export const demoContributions: Contribution[] = Array.from({ length: 368 }, (_, i) => {
  const date = new Date(Date.UTC(2025, 10, 30 + i)).toISOString().slice(0, 10);
  const seed = (i * 9301 + 49297) % 233280;
  const count = i > 95 && i < 240
    ? (seed % 5 === 0 ? seed % 4 : 0)
    : seed % 7 === 0 ? 0 : (seed % 24) + 1;
  const repo = i === 53 ? { name: "adityaojha", stars: 98 }
    : i === 76 ? { name: "gridly", stars: 55 }
    : i === 354 ? { name: "trazo", stars: 190 } : null;
  return { date, count, ...(repo ? { newRepositories: [repo] } : {}) };
});
