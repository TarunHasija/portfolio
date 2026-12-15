"use client";

import { useRef, useState, type ReactNode } from "react";
import { DropdownMenu, Popover } from "radix-ui";
import { Check, ChevronDown, Code, FileSpreadsheet, FileText, ListChecks, Paperclip, Plus, Presentation, Search, ShieldCheck, Sparkles, Target, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SiAnthropic, SiGoogle, SiOpenai } from "react-icons/si";
import { composerEfforts, composerPermissions, composerPlugins, composerProviders } from "@/config/playground-composer";
import styles from "./playground-composer.module.css";

function MotionLabel({ children }: { children: string }) {
  const reduced = useReducedMotion();
  return <AnimatePresence initial={false} mode="wait"><motion.span key={children} initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(4px)" }} transition={{ duration: reduced ? 0 : .12 }}>{children}</motion.span></AnimatePresence>;
}

export function PluginGlyph({ kind }: { kind: string }) {
  const Icon = kind === "spreadsheet" ? FileSpreadsheet : kind === "presentation" ? Presentation : kind === "code" ? Code : FileText;
  return <span className={styles.pluginGlyph} data-kind={kind} aria-hidden="true"><Icon /></span>;
}

export function AddMenu({ onFiles, onGoal, onPlan, onPlugin, goal }: {
  onFiles: () => void; onGoal: () => void; onPlan: () => void; goal: boolean; onPlugin: (name: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return <DropdownMenu.Root open={open} onOpenChange={setOpen}>
    <DropdownMenu.Trigger className={`${styles.iconButton} ${styles.add}`} aria-label="Add attachment" title={open ? "Close add menu" : "Add"}>
      <Plus className={styles.addIcon} data-open={open} />
    </DropdownMenu.Trigger>
    <DropdownMenu.Portal><DropdownMenu.Content className={`${styles.menu} ${styles.addMenu}`} side="top" align="start" sideOffset={8} collisionPadding={12}>
      <DropdownMenu.Label className={styles.menuLabel}>Add</DropdownMenu.Label>
      <DropdownMenu.Item className={styles.richItem} onSelect={onFiles}><Paperclip /><span>Files and folders</span></DropdownMenu.Item>
      <DropdownMenu.Item className={styles.richItem} onSelect={onGoal}><Target /><span>Goal</span><span className={styles.rowDescription}>Set a goal for faster results</span>{goal && <Check size={14} />}</DropdownMenu.Item>
      <DropdownMenu.Item className={styles.richItem} onSelect={onPlan}><ListChecks /><span>Plan mode</span><span className={styles.rowDescription}>Manage complex tasks</span></DropdownMenu.Item>
      <DropdownMenu.Label className={`${styles.menuLabel} ${styles.pluginLabel}`}>Plugins</DropdownMenu.Label>
      {composerPlugins.map((plugin) => <DropdownMenu.Item key={plugin.id} className={styles.richItem} onSelect={() => onPlugin(plugin.name)}>
        <PluginGlyph kind={plugin.id} /><span>{plugin.label}</span><span className={styles.rowDescription}>{plugin.description}</span>
      </DropdownMenu.Item>)}
    </DropdownMenu.Content></DropdownMenu.Portal>
  </DropdownMenu.Root>;
}

const permissionIcons = [Sparkles, ShieldCheck, ListChecks, ShieldCheck];
export function PermissionPicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const Icon = permissionIcons[Math.max(0, composerPermissions.findIndex((item) => item.name === value))];
  const [learn, setLearn] = useState(false);
  return <DropdownMenu.Root>
    <DropdownMenu.Trigger className={`${styles.choice} ${styles.permission}`} aria-label="Permissions"><Icon /><MotionLabel>{value}</MotionLabel></DropdownMenu.Trigger>
    <DropdownMenu.Portal><DropdownMenu.Content className={`${styles.menu} ${styles.permissionMenu}`} side="top" align="start" sideOffset={8} collisionPadding={12}>
      <div className={styles.menuHeader}><span>Permissions</span><button type="button" onClick={() => setLearn(!learn)}>Learn more</button></div>
      {learn && <p className={styles.hint}>These modes are local preview settings. No agent will modify files.</p>}
      <DropdownMenu.RadioGroup value={value} onValueChange={onChange}>{composerPermissions.map((item, index) => {
        const ItemIcon = permissionIcons[index];
        return <DropdownMenu.RadioItem className={`${styles.menuItem} ${styles.permissionItem}`} key={item.name} value={item.name}>
          <ItemIcon size={18} /><span><strong>{item.name}</strong><small>{item.description}</small></span><DropdownMenu.ItemIndicator className={styles.check}><Check size={16} /></DropdownMenu.ItemIndicator>
        </DropdownMenu.RadioItem>;
      })}</DropdownMenu.RadioGroup>
    </DropdownMenu.Content></DropdownMenu.Portal>
  </DropdownMenu.Root>;
}

const logos: Record<string, ReactNode> = { openai: <SiOpenai />, anthropic: <SiAnthropic />, google: <SiGoogle /> };
export function ModelPicker({ value, onChange, effort, onEffortChange }: { value: string; onChange: (value: string) => void; effort: number; onEffortChange: (value: number) => void }) {
  const [open, setOpen] = useState(false);
  const [provider, setProvider] = useState("openai");
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const options = composerProviders.flatMap((item) => item.models.map((name) => ({ name, provider: item })));
  const filtered = options.filter((item) => searching ? `${item.name} ${item.provider.name}`.toLowerCase().includes(query.toLowerCase()) : item.provider.id === provider);
  function search() { setSearching(true); requestAnimationFrame(() => searchRef.current?.focus()); }
  return <Popover.Root open={open} onOpenChange={setOpen}>
    <Popover.Trigger className={`${styles.choice} ${styles.model}`} aria-label="Choose model"><MotionLabel>{value}</MotionLabel><ChevronDown className={styles.chevron} /></Popover.Trigger>
    <Popover.Portal><Popover.Content className={`${styles.menu} ${styles.modelMenu}`} side="top" align="end" sideOffset={8} collisionPadding={12} onKeyDown={(event) => { if (event.key === "/" && !searching) { event.preventDefault(); search(); } }}>
      <aside className={styles.providerRail} aria-label="Model providers">{composerProviders.map((item) => <button key={item.id} type="button" aria-label={item.name} aria-pressed={provider === item.id && !searching} onClick={() => { setProvider(item.id); setSearching(false); setQuery(""); }}>
        {logos[item.id]}
      </button>)}</aside>
      <div className={styles.modelBody}>
        <div className={styles.menuHeader}>{searching ? <div className={styles.modelSearch}><Search size={14} /><input ref={searchRef} aria-label="Search models" placeholder="Search models..." value={query} onChange={(event) => setQuery(event.target.value)} /><button type="button" aria-label="Close model search" onClick={() => { setSearching(false); setQuery(""); }}><X size={14} /></button></div> : <><span>Models</span><button type="button" onClick={search}>Quick Search <kbd>/</kbd></button></>}</div>
        <div className={styles.modelList} role="radiogroup" aria-label="Models">
          {filtered.map((item) => <div className={styles.modelRow} key={item.name} data-selected={item.name === value}>
            <button type="button" role="radio" aria-checked={item.name === value} aria-label={`${item.provider.name} ${item.name}`} onClick={() => { onChange(item.name); setProvider(item.provider.id); setOpen(false); }}><span>{item.name}{searching && <small>{item.provider.name}</small>}</span></button>
            {item.name === value && <Popover.Root><Popover.Trigger className={styles.effortChip} aria-label={`Effort: ${composerEfforts[effort]}`}>{composerEfforts[effort]}</Popover.Trigger>
              <Popover.Portal><Popover.Content className={`${styles.menu} ${styles.effortMenu}`} side="right" align="start" sideOffset={8} collisionPadding={12}>
                <div className={styles.menuHeader}><span>Effort</span><strong><MotionLabel>{composerEfforts[effort]}</MotionLabel></strong></div>
                <label className="sr-only" htmlFor="composer-effort">Reasoning effort</label><input id="composer-effort" type="range" min={0} max={5} step={1} value={effort} style={{ "--effort-progress": `${effort * 20}%` } as React.CSSProperties} aria-valuetext={composerEfforts[effort]} onChange={(event) => onEffortChange(Number(event.target.value))} />
                <div className={styles.effortEnds}><span>Faster</span><span>Smarter</span></div>
              </Popover.Content></Popover.Portal>
            </Popover.Root>}
          </div>)}
          {!filtered.length && <p className={styles.hint}>No models found.</p>}
        </div>
      </div>
    </Popover.Content></Popover.Portal>
  </Popover.Root>;
}
