"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./glass-motion.module.css";

export type GlassScene =
  | "logo" | "layers" | "industries" | "tools" | "writing" | "mail" | "pin"
  | "website" | "cursor" | "code" | "bolt" | "growth" | "shield" | "tiles" | "check";

type GlassMotionProps = {
  scene: GlassScene;
  covered?: boolean;
  className?: string;
};

export function GlassMotion({ scene, covered = false, className }: GlassMotionProps) {
  const asset = scene === "logo" ? "/bayline-glass" : `/motion/${scene}`;
  const label = scene === "logo" ? "logo animation" : "animation";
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
  }, [covered, scene]);

  return (
    <div className={cn(styles.art, className)}>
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
        src={`${asset}.mp4`}
        poster={`${asset}.webp`}
        preload="none"
        muted
        loop
        playsInline
        onPlay={(event) => setPlaying(!event.currentTarget.paused)}
        onPause={(event) => setPlaying(!event.currentTarget.paused)}
      />
      <button
        type="button"
        aria-label={`${playing ? "Pause" : "Play"} ${label}`}
        className={styles.toggle}
        onClick={() => {
          const mark = video.current;
          if (!mark) return;
          paused.current = !mark.paused;
          if (paused.current) mark.pause();
          else mark.play().catch(() => setPlaying(false));
        }}
      >
        {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
      </button>
    </div>
  );
}
