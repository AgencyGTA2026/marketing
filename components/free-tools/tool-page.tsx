import { PageHero, type HeroScene } from "@/components/page-hero";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ClosingCTA } from "@/components/editorial";
import { MarketingPage } from "@/components/marketing-page";
import { FREE_TOOLS, getToolHref, type FreeTool } from "@/lib/data/tools";
import { absoluteUrl } from "@/lib/seo";
import { ToolAnalytics } from "./tool-analytics";

const toolScenes: Record<string, HeroScene> = {
  "automation-roi-calculator": "bolt",
  "landing-page-opportunity-calculator": "growth",
  "website-project-brief-builder": "writing",
};

export function ToolPage({ tool, children }: { tool: FreeTool; children: React.ReactNode }) {
  const related = FREE_TOOLS.filter((item) => item.slug !== tool.slug);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.title,
    description: tool.description,
    url: absoluteUrl(getToolHref(tool.slug)),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: 0, priceCurrency: "CAD" },
    provider: {
      "@type": "Organization",
      name: "Bayline Digital",
      url: absoluteUrl("/"),
    },
  };

  return (
    <MarketingPage>
      <ToolAnalytics slug={tool.slug} />
      <Breadcrumbs
        items={[
          { label: "Free Tools", href: "/tools" },
          { label: tool.shortTitle, href: getToolHref(tool.slug) },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <PageHero scene={toolScenes[tool.slug] ?? "tools"} variant="compact">
        <p className="eyebrow">FREE {tool.category.toUpperCase()} TOOL</p>
        <h1>{tool.title}</h1>
        <p>{tool.description}</p>
        <div className="tool-trust-row" aria-label="Tool details">
          <span>Free</span>
          <span>Instant result</span>
          <span>No signup</span>
        </div>
      </PageHero>
      {children}
      <section className="related-tools wrap" aria-labelledby="related-tools-title">
        <p className="eyebrow">MORE FREE TOOLS</p>
        <h2 id="related-tools-title">Explore more tools.</h2>
        <div>
          {related.map((item) => (
            <Link key={item.slug} href={getToolHref(item.slug)}>
              <span>{item.number}</span>
              <strong>{item.title}</strong>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
      <ClosingCTA
        eyebrow="TALK TO BAYLINE"
        title="Put your results to work."
        copy="Show us the page or workflow you want to improve. We’ll help you decide what to change first."
        linkLabel="Start a project"
      />
    </MarketingPage>
  );
}
