import Image from "next/image";
import { heroDecorations, heroDecorationsEnabled } from "@/config/decorations";
import styles from "./hero-decorations.module.css";

export function HeroDecorations() {
  if (!heroDecorationsEnabled) return null;

  return (
    <div className={styles.rail} aria-hidden="true" data-hero-decorations="">
      {heroDecorations.map((decoration) => (
        <span key={decoration.id} className={`${styles.sticker} ${styles[decoration.id]}`}>
          <Image src={decoration.src} width={decoration.width} height={decoration.height}
            alt="" loading="eager" draggable={false} className={styles.image} />
        </span>
      ))}
    </div>
  );
}
