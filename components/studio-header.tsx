"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./home.module.css";

const toronto = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function LocalTime() {
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time dateTime={now?.toISOString()}>
      {now ? toronto.format(now).toUpperCase().replaceAll(".", "") : "Local time"}
    </time>
  );
}

export function StudioHeader() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const desktop = matchMedia("(min-width: 851px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <header
      ref={header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <div className={`${styles.wrap} ${styles.bar}`}>
        <div className={styles.studio}>
          <Link
            className={styles.symbol}
            href="#top"
            aria-label="Bayline Digital home"
            onClick={() => setOpen(false)}
          >
            <Image src="/bayline-studio/mark.svg" alt="" width={58} height={44} />
          </Link>
          <div className={styles.timeplace}>
            <span>Toronto, ON</span>
            <LocalTime />
          </div>
        </div>
        <button
          ref={menu}
          className={styles.menu}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        <nav
          id="navigation"
          aria-label="Main"
          className={open ? styles.open : undefined}
          onClick={() => setOpen(false)}
        >
          <Link href="#work">Work</Link>
          <Link href="#services">Services</Link>
          <Link href="#tools">Tools</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/blog">Blog</Link>
        </nav>
        <Link
          href="/contact"
          className={`${styles.button} ${styles.outline}`}
          onClick={() => setOpen(false)}
        >
          Let’s talk
        </Link>
      </div>
    </header>
  );
}
