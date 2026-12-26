export type ProjectCategory = "app" | "website" | "automation";

export const projects: Project[] = [
  {
    name: "Coachly",
    categories: ["app"],
    image: "/bayline-studio/coachly.webp",
    height: 504,
    caption: "Web app · Coaching software",
    story:
      "Coaches needed to pick up where the last session ended. Coachly brought preparation, session notes, recaps and client progress into one workspace. A coach could review earlier notes before a call and share a recap afterwards. The app has since been retired.",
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
];

type Project = {
  name: string;
  categories: ProjectCategory[];
  image: string;
  height: number;
  caption: string;
  story: string;
};
