"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { businessConfig } from "@/lib/data/business";
import { projects } from "@/lib/data/projects";
import { StudioDialog } from "./studio-dialog";
import styles from "./home.module.css";
import hero from "./studio-hero.module.css";

const wave = "/bayline-studio/wave.webp";
const slides = [
  { name: businessConfig.shortName, caption: "Toronto, ON", image: wave },
  ...projects,
  { name: "Let’s build together.", caption: businessConfig.email, image: wave },
];
const slideMs = 3000;
const duration = slideMs * slides.length;

function Playback() {
  const progress = useRef<HTMLProgressElement>(null);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<"playing" | "paused" | "ended">("playing");
  const [run, setRun] = useState(0);
  const slide = slides[index];

  useEffect(() => {
    const bar = progress.current;
    if (status !== "playing" || !bar) return;
    const start = performance.now() - bar.value;
    let frame: number;
    const draw = (now: number) => {
      bar.value = Math.min(duration, now - start);
      setIndex(Math.min(slides.length - 1, Math.floor(bar.value / slideMs)));
      if (bar.value < duration) frame = requestAnimationFrame(draw);
      else setStatus("ended");
    };
    const pauseWhenHidden = () => {
      if (document.hidden) setStatus("paused");
    };
    frame = requestAnimationFrame(draw);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, [status, run]);

  function replay() {
    if (progress.current) progress.current.value = 0;
    setIndex(0);
    setRun((current) => current + 1);
    setStatus("playing");
  }

  function toggle() {
    if (status === "ended") replay();
    else setStatus(status === "playing" ? "paused" : "playing");
  }

  return (
    <>
      <div className={styles.screen}>
        <Image unoptimized fill loading="eager" src={slide.image} alt="" />
        <p>
          {slide.name}
          <span>{slide.caption}</span>
        </p>
      </div>
      <div className={styles.controls}>
        <button onClick={toggle}>
          {status === "playing" ? "Pause" : status === "ended" ? "Play" : "Resume"}
        </button>
        <progress ref={progress} max={duration} aria-label="Showreel progress" />
        <button onClick={replay}>Replay</button>
      </div>
    </>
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
