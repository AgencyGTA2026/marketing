import Image from "next/image";
import Link from "next/link";
import { Showreel } from "./showreel";
import home from "./home.module.css";
import styles from "./studio-hero.module.css";

export function StudioHero() {
  return (
    <section className={styles.hero} aria-labelledby="title">
      <link
        rel="preload"
        href="/bayline-studio/inter-700Bold.woff"
        as="font"
        type="font/woff"
        crossOrigin="anonymous"
      />
      <div className={`${home.wrap} ${styles.stage}`}>
        <h1 id="title">
          Bayline <span>Digital</span>
        </h1>
        <div className={styles.scene}>
          <div className={styles.pitch}>
            <p>
              We’re an independent studio building websites, web apps and automations for service
              businesses.
            </p>
            <Link href="/contact" className={`${home.button} ${styles.start}`}>
              Start a project
            </Link>
          </div>
          <div className={styles.art} aria-hidden="true">
            <svg className={styles.sparkles} viewBox="0 0 500 345" fill="currentColor">
              <path d="M0 -22Q1 -1 16 0Q1 1 0 22Q-1 1 -16 0Q-1 -1 0 -22" transform="translate(43 133)" />
              <path d="M24 135Q24 150 36 150Q24 151 24 165Q23 151 12 150Q23 150 24 135M465 52Q465 78 484 78Q465 79 465 105Q464 79 445 78Q464 78 465 52M482 90Q482 103 492 103Q482 103 482 117Q481 103 472 103Q481 103 482 90" />
            </svg>
            <Image
              unoptimized
              src="/bayline-studio/mac.webp"
              alt=""
              priority
              width="1222"
              height="1197"
            />
          </div>
          <Showreel />
        </div>
      </div>
    </section>
  );
}
