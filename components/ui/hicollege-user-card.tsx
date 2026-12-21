"use client";

import Image from "next/image";
import { Dialog } from "radix-ui";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { X } from "lucide-react";
import { HiBookmark, HiBriefcase, HiFire, HiMusicalNote, HiPuzzlePiece, HiSparkles, HiUserGroup } from "react-icons/hi2";
import type { IconType } from "react-icons";
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import styles from "./hicollege-user-card.module.css";

export type UserCardMode = "work" | "fun";
export type UserCardRow = {
  icon: "skill" | "work" | "society" | "sparkles" | "bookmark" | "project-role" | "music" | "movie" | "food" | "topic" | "place";
  text: string;
  at?: string;
};
export type UserCardFaceData = {
  subtitle: string;
  avatarSrc?: string;
  stickerSrc?: string;
  rows: readonly UserCardRow[];
};
export type HiCollegeUserCardProps = {
  name?: string;
  work?: UserCardFaceData;
  fun?: UserCardFaceData;
  defaultMode?: UserCardMode;
  /** Matches the Flutter card: light theme = Work, dark theme = Fun. */
  followTheme?: boolean;
  interactive?: boolean;
  /** Local equivalents of the Flutter action states; no account connection. */
  waveState?: "ready" | "sent" | "message";
  onMessage?: () => void;
  className?: string;
  onModeChange?: (mode: UserCardMode) => void;
  onViewProfile?: (mode: UserCardMode) => void;
};

export const userCardExample = {
  name: "Tarun Hasija",
  work: {
    subtitle: "Product designer",
    stickerSrc: "/images/hicollege/work-sticker.webp",
    rows: [
      { icon: "skill", text: "UI/UX design" },
      { icon: "skill", text: "Creative coding" },
      { icon: "work", text: "Design intern", at: "Studio" },
      { icon: "society", text: "Member", at: "Design society" },
      { icon: "sparkles", text: "Building things with people" },
    ],
  },
  fun: {
    subtitle: "Always up for a little adventure",
    stickerSrc: "/images/hicollege/fun-sticker.webp",
    rows: [
      { icon: "music", text: "The Weeknd" },
      { icon: "movie", text: "Interstellar" },
      { icon: "food", text: "A good plate of momos" },
      { icon: "topic", text: "Design, music & everything in between" },
      { icon: "place", text: "Mountains over everything" },
    ],
  },
} satisfies { name: string; work: UserCardFaceData; fun: UserCardFaceData };

const heroRowIcons: Partial<Record<UserCardRow["icon"], IconType>> = {
  skill: HiFire, work: HiBriefcase, society: HiPuzzlePiece, sparkles: HiSparkles,
  bookmark: HiBookmark, "project-role": HiUserGroup, music: HiMusicalNote,
};
const solarRowIcons: Partial<Record<UserCardRow["icon"], string>> = {
  movie: "masks", food: "burger", topic: "chat-round-like", place: "airplane",
};

function CardRowIcon({ icon }: { icon: UserCardRow["icon"] }) {
  const HeroIcon = heroRowIcons[icon];
  if (HeroIcon) return <HeroIcon aria-hidden="true" size={16} />;
  return <span aria-hidden="true" className={styles.assetIcon} data-icon={icon}
    style={{ maskImage: `url(/images/hicollege/solar-${solarRowIcons[icon]}.svg)`, transform: icon === "place" ? "rotate(45deg)" : undefined }} />;
}

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const readTheme = (): UserCardMode => document.documentElement.classList.contains("dark") ? "fun" : "work";
const serverTheme = (): UserCardMode => "work";

