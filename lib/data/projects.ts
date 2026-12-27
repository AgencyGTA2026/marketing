export type ProjectCategory = "app" | "website" | "automation";

export const projects: Project[] = [
  {
    name: "PermiPro",
    categories: ["app", "automation"],
    image: "/bayline-studio/permipro.webp",
    height: 809,
    width: 1942,
    imagePosition: "left center",
    href: "https://www.permipro.io/en/product",
    caption: "Web app · Municipal permitting",
    story:
      "PermiPro connects residents and municipal staff throughout a permit application. Residents apply online and see what needs correcting. Staff can check zoning rules, assign reviews, schedule inspections and issue permits from the same property record.",
  },
  {
    name: "Ottawa Burger Spot",
    categories: ["website"],
    image: "/bayline-studio/burger.webp",
    height: 500,
    caption: "Website · Local food reviews",
    story:
      "A restaurant review is most useful when you can compare it with another spot nearby. We organised independent reviews by neighbourhood and made scores easy to scan, so Ottawa readers can narrow down where to go and read the full review before heading out.",
  },
  {
    name: "AutoBlogWriter",
    categories: ["automation", "app"],
    image: "/bayline-studio/writer.webp",
    height: 504,
    caption: "Automation · Content publishing",
    story:
      "Publishing a post involves research, drafting, imagery, links and distribution. AutoBlogWriter brings those steps together in a single workflow. An editor can start with a keyword, review the draft and prepare it for publishing along with social posts.",
  },
  {
    name: "Coachly",
    categories: ["app"],
    image: "/bayline-studio/coachly.webp",
    height: 504,
    archived: true,
    caption: "Coaching app",
    story:
      "We built Coachly to help coaches pick up where the last session ended. They could review past notes before a call, track client goals and share a recap afterwards. Coachly has since been retired.",
  },
];

type Project = {
  name: string;
  categories: ProjectCategory[];
  image: string;
  height: number;
  width?: number;
  imagePosition?: string;
  caption: string;
  story: string;
} & ({ archived: true; href?: never } | { archived?: false; href?: string });

export function projectCaption(project: Project) {
  return project.archived ? `Archived project · ${project.caption}` : project.caption;
}
