"use client";

import { experienceConfig, experienceSectionConfig } from "@/config/experience";
import type { ExperienceItem } from "@/config/types";
import { reveal, revealDelay, MOTION_EASE } from "@/lib/motion";
import { PenTool, Plus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useId, useState } from "react";

const enabledExperience = experienceConfig
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

const companyIcons: Record<string, string> = {
  Galaxy: "/images/experience/galaxy.webp",
  Misfits: "/images/experience/misfits.webp",
  Quickgick: "/images/experience/quickgick.webp",
  HiCollege: "/images/experience/hicollege.webp",
};

function ExperienceEntry({ item, index }: { item: ExperienceItem; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const reduceMotion = useReducedMotion();
  const id = useId();
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

  return (
    <motion.article
      {...reveal({ delay: revealDelay(index) })}
      className="group relative border-b border-dashed last:border-b-0"
    >
      <h3>
        <button
          id={triggerId}
          type="button"
          aria-label={`${item.role} at ${item.company}`}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
          className="micro-transition flex w-full items-center gap-3 px-4 py-4 text-left hover:bg-muted/15 focus-visible:bg-muted/15 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:gap-4 sm:px-6"
        >
          <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted/20 transition-transform duration-200 motion-safe:group-hover:-rotate-6 motion-reduce:transition-none">
            {companyIcons[item.company]
              ? <Image src={companyIcons[item.company]} alt="" width={36} height={36} className="size-full object-cover" />
              : <PenTool className="size-4 text-muted-foreground" aria-hidden="true" />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-foreground">{item.role}</span>
            <span className="mt-1 block text-xs text-muted-foreground">{item.company}</span>
            <span className="mt-1 block font-mono text-[10px] text-muted-foreground/80 sm:hidden">{item.period}</span>
          </span>
          <span className="hidden shrink-0 font-mono text-[10px] text-muted-foreground sm:block">{item.period}</span>
          <motion.span
            aria-hidden="true"
            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted/30 text-muted-foreground"
            animate={{ rotate: open ? 45 : 0 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34, mass: 0.7 }}
          >
            <Plus className="size-3.5" />
          </motion.span>
        </button>
      </h3>
      <motion.div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!open}
        inert={!open}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.22, ease: MOTION_EASE }}
        className="overflow-hidden"
      >
        <div className="relative mr-4 mb-4 ml-[4.25rem] border-l border-primary/25 pl-4 sm:mr-6 sm:ml-[5rem]">
          <p className="text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
          {!!item.highlights?.length && (
            <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-muted-foreground marker:text-primary/70">
              {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          )}
        </div>
      </motion.div>
    </motion.article>
  );
}

export function Experience() {
  if (!enabledExperience.length) return null;

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading mb-3">{experienceSectionConfig.title}</h2>
      <div>
        {enabledExperience.map((item, index) => <ExperienceEntry key={item.id} item={item} index={index} />)}
      </div>
    </section>
  );
}
