"use client";

import { useId, useState } from "react";
import { Dialog, DropdownMenu, Popover } from "radix-ui";
import { Check, ChevronRight, X, Code, FileSpreadsheet, FileText, ListChecks, Paperclip, Presentation, Target } from "lucide-react";
import { TbAdjustmentsHorizontal, TbArchive, TbClipboardText, TbPlugConnected, TbPlus as Plus, TbPuzzle } from "react-icons/tb";
import { composerConnectors, composerContextFiles, composerPlugins } from "@/config/playground-composer";
import styles from "./playground-composer.module.css";

export function PluginGlyph({ kind }: { kind: string }) {
  const Icon = kind === "spreadsheet" ? FileSpreadsheet : kind === "presentation" ? Presentation : kind === "code" ? Code : FileText;
  return <span className={styles.pluginGlyph} data-kind={kind} aria-hidden="true"><Icon /></span>;
}

export function AddMenu({ onFiles, onGoal, onPlan, onSkills, onPlugin, goal }: {
  onFiles: () => void; onGoal: () => void; onPlan: () => void; onSkills: (name: string) => void; goal: boolean; onPlugin: (name: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [skills, setSkills] = useState([{ name: "UI review", instructions: "Review hierarchy, spacing, contrast, and accessibility." }, { name: "React components", instructions: "Create accessible, reusable React components." }, { name: "Design tokens", instructions: "Organize colors, typography, and spacing into consistent tokens." }]);
  const [selectedSkill, setSelectedSkill] = useState("");
  const [managerOpen, setManagerOpen] = useState(false);
  const [name, setName] = useState("");
  const [instructions, setInstructions] = useState("");
  const skillNameId = useId();
  const skillInstructionsId = useId();
  return <><DropdownMenu.Root open={open} onOpenChange={setOpen}>
    <DropdownMenu.Trigger className={`${styles.iconButton} ${styles.add}`} aria-label="Add attachment" title={open ? "Close add menu" : "Add"}>
      <Plus className={styles.addIcon} data-open={open} />
    </DropdownMenu.Trigger>
    <DropdownMenu.Portal><DropdownMenu.Content className={`${styles.menu} ${styles.addMenu}`} side="top" align="start" sideOffset={8} collisionPadding={12}>
      <DropdownMenu.Label className={styles.menuLabel}>Add</DropdownMenu.Label>
      <DropdownMenu.Item className={styles.richItem} onSelect={onFiles}><Paperclip /><span>Files and folders</span></DropdownMenu.Item>
      <DropdownMenu.Item className={styles.richItem} onSelect={onGoal}><Target /><span>Goal</span><span className={styles.rowDescription}>Set a goal for faster results</span>{goal && <Check size={14} />}</DropdownMenu.Item>
      <DropdownMenu.Item className={styles.richItem} onSelect={onPlan}><ListChecks /><span>Plan mode</span><span className={styles.rowDescription}>Manage complex tasks</span></DropdownMenu.Item>
      <DropdownMenu.Sub>
        <DropdownMenu.SubTrigger className={styles.richItem}><TbPuzzle aria-hidden="true" /><span>Skills</span><span className={styles.rowDescription}>Use a skill for this task</span><ChevronRight size={16} className={styles.check} /></DropdownMenu.SubTrigger>
        <DropdownMenu.Portal><DropdownMenu.SubContent className={`${styles.menu} ${styles.skillsMenu}`} sideOffset={8} collisionPadding={12}>
          <DropdownMenu.Label className={styles.menuLabel}>Your skills</DropdownMenu.Label>
          <DropdownMenu.RadioGroup value={selectedSkill} onValueChange={(value) => { setSelectedSkill(value); onSkills(value); }}>
            {skills.map((skill) => <DropdownMenu.RadioItem key={skill.name} value={skill.name} className={styles.menuItem}><TbPuzzle aria-hidden="true" /><span>{skill.name}</span><DropdownMenu.ItemIndicator className={styles.check}><Check size={16} /></DropdownMenu.ItemIndicator></DropdownMenu.RadioItem>)}
          </DropdownMenu.RadioGroup>
          {!skills.length && <p className={styles.hint}>No skills yet. Create one below.</p>}
          <DropdownMenu.Separator className={styles.skillsDivider} />
          <DropdownMenu.Item className={`${styles.richItem} ${styles.manageSkills}`} onSelect={() => setManagerOpen(true)}><TbAdjustmentsHorizontal aria-hidden="true" /><span>Manage skills</span><ChevronRight size={18} className={styles.check} /></DropdownMenu.Item>
        </DropdownMenu.SubContent></DropdownMenu.Portal>
      </DropdownMenu.Sub>
      <DropdownMenu.Label className={`${styles.menuLabel} ${styles.pluginLabel}`}>Plugins</DropdownMenu.Label>
      {composerPlugins.map((plugin) => <DropdownMenu.Item key={plugin.id} className={styles.richItem} onSelect={() => onPlugin(plugin.name)}>
        <PluginGlyph kind={plugin.id} /><span>{plugin.label}</span><span className={styles.rowDescription}>{plugin.description}</span>
      </DropdownMenu.Item>)}
    </DropdownMenu.Content></DropdownMenu.Portal>
  </DropdownMenu.Root>
    <Dialog.Root open={managerOpen} onOpenChange={setManagerOpen}>
      <Dialog.Portal><Dialog.Overlay className={styles.skillsOverlay} /><Dialog.Content className={styles.skillsManager}>
        <div className={styles.skillsManagerHeader}><Dialog.Title>Manage skills</Dialog.Title><Dialog.Close className={styles.iconButton} aria-label="Close skill manager"><X size={20} /></Dialog.Close></div>
        <Dialog.Description className={styles.hint}>Create reusable instructions for the Composer. Changes stay in this preview session.</Dialog.Description>
        <ul className={styles.savedSkills}>{skills.map((skill) => <li key={skill.name}><div><strong>{skill.name}</strong><p>{skill.instructions}</p></div><button type="button" className={styles.iconButton} aria-label={`Delete ${skill.name}`} onClick={() => { setSkills((current) => current.filter((item) => item.name !== skill.name)); if (selectedSkill === skill.name) setSelectedSkill(""); }}><X size={16} /></button></li>)}</ul>
        <form className={styles.skillForm} onSubmit={(event) => { event.preventDefault(); if (!name.trim() || !instructions.trim() || skills.some((skill) => skill.name.toLowerCase() === name.trim().toLowerCase())) return; setSkills((current) => [...current, { name: name.trim(), instructions: instructions.trim() }]); setName(""); setInstructions(""); }}>
          <label htmlFor={skillNameId}>Skill name</label><input id={skillNameId} value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Accessibility review" maxLength={60} required />
          <label htmlFor={skillInstructionsId}>Instructions</label><textarea id={skillInstructionsId} className={styles.instructionsInput} value={instructions} onChange={(event) => setInstructions(event.target.value)} placeholder="What should this skill do?" required />
          <button type="submit" className={styles.recordButton} disabled={!name.trim() || !instructions.trim() || skills.some((skill) => skill.name.toLowerCase() === name.trim().toLowerCase())}>Create skill</button>
        </form>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
  </>;
}

/** Direct access to the tools shown in the composer toolbar reference. */
export function ComposerToolShortcuts({ onContext, onStatus }: {
  onContext: (name: string, content: string) => void;
  onStatus: (message: string) => void;
}) {
  const [connectors, setConnectors] = useState<string[]>([]);
  const [instructions, setInstructions] = useState("");
  const instructionsId = useId();

  return <>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className={`${styles.iconButton} ${styles.toolButton}`} aria-label="Project context" title="Project context"><TbArchive aria-hidden="true" /></DropdownMenu.Trigger>
      <DropdownMenu.Portal><DropdownMenu.Content className={`${styles.menu} ${styles.contextMenu}`} side="top" align="start" sideOffset={8} collisionPadding={12}>
        <DropdownMenu.Label className={styles.menuLabel}>Project context</DropdownMenu.Label>
        {composerContextFiles.map((file) => <DropdownMenu.Item key={file.name} className={`${styles.menuItem} ${styles.contextItem}`} onSelect={() => onContext(file.name, file.content)}>
          <FileText size={18} aria-hidden="true" /><span><strong>{file.name}</strong><small>{file.description}</small></span>
        </DropdownMenu.Item>)}
      </DropdownMenu.Content></DropdownMenu.Portal>
    </DropdownMenu.Root>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className={`${styles.iconButton} ${styles.toolButton}`} aria-label="Connectors" title="Connectors" data-active={connectors.length > 0 || undefined}>
        <TbPlugConnected aria-hidden="true" />{connectors.length > 0 && <span className={styles.toolDot} aria-hidden="true" />}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal><DropdownMenu.Content className={styles.menu} side="top" align="start" sideOffset={8} collisionPadding={12}>
        <DropdownMenu.Label className={styles.menuLabel}>Connectors</DropdownMenu.Label>
        {composerConnectors.map((name) => <DropdownMenu.CheckboxItem key={name} className={styles.menuItem} checked={connectors.includes(name)}
          onCheckedChange={(checked) => {
            setConnectors((current) => checked ? [...current, name] : current.filter((item) => item !== name));
            onStatus(`${name} ${checked ? "selected" : "removed"} for this preview. No account is connected.`);
          }}>
          <span>{name}</span><DropdownMenu.ItemIndicator className={styles.check}><Check size={16} /></DropdownMenu.ItemIndicator>
        </DropdownMenu.CheckboxItem>)}
        <p className={styles.hint}>Sample sources. No accounts are connected.</p>
      </DropdownMenu.Content></DropdownMenu.Portal>
    </DropdownMenu.Root>
    <Popover.Root>
      <Popover.Trigger className={`${styles.iconButton} ${styles.toolButton}`} aria-label="Task instructions" title="Task instructions" data-active={Boolean(instructions.trim()) || undefined}>
        <TbClipboardText aria-hidden="true" />{instructions.trim() && <span className={styles.toolDot} aria-hidden="true" />}
      </Popover.Trigger>
      <Popover.Portal><Popover.Content className={`${styles.menu} ${styles.instructionsMenu}`} side="top" align="start" sideOffset={8} collisionPadding={12}>
        <label className={styles.instructionsLabel} htmlFor={instructionsId}>Task instructions</label>
        <textarea id={instructionsId} className={styles.instructionsInput} placeholder="Add preferences, constraints, or details…" value={instructions} onChange={(event) => setInstructions(event.target.value)} />
        <p className={styles.hint}>Saved for this local preview.</p>
      </Popover.Content></Popover.Portal>
    </Popover.Root>
  </>;
}
