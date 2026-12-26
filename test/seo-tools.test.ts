import { describe, expect, it } from "vitest";
import { analyzeText, campaignUrl, metaTags, schemaScript, webUrl } from "@/lib/seo-tools";
import { FREE_TOOLS } from "@/lib/data/tools";
import { seoTools } from "@/lib/data/seo-tools";

describe("SEO tools", () => {
  it("registers each new URL once with the existing tools", () => {
    expect(new Set(FREE_TOOLS.map((t) => t.slug)).size).toBe(FREE_TOOLS.length);
    for (const tool of seoTools) expect(FREE_TOOLS).toContain(tool);
  });
  it("preserves existing queries and fragments and removes stale campaign fields", () => {
    const link = campaignUrl({
      url: "https://example.ca/offers?view=list&utm_campaign=old&utm_term=unused#contact",
      source: " news ",
      medium: "email",
      campaign: "spring & summer",
      term: "",
      content: "hero",
    });
    expect(link).toBe(
      "https://example.ca/offers?view=list&utm_campaign=spring+%26+summer&utm_source=news&utm_medium=email&utm_content=hero#contact",
    );
  });
  it("rejects incomplete campaigns", () => {
    expect(
      campaignUrl({ url: "https://example.ca", source: " ", medium: "email", campaign: "launch" }),
    ).toBe("");
  });
  it.each(["javascript:alert(1)", "file:///tmp/example", "https://login:password@example.ca", "broken"])(
    "rejects invalid web URL %s",
    (input) => expect(webUrl(input)).toBeNull(),
  );
  it("escapes metadata text and attributes", () => {
    expect(metaTags("Cats & dogs", 'A <page> with "quotes"')).toBe(
      '<title>Cats &amp; dogs</title>\n<meta name="description" content="A &lt;page&gt; with &quot;quotes&quot;">',
    );
    expect(metaTags("  ", "")).toBe("");
  });
  it("keeps script-like text in data and excludes private addresses from organization markup", () => {
    const values = {
      name: "Shop </script>",
      url: "https://example.ca",
      type: "Organization",
      phone: "",
      street: "Private",
    };
    const markup = schemaScript(values);
    expect(markup.match(/<\/script>/g)).toHaveLength(1);
    const data = JSON.parse(markup.split("\n").slice(1, -1).join("\n"));
    expect(data.name).toBe(values.name);
    expect(data).not.toHaveProperty("address");
  });
  it("requires a physical location for LocalBusiness", () => {
    const info = {
      name: "Shop",
      url: "https://example.ca",
      type: "LocalBusiness",
      phone: "",
      street: "",
      city: "Toronto",
      country: "CA",
      region: "ON",
      postal: "",
    };
    expect(schemaScript(info)).toBe("");
    expect(schemaScript({ ...info, street: "14 Main St" })).toContain('"addressRegion": "ON"');
  });
  it("counts whole phrases including accents and punctuation", () => {
    expect(analyzeText("Café design, CAFÉ design. Cafés", "café DESIGN")).toMatchObject({
      total: 5,
      matches: 2,
      density: 40,
    });
    expect(analyzeText("one one one", "one one").matches).toBe(2);
    expect(analyzeText("", "nothing")).toMatchObject({ total: 0, matches: 0, density: 0, frequent: [] });
  });
});
