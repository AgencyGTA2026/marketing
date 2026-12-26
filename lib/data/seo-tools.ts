export const seoTools = [
  {
    slug: "meta-description-checker",
    number: "01",
    title: "Meta Description Checker",
    shortTitle: "Meta Description Checker",
    category: "SEO",
    description:
      "Preview a search result, check title and description length, and copy the HTML tags for your page.",
    outcome: "Search preview · Character counts · HTML tags",
    guideTitle: "What makes a useful search snippet?",
    guide:
      "Describe the specific page and the decision it helps someone make. For a service page, include the service, the area you cover and what happens when someone contacts you. Give each page its own title and description.",
    note: "Search engines can use text from the page instead of your description. The available space varies with the device and query, so use this preview as a guide.",
    reference: "https://developers.google.com/search/docs/appearance/snippet",
    referenceLabel: "How Google creates snippets",
  },
  {
    slug: "schema-markup-generator",
    number: "02",
    title: "Schema Markup Generator",
    shortTitle: "Schema Generator",
    category: "Local SEO",
    description:
      "Create JSON-LD for a local business or organization using the public details on your website.",
    outcome: "Business details · Copyable JSON-LD",
    guideTitle: "Which schema type should I use?",
    guide:
      "Choose LocalBusiness for a location with a public street address. Choose Organization for an online business or a company without a published address. Use the same name and contact details visitors can see on your site.",
    note: "Copy the script into the relevant page and check for existing markup before publishing. Test the final page after adding it. Structured data does not guarantee a special search result.",
    reference: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
    referenceLabel: "Google’s local business guidelines",
  },
  {
    slug: "keyword-density-checker",
    number: "03",
    title: "Keyword Density Checker",
    shortTitle: "Keyword Density",
    category: "SEO",
    description:
      "Count words, find repeated phrases and measure how often a search term appears in your draft.",
    outcome: "Word count · Phrase matches · Frequency report",
    guideTitle: "How is keyword density calculated?",
    guide:
      "We divide the number of exact, consecutive phrase matches by the word count and multiply by 100. Three matches in 200 words gives 1.5%. Capitalization and punctuation between words are ignored. Matches can overlap.",
    note: "Use the results to spot awkward repetition. There is no target percentage here. Read the passage aloud and keep the wording that helps your reader.",
    reference: "https://developers.google.com/search/docs/essentials/spam-policies#keyword-stuffing",
    referenceLabel: "Google’s guidance on keyword stuffing",
  },
  {
    slug: "utm-builder",
    number: "04",
    title: "UTM Builder",
    shortTitle: "UTM Builder",
    category: "Analytics",
    description:
      "Build a campaign URL for email, social posts or ads and check each tracking parameter before sharing it.",
    outcome: "Tagged link · Campaign parameters",
    guideTitle: "How should I name a campaign?",
    guide:
      "Use the source for the publisher, the medium for the channel and the campaign for the promotion. For example, use newsletter, email and spring_launch. Keep spelling and capitalization consistent across links.",
    note: "Use tagged links for visits from outside your site. Keep personal information out of campaign names and URLs. Existing query parameters and anchors are preserved, while these five UTM fields replace their previous values.",
    reference: "https://support.google.com/analytics/answer/10917952",
    referenceLabel: "Google Analytics campaign URL guidance",
  },
] as const;

export type SeoTool = (typeof seoTools)[number];
