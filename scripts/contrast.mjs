#!/usr/bin/env node
// WCAG 2.x contrast checker for the Tide theme.
//
//   node scripts/contrast.mjs [theme.css]             summary, exit 1 on any failure
//   node scripts/contrast.mjs [theme.css] --markdown  full result tables
//   node scripts/contrast.mjs [theme.css] --swatches  palette hex tables
//   node scripts/contrast.mjs [theme.css] --cvd       color vision deficiency report (informational)
//
// It reads the --tide-* tokens out of every palette block, resolves them the
// way the cascade does, and checks each foreground/background pair the theme
// draws against WCAG AA: 4.5:1 for text (SC 1.4.3) and 3:1 for the marks and
// control edges that carry meaning without text (SC 1.4.11).

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const TEXT = 4.5;
export const MARK = 3;

// Alpha of the tinted status badges; keep in step with .badge.tint-* in theme.css.
export const TINT_ALPHA = { ok: 0.14, warn: 0.16, danger: 0.14 };

export function parseHex(hex) {
  const h = hex.trim().replace("#", "");
  const full = h.length === 3 ? [...h].map((c) => c + c).join("") : h;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) throw new Error("not a hex color: " + hex);
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}

export function toHex(rgb) {
  return "#" + rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");
}

export function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Composites fg at the given alpha over bg. */
export function mix(fg, bg, alpha) {
  return fg.map((v, i) => v * alpha + bg[i] * (1 - alpha));
}

/**
 * The primary button's grain finish lays a 135deg white-to-black gradient at
 * 12% over the accent with the overlay blend mode, and hover adds
 * brightness(1.04). Returns the lightest and darkest fill that produces.
 */
export function grainExtremes(accent) {
  const overlay = (cb, cs) => (cb <= 0.5 ? 2 * cb * cs : 1 - 2 * (1 - cb) * (1 - cs));
  const end = (cs, gain) =>
    accent.map((v) => {
      const cb = v / 255;
      return Math.min(1, (cb + 0.12 * (overlay(cb, cs) - cb)) * gain) * 255;
    });
  return { highlight: end(1, 1.04), shade: end(0, 1) };
}

/** Reads every palette's --tide-* tokens, resolved per mode as the cascade would. */
export function parseTheme(css) {
  const blocks = { tide: { light: {}, dark: {} } };
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, rawSelector, body] of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    // drop any at-rule statement (such as @import) sitting before the selector
    const selector = rawSelector.slice(rawSelector.lastIndexOf(";") + 1).replace(/\s+/g, "");
    let target;
    let m;
    if (selector === ':root,[data-bs-theme="light"]') target = ["tide", "light"];
    else if (selector === '[data-bs-theme="dark"]') target = ["tide", "dark"];
    else if ((m = selector.match(/^\[data-tide-palette="([a-z0-9-]+)"\]$/))) target = [m[1], "light"];
    else if ((m = selector.match(/^\[data-tide-palette="([a-z0-9-]+)"\]\[data-bs-theme="dark"\]$/))) target = [m[1], "dark"];
    else continue;
    const [name, mode] = target;
    blocks[name] ??= { light: {}, dark: {} };
    for (const [, key, value] of body.matchAll(/--tide-([a-z0-9-]+)\s*:\s*([^;]+);/g)) {
      blocks[name][mode][key] = value.trim();
    }
  }

  const palettes = {};
  const problems = [];
  // Check marks and switch knobs are SVG data URIs, which cannot use the tokens;
  // every color written into one has to equal --tide-check-fg or --tide-knob.
  for (const [, rawSelector, body] of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!rawSelector.includes(".form-check-input") || !body.includes("data:image/svg+xml")) continue;
    const mode = rawSelector.includes('[data-bs-theme="dark"]') ? "dark" : "light";
    const tokens = { ...blocks.tide.light, ...(mode === "dark" ? blocks.tide.dark : {}) };
    for (const [, hex] of body.matchAll(/%23([0-9a-fA-F]{6})/g)) {
      if (![tokens["check-fg"], tokens.knob].includes("#" + hex.toLowerCase())) {
        problems.push(`${mode}: form control icon color #${hex} is neither --tide-check-fg nor --tide-knob`);
      }
    }
  }
  for (const [name, own] of Object.entries(blocks)) {
    const light = { ...blocks.tide.light, ...own.light };
    const dark = { ...blocks.tide.light, ...blocks.tide.dark, ...own.light, ...own.dark };
    palettes[name] = { light, dark };
    if (name !== "tide") {
      // A palette's light block also matches in dark mode, so its dark block
      // has to set every token the light block does.
      for (const key of Object.keys(own.light)) {
        if (!(key in own.dark)) problems.push(`${name}: dark block is missing --tide-${key}`);
      }
    }
    for (const [mode, t] of Object.entries(palettes[name])) {
      // a palette that declares --tide-cvd-safe has to keep its accent and status colors apart
      if (t["cvd-safe"]) {
        const v = cvdVerdict(t);
        if (!v.distinct) problems.push(`${name} ${mode}: declared cvd-safe, but ${v.pair} are ${v.value.toFixed(2)} apart under ${v.type} (minimum ${CVD_CLOSE})`);
      }
      for (const key of Object.keys(t).filter((k) => k.endsWith("-rgb"))) {
        const base = key.slice(0, -4);
        const want = t[base] ? parseHex(t[base]).join(",") : null;
        if (want !== t[key].replace(/\s+/g, "")) problems.push(`${name} ${mode}: --tide-${key} does not match --tide-${base}`);
      }
    }
  }
  return { palettes, problems };
}

