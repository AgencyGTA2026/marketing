import { PageHero } from "@/components/page-hero";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ClosingCTA } from "@/components/editorial";
import { MarketingPage } from "@/components/marketing-page";
import { LOCATIONS_DATA } from "@/lib/data/locations";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Ontario Web Design & Automation Locations | Bayline Digital",
  description:
    "Explore Bayline Digital web design, local SEO, landing page, and automation services across Toronto, Ottawa, Durham Region, and nearby Ontario communities.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <MarketingPage>
      <Breadcrumbs items={[{ label: "Locations", href: "/locations" }]} />
      <PageHero scene="pin" variant="directory">
        <h1>Locations.</h1>
        <p>
          Based in Toronto, we work with businesses across Ontario on web design, local SEO and
          automation.
        </p>
      </PageHero>
      <section className="industry-index wrap">
        {Object.values(LOCATIONS_DATA).map((location, index) => (
          <article key={location.citySlug}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>
                <Link href={`/locations/${location.citySlug}`}>{location.cityName}</Link>
              </h2>
            </div>
            <div>
              <p>{location.localAngleCopy}</p>
              <Link className="text-link" href={`/locations/${location.citySlug}`}>
                Explore services in {location.cityName} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </section>
      <ClosingCTA
        title="Start with the current website."
        copy="Share your location, services, and the page that needs attention. Bayline will reply with a practical first step."
      />
    </MarketingPage>
  );
}
