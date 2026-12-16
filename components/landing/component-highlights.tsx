import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import {
  componentsSectionConfig,
} from "@/config/components";
import { vibeCards } from "@/config/vibe-coding";
import Link from "next/link";
import { ArrowUpRightCircle } from "@/components/shared/site-icons";
import { ComposerPreview } from "./composer-preview";
import { UserCardDemo } from "@/components/portfolio/user-card-demo";
import { StarlightDemo } from "@/components/portfolio/starlight-demo";

export function ComponentHighlights() {
  // Feature real Playground entries; untitled slots are still works in progress.
  const components = vibeCards.filter((card) => card.title?.trim());
  const preview = components.slice(0, componentsSectionConfig.previewCount);

  return (
    <section className="border-t border-dashed">
      <h2 className="section-heading">{componentsSectionConfig.title}</h2>

      <div className={`grid grid-cols-1 sm:grid-cols-2${preview.length === 0 ? " min-h-24" : ""}`}>
        {preview.map((component) => {
          if (component.demo === "starlight") {
            return (
              <div key={component.id} className="relative min-w-0 overflow-hidden border-t border-border/50 bg-muted/10">
                <div className="h-80"><StarlightDemo staticPreview /></div>
                <Link href={`${componentsSectionConfig.href}#${component.id}`} className="absolute inset-0 flex items-end justify-between p-4 text-sm font-medium hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">
                  {component.title}<ArrowUpRightCircle aria-hidden="true" className="size-4" />
                </Link>
              </div>
            );
          }
          if (component.demo === "user-card") {
            return (
              <div key={component.id} className="relative min-w-0 border-t border-border/50 bg-muted/10">
                <div className="flex h-80 items-center">
                  <UserCardDemo compact />
                </div>
                <Link href={`${componentsSectionConfig.href}#${component.id}`} className="flex items-center justify-between gap-2 px-4 pb-4 text-sm font-medium hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">
                  {component.title}<ArrowUpRightCircle aria-hidden="true" className="size-4" />
                </Link>
              </div>
            );
          }
          if (component.demo === "composer") {
            return (
              <div key={component.id} className={`group relative min-w-0 overflow-hidden border-t border-border/50 bg-muted/10${preview.length === 1 ? " sm:col-span-2" : ""}`}>
                <div className="h-80">
                  <div className="h-full w-full scale-[0.8]">
                    <ComposerPreview />
                  </div>
                </div>
                <Link
                  href={`${componentsSectionConfig.href}#${component.id}`}
                  aria-label="Explore Composer in the Playground"
                  className="absolute inset-0 flex items-end justify-between p-4 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <span className="text-sm font-medium">{component.title}</span>
                  <ArrowUpRightCircle aria-hidden="true" className="size-4 text-muted-foreground transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </Link>
              </div>
            );
          }
          return (
            <Link
              key={component.id}
              href={`${componentsSectionConfig.href}#${component.id}`}
              className="group group/component-card relative flex items-stretch"
            >
              <div className="relative z-10 flex h-full w-full items-center gap-4 px-4 py-5 transition-colors hover:bg-muted/10">
                <PortfolioSticker
                  name={component.icon ?? "sparkles"}
                  className="micro-transition size-9 shrink-0 motion-safe:pointer-fine:group-hover/component-card:[transform:translateY(-2px)_rotate(6deg)]"
                />
                <div className="flex min-w-0 grow flex-col">
                  <div className="flex items-center gap-1.5">
                    <h3 className="truncate text-sm font-medium tracking-tight text-foreground">
                      {component.title}
                    </h3>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {component.summary ?? "Explore the live interaction in the Playground."}
                  </p>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-muted-foreground/5" />
              <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover:opacity-100" />
            </Link>
          );
        })}
      </div>

      <div className="flex justify-center items-center border-y py-4">
        <Link
          href={componentsSectionConfig.href}
          className="flex items-center gap-2 font-sans text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {componentsSectionConfig.seeMoreLabel}
          <ArrowUpRightCircle className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