/**
 * Every pair checked for one palette in one mode.
 * @param t the resolved tokens (hex strings keyed without the --tide- prefix)
 * @returns rows of { token, label, ratio, min, ok }
 */
export function checks(t) {
  const c = (key) => parseHex(t[key]);
  const white = [255, 255, 255];
  const rows = [];
  const add = (token, label, fg, bg, min) => {
    const ratio = contrast(fg, bg);
    rows.push({ token, label, ratio, min, ok: ratio >= min });
  };
  const textOn = (token, backgrounds) => {
    for (const bg of backgrounds) add(token, `${token} on ${bg}`, c(token), c(bg), TEXT);
  };

  textOn("ink", ["bg", "surface", "surface2", "accent-soft"]);
  textOn("sub", ["bg", "surface", "surface2", "accent-soft"]);
  textOn("faint", ["bg", "surface"]);
  textOn("accent", ["bg", "surface", "surface2", "accent-soft", "list-hover"]);
  textOn("accent-hover", ["bg", "surface", "accent-soft"]);

  const grain = grainExtremes(c("accent"));
  add("accent", "accent-fg on accent", c("accent-fg"), c("accent"), TEXT);
  add("accent", "accent-fg on primary button highlight (hover)", c("accent-fg"), grain.highlight, TEXT);
  add("accent", "accent-fg on primary button shade", c("accent-fg"), grain.shade, TEXT);

  for (const status of ["ok", "warn", "danger"]) {
    textOn(status, ["bg", "surface"]);
    add(status, `${status} on its tint badge`, c(status), mix(c(status), c("surface"), TINT_ALPHA[status]), TEXT);
  }

  const masthead = c("masthead");
  add("masthead", "masthead link on masthead", mix(white, masthead, 0.86), masthead, TEXT);
  add("masthead", "masthead chip text on chip", white, mix(white, masthead, 0.16), TEXT);
  add("masthead", "tooltip text on masthead", t["tooltip-fg"] ? c("tooltip-fg") : white, masthead, TEXT);

  add("masthead", "focus edge on masthead", t["masthead-focus"] ? c("masthead-focus") : white, masthead, MARK);
  add("check-fg", "check mark and checked switch knob on accent", c("check-fg"), c("accent"), MARK);
  add("knob", "unchecked switch knob on bg", c("knob"), c("bg"), MARK);

  for (const key of ["log-ink", "log-time", "log-proc", "log-warn", "log-err"]) {
    add(key, `${key} on log-bg`, c(key), c("log-bg"), TEXT);
  }

  // success and danger buttons: the status color as a fill, at rest and with the hover brightness
  for (const status of ["ok", "danger"]) {
    add(status, `status-fg on ${status} button`, c("status-fg"), c(status), TEXT);
    add(status, `status-fg on ${status} button (hover)`, c("status-fg"), c(status).map((v) => Math.min(255, v * 1.04)), TEXT);
  }

  add("accent", "accent mark on bg", c("accent"), c("bg"), MARK);
  add("accent", "accent mark on surface", c("accent"), c("surface"), MARK);
  add("border2", "border2 control edge on bg", c("border2"), c("bg"), MARK);
  add("border2", "border2 control edge on surface", c("border2"), c("surface"), MARK);
  for (const status of ["ok", "warn", "danger"]) {
    add(status, `${status} mark on bg`, c(status), c("bg"), MARK);
    add(status, `${status} mark on surface`, c(status), c("surface"), MARK);
  }
  return rows;
}

