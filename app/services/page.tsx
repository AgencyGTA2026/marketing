import { serviceNavigation } from "@/lib/data/business";
import { PageHero } from "@/components/page-hero";
import Link from "next/link";
import { MarketingPage } from "@/components/marketing-page";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ClosingCTA, SectionHeading } from "@/components/editorial";
import { SERVICES_DATA } from "@/lib/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Websites, Web Apps & Automation | Bayline Digital",
  description:
    "Explore custom websites, landing pages, web apps, automation, SEO, and ongoing support from Bayline Digital.",
  path: "/services",
});

export default function ServicesPage() {
  const services = Object.values(SERVICES_DATA).map((service) => {
    const href = `/services/${service.slug}`;
    const label = serviceNavigation.find((item) => item.href === href)?.label ?? service.title;
    return { ...service, href, label };
  });
  return (
    <MarketingPage>
      <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />
      <PageHero scene="layers" variant="directory">
        <h1>Services.</h1>
        <p>
          We build websites, web apps and automations for service businesses. We also help people find
          your site and keep it running after launch.
        </p>
      </PageHero>
      <section className="services-index wrap">
        <div className="service-index-list">
          {services.map((service, index) => (
            <article className="service-index-row" key={service.slug}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>
                  <Link href={service.href}>{service.label}</Link>
                </h2>
              </div>
              <div>
                <p>{service.hero.subheadline}</p>
                <ul>
                  {service.deliverables.map((item) => (
                    <li key={item.title}>{item.title}</li>
                  ))}
                </ul>
                <Link className="text-link" href={service.href}>
                  Explore {service.label} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="guidance-band">
        <div className="wrap guidance-layout">
          <SectionHeading
            eyebrow="START WITH THE BOTTLENECK"
            title="The right scope starts with the actual problem."
            description="A new website is useful when trust is the issue. A custom app earns its place when workarounds are slowing the team down. Automation matters when information keeps getting lost between systems."
          />
          <div className="four-steps">
            {[
              ["01", "Review", "Understand the current site, tools, traffic, and handoffs."],
              ["02", "Prioritize", "Choose the smallest useful scope that addresses the bottleneck."],
              ["03", "Build", "Design, develop, connect, and test the working system."],
              ["04", "Handoff", "Launch with clear ownership and an understood support path."],
            ].map(([n, t, c]) => (
              <article key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{c}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="ownership wrap">
        <SectionHeading eyebrow="HOW BAYLINE WORKS" title="Clear ownership. Direct communication." />
        <div className="principle-rows">
          {[
            ["No mystery handoff", "Work directly with the people planning and building the project."],
            [
              "Useful after launch",
              "The foundation is structured so it can keep changing with the business.",
            ],
            ["Your finished work", "The code, content, and completed project belong to you."],
          ].map(([t, c]) => (
            <article key={t}>
              <h3>{t}</h3>
              <p>{c}</p>
            </article>
          ))}
        </div>
      </section>
      <ClosingCTA
        title="Bring us the bottleneck."
        copy="Share the current site or workflow. Bayline will help identify the first useful project, without making the scope larger than it needs to be."
      />
    </MarketingPage>
  );
}
