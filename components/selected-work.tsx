"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projectCaption, projects, type ProjectCategory } from "@/lib/data/projects";
import { StudioDialog } from "./studio-dialog";
import styles from "./home.module.css";

type Filter = "all" | ProjectCategory;
const filters: [Filter, string][] = [
  ["all", "All work"],
  ["website", "Websites"],
  ["app", "Web apps"],
  ["automation", "Automation"],
];

export function SelectedWork() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = projects.filter(({ categories }) => filter === "all" || categories.includes(filter));
  const project = selected === null ? null : visible[selected];

  useEffect(() => {
    if (selected === null) return;
    if (!dialog.current?.open) dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }, [selected]);

  return (
    <section
      id="work"
      className={`${styles.wrap} ${styles.section} ${styles.work}`}
      aria-labelledby="selected-work-title"
    >
      <div className={styles.heading}>
        <h2 id="selected-work-title">
          <svg viewBox="0 0 64 64" aria-hidden="true" stroke="currentColor" strokeWidth="10">
            <path d="M32 1v62M1 32h62M10 10l44 44M10 54l44-44" />
          </svg>
          Selected work
        </h2>
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {filters.map(([key, label]) => (
            <button key={key} aria-pressed={key === filter} onClick={() => setFilter(key)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.projects} data-count={visible.length}>
        {visible.map((item, index) => (
          <button
            key={item.name}
            className={styles.case}
            aria-haspopup="dialog"
            onClick={() => setSelected(index)}
          >
            <span className={styles.window}>
              <i aria-hidden="true" />
              <strong>{item.name}</strong>
              <b aria-hidden="true" />
            </span>
            <span className={styles.cover}>
              <Image
                unoptimized
                src={item.image}
                alt=""
                width={item.width ?? 1024}
                height={item.height}
                style={{ objectPosition: item.imagePosition }}
              />
            </span>
            <span className={styles.caption}>{projectCaption(item)}</span>
          </button>
        ))}
      </div>
      <p className={styles.visuallyHidden} aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>
      <StudioDialog
        ref={dialog}
        aria-labelledby="project-name"
        closeLabel="Close project"
        onClose={() => setSelected(null)}
      >
        {project && selected !== null && (
          <>
            <Image
              unoptimized
              src={project.image}
              width={project.width ?? 1024}
              height={project.height}
              className={styles.projectImage}
              style={{ objectPosition: project.imagePosition }}
              alt=""
            />
            <div className={styles.info}>
              <div aria-live="polite">
                <p className={styles.projectType}>{projectCaption(project)}</p>
                <h2 id="project-name">{project.name}</h2>
                <p>{project.story}</p>
              </div>
              <div className={styles.actions}>
                <Link href="/contact" className={styles.button} onClick={() => dialog.current?.close()}>
                  Discuss a similar project
                </Link>
                {project.href && (
                  <a className={styles.textLink} href={project.href}>
                    Visit {project.name} ↗
                  </a>
                )}
                {visible.length > 1 && (
                  <button
                    className={styles.textLink}
                    onClick={() => setSelected((selected + 1) % visible.length)}
                  >
                    Next project
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </StudioDialog>
    </section>
  );
}
