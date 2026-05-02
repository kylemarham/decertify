# Anti-AI-Slop Design Audit for amanu.app

_Brief: Claude/GPT/v0/Lovable/Bolt have generated millions of marketing sites since mid-2025. They've converged on a recognisable formula. This document inventories that formula, audits where amanu.app is currently guilty, and prescribes specific moves to break out._

---

## 1. The AI Tells: a punch list of patterns to avoid

The patterns below are drawn from current critique writing on "AI slop" web design (925 Studios' 2026 guide, Impeccable's 37-pattern catalogue, the Taste Skill anti-slop framework, Monet Design's escape strategies) and from comparing template output (shadcn landing, Launch UI, v0 starters) against handcrafted product sites (Linear, Granola, Arc, Stripe, Day One).

For each tell I list the convergent default and the handcrafted replacement.

### 1.1 Typography tells

| Tell | What it looks like | Replacement |
|---|---|---|
| **Inter / Geist / Space Grotesk as default** | The same sans-serif on every shadcn site. v0 picks Inter when asked for "clean sans-serif". | Pair a distinctive display face with a different text face. Linear uses Inter Display + custom tuning; Arc uses a custom geometric. Try _Söhne_, _GT America_, _Sohne Mono_, _Fraunces_, _Tiempos Text_, _Cabinet Grotesk_, or a paid foundry face (Pangram Pangram, Klim, Grilli Type). The presence of any non-Google font is itself a signal. |
| **Gradient text on h1** | `bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text` — the single most copied snippet on Twitter/X in early 2026. | Solid colour. Use weight, scale, and tracking to do the work. If you must accent, accent one word with the brand colour, never the whole headline. |
| **Tight tracking on display + huge sizes** | `tracking-tighter leading-none text-7xl` — the Vercel-template look. | Mix it up: tighter on display _or_ generous tracking with smaller display, plus a clear secondary serif/mono note. Asymmetry in type sizes (e.g. 96px hero next to 13px eyebrow with 8% tracking) reads as intentional. |
| **Single font family across everything** | Body, UI, captions, footer all in the same face/weight ramp. | Pair: display sans + text serif, or grotesk + mono captions. Stripe and Granola both pair faces. |
| **All-caps eyebrows everywhere** | "FEATURES" / "PRICING" / "TESTIMONIALS" labels on every section. | Lowercase eyebrows, numbered sections (01, 02), or no labels at all — let the H2 carry it. |

Sources: 925 Studios, Taste Skill review, Impeccable Slop catalogue.

### 1.2 Colour and gradient tells

| Tell | Replacement |
|---|---|
| **Purple-to-blue gradient hero** (`from-indigo-600 via-purple-500 to-pink-500`) | One brand accent, applied with restraint. Granola and Linear use ~one accent each. If you need atmospheric colour, use a static painterly background image, a noise/film-grain texture, or a hand-tuned mesh you sit on once and never on a CTA. |
| **Glow box-shadows on cards** (`shadow-[0_0_60px_rgba(124,142,255,0.3)]`) | Real elevation: layered shadows tuned by hand (Material's three-layer system, or just `0 1px 1px rgba(0,0,0,.08), 0 8px 24px rgba(0,0,0,.12)`). |
| **Default shadcn neutrals** (`zinc`, `slate`) | Custom neutrals tinted toward the brand hue. A navy site should have warm-cool greys that lean navy, not Tailwind `slate-800`. |
| **Cyan-on-dark "AI futurism"** | Avoid. It's the most-mocked combo on the timeline. |
| **Animated dot-grid / line-grid background** | Use a real photograph, a still illustration, a noise texture, or just nothing. If you need motion in the background, it should be product, not decoration. |

Sources: Impeccable Slop, Monet escape-AI-slop.

### 1.3 Hero section tells

| Tell | Replacement |
|---|---|
| **Centred huge headline + 2 CTAs side-by-side + faint gradient blob** | Asymmetric split. Left-aligned headline + right-side product reality (live WebView, real screenshot in a tilted device frame, or animated demo). Or a full-bleed product canvas with the headline overlaid bottom-left. |
| **"Trusted by" logo bar immediately below hero** | If you don't have logos worth showing, don't fake them. If you do, pick three with personality and show them inline in the copy ("Used at X, Y, and a couple of agencies in Berlin"). |
| **Faint star-field / dot-pattern behind hero** | Gone. Or replace with a single bespoke object (Aura orb, hand-drawn ink, a single beautiful photograph). |
| **Floating 3D abstract blobs / glassmorphism orbs** | Real product imagery, even if humble — Granola makes the actual notes the hero. |
| **Hero stat triplet** ("10M users · 4.9★ · 99.9%") | Either earn it with copy or skip. The triplet is an Impeccable-catalogued tell. |

### 1.4 Section pattern tells

| Tell | Replacement |
|---|---|
| **3-column feature grid: Lucide icon + heading + 2-line description**, repeated | Vary section types. One feature gets a long-form scroll; another is a side-by-side; another is a single huge screenshot with a quote. Don't repeat the same shape four times. |
| **Bento grid with mixed card sizes and gradient borders** | Bento is fine in principle; the AI tell is the _gradient border + glow_ on each cell. Use plain hairline borders, real product content inside, no decorative gradients. |
| **Pricing table with three columns, middle one highlighted "Most popular"** | If you have one product, don't pretend you have three plans. amanu has one plan — so keep the pricing as one paragraph, not a comparison table. |
| **Testimonial carousel with circular avatars, 5 stars, name + title** | Pull-quote typography — large, in-line, integrated with the layout. Or a single hand-set quote with the person's name as inline link. |
| **"How it works" 3-step row with numbered circles** | amanu already does numbered (01/02/03) — that's good. But pair each step with real product UI, not an icon. |
| **FAQ accordion with 8+ items** | Trim to 4 questions that real people actually ask. Static, expanded inline — no accordion. |
| **CTA banner before footer with full-width gradient and one button** | Quiet, integrated CTA. Or just don't have one — the footer download links can carry it. |

Sources: nxcode 2026 design tools comparison, Taste Skill, Impeccable.

### 1.5 Iconography and imagery tells

| Tell | Replacement |
|---|---|
| **Lucide / Heroicons everywhere** | Custom monoline icons drawn for the product, or Phosphor (less templated), or no icons at all. amanu can lean on _typographic bullets_ (·, →) and skip iconography entirely on most sections. |
| **Stock photo of "diverse team looking at laptop"** | Real photography (Day One does this well), real product UI, or hand-drawn marks. If using AI imagery, lean into stylisation that signals "made", not photoreal. |
| **Abstract 3D blobs / Spline scenes** | A bespoke single visual element. Linear uses real product UI; Arc uses real product UI; Stripe uses real photography of streets/storefronts. |
| **Identical 16px border-radius on every card and button** | Vary radii intentionally. iOS-native sites can use 22pt for cards, 12pt for buttons, 8pt for inputs — matching SF Symbols' visual system. |

### 1.6 Motion tells

| Tell | Replacement |
|---|---|
| **Fade-in-on-scroll on every section** (`framer-motion whileInView opacity 0→1`) | Reserve motion for one or two moments that earn it. Static is fine. |
| **Bounce / elastic easing on entry** | Custom cubic-bezier tuned by hand. iOS standard `(0.25, 0.1, 0.25, 1)` for product-feel. |
| **Marquee row of logos / tags scrolling forever** | Static logos, or no logos. |
| **Animating `width` / `height` on hover** | Animate `transform` and `opacity` only. |
| **Pulsing "Live" dot, glowing ring around CTA** | Stop. |
| **Cursor-following spotlight gradient** | The Vercel-template signature. Avoid. |

### 1.7 Copy / voice tells

| Tell | Replacement |
|---|---|
| **"Build the future of..." / "Your all-in-one platform" / "Scale without limits"** | Specific. amanu's "A scribe you can talk to" is already good. Keep punching with that level of concreteness. |
| **"Powered by AI" badging** | Don't. amanu shouldn't lead with "AI" — lead with what it does for the user. |
| **Hedging ("may help you", "could potentially")** | Direct claims. |
| **Em dashes everywhere in marketing copy** | Use commas and full stops. (Em dashes are the single biggest AI tell in prose.) |

Sources: 925 Studios AI slop guide, Apple-copy patterns.

---

## 2. Audit of amanu.app today

Based on fetching `/`, `/vs/voice-memos`, `/talk-back`, `/privacy`, the site is genuinely better than 80% of AI-generated marketing pages. The bones are clean, the copy is sharp ("Voice Memos is where ideas go to die" is the kind of line a human writes), the privacy page is plain-English, and it already does numbered sections instead of icon-tile features.

But there are residual tells. Ranked by severity (1 = ship a fix this week, 5 = nice-to-have):

### Severity 1 — most templated thing on the site

1. **No bespoke hero element.** The hero is "headline + two CTAs + minimal flourish". That's the centred-default formation. The brand has a real, distinctive asset — the Aura orb from the iOS app — and the marketing site doesn't show it. This is the single biggest unforced error. Embedding a live, breathing orb (WebGL/Canvas, or even just a CSS-animated radial-gradient blob driven by a sine wave) in the hero would instantly mark the site as "this is an actual product, made by someone who cares".

2. **Comparison page is a generic SaaS comparison table.** `/vs/voice-memos` follows the standard "side-by-side table with checkmarks across 6 dimensions" pattern that every programmatic-SEO comparison page uses. The headline is great; the table format is templated. Replace with prose-led comparison: a single paragraph per dimension, no table, with one bold contrast image (real Voice Memos screenshot beside real amanu screenshot).

3. **Footer is standard SaaS multi-column** (Product / Compare / Company). Not catastrophic, but it's the most "this came out of v0" element on the page. Replace with a one-line footer or a typographic block — Day One's site is a good reference.

### Severity 2 — soft tells

4. **Single sans-serif throughout, looks like Inter or close.** Pairing in a serif for body or a mono for captions/numbers (e.g. for the 01/02/03 markers) would lift it. Even just _switching off Inter_ for something like Söhne, GT Walsheim, or paid Pangram Pangram is an instant differentiation.

5. **No real product imagery in hero or talk-back page.** `/talk-back` has zero imagery — that's actually fine as a stylistic choice (Linear does it on some pages), but only if the type and motion are doing the work. Right now it reads as "we haven't shipped the screenshots yet" rather than "we deliberately chose silence".

6. **Sections are uniformly spaced.** Looks like Tailwind's default `py-24` rhythm. Vary section heights and intro spacing — some sections should feel cramped on purpose, others spacious.

### Severity 3 — minor

7. **CTAs are "Download for iPhone" + "See how it works"** in the same colour/weight. Standard hero pairing. Reduce to one primary CTA in hero; secondary as a text link under it.

8. **"Talk-back" page section structure** ("The Pitch" / "Why This is Different" / "Built on Real Voice Infrastructure" / "What People Use It For") is the standard SaaS feature-page rhythm. Worth at least re-ordering or merging two sections.

### What's already good (don't break)

- Numbered section markers (01, 02, 03) — better than icons, keep this.
- Plain-English privacy page — genuinely distinctive vs the typical legal boilerplate.
- Confident, specific headlines ("A scribe you can talk to", "A voice that listens. Properly.", "Voice Memos is where ideas go to die").
- No purple-to-blue gradient anywhere. No bento grid. No glassmorphism. No animated dot grid. The site has already dodged the worst tells.

---

## 3. Seven concrete moves to ship, prioritised by impact

These are ranked by _impact per day of work_ — the goal is moves that are visible above the fold and that nothing else on the internet looks like.

### Move 1 — Embed the live Aura orb in the hero (HIGHEST IMPACT)

The orb is already a WebGL/Metal asset in the iOS app. Port it to a `<canvas>` (Three.js or raw WebGL) or a CSS/SVG approximation and put it in the hero, replacing or sitting beside the headline. Make it _react to cursor proximity and scroll position_ — slow, breathing motion at rest; subtle reach toward the cursor; tighter when the user begins scrolling.

Why this works: it's the one visual the brand owns that nothing else on the internet has. It instantly says "this is a real product with real character" the moment the page loads. No template can copy a bespoke WebGL element keyed to your brand.

Reference: Stripe's animated gradient mesh, but yours is _the actual product element_.

### Move 2 — Asymmetric hero layout, left-text right-orb

Drop the centred hero. Headline and one CTA on the left, orb on the right (or vice versa), with the orb breaking the vertical grid — extending above the nav line and below the fold. Asymmetry alone is enough to differentiate from every shadcn-derived layout.

Reference: Linear, Granola, Arc. None of them centre their hero.

### Move 3 — Pair a real second typeface

Buy a foundry face. Suggested pairings for a dark-navy iOS-native brand:

- **Söhne (display) + Söhne Mono (numerals/eyebrows)** — the Klim look, tasteful and unmistakable.
- **GT America + GT America Mono** — Linear-adjacent.
- **Pangram Pangram Migra (display serif) + Inter Tight (body)** — the Migra display serif is striking and very few sites use it yet.
- **Cabinet Grotesk (free) + JetBrains Mono (eyebrows)** — zero-cost option that already breaks the Inter default.

Use the mono face for the 01/02/03 markers, footnotes, and numerals only. This single change is responsible for a disproportionate amount of "feels handcrafted" perception.

### Move 4 — Replace the comparison page table with prose-led comparison

`/vs/voice-memos` currently uses a 6-row comparison table. Rebuild as: full-bleed split screen, real Voice Memos screenshot left, real amanu screenshot right, a single sentence of comparison underneath each pair. Repeat 3–4 times down the page. No table, no checkmarks, no stars, no "winner" badges. The Granola model: let the actual product screens carry the argument.

Bonus: this makes the page much harder for a competitor to copy than a table.

### Move 5 — One bespoke micro-interaction that earns its keep

Pick one — only one — moment of unexpected motion that signals craft:

- Headline letters that subtly settle into place on first paint (each character with a 20-40ms stagger, `cubic-bezier(0.2, 0.8, 0.2, 1)`, no opacity flash, just a 4px y-translation).
- Orb that briefly "listens" (pulses inward) when the user pauses cursor near it for >1s.
- Page-load transition where the navy gradient bleeds in from the bottom edge over ~600ms instead of being painted instantly.

Pick whichever pairs best with the brand. Don't add scroll-triggered fade-ins on every section — that's the templated motion pattern. One memorable moment beats ten generic ones.

### Move 6 — Custom monoline iconography (or none)

Either commission a small icon set drawn for amanu (a designer can knock out 8–12 icons in a day for £400–800), or strip icons entirely and use typographic markers (·, →, numerals). Lucide-anywhere is one of the strongest visible AI tells. amanu already uses few icons — finish the job and remove or replace the rest.

### Move 7 — Hand-tuned dark navy, not Tailwind slate

Audit the actual hex values. If you're on Tailwind `slate-900` / `slate-950` / `zinc-900`, swap to a hand-mixed navy that leans toward your `#7c8eff` accent on the cool side. Build a 9-step neutral ramp that's all tinted toward the accent hue — so neutrals feel like they belong with the brand, not like they came out of a default config. Same for the accent: build an honest 5-step ramp from `#7c8eff` (don't just opacity-fade it).

Result: the whole page reads as colour-coordinated rather than "default neutrals + one brand colour bolted on".

---

## Summary

amanu.app is already cleaner than most. It avoids purple gradients, bento grids, glassmorphism, and animated dot grids — the four loudest 2025–2026 tells. What it lacks is _signal of craft_: a bespoke hero element, a paired typeface, asymmetry, and one earned micro-interaction. The orb is the unfair advantage and it isn't on the marketing site. Putting it there is the single highest-leverage move available.

Ship Move 1 (live orb in hero) and Move 3 (paid typeface pairing) and the site lifts decisively out of the template aesthetic. Everything else on the list compounds from there.

---

## Sources

- [AI Slop Web Design: Complete Guide (925 Studios, 2026)](https://www.925studios.co/blog/ai-slop-web-design-guide)
- [Taste Skill Review: Anti-Slop Frontend Skill (andrew.ooo)](https://andrew.ooo/posts/taste-skill-anti-slop-ai-frontend-review/)
- [37 Patterns of AI Slop (Impeccable)](https://impeccable.style/slop/)
- [5 Strategies to Escape AI Slop Landing Page Design (Monet)](https://www.monet.design/blog/posts/escape-ai-slop-landing-page-design)
- [Aesthetics in the AI Era: Trends for 2026 (Bootcamp / Medium)](https://medium.com/design-bootcamp/aesthetics-in-the-ai-era-visual-web-design-trends-for-2026-5a0f75a10e98)
- [Vibe Design Tools 2026: Stitch vs v0 vs Lovable vs Bolt (NxCode)](https://www.nxcode.io/resources/news/vibe-design-tools-compared-stitch-v0-lovable-2026)
- [Bolt vs Lovable vs v0: AI Builder Comparison (DesignRevision)](https://designrevision.com/blog/forge-vs-bolt-vs-lovable-vs-v0-comparison)
- [How to Avoid AI Slop with Claude Design (MindStudio)](https://www.mindstudio.ai/blog/claude-design-avoid-ai-slop-design-system)
- [Shadcn Landing Template (the most-copied reference)](https://shadcn-landing-page-livid.vercel.app/)
- [Launch UI Components](https://www.launchuicomponents.com/)
- [Linear](https://linear.app)
- [Granola](https://granola.ai)
- [Arc](https://arc.net)
- [Stripe](https://stripe.com)
- [Day One](https://dayoneapp.com)
- [amanu.app](https://amanu.app)
