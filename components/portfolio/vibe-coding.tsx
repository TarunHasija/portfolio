"use client";

import { Dialog } from "radix-ui";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { vibeCards, type BentoCard } from "@/config/vibe-coding";
import { Squircle } from "./squircle";
import { MOTION_EASE } from "@/lib/motion";
import styles from "./vibe-coding.module.css";
import { PlaygroundComposer, useComposerState } from "./playground-composer";
import { UserCardDemo } from "./user-card-demo";
import { StarlightDemo } from "./starlight-demo";
import { FolderStackDemo } from "./folder-stack-demo";

export function VibeCoding() {
  const [selected, setSelected] = useState<BentoCard | null>(null);
  const [starlightReplay, setStarlightReplay] = useState(0);
  const composerState = useComposerState(selected?.demo === "composer");
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = useReducedMotion();
  const transition = reducedMotion ? { duration: 0 }
    : { type: "spring" as const, stiffness: 330, damping: 34, mass: 0.9 };


  return (
    <MotionConfig reducedMotion="user" transition={transition}>
      <LayoutGroup>
        <main className={`${styles.theme} ${styles["portfolio-shell"]}`} data-vibe-coding="" id="main-content">
          <h1 className="sr-only">Playground</h1>
          <motion.section
            key="vibe-coding"
            id="vibe-coding-grid"
            aria-label="Playground projects"
            tabIndex={0}
            className={styles["bento-grid"]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.18, ease: MOTION_EASE }}
          >
            {vibeCards.map((card, index) => (
              <motion.article
                key={card.id}
                id={card.id}
                layoutId={`card-${card.id}`}
                className={`${styles["bento-card"]} ${styles[card.placement]}`}
                style={{ borderRadius: 0 }}
                transition={transition}
              >
                <div className={styles["grid-card-surface"]}>
                  {card.demo === "composer" ? (
                    <>
                      <PlaygroundComposer state={composerState} staticPreview />
                      <button
                        type="button"
                        className={styles["demo-launch"]}
                        aria-label={`Open ${card.title}`}
                        aria-haspopup="dialog"
                        onClick={(event) => {
                          triggerRef.current = event.currentTarget;
                          setSelected(card);
                        }}
                      ><span className={styles["card-open-icon"]}><ArrowUpRight size={18} strokeWidth={1.5} /></span></button>
                    </>
                  ) : card.demo === "user-card" || card.demo === "starlight" || card.demo === "folder-stack" ? (
                    <>
                      {card.demo === "user-card" ? <UserCardDemo staticPreview /> : card.demo === "folder-stack" ? <FolderStackDemo staticPreview /> : <StarlightDemo staticPreview />}
                      <button type="button" className={styles["demo-launch"]} aria-label={`Open ${card.title}`} aria-haspopup="dialog" onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setSelected(card);
                      }}><span className={styles["card-open-icon"]}><ArrowUpRight size={18} strokeWidth={1.5} /></span></button>
                    </>
                  ) : (
                  <button
                    type="button"
                    className={styles["card-trigger"]}
                    aria-label={`Open ${card.title || `playground card ${index + 1}`}`}
                    aria-haspopup="dialog"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setSelected(card);
                    }}
                  >
                    {card.content}
                    <span className={styles["card-open-icon"]} aria-hidden="true"><ArrowUpRight size={18} strokeWidth={1.5} /></span>
                  </button>
                  )}
                  {card.title && <span className={styles["card-title"]}>{card.title}{card.attribution && <span className="mt-1 block text-xs font-normal text-muted-foreground">{card.attribution}</span>}</span>}
                </div>
              </motion.article>
            ))}
          </motion.section>
        </main>

        <Dialog.Root open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
          <AnimatePresence>
            {selected && (
              <Dialog.Portal forceMount>
                <Dialog.Overlay forceMount asChild>
                  <motion.div className={styles["preview-backdrop"]}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.22 }} />
                </Dialog.Overlay>
                <motion.div layout layoutRoot className={styles["preview-root"]}>
                <Dialog.Content forceMount asChild onCloseAutoFocus={(event) => {
                  event.preventDefault();
                  triggerRef.current?.focus();
                }}>
                  <motion.section
                    layoutId={`card-${selected.id}`}
                    className={`${styles.theme} ${styles["expanded-card"]}`}
                    style={{ borderRadius: 28 }}
                    transition={transition}
                  >
                    <Squircle>
                      <Dialog.Title className="sr-only">{selected.title || "Card preview"}</Dialog.Title>
                      <Dialog.Description className="sr-only">Expanded portfolio card. Press Escape or use the back button to return to the grid.</Dialog.Description>
                      <motion.div className={styles["expanded-inner"]}
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.18 }}>
                        <div className={styles["preview-main"]}>
                          <header className={styles["preview-toolbar"]}>
                            <Dialog.Close className={styles["back-button"]} aria-label="Back to grid">
                              <ArrowLeft size={21} strokeWidth={1.7} />
                            </Dialog.Close>
                            <span className={styles["preview-label"]}>Preview</span>
                          </header>
                          <div className={styles["preview-content"]}>{selected.demo === "composer" ? <PlaygroundComposer state={composerState} /> : selected.demo === "user-card" ? <UserCardDemo /> : selected.demo === "starlight" ? <StarlightDemo replaySignal={starlightReplay} onBack={() => setSelected(null)} onContinue={() => {
                            const userCard = vibeCards.find((card) => card.demo === "user-card");
                            if (userCard) setSelected(userCard);
                          }} /> : selected.demo === "folder-stack" ? <FolderStackDemo /> : selected.expandedContent}</div>
                        </div>
                        <aside className={styles["preview-details"]} aria-label="Card details">{selected.attribution && <p className="mb-3 text-xs text-muted-foreground">{selected.attribution}</p>}{selected.demo === "folder-stack" ? <div className="space-y-3 text-sm"><h2 className="font-medium">Folder Stack</h2><p className="leading-relaxed text-muted-foreground">Browse a little color. Hover over each folder to lift it from the box, then move away to let it settle back.</p><p className="leading-relaxed text-muted-foreground">Tap a folder to hold it up, or use Tab and Enter. Reset puts it back. A personal exploration of playful file organization and hover interactions.</p></div> : selected.demo === "composer" ? <div className="space-y-3 text-sm"><h2 className="font-medium">Magica Composer</h2><p className="text-muted-foreground leading-relaxed">Choose a branch and project. Try plugins, project context, connectors, and task instructions. Add files or drop them into the composer. Enter sends; Shift + Enter adds a new line.</p><p className="text-muted-foreground leading-relaxed">A local demo with simulated attachment preparation. AI, uploads, and microphone input are not connected.</p></div> : selected.demo === "user-card" ? <div className="space-y-3 text-sm"><h2 className="font-medium">HiCollege UserCard</h2><p className="leading-relaxed text-muted-foreground">A profile with two sides. Use the emoji switch to flip between Work and Fun. The card also follows the site theme.</p><p className="leading-relaxed text-muted-foreground">Try View Profile and Send Wave. This preview uses illustrative data and local feedback.</p></div> : selected.demo === "starlight" ? <div className="space-y-3 text-sm"><h2 className="font-medium">Starlights</h2><p className="leading-relaxed text-muted-foreground">A playful introduction from HiCollege. Press and hold the hand, microphone, or like decoration, then release to feel the spring.</p><p className="leading-relaxed text-muted-foreground">Let’s get in opens the UserCard preview.</p><button type="button" className={styles["replay-button"]} onClick={() => setStarlightReplay((value) => value + 1)}>Replay entrance</button></div> : selected.details}</aside>
                      </motion.div>
                    </Squircle>
                  </motion.section>
                </Dialog.Content>
                </motion.div>
              </Dialog.Portal>
            )}
          </AnimatePresence>
        </Dialog.Root>
      </LayoutGroup>
    </MotionConfig>
  );
}
