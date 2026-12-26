# Bayline Studio V2 design audit

Reviewed December 26, 2026 against the supplied Studio V2 homepage. The baseline was commit `13c66e7`. The public pages use Inter, DM Mono, Studio blue (#1949ed), ink (#101114) and paper (#fcfcf9). The newsletter, private concepts and internal social studio have separate designs.

## Findings and changes

| Area | Finding | Change |
| --- | --- | --- |
| Contrast and legibility | 14 of 24 sampled pages had low contrast in the closing section. 13 had main content below 12 px. | Paper text on blue raised label contrast from 4.36 to 6.35. Enlarged labels, steps, lists, units and validation feedback. Both counts fell to zero on the same sample. The 12 px threshold is a design check. |
| Directories and detail pages | Repeated category labels and long headlines pushed the first listings far down the phone screen. | Shortened introductions, used linked names for rows and placed each number beside its heading. |
| Industry pages | The pale integration section and offset table broke the homepage grid. | Used an ink section with full-width rows and aligned the first column to the page gutter. |
| Blog | Title repetition crowded the breadcrumb. Publication details came before the article on phones. | Kept parent links on one line, shortened only the visible breadcrumb and moved the sidebar after the article on smaller screens. The full headline and CMS text remain available. |
| Navigation | The app pages lacked a current link indicator. The old orange focus ring was hard to see on light backgrounds. | Underlined the current app page, added aria-current and used a two-colour keyboard focus ring. |

## Verification

1. Enumerated 77 sitemap paths, including 27 CMS articles and seven tools. Also tested the thank-you page and an unknown URL returning 404.
2. Checked each route in Chromium at 320, 390, 820 and 1440 CSS pixels with reduced motion. All 316 layouts showed the Studio header, expected navigation and one main heading in Inter. No page overflow, split heading words or failed visible image loads were detected. Inspected selected screenshots at phone, tablet and desktop sizes.
3. Ran axe-core 4.12.1 with WCAG A and AA tags through 2.2 on initial page states at 320 and 1440 px. No violations were reported across 158 scans. This leaves physical devices, screen readers and other browser engines unverified.
4. Exercised keyboard navigation, Escape, filters, project dialogs, slideshow controls, service disclosures, topic filters, pagination and the four SEO tools. Simulated contact validation, delivery failure, retry and success without sending messages.
5. Lint, TypeScript, all 45 tests and the production build passed. Pause the local Next.js dev server before building in the same directory to avoid competing writes to the Next.js build files.
