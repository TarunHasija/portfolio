import { SiFigma, SiFlutter, SiDart, SiFirebase, SiGit, SiGithub, SiNotion, SiOpenai } from "react-icons/si";
import { PenTool, Blocks, Layers, Search, Sparkles, FileText } from "lucide-react";
import { skillsConfig, skillsSectionConfig } from "@/config/skills";
import type { SkillIcon, SkillItem } from "@/config/types";
import { cn } from "@/lib/utils";
import AiSdk from "@/public/stacks/ai-sdk";
import AuthIcon from "@/public/stacks/auth";
import CursorIcon from "@/public/stacks/cursor";
import NextjsIcon from "@/public/stacks/nextjs";
import PrismaIcon from "@/public/stacks/prisma";
import ReactIcon from "@/public/stacks/react";
import ShadcnIcon from "@/public/stacks/shadcn";
import TailwindIcon from "@/public/stacks/tailwind";
import TrpcIcon from "@/public/stacks/trcp";
import TSIcon from "@/public/stacks/ts";
import JSIcon from "@/public/stacks/js";
import type { ComponentType, CSSProperties } from "react";
import { BsClaude } from "react-icons/bs";
import { SiReactquery } from "react-icons/si";
import { FigmaMark } from "@/components/shared/figma-mark";
import styles from "./skills.module.css";

const skillBrandColors: Partial<Record<SkillIcon, string>> = {
  flutter: "#027DFD",
  dart: "#0175C2",
  firebase: "#FF9100",
  git: "#F05032",
  github: "var(--foreground)",
  notion: "var(--foreground)",
  claude: "#D97757",
  markdown: "var(--foreground)",
  chatgpt: "#10A37F",
};

const skillIconMap: Record<SkillIcon, ComponentType<{ size: string }>> = {
  figma: SiFigma, flutter: SiFlutter, dart: SiDart, firebase: SiFirebase, git: SiGit, github: SiGithub,
  design: PenTool, systems: Blocks, prototyping: Layers, research: Search, ai: Sparkles,
  nextjs: NextjsIcon,
  react: ReactIcon,
  typescript: TSIcon,
  javascript: JSIcon,
  tailwind: TailwindIcon,
  shadcn: ShadcnIcon,
  "better-auth": AuthIcon,
  "ai-sdk": AiSdk,
  claude: BsClaude,
  notion: SiNotion,
  markdown: FileText,
  chatgpt: SiOpenai,
  tanstack: SiReactquery,
  prisma: PrismaIcon,
  trpc: TrpcIcon,
  cursor: CursorIcon,
};

const enabledSkills = skillsConfig
  .filter((skill) => skill.enabled !== false)
  .sort((a, b) => a.order - b.order);

function SkillChip({ skill }: { skill: SkillItem }) {
  const Icon = skillIconMap[skill.icon];

  // Chips remain informational labels; hover changes only the icon color.
  const chipClasses =
    "no-js-visible inline-flex items-center gap-1.5 rounded-lg border border-dashed px-3 py-1 text-sm text-muted-foreground";

  return (
    <div className={cn(chipClasses, styles.chip)} aria-label={skill.name}>
      <span className={styles.icon} aria-hidden="true" style={{ "--skill-brand-color": skillBrandColors[skill.icon] ?? "var(--primary)" } as CSSProperties}>
        <Icon size="18" {...(skill.icon === "figma" ? { className: styles.monochrome } : {})} />
        {skill.icon === "figma" && <FigmaMark size={18} className={styles.fullColor} />}
      </span>
      <span className="font-medium">{skill.name}</span>
    </div>
  );
}

export function Skills() {
  const skills = enabledSkills;
  const categories = skillsSectionConfig.categories;

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="no-js-visible section-heading">
        {skillsSectionConfig.title}
      </h2>
      {categories.map((category, groupIndex) => {
        const categorySkills = skills.filter(
          (skill) => skill.category === category.id,
        );

        if (categorySkills.length === 0) return null;

        return (
          <div
            key={category.id}
            className={cn(
              "flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-6 px-6 py-3.5 border-b",
              groupIndex === categories.length - 1 ? "border-none" : "",
            )}
          >
            <span className="shrink-0 w-36 font-mono text-xs tracking-wider text-muted-foreground">
              {`0${groupIndex + 1}`.padStart(2, "0") + " " + category.label}
            </span>

            <div className="flex flex-wrap gap-2 flex-1">
              {categorySkills.map((skill) => (
                <SkillChip key={skill.id} skill={skill} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
