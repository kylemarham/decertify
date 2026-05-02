---
name: decertify
description: Audit a website for AI-generated tells — template heroes, gradient text, glass cards, bento grids, Lucide-everywhere, fade-in-on-scroll, em-dash prose, "powered by AI" copy — and prescribe concrete handcrafted replacements. Outputs a severity-ranked report and, when run with `fix`, will edit the codebase to apply the changes. Use when a site looks like it came out of v0 / Lovable / Bolt / shadcn-template-default and you want it to look made by a human who cares.
---

# /decertify — escape AI-template aesthetic

You are auditing or rewriting a site so it stops looking AI-generated. The tell-set, severity model, and replacement patterns live in `references/`. Read them on demand, do not load them up-front.

## Commands

| Form | What it does |
|---|---|
| `/decertify <url>` | Full audit: visual + DOM + copy. Severity-ranked report. No edits. |
| `/decertify visual <url>` | Visual audit only (Playwright screenshots at 390 / 768 / 1440). |
| `/decertify dom <url>` | DOM/CSS audit only — gradient text, glass cards, lucide icon counts, fade-in-on-scroll detection. |
| `/decertify copy <url-or-file>` | Copy audit — AI vocabulary, em-dash count, hedging, "powered by AI" badging, generic SaaS claims. |
| `/decertify fix <url-or-path>` | Audit, then apply concrete code edits in the local repo (Tailwind classes, copy rewrites, layout changes). Stops to confirm before writing. |
| `/decertify rewrite <file>` | Targeted copy rewrite of a single page in the codebase, applying the human-voice patterns. |

## Workflow

1. **Detect surface.** If given a URL, fetch it. If given a file path inside a repo, read the file and the surrounding components. Run scripts/audit.mjs (Playwright) when visual checks are needed.
2. **Score against the tell-set.** Read `references/ai-tells.md`. For each category (typography, colour, hero, sections, iconography, motion, copy), tag specific evidence found in the rendered page. Pull DOM facts via the audit script's evaluation phase.
3. **Output a severity-ranked list.** Use the 1–5 scale defined in `references/severity.md`. Lead with "the most templated thing on the site" and rank moves by impact-per-day.
4. **For `fix`: propose then act.** Write the proposed edits as a punch list. Confirm with the user. Edit files. Verify by re-running the audit at the end.

## Output structure

Always end the audit report with:
- **The single biggest unforced error** (one paragraph, named clearly).
- **Top 3 moves to ship this week** (impact-ranked, time-estimated).
- **What's already good** (don't break this list).

Do not pad the report. If the site is already clean, say so plainly and stop. The goal is not to find faults that aren't there.

## Reference files

Load on demand:

- `references/ai-tells.md` — the tell-set itself, by category, with handcrafted replacements for each pattern.
- `references/copy-patterns.md` — banned AI vocabulary, em-dash policy, voice patterns from real product brands (Linear, Granola, Arc, Stripe, Apple).
- `references/severity.md` — 1–5 severity scale with examples.
- `references/audit-checklist.md` — fast checklist version for quick passes.
- `references/replacement-snippets.md` — Tailwind/CSS code snippets that swap a tell for the handcrafted version (gradient text → solid + accent word, glass card → real elevation, lucide grid → numbered editorial).

## Scripts

- `scripts/audit.mjs` — Playwright runner. Captures screenshots at three breakpoints, evaluates DOM for known tells (gradient text, animated dot grids, fade-in-on-scroll observers, lucide icons, glass cards), counts AI-vocabulary in visible text. Outputs JSON.

Run with: `node ~/.claude/skills/decertify/scripts/audit.mjs <url>` — needs `playwright` installed globally or in the cwd's node_modules.

## Voice

Direct, specific, named. Quote the exact CSS class or copy line that's the tell. Don't say "the hero feels generic" — say "the hero is centred-headline + two pills + radial blob, which is the v0/shadcn-default formation; replace with asymmetric split, real product element on one side". Reference real sites that do it right (Linear, Granola, Arc, Stripe, Day One). Keep prose tight, no em dashes, no AI vocabulary in your own report (the irony would be lethal).

## Banned phrases in your own output

You are auditing AI tells, so do not commit them yourself. Avoid: "delve", "crucial", "robust", "comprehensive", "leverage" (as a verb), "in today's landscape", "elevate", "showcase", "dive into". No em dashes — use commas, full stops, or "..." instead.
