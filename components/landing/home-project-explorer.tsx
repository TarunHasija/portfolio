"use client";

import type { ProjectExplorerProps } from "@/components/project-explorer";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export function HomeProjectExplorer({ projects = [], title = "Work", showHeading = true, id, className }: ProjectExplorerProps) {
  const items = projects.filter((project) => project.enabled !== false)
    .sort((a, b) => b.year - a.year || (a.order ?? 0) - (b.order ?? 0));

  return (
    <section id={id} className={cn("border-t border-dashed", className)} data-work-grid="">
      {showHeading && <h2 className="section-heading">{title}</h2>}
      <ul className="grid grid-cols-1 gap-x-4 gap-y-6 px-4 py-5 sm:grid-cols-2 sm:gap-x-5 sm:px-6 sm:py-6">
        {items.map((project) => {
          // Cards open the on-site project page; it carries the live/source links.
          const href = project.href ?? `/project/${project.id}`;
          const external = /^https?:\/\//.test(href);
          const subtitle = project.subtitle ?? project.description;
          return <li key={project.id} className="min-w-0">
            <Link href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}
              onClick={() => trackEvent("project_clicked", {
                project_id: project.id,
                project_title: project.title,
                target_type: external ? "external_url" : "case_study",
                url: href,
              })}
              className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background">
              <div className="relative aspect-[8/5] overflow-hidden rounded-xl bg-muted">
                {project.image ? <Image src={project.image} alt={project.imageAlt ?? project.title} fill
                  sizes="(max-width: 639px) calc((100vw - 50px) / 2), (max-width: 896px) calc((100vw - 70px) / 2), 414px"
                  className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.025] motion-safe:group-focus-visible:scale-[1.025] motion-reduce:transition-none" />
                  : <span className="absolute inset-0 grid place-items-center bg-muted px-4 text-center text-sm font-medium text-foreground">{project.title}</span>}
              </div>
              <div className="pt-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="min-w-0 break-words text-sm font-medium leading-snug transition-colors group-hover:text-primary group-focus-visible:text-primary sm:text-base">{project.title}</h3>
                  <ArrowUpRight aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary sm:size-4" />
                </div>
                {subtitle && <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{subtitle}</p>}
                {!!project.previewTags?.length && <div className="mt-2 flex flex-wrap gap-1.5" aria-label="Project categories">
                  {project.previewTags.map((tag) => <span key={tag} className="rounded-md border border-primary/15 bg-primary/5 px-1.5 py-0.5 text-[10px] leading-tight text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:text-primary sm:text-[11px]">{tag}</span>)}
                </div>}
              </div>
            </Link>
          </li>;
        })}
      </ul>
    </section>
  );
}
