"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe2, Pause, Play, X } from "lucide-react";
import Link from "next/link";
import styles from "./studio-hero.module.css";

function StudioMark({ covered }: { covered: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const paused = useRef<boolean | null>(null);

  useEffect(() => {
    const mark = video.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function syncPlayback() {
      if (covered || document.hidden || !visible || (paused.current ?? reduced.matches)) {
        mark.pause();
      } else {
        mark.play().catch(() => setPlaying(false));
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(mark);
    reduced.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [covered]);

  return (
    <div className={styles.art}>
      <div className={styles.grid} />
      <svg className={styles.guides} viewBox="0 0 600 540" fill="none" aria-hidden="true">
        <g stroke="currentColor">
          <circle cx="300" cy="270" r="235" strokeOpacity=".23" strokeDasharray="3 6" />
          <path d="M30 60h14m-7 -7v14M556 60h14m-7 -7v14M30 480h14m-7 -7v14" />
        </g>
      </svg>
      <video
        ref={video}
        aria-hidden="true"
        className={styles.mark}
        src="/bayline-glass.mp4"
        poster="/bayline-glass.webp"
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        aria-label={playing ? "Pause logo animation" : "Play logo animation"}
        className={styles.toggle}
        onClick={() => {
          paused.current = playing;
          if (playing) video.current?.pause();
          else video.current?.play().catch(() => setPlaying(false));
        }}
      >
        {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
      </button>
    </div>
  );
}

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
        <StudioMark covered={showReel} />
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
