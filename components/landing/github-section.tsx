import { GitHubActivity } from "@/components/landing/github-activity";
import { githubSectionConfig } from "@/config/github";
import { fetchGithubData } from "@/lib/github/github";
import { buildActivityCalendar } from "@/lib/github/github-activity";

export async function GitHubSection() {
  const contributions = await fetchGithubData(githubSectionConfig.username);

  const calendar = buildActivityCalendar(
    contributions,
    githubSectionConfig.minWeeks,
  );
  const totals = contributions.reduce(
    (summary, day) => ({
      contributions: summary.contributions + day.count,
      activeDays: summary.activeDays + (day.count > 0 ? 1 : 0),
      bestDay: Math.max(summary.bestDay, day.count),
    }),
    { contributions: 0, activeDays: 0, bestDay: 0 },
  );
  const summary = [totals.contributions, totals.activeDays, totals.bestDay];

  return (
    <section aria-labelledby="github-heading" className="border-t border-dashed">
      <div className="section-heading flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 id="github-heading">{githubSectionConfig.title}</h2>
        <a href={githubSectionConfig.profileUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${githubSectionConfig.username} on GitHub (opens in a new tab)`} className="rounded font-mono text-[10px] font-normal text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">
          @{githubSectionConfig.username} ↗
        </a>
      </div>
      <p className="px-6 py-4 text-sm leading-relaxed text-muted-foreground">{githubSectionConfig.description}</p>
      {calendar ? <>
        <dl className="grid grid-cols-3 divide-x border-y border-border">
          {githubSectionConfig.summaryLabels.map((label, index) => (
            <div key={label} className="min-w-0 px-4 py-4 sm:px-6">
              <dt className="text-[11px] text-muted-foreground sm:text-xs">{label}</dt>
              <dd className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">{summary[index].toLocaleString("en-US")}</dd>
            </div>
          ))}
        </dl>
        <div className="relative p-3 sm:p-5">
          <GitHubActivity key={calendar.end} calendar={calendar} />
        </div>
      </> : (
        <p role="status" className="px-6 py-8 text-center text-sm text-muted-foreground">{githubSectionConfig.unavailable}</p>
      )}
    </section>
  );
}
