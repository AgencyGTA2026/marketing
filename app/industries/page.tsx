import { PageHero } from "@/components/page-hero";
import Link from "next/link";
import { MarketingPage } from "@/components/marketing-page";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ClosingCTA } from "@/components/editorial";
import { INDUSTRIES_DATA } from "@/lib/data/industries";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Industries We Serve | Bayline Digital",
  description:
    "Website, automation, and digital system work shaped for home services, marketing firms, and B2B teams.",
  path: "/industries",
});
export default function IndustriesPage() {
  return (
    <MarketingPage>
      <Breadcrumbs items={[{ label: "Industries", href: "/industries" }]} />
      <PageHero scene="industries" variant="directory">
        <h1>Industries.</h1>
        <p>
          See how we build websites and automate follow-ups for home service companies, marketing firms
          and B2B teams.
        </p>
      </PageHero>
      <section className="industry-index wrap">
        {Object.values(INDUSTRIES_DATA).map((industry, index) => (
          <article key={industry.slug}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>
                <Link href={`/industries/${industry.slug}`}>{industry.label}</Link>
              </h2>
            </div>
            <div>
              <p>{industry.hero.subheadline}</p>
              <Link className="text-link" href={`/industries/${industry.slug}`}>
                Explore {industry.label} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </section>
      <ClosingCTA
        title="Start with your operating reality."
        copy="Share the current site, the tools your team uses, and the point where work is getting stuck."
      />
    </MarketingPage>
  );
}
