import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Blocks,
  Building2,
  Check,
  ChartNoAxesCombined,
  CodeXml,
  Globe,
  Layers,
  Mail,
  MapPin,
  MousePointer2,
  PencilLine,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import styles from "./page-hero.module.css";

const icons = {
  logo: ArrowUpRight,
  layers: Layers,
  industries: Building2,
  tools: Wrench,
  writing: PencilLine,
  mail: Mail,
  pin: MapPin,
  website: Globe,
  cursor: MousePointer2,
  code: CodeXml,
  bolt: Zap,
  growth: ChartNoAxesCombined,
  shield: ShieldCheck,
  tiles: Blocks,
  check: Check,
};
export type HeroScene = keyof typeof icons;

type PageHeroProps = {
  scene: HeroScene;
  children: ReactNode;
  variant?: "compact" | "directory";
  cover?: ReactNode;
};

export function PageHero({ scene, children, variant, cover }: PageHeroProps) {
  const Icon = icons[scene];
  return (
    <header className={styles.hero}>
      <div
        className={`wrap ${styles.layout} ${cover ? styles.article : variant ? styles[variant] : ""}`}
      >
        <div className={styles.copy}>{children}</div>
        {cover ?? (
          <div className={styles.art} aria-hidden="true">
            <Image
              src="/bayline-studio/mac.webp"
              unoptimized
              priority
              width={1222}
              height={1197}
              alt=""
            />
            <span>
              <Icon strokeWidth={2.4} />
            </span>
            <svg viewBox="0 0 65 70" fill="currentColor">
              <path d="M21 0Q22 28 42 28Q22 29 21 56Q20 29 0 28Q20 28 21 0M48 26Q49 46 65 46Q49 47 48 67Q47 47 32 46Q47 46 48 26" />
            </svg>
          </div>
        )}
      </div>
    </header>
  );
}
