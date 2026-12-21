"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { TbArrowUp as ArrowUp, TbCheck as Check, TbChevronDown as ChevronDown, TbFolder as Folder, TbGitBranch as GitBranch, TbMicrophone as Mic, TbX as X } from "react-icons/tb";
import { DropdownMenu } from "radix-ui";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { AddMenu, ComposerToolShortcuts, PluginGlyph } from "./composer-menus";
import Image from "next/image";
import { playgroundComposerConfig as config } from "@/config/playground-composer";
import styles from "./playground-composer.module.css";
import { MeetingMinutes } from "./meeting-minutes";
import { ComposerWaveform } from "./composer-waveform";

type Attachment = { id: string; name: string; src?: string; kind: "image" | "document" | "spreadsheet" | "presentation" | "code" | "video"; progress: number; landed?: boolean };
const samples: Attachment[] = [
  { id: "sample-cat", name: "cat.jpg", src: "/images/composer/attachment-cat.webp", kind: "image", progress: 100 },
  { id: "sample-document", name: "payrollz-2026.docx", kind: "document", progress: 0 },
];

export function useComposerState(interactive: boolean) {
  const [branch, setBranch] = useState<string>(config.branches[0]);
  const [project, setProject] = useState<string>(config.projects[0]);
  const [text, setText] = useState("");
  const [files, setFiles] = useState<Attachment[]>(samples);
  const [status, setStatus] = useState("");
  const [goalEnabled, setGoalEnabled] = useState(false);
  const [goal, setGoal] = useState("");
  const reduced = useReducedMotion();
  const urls = useRef(new Set<string>());
  const progressCache = useRef(new Map<string, number>());
  const nextFile = files.find((file) => file.progress < 100)?.id;

  useEffect(() => {
    if (!interactive || !nextFile) return;
    let timer: ReturnType<typeof setInterval>;
    const initialProgress = progressCache.current.get(nextFile) || 0;
    const start = setTimeout(() => {
      setFiles((current) => current.map((file) => file.id === nextFile ? { ...file, landed: true } : file));
      const started = performance.now();
      timer = setInterval(() => {
        const progress = reduced ? 100 : Math.min(100, initialProgress + Math.round((performance.now() - started) / config.uploadDuration * 100));
        progressCache.current.set(nextFile, progress);
        setFiles((current) => current.map((file) => file.id === nextFile ? { ...file, progress } : file));
      }, 35);
    }, reduced ? 0 : config.uploadGap);
    return () => { clearTimeout(start); clearInterval(timer); };
  }, [interactive, nextFile, reduced]);

  useEffect(() => {
    const currentUrls = urls.current;
    return () => { currentUrls.forEach((url) => URL.revokeObjectURL(url)); currentUrls.clear(); };
  }, []);

  function attach(picked: File[]) {
    setStatus("");
    setFiles((current) => [...current, ...picked.map((file): Attachment => {
      const extension = file.name.split(".").pop()?.toLowerCase() || "";
      const kind = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video"
        : /^(xlsx?|csv|numbers)$/.test(extension) ? "spreadsheet" : /^(pptx?|key)$/.test(extension) ? "presentation"
          : /^(tsx?|jsx?|json|py|html|css|dart|md)$/.test(extension) ? "code" : "document";
      const src = kind === "image" ? URL.createObjectURL(file) : undefined;
      if (src) urls.current.add(src);
      return { id: crypto.randomUUID(), name: file.name, kind, src, progress: 0, landed: false };
    })]);
  }

  function remove(id: string) {
    progressCache.current.delete(id);
    const file = files.find((file) => file.id === id);
    if (file?.src && urls.current.delete(file.src)) URL.revokeObjectURL(file.src);
    setFiles((current) => current.filter((file) => file.id !== id));
  }

  function clear() {
    progressCache.current.clear();
    urls.current.forEach((url) => URL.revokeObjectURL(url)); urls.current.clear(); setFiles([]);
  }

  return { branch, setBranch, project, setProject, text, setText, files, attach, remove, clear, status, setStatus, goalEnabled, setGoalEnabled, goal, setGoal };
}

