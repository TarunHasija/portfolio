"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./folder-stack.module.css";

// Figma 239:1398 / group 241:1406. Scale the composition as a whole,
// preserving each exported SVG's intrinsic dimensions and strokes.
const WIDTH = 1886;
const HEIGHT = 1599;
const folders = [
  { color: "pink", x: 712, y: 0, node: "242:1806" },
  { color: "purple", x: 584, y: 50, node: "242:1800" },
  { color: "lime", x: 456, y: 100, node: "242:1775" },
  { color: "yellow", x: 330, y: 151, node: "242:1768" },
  { color: "orange", x: 215, y: 207, node: "242:1750" },
  { color: "coral", x: 104, y: 264, node: "242:1726" },
  { color: "blue", x: 0, y: 324, node: "242:1610" },
] as const;

export function FolderStack({ staticPreview = false }: { staticPreview?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.12);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const instructions = useId();

  useLayoutEffect(() => {
    const element = host.current;
    if (!element) return;
    const fit = (width: number, height: number) => setScale(Math.max(0.01,
      Math.min(staticPreview ? 160 / WIDTH : 300 / WIDTH, width * 0.82 / WIDTH, height / (HEIGHT + 240))));
    fit(element.clientWidth, element.clientHeight);
    const observer = new ResizeObserver(([entry]) => fit(entry.contentRect.width, entry.contentRect.height));
    observer.observe(element);
    return () => observer.disconnect();
  }, [staticPreview]);

  const active = hovered ?? focused ?? selected;
  return <div className={styles.root} data-folder-stack="" data-static={staticPreview}>
    <div ref={host} className={styles.stage}>
      <div className={styles.canvas} style={{ transform: `translate(-50%, -50%) scale(${scale})` }}
        role={staticPreview ? "img" : "group"} aria-label="A box of seven colorful folders"
        aria-describedby={staticPreview ? undefined : instructions}>
        <Image className={styles.back} src="/images/folder-stack/box-back.svg" width={1673.37} height={690.906} alt="" draggable={false} unoptimized />
        {folders.map((folder) => {
          const artwork = <motion.div className={styles.artwork} initial={false}
            animate={{ y: !staticPreview && active === folder.color ? -200 : 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.2, 0.8, 0.2, 1] }}>
            <Image src={`/images/folder-stack/folder-${folder.color}.svg`} width={851.504} height={999.461} alt="" draggable={false} unoptimized />
          </motion.div>;
          const position = { left: 154.5 + folder.x, top: 104 + folder.y };
          return staticPreview ? <div key={folder.color} className={styles.folder} style={position} data-node-id={folder.node}>{artwork}</div>
            : <button key={folder.color} type="button" className={styles.folder} style={position}
              aria-label={`${folder.color[0].toUpperCase()}${folder.color.slice(1)} folder`}
              aria-pressed={selected === folder.color} data-node-id={folder.node}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") setHovered(folder.color); }}
              onPointerLeave={() => setHovered(null)} onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setFocused(folder.color); }} onBlur={() => setFocused(null)}
              onClick={() => setSelected((value) => value === folder.color ? null : folder.color)}>{artwork}</button>;
        })}
        <Image className={styles.front} src="/images/folder-stack/box-front.svg" width={1674.5} height={1070.05} alt="" draggable={false} unoptimized />
      </div>
    </div>
    {!staticPreview && <div className={styles.controls}>
      <p id={instructions}>Hover to browse. Tap or press Enter to hold a folder.</p>
      <div className={styles.selection}>
        <span role="status">{selected ? `${selected[0].toUpperCase()}${selected.slice(1)} folder selected` : "Pick a little inspiration."}</span>
        <button type="button" disabled={!selected} onClick={() => setSelected(null)}>Reset</button>
      </div>
    </div>}
  </div>;
}
