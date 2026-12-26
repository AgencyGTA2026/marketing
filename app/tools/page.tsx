import { PageHero } from "@/components/page-hero";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ClosingCTA } from "@/components/editorial";
import { MarketingPage } from "@/components/marketing-page";
import { seoTools } from "@/lib/data/seo-tools";
import { planningTools, getToolHref } from "@/lib/data/tools";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Free SEO, Website & Automation Tools | Bayline Digital",
  description:
    "Check meta descriptions and keyword density, generate schema markup, build UTM links and plan a website or automation project. No signup required.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <MarketingPage>
      <Breadcrumbs items={[{ label: "Free Tools", href: "/tools" }]} />
      <PageHero scene="tools">
        <p className="eyebrow">Bayline toolkit</p>
        <h1>Free SEO &amp; website tools.</h1>
        <p>
          Check your content, tag campaign links or plan your next build. Get a result in your browser
          without signing up.
        </p>
        <div className="status-actions">
          <Link className="primary-button" href="#seo">
            SEO &amp; analytics ↓
          </Link>
          <Link className="text-link" href="#planning">
            Project planning ↓
          </Link>
        </div>
      </PageHero>
      {[
        { id: "seo", title: "SEO & analytics", items: seoTools },
        { id: "planning", title: "Project planning", items: planningTools },
      ].map((group) => (
        <section className="tools-index wrap" id={group.id} key={group.id}>
          <h2 className="tool-group-heading">{group.title}</h2>
          {group.items.map((tool) => (
            <article key={tool.slug}>
              <div className="tools-index-meta">
                <span>{tool.number}</span>
                <p>{tool.category}</p>
              </div>
              <div>
                <h3>
                  <Link href={getToolHref(tool.slug)}>{tool.title}</Link>
                </h3>
                <p>{tool.description}</p>
              </div>
              <div>
                <span>{tool.outcome}</span>
                <Link className="text-link" href={getToolHref(tool.slug)}>
                  Use the tool <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </section>
      ))}
      <section className="tools-principles wrap">
        <p className="eyebrow">WHY THESE ARE UNGATED</p>
        <div>
          <h2>The useful part should come first.</h2>
          <p>
            You do not need to trade an email address for the result. If the output surfaces something
            worth building, Bayline can help turn it into a clear scope.
          </p>
        </div>
      </section>
      <ClosingCTA
        eyebrow="HAVE A RESULT WORTH ACTING ON?"
        title="Need help with your website?"
        copy="Send your results and a link to your website. We’ll help you decide what to change first."
        linkLabel="Get help building it"
      />
    </MarketingPage>
  );
}