// Color vision deficiency simulation (Machado, Oliveira and Fernandes 2009,
// severity 1.0), applied in linear RGB.
export const CVD = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const toLinear = (v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
const fromLinear = (x) => { const y = Math.min(1, Math.max(0, x)); return 255 * (y <= 0.0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - 0.055); };

export function simulate(rgb, matrix) {
  const lin = rgb.map(toLinear);
  return matrix.map((row) => fromLinear(row[0] * lin[0] + row[1] * lin[1] + row[2] * lin[2]));
}

/** Perceptual distance between two colors (Euclidean in OKLab; about 0.02 is just noticeable). */
export function distance(a, b) {
  const lab = (rgb) => {
    const [r, g, bl] = rgb.map(toLinear);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * bl);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * bl);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * bl);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
  };
  const x = lab(a), y = lab(b);
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
}

export const CVD_PAIRS = [["ok", "danger"], ["ok", "warn"], ["warn", "danger"], ["accent", "ok"], ["accent", "warn"], ["accent", "danger"]];
export const CVD_CLOSE = 0.1; // below this, two colors are treated as easy to confuse

/**
 * For one palette and mode: how far apart the colors that carry meaning stay
 * under each simulation, and whether the contrast checks still hold.
 */
export function cvdReport(t) {
  const pairs = CVD_PAIRS.map(([a, b]) => {
    const normal = distance(parseHex(t[a]), parseHex(t[b]));
    let worst = { type: "normal vision", value: normal };
    for (const [type, m] of Object.entries(CVD)) {
      const value = distance(simulate(parseHex(t[a]), m), simulate(parseHex(t[b]), m));
      if (value < worst.value) worst = { type, value };
    }
    return { pair: a + " / " + b, normal, worst };
  });
  const contrastFailures = [];
  for (const [type, m] of Object.entries(CVD)) {
    const sim = Object.fromEntries(Object.entries(t).map(([k, v]) => [k, /^#[0-9a-fA-F]{6}$/.test(v) ? toHex(simulate(parseHex(v), m)) : v]));
    for (const r of checks(sim)) if (!r.ok && r.token !== "stock") contrastFailures.push({ type, label: r.label, ratio: r.ratio, min: r.min });
  }
  return { pairs, contrastFailures };
}

const GRAY = [[0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722]];

/**
 * The closest of a palette's meaningful pairs, over normal vision and the three
 * simulations, and the closest by lightness alone (what is left with no color vision).
 */
export function cvdVerdict(t) {
  let closest = { value: Infinity };
  for (const p of cvdReport(t).pairs) if (p.worst.value < closest.value) closest = { pair: p.pair, ...p.worst };
  const lightness = Math.min(...CVD_PAIRS.map(([a, b]) => distance(simulate(parseHex(t[a]), GRAY), simulate(parseHex(t[b]), GRAY))));
  return { ...closest, lightness, distinct: closest.value >= CVD_CLOSE };
}

/** True when a palette sets its own status colors instead of using the shared ones. */
export function ownStatus(palettes, name) {
  return ["ok", "warn", "danger"].some((k) => ["light", "dark"].some((m) => palettes[name][m][k] !== palettes.tide[m][k]));
}

export const SWATCH_TOKENS = [
  "bg", "surface", "surface2", "list-hover", "border", "border2", "ink", "sub", "faint",
  "accent", "accent-hover", "accent-soft", "accent-fg", "masthead",
];

function main() {
  const args = process.argv.slice(2);
  const flags = new Set(args.filter((a) => a.startsWith("--")));
  const file = args.find((a) => !a.startsWith("--")) ?? "theme.css";
  const { palettes, problems } = parseTheme(readFileSync(file, "utf8"));
  const title = (name) => name[0].toUpperCase() + name.slice(1);

  if (flags.has("--swatches")) {
    for (const [name, modes] of Object.entries(palettes)) {
      console.log(`### ${title(name)}\n\n| Token | Light | Dark |\n|-------|-------|------|`);
      for (const key of SWATCH_TOKENS) console.log(`| \`--tide-${key}\` | \`${modes.light[key]}\` | \`${modes.dark[key]}\` |`);
      console.log("");
    }
    return;
  }

  if (flags.has("--cvd")) {
    console.log("| Palette | Mode | Closest pair | Separation | Lightness only | Verdict |\n|---------|------|--------------|------------|----------------|---------|");
    for (const [name, modes] of Object.entries(palettes)) {
      for (const [mode, tokens] of Object.entries(modes)) {
        const v = cvdVerdict(tokens);
        console.log(`| ${title(name)} | ${mode} | ${v.pair} (${v.type}) | ${v.value.toFixed(2)} | ${v.lightness.toFixed(2)} | ${v.distinct ? "distinct" : "relies on labels"} |`);
      }
    }
    console.log("");
    console.log("| Palette | Mode | Pair | Normal | Closest under simulation | Note |\n|---------|------|------|--------|--------------------------|------|");
    const lost = [];
    for (const [name, modes] of Object.entries(palettes)) {
      for (const [mode, tokens] of Object.entries(modes)) {
        const report = cvdReport(tokens);
        for (const p of report.pairs) {
          if (name !== "tide" && !p.pair.includes("accent") && !ownStatus(palettes, name)) continue; // shared status colors are listed once
          console.log(`| ${title(name)} | ${mode} | ${p.pair} | ${p.normal.toFixed(2)} | ${p.worst.value.toFixed(2)} (${p.worst.type}) | ${p.worst.value < CVD_CLOSE ? "close" : ""} |`);
        }
        for (const f of report.contrastFailures) lost.push(`${name} ${mode}, ${f.type}: ${f.label} ${f.ratio.toFixed(2)} (min ${f.min})`);
      }
    }
    console.log(`\nContrast checks that fall under their minimum when the palette is simulated: ${lost.length}`);
    for (const line of lost) console.log("- " + line);
    return;
  }

  let failures = problems.length;
  for (const problem of problems) console.log("FAIL " + problem);
  for (const [name, modes] of Object.entries(palettes)) {
    for (const [mode, tokens] of Object.entries(modes)) {
      const rows = checks(tokens);
      const failed = rows.filter((r) => !r.ok);
      failures += failed.length;
      if (flags.has("--markdown")) {
        console.log(`#### ${title(name)} ${mode}\n\n| Pair | Ratio | Minimum | Result |\n|------|-------|---------|--------|`);
        for (const r of rows) console.log(`| ${r.label} | ${r.ratio.toFixed(2)} | ${r.min} | ${r.ok ? "pass" : "FAIL"} |`);
        console.log("");
      } else {
        console.log(`${failed.length ? "FAIL" : "pass"} ${name} ${mode}: ${rows.length - failed.length}/${rows.length}`);
        for (const r of failed) console.log(`     ${r.ratio.toFixed(2)} (min ${r.min}) ${r.label}`);
      }
    }
  }
  process.exitCode = failures ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
