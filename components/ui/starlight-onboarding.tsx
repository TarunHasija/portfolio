"use client";

import Image from "next/image";
import { animate, cubicBezier, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { starlightConfig, starlightPieces, type StarlightPiece } from "@/config/starlight";
import styles from "./starlight-onboarding.module.css";

// A short, soft landing for the entrance; the original SpringPress easeOutBack.
const entranceEase = cubicBezier(0.22, 1, 0.36, 1);
const easeOutBack = cubicBezier(0.175, 0.885, 0.32, 1.275);
const assetRoot = "/images/hicollege/starlight/";

/** The original SpringPress: finish compression even when the tap is brief. */
function SpringArtwork({ piece }: { piece: StarlightPiece }) {
  const scale = useMotionValue(1);
  const reduced = useReducedMotion();
  const pressed = useRef(false);
  const compressing = useRef(false);
  const pointer = useRef<number | null>(null);
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; controls.current?.stop(); };
  }, []);

  const springBack = () => {
    controls.current?.stop();
    controls.current = animate(scale, 1, reduced ? { duration: 0 } : {
      type: "spring", mass: 1, stiffness: 360, damping: 18, velocity: 0,
      restDelta: 0.001, restSpeed: 0.001,
    });
  };
  const press = () => {
    pressed.current = true;
    compressing.current = true;
    controls.current?.stop();
    const compression = animate(scale, reduced ? 1 : 0.86, {
      duration: reduced ? 0 : 0.12, ease: easeOutBack,
    });
    controls.current = compression;
    void compression.then(() => {
      if (!mounted.current || controls.current !== compression) return;
      compressing.current = false;
      if (!pressed.current) springBack();
    });
  };
  const release = () => {
    pressed.current = false;
    if (!compressing.current) springBack();
  };
  const pointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointer.current !== null) return;
    pointer.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    press();
  };
  const pointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointer.current !== event.pointerId) return;
    pointer.current = null;
    release();
  };
  const keyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    if (!event.repeat) press();
  };
  const keyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    release();
  };

  return <motion.button type="button" className={styles.springArtwork} aria-label={piece.label}
    style={{ scale }} onPointerDown={pointerDown} onPointerUp={pointerUp} onPointerCancel={pointerUp}
    onKeyDown={keyDown} onKeyUp={keyUp} onBlur={release}
    onClick={(event) => { if (event.detail === 0 && !compressing.current && !pressed.current) { press(); release(); } }}>
    <ArtworkImage piece={piece} />
  </motion.button>;
}

function ArtworkImage({ piece }: { piece: StarlightPiece }) {
  return <Image src={`${assetRoot}${piece.asset}`} alt="" width={piece.sourceWidth} height={piece.sourceHeight}
    unoptimized loading="eager" draggable={false} className={styles.image} data-mirrored={piece.mirrorX || undefined} />;
}

function ArtworkPiece({ piece, elapsed, reduced }: { piece: StarlightPiece; elapsed: MotionValue<number>; reduced: boolean }) {
  const progress = useTransform(elapsed, (milliseconds) => {
    if (reduced) return 1;
    return Math.max(0, Math.min(1,
      (milliseconds / starlightConfig.entranceMs - piece.interval[0]) / (piece.interval[1] - piece.interval[0])));
  });
  const x = useTransform(progress, (value) => (1 - entranceEase(value)) * starlightConfig.entranceDistance);
  const opacity = useTransform(progress, (value) => entranceEase(Math.min(1, value / 0.45)));
  const scale = useTransform(progress, (value) => 0.985 + 0.015 * entranceEase(value));
  const y = useTransform(elapsed, (milliseconds) => {
    if (reduced || !piece.floatHeight) return 0;
    const floatingMs = Math.max(0, milliseconds - starlightConfig.entranceMs - (piece.floatDelayMs ?? 0));
    return Math.sin(floatingMs / starlightConfig.floatPeriodMs * Math.PI * 2) * piece.floatHeight;
  });

  return <motion.div className={styles.piece} data-starlight-piece={piece.id}
    style={{ width: piece.width, height: piece.height, top: piece.top, left: piece.left, right: piece.right, bottom: piece.bottom, x, y, opacity, scale }}>
    {piece.label ? <SpringArtwork piece={piece} /> : <ArtworkImage piece={piece} />}
  </motion.div>;
}

