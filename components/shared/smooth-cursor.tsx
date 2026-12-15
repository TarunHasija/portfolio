"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import styles from "./smooth-cursor.module.css";

const followSpring = { stiffness: 850, damping: 48, mass: 0.35 };

/** A Figma-style arrow with a small, damped follow; no React render per move. */
export function SmoothCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const x = useSpring(0, followSpring);
  const y = useSpring(0, followSpring);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let positioned = false;

    const hide = () => {
      positioned = false;
      cursor.current?.setAttribute("data-visible", "false");
      document.documentElement.removeAttribute("data-custom-cursor");
    };

    const move = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType !== "mouse") {
        hide();
        return;
      }
      const target = event.target;
      // Retain the native insertion caret, selection and resize cursors.
      if (target instanceof Element && target.closest('input, textarea, [contenteditable]:not([contenteditable="false"]), [data-native-cursor]')) {
        hide();
        return;
      }
      if (!positioned || reducedMotion) {
        x.jump(event.clientX);
        y.jump(event.clientY);
      } else {
        x.set(event.clientX);
        y.set(event.clientY);
      }
      positioned = true;
      cursor.current?.setAttribute("data-visible", "true");
      document.documentElement.setAttribute("data-custom-cursor", "true");
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    finePointer.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      finePointer.removeEventListener("change", hide);
      hide();
    };
  }, [reducedMotion, x, y]);

  return (
    <motion.div ref={cursor} className={styles.cursor} style={{ x, y }} aria-hidden="true" data-visible="false">
      <svg width="26" height="29" viewBox="0 0 40 44" fill="none" focusable="false">
        <path d="M4 4L37 23L20.3 28.1Q19.1 28.5 18.4 29.5L12 41Z" fill="#333333" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
}