type ChoiceProps = { label: string; value: string; options: readonly string[]; onChange: (value: string) => void; icon?: React.ReactNode; chevron?: boolean; className?: string };
function Choice({ label, value, options, onChange, icon, chevron = false, className = "" }: ChoiceProps) {
  return <DropdownMenu.Root>
    <DropdownMenu.Trigger className={`${styles.choice} ${className}`} aria-label={label}>{icon}<span>{value}</span>{chevron && <ChevronDown className={styles.chevron} />}</DropdownMenu.Trigger>
    <DropdownMenu.Portal><DropdownMenu.Content className={styles.menu} side="top" align="start" sideOffset={8} collisionPadding={12}>
      <DropdownMenu.Label className={styles.menuLabel}>{label}</DropdownMenu.Label>
      <DropdownMenu.RadioGroup value={value} onValueChange={onChange}>{options.map((option) => <DropdownMenu.RadioItem className={styles.menuItem} key={option} value={option}>
        <span>{option}</span><DropdownMenu.ItemIndicator className={styles.check}><Check size={16} /></DropdownMenu.ItemIndicator>
      </DropdownMenu.RadioItem>)}</DropdownMenu.RadioGroup>
    </DropdownMenu.Content></DropdownMenu.Portal>
  </DropdownMenu.Root>;
}

