import Link from "next/link";
import { AppWindow, ArrowUpRight, CodeXml, PanelsTopLeft, Search, Settings, Workflow } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ClosingCTA, SectionHeading } from "@/components/editorial";
import { StudioHero } from "@/components/studio-hero";
import { SelectedWork } from "@/components/selected-work";
import { ConstructionBrief } from "@/components/construction-brief";
import { FreeToolsPreview } from "@/components/free-tools-preview";
import { Reviews } from "@/components/reviews";
import { serviceNavigation } from "@/lib/data/business";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Websites, Web Apps & Automation | Bayline Digital",
  description: "Bayline Digital is a Toronto studio building custom websites, web apps and workflow automation for growing businesses across Ontario.",
  path: "/",
});

const serviceIcons = {
  "/services/custom-websites": PanelsTopLeft,
  "/services/landing-pages": AppWindow,
  "/services/web-apps": CodeXml,
  "/services/automation": Workflow,
  "/services/seo": Search,
  "/services/maintenance": Settings,
};

const services = [
  {
    title: "Custom websites",
    description: "Help customers find you, compare your services and request a quote. We design each page around the next step you want them to take.",
    details: "Marketing websites · Landing pages · Local SEO",
    href: "/services/custom-websites",
  },
  {
    title: "Web apps",
    description: "Give customers a place to book sessions, upload documents or check progress. We build the screens, permissions and data connections behind it.",
    details: "SaaS products · Client portals · Dashboards",
    href: "/services/web-apps",
  },
  {
    title: "Automation",
    description: "Turn a form submission into a new CRM record, assign a follow-up and send a confirmation without copying details between tools.",
    details: "Workflow automation · CRM integrations · Internal tools",
    href: "/services/automation",
  },
];

const process = [
  ["Find the bottleneck", "We map the tasks that take up your team’s time and the steps that slow customers down."],
  ["Build a working version", "Your team tries the key screens and workflows with real examples before we finish the build."],
  ["Connect and launch", "We connect your existing tools, test the full workflow and walk your team through it."],
];

const principles = [
  ["Clear scope", "You know what we’ll deliver, what it costs and why each piece matters."],
  ["Direct access", "Talk to the people designing your screens and writing your code."],
  ["Full ownership", "You own the finished work and can keep building on it as your business grows."],
];

export default function Home() {
  return (
    <>
      <Nav />
      <main className="homepage">
        <StudioHero />
        <nav className="service-band" aria-label="Explore services">
          <div className="wrap">
            {serviceNavigation.map(({ href, label }) => {
              const Icon = serviceIcons[href];
              return <Link key={href} href={href}><Icon aria-hidden="true" />{label}</Link>;
            })}
          </div>
        </nav>
        <SelectedWork />
        <section className="home-work wrap" id="services">
          <div className="home-section-title">
            <p className="eyebrow">Our services</p>
            <h2>What we build.</h2>
          </div>
          <div className="service-list">
            {services.map((item, index) => (
              <Link className="service-row" key={item.href} href={item.href}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <div>
                  <p>{item.description}</p>
                  <small>{item.details}</small>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
        <section className="automation-band">
          <div className="wrap automation-layout">
            <div>
              <p className="eyebrow">How we work</p>
              <h2>From a manual task to a working tool.</h2>
            </div>
            <div className="sequence">
              {process.map(([title, copy], index) => (
                <div className="sequence-item" key={title}>
                  <span>{index + 1}</span>
                  <div><strong>{title}</strong><p>{copy}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Reviews />
        <FreeToolsPreview />
        <ConstructionBrief />
        <section className="home-approach wrap">
          <SectionHeading eyebrow="Why Bayline" title="A small team by design." />
          <div className="principles">
            {principles.map(([title, copy], index) => (
              <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </section>
        <ClosingCTA
          eyebrow="Start a project"
          title="What would you like to build?"
          copy="Send us your current website, a workflow you’d like to simplify or an idea for an app. You’ll get a personal reply within one business day."
          linkLabel="Talk through your project"
        />
      </main>
      <Footer />
    </>
  );
}
