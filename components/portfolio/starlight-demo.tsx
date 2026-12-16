"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { StarlightOnboarding } from "@/components/ui/starlight-onboarding";
import styles from "./starlight-demo.module.css";
import { starlightConfig } from "@/config/starlight";

export function StarlightDemo({ staticPreview = false, onContinue, onBack, replaySignal = 0 }: {
  staticPreview?: boolean;
  onContinue?: () => void;
  onBack?: () => void;
  replaySignal?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const width = starlightConfig.pageWidth;
  const height = starlightConfig.pageHeight;
  const [scale, setScale] = useState(staticPreview ? 0.65 : 0.7);
  useLayoutEffect(() => {
    const node = host.current;
    if (!node) return;
    const fit = (availableWidth: number, availableHeight: number) => {
      setScale(Math.max(0.1, Math.min(staticPreview ? 0.75 : 1,
        availableWidth / width, availableHeight / height)));
    };
    const style = getComputedStyle(node);
    fit(node.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
      node.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom));
    const observer = new ResizeObserver(([entry]) => fit(entry.contentRect.width, entry.contentRect.height));
    observer.observe(node);
    return () => observer.disconnect();
  }, [staticPreview, width, height]);

  return <div ref={host} className={styles.stage} data-starlight-demo="" data-static={staticPreview} inert={staticPreview || undefined} aria-hidden={staticPreview || undefined}>
    <div className={styles.frame} style={{ width, height, transform: `translate(-50%, -50%) scale(${scale})` }}>
      <StarlightOnboarding onBack={onBack} onContinue={onContinue} replaySignal={replaySignal} />
    </div>
  </div>;
}