function AttachmentTile({ file, onRemove, ref, frozen = false }: { file: Attachment; onRemove: () => void; ref?: React.Ref<HTMLLIElement>; frozen?: boolean }) {
  const uploading = file.progress < 100;
  const reduced = useReducedMotion();
  return <motion.li ref={ref} layout={!frozen} initial={frozen ? false : { opacity: 0, scale: .88, filter: "blur(3px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: .86, filter: "blur(3px)" }} transition={{ duration: reduced || frozen ? 0 : .2, ease: [.2,.8,.2,1] }} className={styles.tile} data-kind={file.kind} data-uploading={uploading}>
    {file.src ? <Image src={file.src} alt={file.name} width={56} height={56} unoptimized={file.src.startsWith("blob:")} className={styles.thumbnail} /> : <><span className={styles.fileIcon}><PluginGlyph kind={file.kind} /></span><span className={styles.filename}>{file.name}</span></>}
    <svg className={styles.progressRing} viewBox="0 0 56 56" aria-hidden="true"><path d="M28 1H43Q55 1 55 13V43Q55 55 43 55H13Q1 55 1 43V13Q1 1 13 1H28" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - file.progress} /></svg>
    <span className={styles.percentage} data-visible={uploading} aria-hidden="true">{file.progress}%</span>
    <button type="button" className={styles.dismiss} data-visible={!uploading} aria-label={`Remove ${file.name}`} onClick={onRemove}><X size={13} /></button>
    <span className="sr-only">{file.name}{uploading ? `, preparing ${file.progress}%` : ", ready"}</span>
  </motion.li>;
}

export function PlaygroundComposer({ state, staticPreview = false }: { state: ReturnType<typeof useComposerState>; staticPreview?: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const [dragging, setDragging] = useState(false);
  const [voice, setVoice] = useState(false);
  const [meetingOpen, setMeetingOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => { if (!sent) return; const timer = setTimeout(() => setSent(false), 900); return () => clearTimeout(timer); }, [sent]);
  const files = staticPreview ? samples : state.files;
  const canSend = Boolean(state.text.trim() || state.files.length) && state.files.every((file) => file.progress === 100);
  const addPlugin = (name: string) => state.attach([new File(["Local preview file"], name, { type: "application/octet-stream" })]);

  function submit(event?: FormEvent) {
    event?.preventDefault();
    if (!canSend || staticPreview) return;
    state.setStatus(`Demo message sent to ${state.project}. No files were uploaded.`);
    state.setText(""); state.clear(); setSent(true); textRef.current?.focus();
  }
  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); submit(); }
  }

  return <div className={styles.stage} data-composer="" data-static={staticPreview} inert={staticPreview || undefined} aria-hidden={staticPreview || undefined}>
    <LayoutGroup id={id}><motion.div layout={!staticPreview && !reduced} className={styles.composerMorph} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 36, mass: 1 }}>
    <AnimatePresence initial={false} mode="popLayout">
    {meetingOpen && !staticPreview ? <motion.div key="meeting" layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.16 }}><MeetingMinutes surfaceId={`${id}-surface`} onClose={() => setMeetingOpen(false)} /></motion.div> : <motion.form key="composer" layout="position" initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.16 }} className={styles.composer} aria-label="Task composer" onSubmit={submit}
      onDragOver={(event) => { if (event.dataTransfer.types.includes("Files")) { event.preventDefault(); setDragging(true); } }}
      onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false); }}
      onDrop={(event) => { event.preventDefault(); setDragging(false); state.attach(Array.from(event.dataTransfer.files)); }} data-dragging={dragging}>
      <div className={styles.projectBar}>
        <Choice label="Choose branch" value={staticPreview ? config.branches[0] : state.branch} options={config.branches} onChange={state.setBranch} icon={<GitBranch />} />
        <Choice label="Choose project" value={staticPreview ? config.projects[0] : state.project} options={config.projects} onChange={state.setProject} icon={<Folder />} />
      </div>
      <motion.div layoutId={staticPreview ? undefined : `${id}-surface`} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 36, mass: 1 }} className={styles.inputPanel}>
        <motion.div layout="position">
        <AnimatePresence initial={!staticPreview}>{files.some((file) => file.landed !== false) && <motion.ul className={styles.files} aria-label="Attachments" initial={staticPreview ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0, marginBottom: 0 }} transition={{ duration: reduced || staticPreview ? 0 : .22 }}>
          <AnimatePresence initial={!staticPreview} mode="popLayout">{files.filter((file) => file.landed !== false).map((file) => <AttachmentTile key={file.id} frozen={staticPreview} file={file} onRemove={() => state.remove(file.id)} />)}</AnimatePresence>
        </motion.ul>}</AnimatePresence>
        <AnimatePresence>{!staticPreview && state.goalEnabled && <motion.div className={styles.goalField} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : .2 }}><input aria-label="Task goal" placeholder="Set a goal for this task..." value={state.goal} onChange={(event) => state.setGoal(event.target.value)} /><button type="button" aria-label="Remove goal" onClick={() => state.setGoalEnabled(false)}><X size={14} /></button></motion.div>}</AnimatePresence>
        <label className="sr-only" htmlFor={id}>Task or question</label>
        <textarea ref={textRef} id={id} className={styles.textarea} placeholder={config.placeholder} value={staticPreview ? "" : state.text} rows={2}
          onChange={(event) => { state.setText(event.target.value); state.setStatus(""); }} onKeyDown={onKeyDown}
          onPaste={(event) => { const images = Array.from(event.clipboardData.files); if (images.length) { event.preventDefault(); state.attach(images); } }} />
        <div className={styles.toolbar}>
          <div className={styles.leftActions}>
            <div className={styles.toolShortcuts}>
              <AddMenu onFiles={() => inputRef.current?.click()} goal={state.goalEnabled} onGoal={() => state.setGoalEnabled(!state.goalEnabled)} onPlan={() => state.setStatus("Plan mode selected for this preview.")} onSkills={(name) => state.setStatus(`${name} skill selected for this preview.`)} onPlugin={addPlugin} />
              <ComposerToolShortcuts onContext={(name, content) => state.attach([new File([content], name, { type: "text/markdown" })])} onStatus={state.setStatus} />
            </div>
            <input ref={inputRef} type="file" multiple hidden aria-label="Attachments" onChange={(event) => { state.attach(Array.from(event.target.files || [])); event.target.value = ""; }} />
          </div>
          <div className={styles.rightActions}>
            <button type="button" className={`${styles.iconButton} ${styles.toolButton}`} aria-label="Meeting minutes" title="Meeting minutes" onClick={() => setMeetingOpen(true)}>
              <ComposerWaveform className={styles.audioLines} />
            </button>
            <button type="button" className={`${styles.iconButton} ${styles.mic}`} aria-label="Voice input" aria-pressed={voice} title="Voice preview — microphone off" onClick={() => { setVoice(!voice); state.setStatus(voice ? "Voice preview stopped." : "Voice animation preview. Microphone is off."); }}>
              <AnimatePresence initial={false} mode="wait"><motion.span key={voice ? "wave" : "mic"} className={styles.micContent} initial={{ opacity: 0, filter: "blur(4px)", scale: .8 }} animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }} exit={{ opacity: 0, filter: "blur(4px)", scale: .8 }} transition={{ duration: reduced ? 0 : .15 }}>
                {voice ? <span className={styles.voiceWave} aria-hidden="true">{[8,15,11,14].map((height, i) => <i key={i} style={{ height, animationDuration: `${[.9,.7,1.05,.8][i]}s`, animationDelay: `${[-.4,-.15,-.6,-.3][i]}s` }} />)}</span> : <Mic />}
              </motion.span></AnimatePresence>
            </button>
            <button type="submit" className={`${styles.iconButton} ${styles.send}`} aria-label="Send task" title="Send task" disabled={!staticPreview && !canSend && !sent}><AnimatePresence initial={false} mode="wait"><motion.span className={styles.micContent} key={sent ? "sent" : "send"} initial={{ opacity: 0, y: 4, filter: "blur(3px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -4, filter: "blur(3px)" }} transition={{ duration: reduced ? 0 : .12 }}>{sent ? <Check /> : <ArrowUp />}</motion.span></AnimatePresence></button>
          </div>
        </div>
        </motion.div>
      </motion.div>
    </motion.form>}
    </AnimatePresence></motion.div></LayoutGroup>
    {!staticPreview && <p className={styles.status} role="status">{state.status}</p>}
  </div>;
}
