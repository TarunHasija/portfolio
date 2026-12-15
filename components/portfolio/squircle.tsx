"use client";

import styles from "./vibe-coding.module.css";
import { getSvgPath } from "figma-squircle";
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

// Measured SVG corners also work in browsers without CSS corner-shape.
export function Squircle({ children, className = "", radius = 28 }: {
  children?: ReactNode;
  className?: string;
  radius?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    // Draw the surface before the first paint, rather than waiting a frame for
    // ResizeObserver and flashing an empty outline during route navigation.
    setSize({ width: element.clientWidth, height: element.clientHeight });
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize((previous) => previous.width === width && previous.height === height
        ? previous : { width, height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const path = size.width > 2 && size.height > 2 ? getSvgPath({
    width: size.width - 2,
    height: size.height - 2,
    cornerRadius: radius,
    cornerSmoothing: 0.8,
    preserveSmoothing: true,
  }) : "";

  return (
    <div ref={ref} className={`${styles.squircle} ${className}`} style={{ "--card-radius": `${radius}px` } as CSSProperties}>
      {path && (
        <svg className={styles["squircle-surface"]} width="100%" height="100%" aria-hidden="true">
          <path d={path} transform="translate(1 1)" />
        </svg>
      )}
      <div className={styles["squircle-content"]} style={path ? { clipPath: `path('${path}')` } : undefined}>
        {children}
      </div>
    </div>
  );
}
