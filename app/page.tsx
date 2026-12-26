import Image from "next/image";
import Link from "next/link";
import { StudioHeader } from "@/components/studio-header";
import { StudioHero } from "@/components/studio-hero";
import { SelectedWork } from "@/components/selected-work";
import { FreeToolsPreview } from "@/components/free-tools-preview";
import { businessConfig } from "@/lib/data/business";
import { buildPageMetadata } from "@/lib/seo";
import styles from "@/components/home.module.css";

export const metadata = buildPageMetadata({
  title: "Websites, Web Apps & Automation | Bayline Digital",
  description:
    "Bayline Digital is a Toronto studio building custom websites, web apps and workflow automation for growing businesses across Ontario.",
  path: "/",
});

export default function Home() {
  return (
    <div id="top" className={styles.home}>
      <Link className={styles.skip} href="#main">
        Skip to content
      </Link>
      <StudioHeader />
      <main id="main" tabIndex={-1}>
        <StudioHero />
        <SelectedWork />
        <section className={`${styles.section} ${styles.split} ${styles.services}`} id="services">
          <div>
            <h2>
              What we <br />
              build
            </h2>
            <Link className={styles.textLink} href="/services">
              Explore all services
            </Link>
          </div>
          <div className={styles.rows}>
            <details open>
              <summary>Custom websites</summary>
              <p>
                Give customers a clear way to compare services, see your work and request a quote. We
                build landing pages for individual campaigns and full sites your team can keep up to
                date.
              </p>
              <div className={styles.links}>
                <Link href="/services/custom-websites">Website design</Link>
                <Link href="/services/landing-pages">Landing pages</Link>
                <Link href="/services/seo">Local SEO</Link>
              </div>
            </details>
            <details>
              <summary>Web apps</summary>
              <p>
                Let customers book appointments, upload files or check a job’s status in one place. We
                build the screens, permissions and connections to your existing tools.
              </p>
              <div className={styles.links}>
                <Link href="/services/web-apps">Explore web apps</Link>
              </div>
            </details>
            <details>
              <summary>Automation</summary>
              <p>
                When a quote request comes in, add it to your CRM, confirm receipt and assign a follow-up
                to the right person. We map the handoffs and connect the tools you already use.
              </p>
              <div className={styles.links}>
                <Link href="/services/automation">Explore automation</Link>
              </div>
            </details>
            <details>
              <summary>Hosting &amp; maintenance</summary>
              <p>
                Keep your site running after launch with managed hosting, regular updates and ongoing
                support.
              </p>
              <div className={styles.links}>
                <Link href="/services/maintenance">Explore maintenance</Link>
              </div>
            </details>
          </div>
        </section>
        <FreeToolsPreview />
        <section id="contact" className={styles.contact}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <Image
              unoptimized
              src="/bayline-studio/mac.webp"
              alt=""
              width="1222"
              height="1197"
              className={styles.peek}
              loading="lazy"
            />
            <div className={styles.actions}>
              <Link className={styles.button} href="/contact">
                Start a project
              </Link>
              <a className={styles.textLink} href={`mailto:${businessConfig.email}`}>
                {businessConfig.email}
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.wrap}>
        <Link className={styles.brand} href="#top">
          <Image unoptimized src="/bayline-studio/mark.svg" alt="" width="42" height="36" />
          Bayline Digital
        </Link>
        <div>
          <Link href="/locations">Locations</Link>
          <a href={`tel:${businessConfig.phone.replace(/[^\d+]/g, "")}`}>{businessConfig.phone}</a>
          <Link href="#top">Back to top</Link>
        </div>
      </footer>
    </div>
  );
}
