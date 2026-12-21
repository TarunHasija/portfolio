"use client";

import { useState } from "react";
import { Dialog } from "radix-ui";
import { ArrowLeft, ArrowUpRight, Check, Copy } from "lucide-react";

const skills = {
  "design-variants": {
    title: "Design Variants",
    summary: "A reusable AI skill · 8–10 design directions",
    url: "/design-variants-skill.md",
    excerpt: `---
name: design-variants
description: Create 8–10 different UI directions
---

# Distinct Design Variants

Create comparable alternatives to the current design
that solve the same user problem through visibly
different design decisions.

01  Establish the baseline
02  Extend the product, not the moodboard
03  Apply UX principles
04  Design the differences first
05  Check diversity and usefulness`,
  },
  "missing-states-audit": {
    title: "Missing States Audit",
    summary: "Find gaps in screens, states, and flows",
    url: "/missing-states-audit-skill.md",
    excerpt: `---
name: missing-states-audit
description: Audit designs for missing UI states
---

# Missing states audit

Find the states and flow steps a design will need
in production but does not show yet.

01  Pin down the source and scope
02  Map the real user flow
03  Search before flagging a gap
04  Check loading, empty, error, and recovery
05  Report precise missing states`,
  },
} as const;

export function SkillPreview({ skill }: { skill: keyof typeof skills }) {
  const { title, summary, url, excerpt } = skills[skill];
  const [open, setOpen] = useState(false);
  const [markdown, setMarkdown] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  async function loadSkill() {
    if (markdown !== null) return markdown;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Skill unavailable");
    const content = await response.text();
    setMarkdown(content);
    return content;
  }

  async function copySkill() {
    try {
      await navigator.clipboard.writeText(await loadSkill());
      setCopied(true);
      setError(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { setError(true); }
  }

  async function openSkill() {
    setOpen(true);
    try { await loadSkill(); setError(false); } catch { setError(true); }
  }

  return <>
    <div className="group relative min-w-0 border-r border-b border-border bg-muted/10">
      <button type="button" onClick={openSkill} aria-label={`Preview ${title} skill`} className="block w-full text-left focus-visible:outline-2 focus-visible:outline-ring">
        <div className="flex h-64 items-center justify-center overflow-hidden px-6 py-7">
          <div className="w-full max-w-[330px] -rotate-2 rounded-xl border border-border bg-background p-5 shadow-xl transition-transform duration-300 group-hover:rotate-0 group-hover:-translate-y-1">
            <div className="mb-4 flex gap-1.5"><span className="size-2 rounded-full bg-primary" /><span className="size-2 rounded-full bg-muted-foreground/30" /><span className="size-2 rounded-full bg-muted-foreground/30" /></div>
            <pre aria-hidden="true" className="overflow-hidden font-mono text-[9px] leading-[1.55] text-muted-foreground">{excerpt}</pre>
          </div>
        </div>
        <div className="flex items-center justify-between p-4 text-sm font-medium transition-colors group-hover:text-primary">
          <span className="flex flex-col gap-1"><span>{title}</span><span className="text-xs font-normal text-muted-foreground">{summary}</span></span>
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </div>
      </button>
      <button type="button" onClick={copySkill} aria-label={`Copy ${title} skill`} className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg border border-border bg-background/90 px-2.5 py-1.5 text-xs font-medium hover:text-primary focus-visible:outline-2 focus-visible:outline-ring">{copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}{copied ? "Copied" : "Copy"}</button>
    </div>
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75" />
        <Dialog.Content className="fixed inset-4 z-50 mx-auto flex max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-2xl sm:inset-8">
          <div className="flex items-center justify-between border-b border-border p-4">
            <Dialog.Close aria-label="Back to skills" className="rounded-lg p-2 hover:bg-muted"><ArrowLeft className="size-5" /></Dialog.Close>
            <div className="text-center"><Dialog.Title className="font-medium">{title}</Dialog.Title><Dialog.Description className="text-xs text-muted-foreground">My reusable skill for Claude, Codex, and other AI tools</Dialog.Description></div>
            <button type="button" onClick={copySkill} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm hover:text-primary">{copied ? <Check className="size-4" /> : <Copy className="size-4" />}{copied ? "Copied" : "Copy skill"}</button>
          </div>
          {error ? <p role="alert" className="p-6">Could not load the skill. Please try again.</p> : <pre className="min-h-0 flex-1 overflow-auto whitespace-pre-wrap break-words p-6 font-mono text-xs leading-relaxed">{markdown ?? "Loading skill…"}</pre>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  </>;
}
