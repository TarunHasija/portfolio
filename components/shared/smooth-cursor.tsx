"use client";

import { motion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import styles from "./smooth-cursor.module.css";

// Sora UI Custom Cursor: original appearance, easing and follow physics.
// Source and license: ./SORA-CURSOR-LICENSE.md
const followSpring = { stiffness: 150, damping: 22, mass: 0.8 };
const interactiveSelector = 'a[href], button:not(:disabled), summary, label[for], [role="button"]:not([aria-disabled="true"]), [role="link"], [data-cursor], [role="tab"], [role="menuitem"]';
const nativeSelector = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-native-cursor]';

/** Global Sora cursor, with delegated hover targets for links and portal controls. */
export function SmoothCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const x = useSpring(0, followSpring);
  const y = useSpring(0, followSpring);

  useEffect(() => {
    const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let positioned = false;
    let hovered = false;
    let pointer = { x: 0, y: 0 };

    const updateHover = (value: boolean) => {
      if (hovered === value) return;
      hovered = value;
      setIsHovering(value);
    };

    const hide = () => {
      positioned = false;
      cursor.current?.setAttribute("data-visible", "false");
      document.documentElement.removeAttribute("data-custom-cursor");
      updateHover(false);
    };

    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== "mouse") {
        hide();
        return;
      }
      const target = event.target;
      // Retain the native insertion caret, selection and resize cursors.
      if (target instanceof Element && target.closest(nativeSelector)) {
        hide();
        return;
      }
      pointer = { x: event.clientX, y: event.clientY };
      updateHover(target instanceof Element && !!target.closest(interactiveSelector));
      if (!positioned) {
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

    const scroll = () => {
      if (!positioned) return;
      const target = document.elementFromPoint(pointer.x, pointer.y);
      if (target?.closest(nativeSelector)) {
        hide();
        return;
      }
      updateHover(!!target?.closest(interactiveSelector));
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Tab") hide();
    };
    const visibility = () => {
      if (document.visibilityState === "hidden") hide();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", move, { passive: true });
    document.addEventListener("scroll", scroll, { passive: true, capture: true });
    document.addEventListener("keydown", keydown);
    document.addEventListener("visibilitychange", visibility);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    enabled.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", move);
      document.removeEventListener("scroll", scroll, true);
      document.removeEventListener("keydown", keydown);
      document.removeEventListener("visibilitychange", visibility);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      enabled.removeEventListener("change", hide);
      hide();
    };
  }, [x, y]);

  return (
    <motion.div ref={cursor} className={styles.cursor} style={{ x, y }} aria-hidden="true" data-visible="false" data-site-cursor="">
      <motion.div
        className={styles.ring}
        initial={false}
        animate={{
          width: isHovering ? 48 : 16,
          height: isHovering ? 48 : 16,
          backgroundColor: isHovering ? "rgba(56, 118, 242, 0.3)" : "#3876f2",
        }}
        style={{ translateX: "-50%", translateY: "-50%" }}
        transition={{ duration: 0.375, ease: [0.625, 0.05, 0, 1] }}
      />
    </motion.div>
  );
}
