/* eslint-disable @next/next/no-img-element */
import { PageHero } from "@/components/page-hero";
import type { BlogPost } from "@autoblogwriter/sdk";
import { fetchBlogPosts } from "@autoblogwriter/sdk/next";
import { Branding } from "@autoblogwriter/sdk/react";
import Link from "next/link";
import { MarketingPage } from "@/components/marketing-page";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ClosingCTA } from "@/components/editorial";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Practical Website & Automation Notes | Bayline Digital",
  description:
    "Practical notes on websites, local SEO, automation, landing pages, and digital operations from Bayline Digital.",
  path: "/blog",
});

const TOPICS = [
  { label: "All", value: "all", categories: [] },
  {
    label: "Web Design",
    value: "web-design",
    categories: [
      "Web Design",
      "Web Design Toronto",
      "Landing Pages",
      "Landing Page Design",
      "Conversion Optimization",
      "Website Conversion Optimization",
    ],
  },
  { label: "Local SEO", value: "local-seo", categories: ["Local SEO"] },
  { label: "Automation", value: "automation", categories: ["Business Automation", "Lead Automation"] },
  { label: "Lead Generation", value: "lead-generation", categories: ["Lead Generation"] },
] as const;

type Props = { searchParams: Promise<{ topic?: string; page?: string }> };

async function getAllPosts() {
  const posts: BlogPost[] = [];
  let cursor: string | undefined;
  for (let page = 0; page < 10; page += 1) {
    const result = await fetchBlogPosts({ limit: 100, cursor });
    posts.push(...result.posts);
    cursor = result.nextCursor;
    if (!cursor) return { posts, branding: result.branding };
  }
  return { posts };
}

export default async function BlogPage({ searchParams }: Props) {
  const query = await searchParams;
  const selected = TOPICS.find((topic) => topic.value === query.topic) ?? TOPICS[0];
  const requestedPage = Number(query.page);
  const { posts, branding } = await getAllPosts();
  const sorted = [...posts].sort(
    (a, b) =>
      new Date(b.publishedAt ?? b.updatedAt).getTime() -
      new Date(a.publishedAt ?? a.updatedAt).getTime(),
  );
  const filtered = selected.categories.length
    ? sorted.filter((post) =>
        post.categories?.some((category) =>
          (selected.categories as readonly string[]).includes(category),
        ),
      )
    : sorted;
  const featured = filtered[0];
  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(Math.max(0, filtered.length - 1) / pageSize));
  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, totalPages) : 1;
  const rows = filtered.slice(1 + (currentPage - 1) * pageSize, 1 + currentPage * pageSize);
  const requiredBranding = branding?.brandingRequired
    ? branding
    : posts.find((post) => post.branding?.brandingRequired)?.branding;

  return (
    <MarketingPage>
      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }]} />
      <PageHero scene="writing">
        <p className="eyebrow">FIELD NOTES</p>
        <h1>Studio blog.</h1>
        <p>Practical guides to web design, local SEO and automating the work that follows a new lead.</p>
      </PageHero>
      <nav className="topic-nav wrap" aria-label="Article topics">
        {TOPICS.map((topic) => (
          <Link
            key={topic.value}
            href={topic.value === "all" ? "/blog" : `/blog?topic=${topic.value}`}
            aria-current={topic.value === selected.value ? "page" : undefined}
          >
            {topic.label}
          </Link>
        ))}
      </nav>
      {featured ? (
        <section className="featured-article wrap">
          <div>
            <Link className="blog-window" href={`/blog/${featured.slug}`} aria-label={featured.title}>
              <span>Featured article</span>
              {getHeroImage(featured) ? (
                <img src={getHeroImage(featured)} alt={featured.title} />
              ) : (
                <div className="article-image-placeholder">BAYLINE FIELD NOTES</div>
              )}
            </Link>
          </div>
          <article>
            <BlogMeta post={featured} />
            <h2>
              <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
            </h2>
            {featured.excerpt && <p>{featured.excerpt}</p>}
            <Link className="text-link" href={`/blog/${featured.slug}`}>
              Read the featured article <span aria-hidden="true">↗</span>
            </Link>
          </article>
        </section>
      ) : (
        <section className="empty-state wrap">
          <h2>No published articles in this topic.</h2>
          <p>Choose another topic or check back after the next article is published.</p>
        </section>
      )}
      {rows.length > 0 && (
        <section className="article-list wrap">
          <h2 className="feed-title">Latest articles</h2>
          {rows.map((post) => (
            <article className="article-row" key={post.id}>
              <div className="row-cover">
                <img loading="lazy" src={getHeroImage(post) || "/bayline-studio/wave.webp"} alt="" />
              </div>
              <div>
                <BlogMeta post={post} />
                <h2>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                {post.excerpt && <p>{post.excerpt}</p>}
              </div>
              <div>
                <span>{post.categories?.[0] ?? "Field Notes"}</span>
                <Link href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                  ↗
                </Link>
              </div>
            </article>
          ))}
          {totalPages > 1 && (
            <nav className="pagination" aria-label="Article pages">
              {Array.from({ length: totalPages }, (_, index) => {
                const page = index + 1;
                const href = `/blog?${new URLSearchParams({ ...(selected.value !== "all" ? { topic: selected.value } : {}), ...(page > 1 ? { page: String(page) } : {}) })}`;
                return (
                  <Link key={page} href={href} aria-current={page === currentPage ? "page" : undefined}>
                    {page}
                  </Link>
                );
              })}
            </nav>
          )}
        </section>
      )}
      {requiredBranding && (
        <div className="wrap blog-branding">
          <Branding linkComponent={Link} />
        </div>
      )}
      <ClosingCTA
        title="Need a second set of eyes?"
        copy="Share the current homepage. Bayline will identify the first useful improvement and explain why it matters."
        linkLabel="Request a homepage review"
      />
    </MarketingPage>
  );
}

function BlogMeta({ post }: { post: BlogPost }) {
  return (
    <div className="blog-meta">
      <span>{formatDate(post.publishedAt ?? post.updatedAt)}</span>
      {post.metadata?.readingTimeMinutes && <span>{post.metadata.readingTimeMinutes} min read</span>}
    </div>
  );
}
function getHeroImage(post: BlogPost) {
  return post.images?.hero?.url ?? post.metadata?.heroImageUrl ?? post.metadata?.ogImageUrl;
}
function formatDate(value?: string) {
  return value
    ? new Intl.DateTimeFormat("en-CA", { month: "short", day: "numeric", year: "numeric" }).format(
        new Date(value),
      )
    : "Recently published";
}
