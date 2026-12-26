import { notFound } from "next/navigation";
import { ToolPage } from "@/components/free-tools/tool-page";
import { SeoWorkbench } from "@/components/free-tools/seo-workbench";
import { seoTools } from "@/lib/data/seo-tools";
import { getToolHref } from "@/lib/data/tools";
import { buildPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return seoTools.map(({ slug }) => ({ slug }));
}

async function getTool({ params }: Props) {
  const { slug } = await params;
  return seoTools.find((tool) => tool.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const tool = await getTool(props);
  return buildPageMetadata({
    title: `Free ${tool.title} | Bayline Digital`,
    description: tool.description,
    path: getToolHref(tool.slug),
  });
}

export default async function SeoToolPage(props: Props) {
  const tool = await getTool(props);
  return (
    <ToolPage tool={tool}>
      <SeoWorkbench key={tool.slug} slug={tool.slug} />
      <section className="wrap tool-guide">
        <h2>{tool.guideTitle}</h2>
        <div>
          <p>{tool.guide}</p>
          <p>{tool.note}</p>
          <a className="text-link" href={tool.reference}>
            {tool.referenceLabel} ↗
          </a>
        </div>
      </section>
    </ToolPage>
  );
}
