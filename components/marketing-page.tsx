import type { ReactNode } from "react";
import Link from "next/link";
import { StudioHeader } from "./studio-header";
import { Footer } from "./footer";
import styles from "./home.module.css";
import "./marketing.css";

export function MarketingPage({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={styles.theme} id="top">
      <div className={styles.home}>
        <Link className={styles.skip} href="#main">
          Skip to content
        </Link>
        <StudioHeader inner />
      </div>
      <main id="main" tabIndex={-1} className={`marketing ${className}`}>
        {children}
      </main>
      <div className={styles.home}>
        <Footer />
      </div>
    </div>
  );
}