export function StarlightArtwork({ replaySignal = 0 }: { replaySignal?: number }) {
  const artwork = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const elapsed = useMotionValue(0);
  const epoch = useRef<number | null>(null);
  const hasPlayed = useRef(false);
  const resetting = useRef(true);
  const visibility = useMotionValue(0);
  const resetX = useMotionValue(0);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    let mounted = true;
    // Flutter precaches all six images before starting its shared controller.
    void Promise.all(starlightPieces.map(async (piece) => {
      const image = new window.Image();
      image.src = `${assetRoot}${piece.asset}`;
      await image.decode();
    })).then(() => { if (mounted) setReady(true); }).catch(() => {
      // Keep successfully loaded artwork available if a single image fails.
      if (mounted) setReady(true);
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    let playback: ReturnType<typeof animate>[] = [];

    if (reduced) {
      visibility.jump(1);
      resetX.jump(0);
      elapsed.jump(starlightConfig.entranceMs);
      resetting.current = false;
      hasPlayed.current = true;
      return;
    }

    const enter = () => {
      if (cancelled) return;
      // Reset only once the artwork is invisible; page layout and decoded images stay intact.
      resetX.jump(0);
      elapsed.jump(0);
      epoch.current = null;
      resetting.current = false;
      playback = [animate(visibility, 1, { duration: 0.16, ease: entranceEase })];
    };

    resetting.current = true;
    if (!hasPlayed.current) {
      hasPlayed.current = true;
      enter();
    } else {
      const duration = starlightConfig.replayResetMs / 1000;
      const fadeOut = animate(visibility, 0, { duration, ease: [0.4, 0, 1, 1] });
      playback = [animate(resetX, -8, { duration, ease: [0.4, 0, 1, 1] }), fadeOut];
      void fadeOut.then(enter);
    }

    return () => { cancelled = true; playback.forEach((animation) => animation.stop()); };
  }, [ready, replaySignal, reduced, elapsed, visibility, resetX]);

  useEffect(() => {
    const node = artwork.current;
    if (!node) return;
    node.dataset.motionActive = "false";
    if (!ready || reduced) return;

    let frame = 0;
    let visible = false;
    const tick = (time: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      if (!resetting.current) {
        // Resume at the same phase after leaving the viewport or backgrounding
        // the tab. Replay still resets the shared timeline to zero above.
        if (epoch.current === null) epoch.current = time - elapsed.get();
        elapsed.set(time - epoch.current);
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      epoch.current = null;
      const playing = visible && !document.hidden;
      node.dataset.motionActive = String(playing);
      if (playing) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      epoch.current = null;
      node.dataset.motionActive = "false";
    };
  }, [ready, reduced, elapsed]);

  return <motion.div ref={artwork} className={styles.artwork} data-starlight-artwork="" data-ready={ready} data-reduced-motion={reduced}
    style={{ opacity: visibility, x: resetX }}>
    {starlightPieces.map((piece) => <ArtworkPiece key={piece.id} piece={piece} elapsed={elapsed} reduced={reduced} />)}
  </motion.div>;
}

function FittedArtwork({ replaySignal }: { replaySignal: number }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const node = viewport.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / starlightConfig.artworkWidth,
        entry.contentRect.height / starlightConfig.artworkHeight));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={viewport} className={styles.artworkViewport}>
    <div className={styles.artworkFit} style={{ transform: `translate(-50%, -50%) scale(${scale})` }}><StarlightArtwork replaySignal={replaySignal} /></div>
  </div>;
}

/** A local port of StarPersonalityOnboardView; navigation is supplied by the host. */
export function StarlightOnboarding({ onBack, onContinue, replaySignal = 0 }: { onBack?: () => void; onContinue?: () => void; replaySignal?: number }) {
  return <section className={styles.page} data-starlight-page="" aria-label="Starlights onboarding">
    <header className={styles.toolbar}>
      <button type="button" aria-label="Back from Starlights" onClick={onBack} className={styles.back} disabled={!onBack}>
        <svg aria-hidden="true" className={styles.backIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m14 6-6 6 6 6M8 12h12" />
        </svg>
      </button>
    </header>
    <div className={styles.body}>
      <FittedArtwork replaySignal={replaySignal} />
      <div className={styles.copy}>
        <h2 className={styles.title}>{starlightConfig.title}</h2>
        <p className={styles.description}>{starlightConfig.description}</p>
      </div>
    </div>
    <footer className={styles.footer}>
      <button type="button" className={styles.cta} onClick={onContinue} disabled={!onContinue}>{starlightConfig.cta}</button>
    </footer>
  </section>;
}
