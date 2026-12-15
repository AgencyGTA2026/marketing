import type { ReactNode } from "react";
import { GlassMotion, type GlassScene } from "./glass-motion";
import styles from "./page-hero.module.css";

type PageHeroProps = {
  scene: GlassScene;
  children: ReactNode;
  compact?: boolean;
};

export function PageHero({ scene, children, compact = false }: PageHeroProps) {
  return (
    <header className={styles.hero}>
      <div className={`wrap ${styles.layout} ${compact ? styles.compact : ""}`}>
        <div className={styles.copy}>{children}</div>
        <GlassMotion scene={scene} className={styles.visual} />
      </div>
    </header>
  );
}
