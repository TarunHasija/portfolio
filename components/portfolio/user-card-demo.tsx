"use client";

import { HiCollegeUserCard, type HiCollegeUserCardProps } from "@/components/ui/hicollege-user-card";
import { useEffect, useRef, useState } from "react";
import { handwriting } from "@/components/shared/doodles";
import styles from "./user-card-demo.module.css";

function FlipHint() {
  return <aside className={styles.flipHint} aria-hidden="true">
    <span className={handwriting.className}>Tap to flip</span>
    <svg viewBox="0 0 72 52" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" focusable="false">
      <path d="M12 4C8 22 24 41 59 38M50 30C53 34 57 37 61 38C57 40 53 42 49 46" />
    </svg>
  </aside>;
}

/** Preserve the Flutter card's proportions in the home and Playground previews. */
export function UserCardDemo({ staticPreview = false, compact = false, ...props }: HiCollegeUserCardProps & { staticPreview?: boolean; compact?: boolean }) {
  const maxScale = staticPreview ? 0.75 : compact ? 0.68 : 1;
  const previewRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [{ scale, height }, setLayout] = useState({ scale: staticPreview ? 0.72 : maxScale, height: 442 });
  useEffect(() => {
    const node = previewRef.current;
    const card = cardRef.current;
    if (!node || !card) return;
    let availableWidth = 320;
    let availableHeight = 442;
    let cardHeight = 442;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === node) {
          availableWidth = entry.contentRect.width;
          availableHeight = entry.contentRect.height;
        } else cardHeight = entry.contentRect.height;
      }
      const nextScale = Math.max(0.1, Math.min(maxScale, availableWidth / 320, staticPreview ? availableHeight / cardHeight : 1));
      setLayout((previous) => previous.scale === nextScale && previous.height === cardHeight
        ? previous : { scale: nextScale, height: cardHeight });
    });
    observer.observe(node);
    observer.observe(card);
    return () => observer.disconnect();
  }, [staticPreview, maxScale]);

  const content = <>
    <div className={styles.hintSpace} aria-hidden="true" />
    <div className="relative">
      <FlipHint />
      <HiCollegeUserCard key={`${props.defaultMode}-${props.followTheme}`} {...props} interactive={staticPreview ? false : props.interactive} />
    </div>
  </>;

  if (staticPreview) {
    return <div ref={previewRef} className="relative h-full min-h-0 w-full" data-user-card-demo="">
      <div ref={cardRef} className="absolute left-1/2 top-1/2 w-80" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {content}
      </div>
    </div>;
  }
  return (
    <div ref={previewRef} className={`w-full min-w-0 px-4 ${compact ? "py-2" : "py-6"}`} data-user-card-demo="">
      <div className="relative mx-auto" style={{ width: 320 * scale, height: height * scale }}>
        <div ref={cardRef} className="absolute left-0 top-0 w-80 origin-top-left" style={{ transform: `scale(${scale})` }}>
          {content}
        </div>
      </div>
    </div>
  );
}
