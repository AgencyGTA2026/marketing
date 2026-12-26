import { PageHero, type HeroScene } from "@/components/page-hero";
import Link from "next/link";
import type { ReactNode } from "react";
import { MarketingPage } from "@/components/marketing-page";

export type AppInfo = { name: string; slug: string; tagline: string };

const documentScenes: Record<string, HeroScene> = {
  "Privacy policy": "shield",
  "Terms of use": "writing",
  Support: "mail",
};

/** Shared layout for an app's overview, privacy, terms, and support pages. */
export function AppDocPage({
  app,
  eyebrow,
  title,
  updated,
  children,
}: {
  app: AppInfo;
  eyebrow: string;
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  const base = `/${app.slug}`;
  return (
    <MarketingPage className="app-doc">
      <PageHero compact scene={documentScenes[title] ?? "tiles"}>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {updated && <p className="app-doc-updated">Effective {updated}</p>}
      </PageHero>
      <div className="wrap app-doc-content">
        <nav className="app-doc-links" aria-label={`${app.name} pages`}>
          <Link href={base}>{app.name}</Link>
          <Link href={`${base}/support`}>Support</Link>
          <Link href={`${base}/privacy`}>Privacy policy</Link>
          <Link href={`${base}/terms`}>Terms of use</Link>
        </nav>
        <article className="app-doc-body">{children}</article>
      </div>
    </MarketingPage>
  );
}
