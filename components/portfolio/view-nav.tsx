"use client";

import { Code2, LayoutGrid } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOTION_EASE } from "@/lib/motion";
import styles from "./view-nav.module.css";

const views = [
  { href: "/", label: "Dashboard", Icon: LayoutGrid },
  { href: "/vibe-coding", label: "Playground", Icon: Code2 },
];

export function PortfolioViewNav() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const activeHref = pathname.startsWith("/vibe-coding") ? "/vibe-coding" : "/";

  return (
    <nav className={styles.nav} aria-label="Portfolio views">
      <motion.span
        className={styles.active}
        initial={false}
        animate={{ x: activeHref === "/vibe-coding" ? "100%" : "0%" }}
        transition={{ duration: reducedMotion ? 0 : 0.22, ease: MOTION_EASE }}
        aria-hidden="true"
      />
      {views.map(({ href, label, Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={activeHref === href ? "page" : undefined}
          className={styles.link}
        >
          <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
