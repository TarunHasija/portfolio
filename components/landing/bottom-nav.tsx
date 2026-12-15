"use client";

import { usePathname } from "next/navigation";
import { m } from "motion/react";
import { SiteNavigationMenu } from "@/components/shared/site-navigation";
import { revealOnMount } from "@/lib/motion";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <m.div
      data-floating-navigation=""
      {...revealOnMount({ y: -10 })}
      key={pathname}
      className="fixed bottom-[calc(6rem+env(safe-area-inset-bottom))] left-6 z-50 md:hidden"
    >
      <SiteNavigationMenu />
    </m.div>
  );
}
