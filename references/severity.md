# Severity scale

Used by `/decertify` to rank findings. The goal: tell the user what to fix this week, not write a 30-page essay.

## 1 — most templated thing on the site
Visible on first paint, single biggest reason the site reads as AI. Examples:
- Centred headline + two pills + radial blob hero (the v0 default).
- Purple-to-blue gradient text on h1.
- Animated dot-grid background.
- Bento grid with gradient-bordered cards.
- Lucide icons on every feature.

Fix this week. One change of this severity, well done, lifts the whole site.

## 2 — soft tells, visible in the first scroll
Patterns a designer notices immediately, a casual visitor notices after one scroll. Examples:
- Single sans-serif throughout (probably Inter / Geist).
- All-caps eyebrow labels ("FEATURES" / "PRICING").
- Glow box-shadows on cards.
- Identical 16px border-radius on everything.
- Stock-photo "diverse team looking at laptop".

Fix in the next sprint. Compounds.

## 3 — minor finishing touches
Affects polish but won't single-handedly get the site mocked. Examples:
- Two CTAs in the same colour/weight in the hero.
- Generic "Get Started" button label.
- Standard 3-column footer.
- Default Tailwind `slate` neutrals instead of brand-tinted greys.

Fix when there's slack.

## 4 — copy-only nits
Writing patterns that read as AI but don't break the visual. Examples:
- Em dash usage in body copy.
- One or two instances of banned vocab ("delve", "leverage", "elevate").
- Hedged claims ("may help you").

Fix during a copy pass.

## 5 — nice-to-have
Things only an obsessive would notice. Examples:
- Section padding using Tailwind defaults rather than hand-tuned rhythm.
- One or two sentences that start with the same word as the previous.
- A single decorative gradient blob still floating somewhere off the bottom of the page.

Optional. Don't list more than two of these in any one report — they distract from the real work.

## When to skip the report

If a site has zero severity-1 or severity-2 findings, write a one-paragraph note saying so and stop. The skill exists to fix template aesthetics, not to manufacture problems.
