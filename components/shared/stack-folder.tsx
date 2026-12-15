"use client";

import { useId, useRef, useState, useEffect, useLayoutEffect, type CSSProperties, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { Popover } from "radix-ui";
import { SiFlutter, SiOpenai, SiNotion, SiGithub } from "react-icons/si";
import { BsClaude } from "react-icons/bs";
import { stackFolderConfig } from "@/config/stack-folder";
import { FigmaMark } from "./figma-mark";
import styles from "./stack-folder.module.css";

const toolIcons = {
  figma: { Icon: FigmaMark, color: "currentColor" },
  flutter: { Icon: SiFlutter, color: "#1687cf" },
  codex: { Icon: SiOpenai, color: "var(--foreground)" },
  claude: { Icon: BsClaude, color: "#d97757" },
  notion: { Icon: SiNotion, color: "var(--foreground)" },
  github: { Icon: SiGithub, color: "var(--foreground)" },
};
// Equal angles on one circle give every neighbouring badge the same spacing.
const arcPoints = [180, 201, 222, 243, 264, 285].map((angle) => ({
  x: 1 + Math.cos(angle * Math.PI / 180),
  y: 1 + Math.sin(angle * Math.PI / 180),
}));

function StackItems({ reduceMotion }: { reduceMotion: boolean }) {
  const ref = useRef<HTMLUListElement>(null);
  const [geometry, setGeometry] = useState<{ size: number; radius: number; originX: number; originY: number } | null>(null);

  useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return;
    const measure = () => {
      const css = getComputedStyle(list);
      const size = parseFloat(css.getPropertyValue("--badge-size"));
      const gap = parseFloat(css.getPropertyValue("--arc-gap"));
      const triggerWidth = parseFloat(css.getPropertyValue("--trigger-width"));
      const rect = list.getBoundingClientRect();
      const next = {
        size,
        radius: (size + gap) / (2 * Math.sin(10.5 * Math.PI / 180)),
        originX: rect.width - triggerWidth / 2,
        originY: rect.height - 64,
      };
      setGeometry((old) => old && Object.keys(next).every((key) => old[key as keyof typeof next] === next[key as keyof typeof next]) ? old : next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={ref} className={styles.items}>
      {geometry && stackFolderConfig.tools.map((tool, index) => {
        const { Icon, color } = toolIcons[tool.id];
        const point = arcPoints[index];
        const from = {
          x: geometry.originX - point.x * geometry.radius - geometry.size / 2,
          y: geometry.originY - point.y * geometry.radius - geometry.size / 2,
          scale: 0.24,
          opacity: 0,
        };
        const reverseDelay = (stackFolderConfig.tools.length - 1 - index) * 0.018;
        return (
          <motion.li key={tool.id} className={styles.badge}
            style={{ "--tool-color": color, "--arc-x": point.x, "--arc-y": point.y } as CSSProperties}
            initial={reduceMotion ? false : from}
            animate={{ x: 0, y: 0, scale: 1, opacity: 1,
              transition: reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 34, mass: 0.7, delay: 0.08 + index * 0.025, opacity: { duration: 0.12, delay: 0.08 + index * 0.025 } } }}
            exit={{ ...from, transition: reduceMotion ? { duration: 0 } : { duration: 0.24, ease: [0.4, 0, 1, 1], delay: reverseDelay, opacity: { duration: 0.08, delay: 0.16 + reverseDelay } } }}>
            <span className={styles.bubble}><Icon className={styles.icon} aria-hidden="true" /></span>
            <span className="sr-only">{tool.name}</span>
          </motion.li>
        );
      })}
    </ul>
  );
}

function FolderArtwork({ open }: { open: boolean }) {
  const id = useId().replaceAll(":", "");
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion ? { duration: 0 } : { type: "spring" as const, stiffness: 340, damping: 32, mass: 0.7 };

  return (
    <span className={styles.scene} aria-hidden="true">
      <svg className={`${styles.layer} ${styles.back}`} viewBox="0 0 128 104" fill="none">
        <defs>
          <linearGradient id={`${id}-back`} x1="14" y1="8" x2="108" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a6d6ff" /><stop offset="1" stopColor="#4c83c8" />
          </linearGradient>
        </defs>
        <path d="M9 25V17C9 11 12 8 18 8H43C48 8 50 10 54 15L59 21H111C117 21 120 24 120 30V90C120 96 117 99 111 99H18C12 99 9 96 9 90Z" fill={`url(#${id}-back)`} stroke="#6698d4" />
      </svg>
      {[0, 1, 2].map((sheet) => (
        <motion.svg key={sheet} className={`${styles.layer} ${styles.paper}`} viewBox="0 0 128 104" fill="none"
          animate={{ x: open ? -3 + sheet * 3 : 0, y: open ? -18 + sheet * 5 : sheet * 2, rotate: open ? -6 + sheet * 4 : -2 + sheet * 2 }}
          transition={{ ...transition, delay: reduceMotion ? 0 : open ? 0.025 + sheet * 0.025 : 0.12 + (2 - sheet) * 0.02 }}>
          <rect x="19" y="25" width="90" height="65" rx="5" fill={sheet === 1 ? "#f3dfb7" : "#fff2d8"} stroke="#dac6a4" />
          <path d="M29 39H94M29 47H85M29 55H94" stroke="#dfccab" strokeOpacity=".65" strokeWidth="1.5" strokeLinecap="round" />
        </motion.svg>
      ))}
      <motion.svg className={`${styles.layer} ${styles.gussets}`} viewBox="0 0 128 104" fill="none"
        initial={false} animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.18, delay: reduceMotion || open ? 0.04 : 0.2 }}>
        <path d="M9 29L8 59L17 99L9 92Z" fill="#4079b9" fillOpacity=".55" />
        <path d="M119 28L121 59L113 99L119 92Z" fill="#2e619d" fillOpacity=".55" />
        <path d="M10 31Q64 39 118 30" stroke="#37669c" strokeOpacity=".25" strokeWidth="2" />
      </motion.svg>
      <motion.span className={`${styles.layer} ${styles.front}`}
        animate={{ rotateX: open ? -52 : 0 }} transition={{ ...transition, delay: reduceMotion || open ? 0 : 0.18 }}>
        <span className={styles.glassFace} />
        <svg className={styles.layer} viewBox="0 0 128 104" fill="none">
        <defs>
          <linearGradient id={`${id}-front`} x1="28" y1="33" x2="94" y2="104" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e5f4ff" stopOpacity=".42" /><stop offset="0.55" stopColor="#83b8ee" stopOpacity=".22" /><stop offset="1" stopColor="#5a91d3" stopOpacity=".32" />
          </linearGradient>
        </defs>
        <path d="M8 41C8 35 11 32 17 32H111C117 32 121 35 120 42L115 91C115 97 111 100 105 100H19C13 100 10 97 10 91Z" fill={`url(#${id}-front)`} stroke="#d6edff" strokeOpacity=".7" />
        <path d="M16 35H111" stroke="#e3f4ff" strokeOpacity=".7" strokeLinecap="round" />
        <path d="M18 92H105" stroke="#5184bf" strokeOpacity=".35" strokeLinecap="round" />
        </svg>
      </motion.span>
    </span>
  );
}

