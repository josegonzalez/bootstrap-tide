#!/usr/bin/env node
// Rewrites the generated regions of docs/palettes.md and docs/accessibility.md from
// theme.css, and the color chips in docs/swatches/ that the palette tables show.
//
//   node scripts/docs.mjs          rewrite in place
//   node scripts/docs.mjs --check  change nothing; exit 1 if a file is out of date
//
// A region sits between <!-- generated:NAME --> and <!-- /generated:NAME -->.
// Everything outside those markers is written by hand and left alone.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseTheme, checks, cvdVerdict, ownStatus, SWATCH_TOKENS } from "./contrast.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(join(root, "theme.css"), "utf8");
const { palettes, problems } = parseTheme(css);
const names = Object.keys(palettes);
const title = (name) => name[0].toUpperCase() + name.slice(1);
const each = (fn) => names.flatMap((name) => ["light", "dark"].map((mode) => fn(name, mode, palettes[name][mode])));

// A palette's one-line description is the "/* Name - description */" comment above its block.
const blurbs = {};
for (const [, name, blurb] of css.matchAll(/\/\*\s*([A-Z][a-z0-9]*) - ([^*\n]+?)\s*\*\//g)) {
  if (palettes[name.toLowerCase()]) blurbs[name.toLowerCase()] = blurb;
}

// Markdown on GitHub cannot carry inline styles, so each color is shown with a small SVG
// chip in docs/swatches/, named after its hex value. The grey edge keeps white and near-black
// chips visible on either page background.
const used = new Set();
const chipFile = (hex) => `${hex.slice(1).toLowerCase()}.svg`;
const chipSvg = (hex) => `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"><rect x="0.5" y="0.5" width="15" height="15" rx="3" fill="${hex}" stroke="#808080" stroke-opacity="0.5"/></svg>\n`;
function swatch(hex) {
  used.add(hex);
  return `<img src="swatches/${chipFile(hex)}" width="16" height="16" alt=""> \`${hex}\``;
}

function statusTable() {
  const row = (k) => `| \`--tide-${k}\` | ${swatch(palettes.tide.light[k])} | ${swatch(palettes.tide.dark[k])} |`;
  return ["| Token | Light | Dark |", "|-------|-------|------|", ...["ok", "warn", "danger"].map(row)].join("\n");
}

function paletteSections() {
  return names.map((name) => {
    for (const mode of ["light", "dark"]) {
      if (!existsSync(join(root, "docs", "screenshots", `${name}-${mode}.png`))) console.warn(`missing docs/screenshots/${name}-${mode}.png - run scripts/screenshots.sh`);
    }
    const blurb = blurbs[name] ? title(blurbs[name]) + ". " : "";
    const how = name === "tide" ? "Default, no attribute needed." : `\`data-tide-palette="${name}"\``;
    // palettes built for color vision deficiency carry their own status colors
    const tokens = ownStatus(palettes, name) ? [...SWATCH_TOKENS, "ok", "warn", "danger"] : SWATCH_TOKENS;
    const rows = tokens.map((k) => `| \`--tide-${k}\` | ${swatch(palettes[name].light[k])} | ${swatch(palettes[name].dark[k])} |`);
    return `## ${title(name)}

${blurb}${how}

| Light | Dark |
|-------|------|
| ![${title(name)} palette in light mode](screenshots/${name}-light.png) | ![${title(name)} palette in dark mode](screenshots/${name}-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
${rows.join("\n")}`;
  }).join("\n\n");
}

function contrastSummary() {
  const results = each((name, mode, tokens) => checks(tokens));
  const total = results.flat().length;
  const passed = results.flat().filter((r) => r.ok).length;
  const shape = `${results[0].length} pairs for each of the ${results.length} palette and mode combinations`;
  if (passed === total && !problems.length) {
    return `Contrast: all ${names.length} palettes pass in both modes, ${passed} of ${total} checked pairs (${shape}).`;
  }
  return `Contrast: **${total - passed} of ${total} checked pairs fail** (${shape})${problems.length ? `, and the checker reports ${problems.length} consistency problem(s)` : ""}. Run \`node scripts/contrast.mjs theme.css\` for the list.`;
}

function cvdVerdictTable() {
  const rows = each((name, mode, tokens) => {
    const v = cvdVerdict(tokens);
    return `| ${title(name)} | ${mode} | ${v.pair} (${v.type}) | ${v.value.toFixed(2)} | ${v.lightness.toFixed(2)} | ${v.distinct ? "distinct" : "relies on labels"} |`;
  });
  return ["| Palette | Mode | Closest pair | Separation | Lightness only | Verdict |", "|---------|------|--------------|------------|----------------|---------|", ...rows].join("\n");
}

const regions = {
  "docs/palettes.md": { status: statusTable, palettes: paletteSections },
  "docs/accessibility.md": { "contrast-summary": contrastSummary, "cvd-verdict": cvdVerdictTable },
};

const check = process.argv.includes("--check");
let stale = 0;
for (const [file, parts] of Object.entries(regions)) {
  const path = join(root, file);
  const before = readFileSync(path, "utf8");
  let after = before;
  for (const [key, render] of Object.entries(parts)) {
    const pattern = new RegExp(`(<!-- generated:${key} -->)[\\s\\S]*?(<!-- /generated:${key} -->)`);
    if (!pattern.test(after)) throw new Error(`${file}: no generated:${key} region`);
    after = after.replace(pattern, (_, open, close) => `${open}\n${render()}\n${close}`);
  }
  if (after === before) {
    console.log(`${file}: up to date`);
  } else if (check) {
    console.log(`${file}: out of date`);
    stale++;
  } else {
    writeFileSync(path, after);
    console.log(`${file}: updated`);
  }
}
// docs/swatches/ holds exactly one chip for each color the palette tables show
const dir = join(root, "docs", "swatches");
if (!check) mkdirSync(dir, { recursive: true });
const want = new Map([...used].map((hex) => [chipFile(hex), chipSvg(hex)]));
const have = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".svg")) : [];
let changed = 0;
for (const [file, svg] of want) {
  if (have.includes(file) && readFileSync(join(dir, file), "utf8") === svg) continue;
  changed++;
  if (!check) writeFileSync(join(dir, file), svg);
}
for (const file of have.filter((f) => !want.has(f))) {
  changed++;
  if (!check) unlinkSync(join(dir, file));
}
console.log(`docs/swatches/: ${changed ? (check ? "out of date" : "updated") : "up to date"} (${want.size} colors)`);
if (check && changed) stale++;
process.exitCode = stale ? 1 : 0;