/** A local web adaptation of HiCollege's two-sided Flutter UserCard. */
export function HiCollegeUserCard({
  name = userCardExample.name,
  work = userCardExample.work,
  fun = userCardExample.fun,
  defaultMode = "work",
  followTheme = true,
  interactive = true,
  waveState = "ready",
  onMessage,
  className = "",
  onModeChange,
  onViewProfile,
}: HiCollegeUserCardProps) {
  const themeMode = useSyncExternalStore(subscribeTheme, readTheme, serverTheme);
  const [override, setOverride] = useState<{ theme: UserCardMode; mode: UserCardMode } | null>(null);
  const mode = override && (!followTheme || override.theme === themeMode)
    ? override.mode : followTheme ? themeMode : defaultMode;
  const reducedMotion = useReducedMotion();
  const rotation = useMotionValue(mode === "fun" ? 180 : 0);
  const cardRef = useRef<HTMLDivElement>(null);
  const depth = useTransform(rotation, (angle) => {
    // Flutter offsets depth during rotation to keep the near edge in bounds.
    return -(cardRef.current?.clientWidth ?? 320) / 2 * Math.abs(Math.sin(angle * Math.PI / 180));
  });
  const [waveSent, setWaveSent] = useState(false);
  const isSent = waveState === "sent" || waveSent;
  const isMessage = waveState === "message";
  const [profileOpen, setProfileOpen] = useState(false);
  const flipControls = useRef<Partial<Record<UserCardMode, HTMLButtonElement | null>>>({});
  const restoreFlipFocus = useRef(false);

  useEffect(() => {
    let disposed = false;
    const controls = animate(rotation, mode === "fun" ? 180 : 0, {
      duration: reducedMotion || !interactive ? 0 : 0.5,
      ease: [0.645, 0.045, 0.355, 1],
    });
    void controls.then(() => {
      if (!disposed && restoreFlipFocus.current) {
        restoreFlipFocus.current = false;
        flipControls.current[mode]?.focus({ preventScroll: true });
      }
    });
    return () => { disposed = true; controls.stop(); };
  }, [mode, reducedMotion, interactive, rotation]);

  const flip = (event: MouseEvent<HTMLButtonElement>) => {
    restoreFlipFocus.current = document.activeElement === event.currentTarget;
    const next = mode === "work" ? "fun" : "work";
    setOverride({ theme: themeMode, mode: next });
    onModeChange?.(next);
  };
  const viewProfile = () => {
    if (onViewProfile) onViewProfile(mode);
    else setProfileOpen(true);
  };
  const activeFace = mode === "work" ? work : fun;

  return (
    <div className={`${styles.root} ${className}`} data-user-card="" data-mode={mode} inert={!interactive || undefined} aria-hidden={!interactive || undefined}>
      <div ref={cardRef} className={styles.stage}>
        <motion.div className={styles.rotator} style={{ rotateY: rotation, z: depth, transformPerspective: 1000 }}>
          {(["work", "fun"] as const).map((faceMode) => {
            const face = faceMode === "work" ? work : fun;
            const hidden = faceMode !== mode;
            return (
              <section key={faceMode} aria-label={`${name} — ${faceMode === "work" ? "Work" : "Fun"} Mode`} aria-hidden={hidden} inert={hidden || undefined}
                className={styles.face} data-face={faceMode}>
                <div className={styles.faceSurface}>
                <span className={styles.watermark} aria-hidden="true">{faceMode === "work" ? "WORK" : "FUNN"}</span>
                <div className={styles.content}>
                  <header className={styles.header}>
                    <div className={styles.avatarRing}>
                      <Image src={face.avatarSrc ?? "/images/hicollege/avatar.webp"} alt="" width={64} height={64} unoptimized className={styles.avatar} />
                      {face.stickerSrc && <Image src={face.stickerSrc} alt="" width={36} height={36} unoptimized className={styles.sticker} />}
                    </div>
                    <h3 className={styles.name} title={name}>{name}</h3>
                    <p className={styles.subtitle} title={face.subtitle}>{face.subtitle}</p>
                  </header>
                  <div className={styles.divider} />
                  <ul className={styles.rows}>
                    {Array.from({ length: 5 }, (_, index) => {
                      const row = face.rows[index];
                      return <li key={index} className={styles.row} aria-hidden={!row || undefined}>
                        {row && <><span className={styles.badge}><CardRowIcon icon={row.icon} /></span><span className={styles.rowText} title={`${row.text}${row.at ? ` @${row.at}` : ""}`}>{row.text}{row.at && <span className={styles.at}> @{row.at}</span>}</span></>}
                      </li>;
                    })}
                  </ul>
                  <div className={styles.actions}>
                    <button type="button" onClick={viewProfile} className={styles.profileButton}>View Profile</button>
                    <button type="button" disabled={isSent || (isMessage && !onMessage)} onClick={() => isMessage ? onMessage?.() : setWaveSent(true)} className={styles.waveButton} data-sent={isSent || undefined}>
                      <span aria-hidden="true" className={styles.assetIcon} style={{ maskImage: `url(/images/hicollege/${isMessage ? "message" : "hand-wave"}.svg)` }} /> {isMessage ? "Message" : isSent ? "Wave Sent" : "Send Wave"}
                    </button>
                  </div>
                </div>
                </div>
                <button ref={(node) => { flipControls.current[faceMode] = node; }} type="button" className={styles.modeSwitch} onClick={flip} aria-label={`Switch to ${faceMode === "work" ? "Fun" : "Work"} Mode`} aria-pressed={faceMode === "fun"} title={`${faceMode === "work" ? "Work" : "Fun"} Mode selected — flip card`}>
                  <Image src={`/images/hicollege/${faceMode}-mode.webp`} alt="" width={20} height={20} unoptimized />
                  <Image src={`/images/hicollege/${faceMode === "work" ? "fun" : "work"}-mode.webp`} alt="" width={20} height={20} unoptimized />
                </button>
              </section>
            );
          })}
        </motion.div>
      </div>
      <span className="sr-only" role="status">{interactive ? `${mode === "work" ? "Work" : "Fun"} Mode${waveSent ? ". Demo wave sent." : ""}` : ""}</span>
      <Dialog.Root open={profileOpen} onOpenChange={setProfileOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className={styles.dialogOverlay} />
          <Dialog.Content className={`${styles.profileDialog} ${styles.root}`}>
            <Dialog.Title className={styles.dialogTitle}>{name}</Dialog.Title>
            <Dialog.Description className={styles.dialogDescription}>{mode === "work" ? "Work" : "Fun"} profile · Illustrative demo</Dialog.Description>
            <p>{activeFace.subtitle}</p>
            <ul>{activeFace.rows.map((row, index) => <li key={index}>{row.text}{row.at && ` @${row.at}`}</li>)}</ul>
            <Dialog.Close className={styles.closeButton} aria-label="Close profile"><X size={18} /></Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