export function StackFolder() {
  const pathname = usePathname();
  if (pathname === "/vibe-coding" || pathname.startsWith("/vibe-coding/")) return null;
  return <StackFolderControl />;
}

function StackFolderControl() {
  const [open, setOpen] = useState(false);
  const pinned = useRef(false);
  const hoverBlockedUntil = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();
  const titleId = useId();

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  const enter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || Date.now() < hoverBlockedUntil.current) return;
    cancelClose();
    setOpen(true);
  };
  const leave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelClose();
    closeTimer.current = setTimeout(() => { if (!pinned.current) setOpen(false); }, 220);
  };
  const changeOpen = (value: boolean) => {
    cancelClose();
    if (!value) {
      pinned.current = false;
      hoverBlockedUntil.current = Date.now() + 450;
    }
    setOpen(value);
  };

  return (
    <Popover.Root open={open} onOpenChange={changeOpen}>
      <div className={styles.dock} data-stack-dock="">
        <Popover.Trigger asChild>
          <button type="button" className={styles.trigger} data-stack-folder="" aria-label="My tech stack"
            onPointerEnter={enter} onPointerLeave={leave}
            onClick={(event) => {
              // Hover previews the contents; the first click pins them open.
              event.preventDefault();
              cancelClose();
              pinned.current = !pinned.current;
              // Avoid reopening the hover preview as the animated paper
              // and cover settle after explicit dismissal.
              if (!pinned.current) hoverBlockedUntil.current = Date.now() + 450;
              setOpen(pinned.current);
            }}>
            <FolderArtwork open={open} />
            <span className={styles.caption}>{stackFolderConfig.label}</span>
          </button>
        </Popover.Trigger>
      </div>
      <AnimatePresence>
        {open && (
          <Popover.Portal forceMount key="stack-content">
            <Popover.Content forceMount asChild side="top" align="end" sideOffset={-96} collisionPadding={16}
              aria-labelledby={titleId} onOpenAutoFocus={(event) => event.preventDefault()}
              onPointerEnter={enter} onPointerLeave={leave}>
              <motion.div className={styles.content}
                initial={false}
                animate={{ opacity: 1, transition: { duration: reduceMotion ? 0 : 0.06 } }}
                exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.06, delay: reduceMotion ? 0 : 0.34 } }}>
                <h2 id={titleId} className="sr-only">{stackFolderConfig.title}</h2>
                <StackItems reduceMotion={!!reduceMotion} />
              </motion.div>
            </Popover.Content>
          </Popover.Portal>
        )}
      </AnimatePresence>
    </Popover.Root>
  );
}
