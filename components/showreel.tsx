"use client";

import { Maximize, Minimize, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/data/projects";
import { StudioDialog } from "./studio-dialog";
import styles from "./home.module.css";
import hero from "./studio-hero.module.css";

function clock(seconds: number) {
  return `0:${Math.floor(seconds).toString().padStart(2, "0")}`;
}

function Playback() {
  const video = useRef<HTMLVideoElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const pauseWhenHidden = () => {
      if (document.hidden) video.current?.pause();
    };
    const syncFullscreen = () => setFullscreen(document.fullscreenElement === player.current);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => {
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      document.removeEventListener("fullscreenchange", syncFullscreen);
    };
  }, []);

  function toggle(replay = false) {
    const clip = video.current;
    if (!clip) return;
    if (replay || clip.ended) clip.currentTime = 0;
    if (!replay && !clip.paused) clip.pause();
    else void clip.play().catch(() => setPlaying(false));
  }

  return (
    <div ref={player} className={styles.player}>
      <div className={styles.reelTitle}>Studio showreel</div>
      <video
        className={styles.screen}
        ref={video}
        src="/bayline-reel.mp4"
        playsInline
        muted
        autoPlay
        aria-label="Silent Bayline Digital showreel"
        aria-describedby="reel-summary"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setPosition(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <p id="reel-summary" className={styles.visuallyHidden}>
        Bayline Digital, Toronto. {projects.map((p) => p.name + " — " + p.caption).join(". ")}. Coachly
        is a retrospective. Visit baylinedigital.com.
      </p>
      {failed ? (
        <p className={styles.controls} role="alert">
          Video unavailable.{" "}
          <a href="/bayline-reel.mp4" download>
            Download MP4
          </a>
        </p>
      ) : (
        <div className={styles.controls}>
          <button
            onClick={() => toggle()}
            aria-label={playing ? "Pause" : position > 0 && position < duration ? "Resume" : "Play"}
          >
            {playing ? <Pause /> : <Play />}
          </button>
          <input
            type="range"
            aria-label="Seek showreel"
            min={0}
            max={duration}
            step={0.1}
            value={position}
            aria-valuetext={clock(position) + " of " + clock(duration)}
            onChange={(e) => {
              if (video.current) video.current.currentTime = e.currentTarget.valueAsNumber;
              setPosition(e.currentTarget.valueAsNumber);
            }}
          />
          <span aria-hidden="true">
            {clock(position)} / {clock(duration)}
          </span>
          <button aria-label="Replay" onClick={() => toggle(true)}>
            <RotateCcw />
          </button>
          {document.fullscreenEnabled && (
            <button
              aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              onClick={() =>
                fullscreen ? document.exitFullscreen() : player.current?.requestFullscreen()
              }
            >
              {fullscreen ? <Minimize /> : <Maximize />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function Showreel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(false);
  function open() {
    setActive(true);
    dialog.current?.showModal();
  }

  return (
    <>
      <button className={hero.play} onClick={open} aria-label="Play showreel" aria-haspopup="dialog">
        <svg viewBox="0 0 152 152" aria-hidden="true">
          <defs>
            <path id="orbit" d="M76 76m-62,0a62,62 0 1,1 124,0a62,62 0 1,1 -124,0" />
          </defs>
          <text>
            <textPath href="#orbit" textLength="389">
              PLAY SHOWREEL ✳ PLAY SHOWREEL ✳&#160;
            </textPath>
          </text>
          <circle cx="76" cy="76" r="46" fill="currentColor" />
          <path
            className={hero.triangle}
            d="M65 58 Q65 55 68 57 L96 74 Q99 76 96 78 L68 95 Q65 97 65 94Z"
          />
        </svg>
      </button>
      <StudioDialog
        className={styles.reel}
        ref={dialog}
        aria-label="Bayline Digital project showreel"
        closeLabel="Close showreel"
        onClose={() => setActive(false)}
      >
        {active && <Playback />}
      </StudioDialog>
    </>
  );
}
