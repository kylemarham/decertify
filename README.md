# decertify

Audit a website for AI-generated tells, then prescribe the handcrafted replacements.

Since mid-2025, AI builders (v0, Lovable, Bolt, shadcn-template-default) have produced millions of marketing sites that all look the same. Centred hero, two pills, gradient blob, glass cards, Lucide icons everywhere, em dashes in the copy. This skill catches them and tells you what to do instead.

## What it checks

DOM signals (via Playwright):
- Gradient text on h1 (the most-copied snippet on Twitter in 2026)
- Glass cards (backdrop-blur + rgba)
- Lucide icon counts
- Animated dot grid backgrounds
- Hero CTA count and alignment (centred + 2 pills = template)
- Stat triplet ("10M · 4.9★ · 99.9%")
- "Powered by AI" badging
- Section height uniformity (all `py-24` = template rhythm)

Copy signals (regex over rendered text):
- Em dash count in body copy
- AI vocabulary (delve, crucial, robust, leverage, elevate, transform, etc.)
- Hedging modals ("may help", "designed to assist")
- Filler openers ("in today's fast-paced world")
- "Powered by AI" mentions

## Install

This skill lives at `~/.claude/skills/decertify/` for use with Claude Code. The Playwright dependency is bundled inside the skill directory.

```bash
cd ~/.claude/skills/decertify
bun install
```

## Use

Inside Claude Code, invoke:

```
/decertify https://your-site.com
```

Other forms:

```
/decertify visual <url>     # screenshots only at 390/768/1440
/decertify dom <url>        # tell detection only
/decertify copy <url>       # copy audit only
/decertify fix <url>        # audit, then propose + apply edits
/decertify rewrite <file>   # copy-only rewrite of one page
```

## Run the audit script directly

```bash
node ~/.claude/skills/decertify/scripts/audit.mjs https://your-site.com --out /tmp/decertify
```

Outputs `findings.json` plus three screenshots (`mobile.png`, `tablet.png`, `desktop.png`).

## What's in the box

- `SKILL.md` — entry point, command list, output structure.
- `references/ai-tells.md` — the tell-set (typography, colour, hero, sections, motion, copy) with handcrafted replacements per category.
- `references/copy-patterns.md` — banned vocabulary, voice patterns from real product brands, copy audit checklist.
- `references/severity.md` — the 1–5 severity scale.
- `references/audit-checklist.md` — fast checklist for quick passes.
- `references/replacement-snippets.md` — Tailwind/CSS code swaps for each common tell.
- `scripts/audit.mjs` — Playwright runner.

## The severity scale

1. Most templated thing on the site (centred hero, gradient text, bento grid). Fix this week.
2. Soft tells (single sans, all-caps eyebrows, glass cards). Next sprint.
3. Minor finishing (two pills, generic CTAs, default neutrals). When there's slack.
4. Copy-only nits (em dashes, hedging). Copy pass.
5. Nice-to-have. Ignore most of these.

If a site has 0 severity-1 or severity-2 findings, the skill writes a one-line note and stops. It is built to fix template aesthetics, not to manufacture problems.

## Voice

The skill audits AI tells, so the report itself does not commit them. No em dashes, no AI vocabulary, no "in today's fast-paced world". Direct, specific, named.

## Reference brands

Real product sites worth studying when rewriting:

- Linear (linear.app) — calm confidence, asymmetric, custom typography.
- Granola (granola.ai) — friendly precision, real product as hero.
- Arc (arc.net) — playful, declarative, custom font.
- Stripe (stripe.com) — animated gradient mesh tied to brand.
- Day One (dayoneapp.com) — diary voice, real photography.
- Apple (apple.com) — short sentences, concrete nouns and verbs.

## Licence

MIT.

## Credit

Built by Kyle Marham (Blue Dog Digital). Pulls from 925 Studios' AI slop guide, the Impeccable 37-pattern catalogue, the Taste Skill anti-slop framework, and Monet Design's escape strategies.
