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
  if (!calendar) {
    return (
      <div role="status" className="border-t border-dashed px-6 py-8 text-center text-sm text-muted-foreground">
        <p>{githubSectionConfig.unavailable}</p>
        <a href={githubSectionConfig.profileUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block underline underline-offset-4">
          View @{githubSectionConfig.username} on GitHub
        </a>
      </div>
    );
  }

  return (
    <div className="relative border-t border-dashed p-2">
      <a href={githubSectionConfig.profileUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${githubSectionConfig.username} on GitHub (opens in a new tab)`} className="absolute right-3 top-2 z-10 rounded bg-background/90 px-1.5 font-mono text-[10px] text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">
        @{githubSectionConfig.username}
      </a>
      <GitHubActivity key={calendar.end} calendar={calendar} />
    </div>
  );
}
