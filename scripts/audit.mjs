#!/usr/bin/env node
// decertify audit runner
// Usage: node audit.mjs <url> [--out /tmp/decertify]
// Captures screenshots at 390/768/1440, runs DOM evaluation for AI tells,
// extracts visible text for copy audit. Outputs JSON to stdout.

import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const url = process.argv[2];
const outIdx = process.argv.indexOf('--out');
const outDir = outIdx > -1 ? process.argv[outIdx + 1] : '/tmp/decertify';

if (!url) {
  console.error('usage: audit.mjs <url> [--out <dir>]');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const findings = { url, ts: new Date().toISOString(), screenshots: {}, dom: {}, copy: {} };

const breakpoints = [
  { name: 'mobile', w: 390, h: 1100 },
  { name: 'tablet', w: 768, h: 1100 },
  { name: 'desktop', w: 1440, h: 900 },
];

for (const bp of breakpoints) {
  const ctx = await browser.newContext({ viewport: { width: bp.w, height: bp.h }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  const path = `${outDir}/${bp.name}.png`;
  await page.screenshot({ path, fullPage: false });
  findings.screenshots[bp.name] = path;
  await ctx.close();
}

// Single deep DOM + copy pass at desktop width
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });

findings.dom = await page.evaluate(() => {
  const out = {};
  const all = [...document.querySelectorAll('*')];
  // gradient text
  out.gradientText = all.filter(el => {
    const cs = getComputedStyle(el);
    return cs.backgroundClip === 'text' || cs.webkitBackgroundClip === 'text' ||
      (el.className && /bg-gradient|bg-clip-text/.test(el.className.toString()));
  }).map(el => ({ tag: el.tagName, text: (el.textContent || '').slice(0, 80) })).slice(0, 5);
  // glass cards
  out.glassCards = all.filter(el => {
    const cs = getComputedStyle(el);
    return (cs.backdropFilter && cs.backdropFilter.includes('blur')) ||
      (cs.webkitBackdropFilter && cs.webkitBackdropFilter.includes('blur'));
  }).length;
  // lucide icons
  out.lucideIcons = document.querySelectorAll('[class*="lucide"], [data-lucide]').length;
  // animated dot grid: SVG patterns or background-image with grid
  out.dotGrid = all.filter(el => {
    const cs = getComputedStyle(el);
    return cs.backgroundImage && /radial|circle/i.test(cs.backgroundImage) && cs.backgroundSize !== 'auto';
  }).length;
  // hero CTA count
  const hero = document.querySelector('main, section, [class*="hero"]');
  out.heroButtons = hero ? hero.querySelectorAll('a, button').length : 0;
  // stat triplet hint
  out.statTriplet = !!document.body.innerText.match(/\b\d+(M|K|\+)\b.*\b\d\.\d★?\b.*\b9{1,2}\.?\d?%\b/s);
  // "powered by AI" badging
  out.poweredByAi = (document.body.innerText.match(/powered by ai|ai-powered/gi) || []).length;
  // section count and section heights
  const sections = [...document.querySelectorAll('section')];
  out.sectionCount = sections.length;
  out.sectionHeights = sections.map(s => Math.round(s.getBoundingClientRect().height));
  // hero centred or asymmetric: text-align centre on the first h1
  const h1 = document.querySelector('h1');
  out.heroAlign = h1 ? getComputedStyle(h1.parentElement || h1).textAlign : null;
  // typeface
  out.bodyFont = getComputedStyle(document.body).fontFamily;
  out.h1Font = h1 ? getComputedStyle(h1).fontFamily : null;
  return out;
});

findings.copy = await page.evaluate(() => {
  const text = document.body.innerText;
  const banned = ['delve','crucial','robust','comprehensive','nuanced','multifaceted','furthermore','moreover','pivotal','landscape','tapestry','underscore','foster','showcase','intricate','vibrant','interplay','elevate','leverage','transform','revolutionize','supercharge','accelerate','streamline','seamlessly','utilize','empower','harness','unlock'];
  const counts = {};
  for (const w of banned) {
    const re = new RegExp(`\\b${w}\\b`, 'gi');
    const m = text.match(re);
    if (m) counts[w] = m.length;
  }
  return {
    emDashCount: (text.match(/—/g) || []).length,
    bannedWordCounts: counts,
    hedgeCount: (text.match(/\b(may help|could potentially|might help|designed to assist)\b/gi) || []).length,
    aiBrandingHits: (text.match(/powered by ai|ai-powered|ai-driven|ai-first/gi) || []).length,
    fillerOpeners: (text.match(/in today's (fast-paced|digital|modern|connected) (world|age|landscape)/gi) || []).length,
    wordCount: text.split(/\s+/).length,
  };
});

await browser.close();

const jsonPath = `${outDir}/findings.json`;
writeFileSync(jsonPath, JSON.stringify(findings, null, 2));
console.log(JSON.stringify(findings, null, 2));
console.error(`saved: ${jsonPath}`);
