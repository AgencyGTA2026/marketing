import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const PROJECTS = [
  {
    name: "Coachly",
    category: "SaaS product · Coaching software",
    description:
      "Coaches can prepare sessions, share recaps and track client progress in one workspace.",
    href: "https://www.coachlycrm.com/",
    image: "/projects/coachly-landing.webp",
    alt: "Coachly landing page showing its coaching workspace and session workflow",
  },
  {
    name: "Ottawa Burger Spot",
    category: "Editorial platform · Local discovery",
    description:
      "Readers can browse independent burger reviews by neighbourhood and compare scores across Ottawa.",
    href: "https://www.ottawaburgerspot.com/",
    image: "/projects/ottawa-burger-landing.webp",
    alt: "Ottawa Burger Spot landing page with its bold field-notes design and scoring method",
  },
  {
    name: "AutoBlogWriter",
    category: "SaaS product · SEO automation",
    description:
      "One publishing workflow turns a keyword into a draft, adds imagery and links, and prepares social posts.",
    href: "https://autoblogwriter.app/",
    image: "/projects/autoblogwriter-landing.webp",
    alt: "AutoBlogWriter landing page showing its automated SEO publishing dashboard",
  },
] as const;

export function SelectedWork() {
  return (
    <section className="selected-work" id="work" aria-labelledby="selected-work-title">
      <div className="wrap">
        <p className="eyebrow">Portfolio</p>
        <h2 id="selected-work-title">Selected work.</h2>
        <div className="project-list">
          {PROJECTS.map((project) => (
            <a
              className="project-link"
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the live ${project.name} website`}
            >
              <div className="project-screen">
                <Image src={project.image} alt={project.alt} fill sizes="(max-width: 820px) 96vw, (max-width: 1300px) 31vw, 398px" />
              </div>
              <span>{project.category}</span>
              <h3>{project.name} <ArrowUpRight aria-hidden="true" /></h3>
              <p>{project.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
