# Replacement snippets

Concrete code swaps for the most common AI tells. Use during `/decertify fix` to apply edits.

## Gradient text on h1 → solid + accent word

Tell:
```jsx
<h1 className="text-7xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
  Build the future of work
</h1>
```

Replacement:
```jsx
<h1 className="text-7xl font-bold leading-[1] tracking-tight">
  A scribe <span style={{ color: 'var(--accent)' }}>you can talk to</span>.
</h1>
```

Rule: solid colour. Accent one word at most. Drop the gradient.

## Glass card → real elevation

Tell:
```jsx
<div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-[0_0_60px_rgba(124,142,255,0.3)]">
```

Replacement:
```jsx
<div className="rounded-2xl border" style={{
  borderColor: 'var(--border)',
  background: 'var(--surface)',
  boxShadow: '0 1px 1px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.12)'
}}>
```

Rule: real surface tone, hairline border, layered shadow. No backdrop-blur, no gradient glow.

## Hero with two pills + glow blob → asymmetric split

Tell:
```jsx
<section className="relative text-center py-32">
  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 blur-3xl" />
  <h1 className="text-7xl font-bold">Headline</h1>
  <p className="mt-6 text-xl">Sub-head</p>
  <div className="mt-10 flex justify-center gap-4">
    <button className="px-6 py-3 rounded-full bg-blue-500">Get Started</button>
    <button className="px-6 py-3 rounded-full border">Learn More</button>
  </div>
</section>
```

Replacement (12-col asymmetric):
```jsx
<section className="py-16 md:py-24">
  <div className="grid gap-8 md:grid-cols-12 md:gap-10">
    <div className="md:col-span-7">
      <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>Eyebrow</p>
      <h1 className="mt-3 text-[2rem] sm:text-5xl md:text-7xl font-bold leading-[1.05]">Headline</h1>
      <p className="mt-8 max-w-md text-lg">Sub-head with a specific mechanic the user can picture.</p>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Link href="/cta" className="rounded-full px-6 py-3 font-semibold" style={{ background: 'var(--accent)', color: '#0a0d14' }}>Specific action</Link>
        <a href="#how" className="text-base font-medium underline-offset-4 hover:underline">See how it works ↓</a>
      </div>
    </div>
    <div className="flex justify-center md:col-span-5 md:justify-end">
      <ProductElement />
    </div>
  </div>
</section>
```

Rule: asymmetric grid. Bespoke product element on one side. One primary CTA + one text link, not two pills.

## All-caps eyebrow → lowercase + numbered

Tell:
```jsx
<p className="text-xs uppercase tracking-widest text-gray-500">FEATURES</p>
<h2>What you get</h2>
```

Replacement:
```jsx
<p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>The flow</p>
<h2 className="text-4xl md:text-5xl font-bold leading-tight">
  Three small things,<br/>
  <span style={{ color: 'var(--text-muted)' }}>so you don't have to do them.</span>
</h2>
```

Then for steps, use 01/02/03 instead of icon + heading rows:
```jsx
<div className="grid items-start gap-8 md:grid-cols-12">
  <div className="md:col-span-3">
    <span className="block text-7xl md:text-8xl font-bold leading-none" style={{ color: 'var(--accent)' }}>01</span>
  </div>
  <div className="md:col-span-9">
    <h3 className="text-2xl md:text-3xl font-semibold">Step name.</h3>
    <p className="mt-4 max-w-2xl text-base md:text-lg leading-relaxed">Body.</p>
  </div>
</div>
```

## Lucide feature grid → editorial mix

Tell: 3-column grid with icon + heading + 2-line description, repeated four times.

Replacement structure:
1. One hero feature (full-width with real product image + headline beside it).
2. Two-up split (two features side-by-side, no icons).
3. A pull-quote, big serif type, integrated into the page rhythm.
4. Another two-up.

Vary the rhythm. Don't repeat the same shape.

## Comparison table → prose-led split

Tell: 6-row checkmark table.

Replacement:
```jsx
<div className="space-y-12 divide-y" style={{ borderColor: 'var(--border)' }}>
  {comparisons.map((c) => (
    <div key={c.dimension} className="grid gap-6 md:grid-cols-2 pt-12">
      <div>
        <p className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-soft)' }}>{c.dimension}</p>
        <h3 className="mt-2 text-2xl font-semibold">{c.headline}</h3>
        <p className="mt-3 text-base" style={{ color: 'var(--text-muted)' }}>{c.body}</p>
      </div>
      <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--surface)' }}>
        <img src={c.image} alt={c.alt} />
      </div>
    </div>
  ))}
</div>
```

## Default Tailwind slate → brand-tinted neutrals

Tell: `bg-slate-900 text-slate-100` everywhere.

Replacement: define neutrals as CSS variables tinted toward the brand accent.
```css
:root {
  --bg: #06080f;          /* not slate-950 */
  --surface: rgba(255, 255, 255, 0.04);
  --border: rgba(255, 255, 255, 0.08);
  --text: #f5f7fb;
  --text-muted: rgba(245, 247, 251, 0.65);
  --text-soft: rgba(245, 247, 251, 0.45);
  --accent: #7c8eff;
}
```

Then use `style={{ background: 'var(--surface)' }}` rather than `bg-slate-800`.

## Fade-in-on-scroll everywhere → static

Tell: every section wrapped in `motion.div whileInView opacity 0→1`.

Replacement: nothing. Static is fine. Reserve motion for one earned moment (a hero element, a single product demo). The rest renders instantly.

## Identical 16px radius → varied radii

Tell: every card and button uses `rounded-2xl` or `rounded-lg`.

Replacement: vary by element type. Cards = 22px (rounded-3xl), buttons = 9999px (full pill) or 12px, inputs = 8px, images = 16px. Match the iOS visual system if the product is iOS-native.

## Hero stat triplet → cut

Tell:
```jsx
<div className="flex gap-8 mt-12">
  <div><p className="text-4xl">10M+</p><p className="text-xs">users</p></div>
  <div><p className="text-4xl">4.9★</p><p className="text-xs">rating</p></div>
  <div><p className="text-4xl">99.9%</p><p className="text-xs">uptime</p></div>
</div>
```

Replacement: delete unless every number is real, sourced, and earned. If kept, write them inline in copy ("Used by ~40 design teams in London") rather than displayed as a stat row.

## "Powered by AI" badge → strip

Tell: a "Powered by AI" pill anywhere visible.

Replacement: remove. If the AI is core to the product, name what it does for the user, not what it is.

> Bad: "Powered by AI"
> Good: "Amanu turns your voice into reminders, calendar events, and notes."

## Em dash → comma or period

Tell: any `—` in body copy.

Replacement: replace with `,` or `.`. Test by reading aloud.

> Before: "We help teams move faster — by removing friction from every step."
> After: "We help teams move faster, by removing friction at every step." or "We help teams move faster. We remove friction at every step."

## Generic CTA verb → specific action

| Don't | Do |
|---|---|
| Get Started | Download for iPhone / Open Linear / Start writing |
| Learn More | See how it works ↓ |
| Sign Up | Create an account / Open the app |
| Request Demo | Talk to us / Email Sarah |
| Try Free | Start free, no card |
