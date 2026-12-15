"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Globe2, Play, X } from "lucide-react";
import Link from "next/link";
import { GlassMotion } from "./glass-motion";
import styles from "./studio-hero.module.css";

export function StudioHero() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [showReel, setShowReel] = useState(false);

  return (
    <section id="top" className={styles.hero}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.copy}>
          <p className={styles.label}>
            <Globe2 aria-hidden="true" size={17} /> Digital studio <span>/</span> Toronto, ON
          </p>
          <h1>Websites.<br />Web apps.<br /><span>Automation.</span></h1>
          <p className={styles.intro}>
            We design websites that bring in leads, build custom web apps, and automate the work that slows your team down.
          </p>
          <div className={styles.actions}>
            <Link href="/contact">
              Start a project <ArrowUpRight aria-hidden="true" size={19} />
            </Link>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setShowReel(true);
                dialog.current?.showModal();
              }}
            >
              <Play aria-hidden="true" size={14} fill="currentColor" /> Play showreel
            </button>
          </div>
        </div>
        <GlassMotion scene="logo" covered={showReel} className={styles.art} />
      </div>
      <dialog
        className={styles.reel}
        ref={dialog}
        aria-labelledby="reel-title"
        onClose={() => setShowReel(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <header>
          <h2 id="reel-title">Bayline Digital <span>/</span> Showreel</h2>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close showreel">
            <X size={24} />
          </button>
        </header>
        {showReel && (
          <video
            autoPlay
            muted
            playsInline
            controls
            src="/bayline-reel.mp4"
            aria-label="Silent reel featuring the Ottawa Burger Spot website, Coachly web app and AutoBlogWriter publishing automation"
          />
        )}
        <footer>
          <a href="#work" onClick={() => dialog.current?.close()}>Explore the projects ↓</a>
        </footer>
      </dialog>
    </section>
  );
}
