"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./blinking-avatar.module.css";

export function BlinkingAvatar({ normalSrc, blinkSrc, className = "", onInteract }: {
  normalSrc: string;
  blinkSrc: string;
  className?: string;
  onInteract?: (type: "hover" | "touch") => void;
}) {
  const [blinking, setBlinking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  return (
    <button type="button" aria-label="Blink avatar" className={`${styles.button} ${className}`}
      data-blinking={blinking || undefined}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") onInteract?.("hover"); }}
      onClick={(event) => {
        onInteract?.(event.detail === 0 ? "hover" : "touch");
        if (timer.current) clearTimeout(timer.current);
        setBlinking(true);
        timer.current = setTimeout(() => setBlinking(false), 400);
      }}>
      <Image src={normalSrc} width={44} height={38} alt="" aria-hidden="true" unoptimized loading="eager" draggable={false} className={styles.normal} />
      <Image src={blinkSrc} width={44} height={38} alt="" aria-hidden="true" unoptimized loading="eager" draggable={false} className={styles.blink} />
    </button>
  );
}
