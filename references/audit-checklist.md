# Quick audit checklist

Fast pass for `/decertify <url>`. Tick the boxes, score the page, ship the report.

## Before you fetch

- [ ] Is there a CLAUDE.md or DESIGN.md in the repo? Read it first — it may already document the brand voice and design constraints.
- [ ] Is the URL behind auth? If yes, ask the user for a logged-out preview path or anonymous sample.

## DOM signals

Use the Playwright audit script (`scripts/audit.mjs`) or evaluate these in the browser:

- [ ] Gradient text on h1: search for `bg-clip-text` + gradient class.
- [ ] Glass cards: search for `backdrop-filter: blur` + `rgba` background.
- [ ] Bento grid: count `grid-cols-` patterns with mixed `col-span-` cells in a single section.
- [ ] Lucide icons: count `<svg>` with `lucide-` class or `data-lucide` attribute.
- [ ] Animated dot grid: search inline SVG patterns with `circle` repeats, or background-image with grid.
- [ ] Fade-in-on-scroll: count IntersectionObserver instances or `framer-motion` `whileInView` references.
- [ ] CTA button count in hero: 2 same-weight pills = tell.
- [ ] Section hero stats triplet: scan for "10M · 4.9 · 99.9%" or similar without source.
- [ ] Pricing table 3-column: detect.
- [ ] Testimonial carousel with circular avatars + 5 stars + name+title.

## Visual signals

Take screenshots at 390 / 768 / 1440. Check:

- [ ] Hero centred or asymmetric? Centred + two pills + radial glow = tell.
- [ ] Single typeface across whole page? Probably Inter/Geist.
- [ ] Purple-to-blue gradient anywhere? Tell.
- [ ] Glow shadows on cards? Tell.
- [ ] All sections same height? Same `py-24` rhythm = tell.
- [ ] Identical 16px corner radius on every card and button? Tell.

## Copy signals

Fetch rendered text. Run:

- [ ] Em dash count in body copy. >0 = fix.
- [ ] Banned vocabulary scan (see `copy-patterns.md`).
- [ ] Hero sub-head: can a stranger picture themselves doing the thing? If no, rewrite.
- [ ] CTA labels: generic verbs ("Get Started")? Replace with specific actions.
- [ ] All-caps eyebrow labels? Replace with lowercase or numbered.
- [ ] "Powered by AI" badging? Strip unless contextually required.
- [ ] Section headings: any matched-syllable triplets? Vary.

## Scoring

For each finding, assign severity 1–5 (see `severity.md`). Sort by severity ascending. Output as a punch list.

If 0 findings of severity 1–2, write a short "site is clean" note and stop. Don't manufacture issues.
