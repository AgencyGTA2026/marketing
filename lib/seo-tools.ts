export type Fields = Record<string, string>;

export function webUrl(input: string) {
  try {
    const url = new URL(input.trim());
    if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password) return url;
  } catch {
    /* Incomplete URLs are normal while typing. */
  }
  return null;
}

export const campaignKeys = ["source", "medium", "campaign", "term", "content"] as const;

export function campaignUrl(fields: Fields) {
  const url = webUrl(fields.url);
  if (!url || !fields.source.trim() || !fields.medium.trim() || !fields.campaign.trim()) return "";
  for (const key of campaignKeys) {
    const value = fields[key].trim();
    if (value) url.searchParams.set("utm_" + key, value);
    else url.searchParams.delete("utm_" + key);
  }
  return url.href;
}

export function schemaScript(fields: Fields) {
  const url = webUrl(fields.url);
  const local = fields.type === "LocalBusiness";
  if (
    !url ||
    !fields.name.trim() ||
    (local && (!fields.street.trim() || !fields.city.trim() || !fields.country.trim()))
  )
    return "";
  const data = {
    "@context": "https://schema.org",
    "@type": local ? "LocalBusiness" : "Organization",
    name: fields.name.trim(),
    url: url.href,
    telephone: fields.phone.trim() || undefined,
    address: local
      ? {
          "@type": "PostalAddress",
          streetAddress: fields.street.trim(),
          addressLocality: fields.city.trim(),
          addressRegion: fields.region.trim() || undefined,
          postalCode: fields.postal.trim() || undefined,
          addressCountry: fields.country.trim(),
        }
      : undefined,
  };
  const json = JSON.stringify(data, null, 2).replaceAll("<", "\\u003c");
  return `<script type="application/ld+json">\n${json}\n</script>`;
}

function escapeHtml(value: string) {
  return value
    .trim()
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
export function metaTags(title: string, description: string) {
  return [
    title.trim() && `<title>${escapeHtml(title)}</title>`,
    description.trim() && `<meta name="description" content="${escapeHtml(description)}">`,
  ]
    .filter(Boolean)
    .join("\n");
}

function words(text: string) {
  return (
    text
      .normalize("NFC")
      .toLowerCase()
      .replaceAll("’", "'")
      .match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:'[\p{L}\p{M}\p{N}]+)*/gu) ?? []
  );
}

export function analyzeText(text: string, query: string) {
  const tokens = words(text);
  const phrase = words(query);
  const counts = new Map<string, number>();
  let matches = 0;
  tokens.forEach((word, i) => {
    counts.set(word, (counts.get(word) ?? 0) + 1);
    if (phrase.length && phrase.every((part, j) => tokens[i + j] === part)) matches++;
  });
  const frequent = Array.from(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  return {
    total: tokens.length,
    matches,
    density: tokens.length ? (100 * matches) / tokens.length : 0,
    frequent,
    hasPhrase: phrase.length > 0,
  };
}
