"use client";

import Image from "next/image";
import Link from "next/link";
import { businessConfig } from "@/lib/data/business";
import { trackClientEvent } from "@/lib/analytics";
import styles from "./home.module.css";

export function Footer({ home = false }: { home?: boolean }) {
  return (
    <footer className={styles.wrap}>
      <Link className={styles.brand} href={home ? "#top" : "/"}>
        <Image unoptimized src="/bayline-studio/mark.svg" alt="" width="42" height="36" />
        Bayline Digital
      </Link>
      <div>
        <Link href="/locations">Locations</Link>
        <a href="https://leads.baylinedigital.com/?utm_source=bayline_footer">Bayline Leads</a>
        {!home && (
          <a
            href={`mailto:${businessConfig.email}`}
            onClick={() => trackClientEvent("email_click", { location: "footer" })}
          >
            {businessConfig.email}
          </a>
        )}
        <a
          href={`tel:${businessConfig.phone.replace(/[^\d+]/g, "")}`}
          onClick={() => trackClientEvent("phone_click", { location: "footer" })}
        >
          {businessConfig.phone}
        </a>
        <Link href="#top">Back to top</Link>
      </div>
    </footer>
  );
}
