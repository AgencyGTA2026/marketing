import Link from "next/link";
import { getToolHref } from "@/lib/data/tools";
import styles from "./home.module.css";
export function FreeToolsPreview() {
  return (
    <section id="tools">
      <div className={`${styles.wrap} ${styles.section} ${styles.split}`}>
        <div>
          <h2>Free tools</h2>
          <Link className={styles.textLink} href="/tools">
            All free tools
          </Link>
        </div>
        <div className={`${styles.rows} ${styles.tools}`}>
          <Link href="/tools#seo">
            <strong>SEO &amp; analytics tools</strong>
            <span>
              Check page descriptions and keywords, create schema markup or build campaign links.
            </span>
          </Link>
          <Link href={getToolHref("website-project-brief-builder")}>
            <strong>Website brief builder</strong>
            <span>Outline the pages, priorities and goals for your new site.</span>
          </Link>
          <Link href={getToolHref("automation-roi-calculator")}>
            <strong>Automation ROI calculator</strong>
            <span>Estimate what a repetitive task costs your team each year.</span>
          </Link>
          <Link href={getToolHref("landing-page-opportunity-calculator")}>
            <strong>Landing page calculator</strong>
            <span>See how a change in conversion rate affects monthly leads.</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
