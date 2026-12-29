import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./construction-brief.module.css";

export function ConstructionBrief() {
  return (
    <section className={styles.brief} aria-labelledby="construction-brief">
      <div>
        <p className={styles.label}>Bayline Leads · Pilot</p>
        <h2 id="construction-brief">Ontario Construction Brief</h2>
        <p className={styles.description}>
          Find construction projects across Ontario that fit your trade. Our weekly brief will
          help contractors and suppliers see who’s building and when to ask about work.
        </p>
        <p className={styles.description}>
          See what the Wilson Road bridge project in Oshawa means for your trade,
          or join the free waitlist for the pilot.
        </p>
        <div className={styles.actions}>
          <a className={styles.join} href="https://leads.baylinedigital.com/?utm_source=bayline_home">
            Join the waitlist <ArrowUpRight aria-hidden="true" size={18} />
          </a>
          <a className={styles.sample} href="https://leads.baylinedigital.com/?utm_source=bayline_sample#sample">
            Read the sample
          </a>
        </div>
      </div>
      <Image
        unoptimized
        src="/durham-construction-brief.webp"
        alt=""
        width={1402}
        height={1122}
        loading="lazy"
      />
    </section>
  );
}
