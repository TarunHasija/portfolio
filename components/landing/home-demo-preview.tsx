"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { BentoCard } from "@/config/vibe-coding";

const ComposerPreview = dynamic(() => import("./composer-preview").then((module) => module.ComposerPreview), { ssr: false });
const UserCardDemo = dynamic(() => import("@/components/portfolio/user-card-demo").then((module) => module.UserCardDemo), { ssr: false });
const StarlightDemo = dynamic(() => import("@/components/portfolio/starlight-demo").then((module) => module.StarlightDemo), { ssr: false });
const FolderStackDemo = dynamic(() => import("@/components/portfolio/folder-stack-demo").then((module) => module.FolderStackDemo), { ssr: false });

/** Reserve the existing tile dimensions; load its live demo just before view. */
export function HomeDemoPreview({ demo }: { demo: NonNullable<BentoCard["demo"]> }) {
  const host = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setMounted(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setMounted(true);
      observer.disconnect();
    }, { rootMargin: "300px 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={host} className="h-64 w-full" data-home-demo={demo}>
    {mounted && (demo === "composer" ? <div className="h-full w-full scale-[0.64]"><ComposerPreview /></div>
      : demo === "user-card" ? <div className="flex h-full items-center"><div className="w-full scale-[0.8]"><UserCardDemo compact /></div></div>
        : demo === "starlight" ? <StarlightDemo staticPreview /> : <FolderStackDemo staticPreview />)}
  </div>;
}
