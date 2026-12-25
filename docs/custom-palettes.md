# Custom palettes

This guide covers changing the colors bootstrap-tide ships with: retuning one accent, adding a whole palette, and regenerating the screenshots and tables afterwards.

## How the tokens work

All colors are CSS custom properties defined at the top of `theme.css`, prefixed `--tide-`. The theme maps them onto Bootstrap's `--bs-*` variables, and every component rule reads from one or the other.

Because nothing below the token section hardcodes a color, changing a token changes every place that color is used, and the contrast checker can verify the result from the tokens alone.

```css
/* Tide - warm paper, coral by day, blue by night */
:root,
[data-bs-theme="light"] {
  --tide-accent:            #b64509;
}
[data-bs-theme="dark"] {
  --tide-accent:            #6ca4f8;
}

/* Harbor - cool fog, deep teal */
[data-tide-palette="harbor"] {
  /* light values */
}
[data-tide-palette="harbor"][data-bs-theme="dark"] {
  /* dark values */
}
```

- Tide, the default, sits under `:root` and `[data-bs-theme="light"]`, with its dark values under `[data-bs-theme="dark"]`.
- Each other palette sits under `[data-tide-palette="<name>"]` for light and `[data-tide-palette="<name>"][data-bs-theme="dark"]` for dark.
- The blocks above are shortened. Each real block sets the full token list shown in [Palettes](palettes.md).

## Changing the accent

To retheme a palette, change its accent tokens in both the light and the dark block. Buttons, the focus ring, links, active states and the swell all derive from them.

Change all six together. The `-rgb` tokens feed translucent effects, and the checker fails when one does not match its hex token.

```css
[data-tide-palette="harbor"] {
  --tide-accent:            #0d6f7b;
  --tide-accent-rgb:        13,111,123;
  --tide-accent-hover:      #0b626c;
  --tide-accent-hover-rgb:  11,98,108;
  --tide-accent-soft:       #e3eff0;
  --tide-accent-fg:         #ffffff;
}
```

- `--tide-accent-fg` is the text color drawn on an accent fill: white in light blocks, a dark ink in dark blocks, where the accent is light.
- The values above are Harbor's own. After changing them, run `node scripts/contrast.mjs theme.css` and adjust until it passes; an accent that looks right can still fail 4.5:1 as link text.

## Adding a palette

A palette is one light block and one dark block. Copy an existing pair and change the values.

1. Copy one of the alternative palette pairs in `theme.css`, rename it, and change the values. Keep the `/* Name - description */` comment above it, because the docs take the palette's description from there. The dark block has to set every token the light block sets.
2. Run `node scripts/contrast.mjs theme.css` and adjust the values until it passes.
3. Add the palette to the `<select>` in `index.html`, and to the lists of values in [Getting started](getting-started.md#palette) and in the header comment of `theme.css`.
4. Regenerate the screenshots and tables, as described below.

## Own status colors

A palette can set its own `--tide-ok`, `--tide-warn` and `--tide-danger`, with their `-rgb` twins. Most palettes do not; they inherit the shared green, amber and red.

Reach for this when the shared status colors clash with your accent, or when they must stay distinct for color-blind readers. Beacon and Anemone do it for the second reason.

```css
[data-tide-palette="example"] {
  --tide-ok:                #0b3e12;
  --tide-ok-rgb:            11,62,18;
  --tide-warn:              #645c14;
  --tide-warn-rgb:          100,92,20;
  --tide-danger:            #8d1071;
  --tide-danger-rgb:        141,16,113;
  --tide-cvd-safe:          1;
}
```

- Success and danger buttons, badges and validation text follow these tokens.
- `--tide-cvd-safe: 1;` is optional. Add it to both blocks to make the checker fail when the accent and the three status colors are not at least 0.1 apart in every color blindness simulation.

## Regenerating screenshots and tables

After changing a color, a palette or the showcase page, regenerate the docs so they match the theme.

Check contrast first. Screenshots and tables generated from failing colors would have to be redone.

```sh
node scripts/contrast.mjs theme.css
scripts/screenshots.sh
node scripts/docs.mjs
```

- `scripts/screenshots.sh` needs Chrome or Chromium and network access. Pass palette names to render only those: `scripts/screenshots.sh harbor dune`.
- `node scripts/docs.mjs --check` changes nothing and exits non-zero if the docs are out of date.

## See also

- [Command reference](command-reference.md) - every flag of the three scripts
- [Palettes](palettes.md) - the full token list and the values each palette uses
- [Accessibility](accessibility.md#color-blindness) - how the 0.1 separation is measured
