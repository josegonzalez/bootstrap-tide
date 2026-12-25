# Tide theme for Bootstrap 5.3

A drop-in theme layer that restyles stock Bootstrap 5.3: IBM Plex type, soft corners, grain-finish primary buttons, glow hover, accent focus ring, filled masthead, and the top-centered "swell" background wash. It ships nine palettes, each with a light and a dark mode, two of them built for color-blind readers, and every palette passes the WCAG 2.2 AA checks in [WCAG.md](WCAG.md).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshots/tide-dark.png">
  <img src="screenshots/tide-light.png" alt="The Tide theme showcase page, shown in light or dark mode to match your system setting">
</picture>

The image above follows your system color scheme. Both modes of every palette are shown side by side under [Palettes](#palettes).

## Files

- **`theme.css`** - the theme. Overrides Bootstrap's CSS variables and a handful of component selectors. This is the only file you copy into other projects.
- **`index.html`** - a showcase/reference page (not required at runtime). Open it to see every themed component, with a palette picker and a light/dark toggle. It also accepts `?palette=<name>&mode=<light|dark>` in the URL.
- **`scripts/contrast.mjs`** - the contrast checker behind the WCAG review. No dependencies.
- **`scripts/screenshots.sh`** - re-renders the screenshots with headless Chrome.
- **`scripts/docs.mjs`** - rewrites the generated tables in this readme and in `WCAG.md`.
- **`WCAG.md`** - the WCAG review of every palette.
- **`screenshots/`** - the images used in this readme.

## Using it in another project

1. **Copy `theme.css`** into your project (e.g. `assets/css/theme.css`).

2. **Load Bootstrap 5.3 first, then `theme.css` after it** - order matters; the theme overrides Bootstrap, so it must come second:

   ```html
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
   <link rel="stylesheet" href="theme.css">
   ```

   The IBM Plex Sans/Mono webfonts are pulled in by an `@import` at the top of `theme.css`, so no extra font tags are needed. (If your build inlines/bundles CSS, keep that `@import` at the very top, or move the fonts to a `<link>` in `<head>`.)

3. **Set the color mode** on the `<html>` element with Bootstrap's native attribute:

   ```html
   <html data-bs-theme="light">   <!-- or data-bs-theme="dark" -->
   ```

   Toggle it at runtime just like Bootstrap docs:

   ```js
   document.documentElement.setAttribute('data-bs-theme',
     document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
   ```

4. **Optionally pick a palette** with `data-tide-palette` on the same element. Leave it off for Tide:

   ```html
   <html data-bs-theme="dark" data-tide-palette="harbor">
   ```

   The values are `harbor`, `graphite`, `dune`, `kelp`, `urchin`, `abyss`, `beacon` and `anemone`. Switch at runtime by setting or removing the attribute:

   ```js
   document.documentElement.setAttribute('data-tide-palette', 'kelp');
   document.documentElement.removeAttribute('data-tide-palette'); // back to Tide
   ```

5. **Write normal Bootstrap markup.** Everything is standard Bootstrap - no custom component library. The theme styles stock classes (`.btn`, `.card`, `.nav-*`, `.form-control`, `.badge`, `.modal`, `.toast`, …). A few conventions unlock the theme-specific looks:

   | Want | Use |
   |------|-----|
   | Filled masthead nav | `<nav class="navbar masthead">` |
   | Primary/brand button (grain + glow) | `<button class="btn btn-primary">` |
   | Busy button (shimmer) | set `aria-busy="true"` on a `.btn` (or add `.is-busy`) and ignore activation while busy |
   | Segmented control | `.btn-group.segmented` with `.btn-check` + `.btn` labels |
   | Card grid | `<div class="tide-grid">` of `.card` (add `.tide-hover` for hover) |
   | Status pill tints | `.badge.tint-ok` / `.tint-warn` / `.tint-danger` / `.tint-neutral` |
   | Resource tabs | native `.nav.nav-underline` + `data-bs-toggle="tab"` |
   | Settings sidebar (inset accent bar) | `.nav.flex-column.nav-pills.settings-nav` + `data-bs-toggle="pill"` |
   | Terminal/log pane | `<div class="log-pane">` (stays dark in both modes) |
   | Login message banner | `<div class="login-banner">` |
   | Background swell | applied to `<body>` automatically |

   > **Scoping note:** the settings-sidebar look is scoped to `.settings-nav`, so plain horizontal `.nav-pills` keep Bootstrap's default filled-accent active state.

## Palettes

Each palette sets the same `--tide-*` tokens for light and for dark. The status colors are shared by all of them except Beacon and Anemone, which set their own (listed in their tables) so that success, warning, danger and the accent stay apart for color-blind readers:

<!-- generated:status -->
| Token | Light | Dark |
|-------|-------|------|
| `--tide-ok` | `#15764b` | `#3fb37f` |
| `--tide-warn` | `#885e11` | `#d6a54a` |
| `--tide-danger` | `#b83c37` | `#e8756e` |
<!-- /generated:status -->

<!-- generated:palettes -->
### Tide

Warm paper, coral by day, blue by night. Default, no attribute needed.

| Light | Dark |
|-------|------|
| ![Tide palette in light mode](screenshots/tide-light.png) | ![Tide palette in dark mode](screenshots/tide-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | `#f7f5f2` | `#0f1114` |
| `--tide-surface` | `#ffffff` | `#16181d` |
| `--tide-surface2` | `#f0ede8` | `#1c1f25` |
| `--tide-list-hover` | `#faf8f5` | `#1c1f25` |
| `--tide-border` | `#e7e2da` | `#262a31` |
| `--tide-border2` | `#8f8b83` | `#63676e` |
| `--tide-ink` | `#1e1b17` | `#e9ebee` |
| `--tide-sub` | `#6b6459` | `#9aa1ad` |
| `--tide-faint` | `#766f65` | `#7c838e` |
| `--tide-accent` | `#b64509` | `#6ca4f8` |
| `--tide-accent-hover` | `#a03d08` | `#8fbcff` |
| `--tide-accent-soft` | `#fdece3` | `#16233a` |
| `--tide-accent-fg` | `#ffffff` | `#0f1114` |
| `--tide-masthead` | `#22303e` | `#1f2124` |

### Harbor

Cool fog, deep teal. `data-tide-palette="harbor"`

| Light | Dark |
|-------|------|
| ![Harbor palette in light mode](screenshots/harbor-light.png) | ![Harbor palette in dark mode](screenshots/harbor-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | `#f3f6f8` | `#0c1316` |
| `--tide-surface` | `#ffffff` | `#121b1f` |
| `--tide-surface2` | `#e9eef2` | `#182329` |
| `--tide-list-hover` | `#f9fbfc` | `#182329` |
| `--tide-border` | `#dce3e9` | `#233139` |
| `--tide-border2` | `#878d93` | `#5b6971` |
| `--tide-ink` | `#15202a` | `#e4edf0` |
| `--tide-sub` | `#566473` | `#91a4ad` |
| `--tide-faint` | `#67707b` | `#77858d` |
| `--tide-accent` | `#0d6f7b` | `#4cc3d1` |
| `--tide-accent-hover` | `#0b626c` | `#6dd0db` |
| `--tide-accent-soft` | `#e3eff0` | `#1a3238` |
| `--tide-accent-fg` | `#ffffff` | `#0f1114` |
| `--tide-masthead` | `#0f2a36` | `#0a181e` |

### Graphite

Neutral grey, violet. `data-tide-palette="graphite"`

| Light | Dark |
|-------|------|
| ![Graphite palette in light mode](screenshots/graphite-light.png) | ![Graphite palette in dark mode](screenshots/graphite-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | `#f5f5f6` | `#0e0e10` |
| `--tide-surface` | `#ffffff` | `#17171a` |
| `--tide-surface2` | `#ececee` | `#1e1e22` |
| `--tide-list-hover` | `#fafafa` | `#1e1e22` |
| `--tide-border` | `#e1e1e4` | `#2a2a2f` |
| `--tide-border2` | `#8b8b8e` | `#65656b` |
| `--tide-ink` | `#18181b` | `#ececef` |
| `--tide-sub` | `#5c5c66` | `#a0a0a9` |
| `--tide-faint` | `#6f6f75` | `#818188` |
| `--tide-accent` | `#5b46d1` | `#a596f7` |
| `--tide-accent-hover` | `#4c39b8` | `#b7abf9` |
| `--tide-accent-soft` | `#ebe9f9` | `#2b2939` |
| `--tide-accent-fg` | `#ffffff` | `#0f1114` |
| `--tide-masthead` | `#1c1c21` | `#1b1b1f` |

### Dune

Sand and amber. `data-tide-palette="dune"`

| Light | Dark |
|-------|------|
| ![Dune palette in light mode](screenshots/dune-light.png) | ![Dune palette in dark mode](screenshots/dune-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | `#faf6ef` | `#12100c` |
| `--tide-surface` | `#ffffff` | `#1a1712` |
| `--tide-surface2` | `#f2ebdf` | `#221e17` |
| `--tide-list-hover` | `#fcfaf6` | `#221e17` |
| `--tide-border` | `#e8dfcf` | `#2f2a21` |
| `--tide-border2` | `#968d7e` | `#6b665d` |
| `--tide-ink` | `#221a10` | `#efe9df` |
| `--tide-sub` | `#6e604c` | `#aaa08f` |
| `--tide-faint` | `#7a6f5e` | `#878073` |
| `--tide-accent` | `#a64b06` | `#f0a74a` |
| `--tide-accent-hover` | `#8c3f05` | `#f3b86b` |
| `--tide-accent-soft` | `#f4e9e1` | `#382b1a` |
| `--tide-accent-fg` | `#ffffff` | `#0f1114` |
| `--tide-masthead` | `#33261a` | `#211c15` |

### Kelp

Sea glass, olive green. `data-tide-palette="kelp"`

| Light | Dark |
|-------|------|
| ![Kelp palette in light mode](screenshots/kelp-light.png) | ![Kelp palette in dark mode](screenshots/kelp-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | `#f4f7f2` | `#0c140f` |
| `--tide-surface` | `#ffffff` | `#121c15` |
| `--tide-surface2` | `#e9efe6` | `#18241b` |
| `--tide-list-hover` | `#f9fbf8` | `#18241b` |
| `--tide-border` | `#dbe4d7` | `#223227` |
| `--tide-border2` | `#889085` | `#5b6a5f` |
| `--tide-ink` | `#172117` | `#e4efe6` |
| `--tide-sub` | `#55655a` | `#93a898` |
| `--tide-faint` | `#68736a` | `#75877b` |
| `--tide-accent` | `#486f1c` | `#a3d55c` |
| `--tide-accent-hover` | `#3f6219` | `#b7e07c` |
| `--tide-accent-soft` | `#e8f1dc` | `#22331a` |
| `--tide-accent-fg` | `#ffffff` | `#0c140f` |
| `--tide-masthead` | `#16291c` | `#0b1a11` |

### Urchin

Shell pink, magenta. `data-tide-palette="urchin"`

| Light | Dark |
|-------|------|
| ![Urchin palette in light mode](screenshots/urchin-light.png) | ![Urchin palette in dark mode](screenshots/urchin-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | `#f8f4f6` | `#140e11` |
| `--tide-surface` | `#ffffff` | `#1c1418` |
| `--tide-surface2` | `#f0e9ed` | `#251b20` |
| `--tide-list-hover` | `#fcf9fa` | `#251b20` |
| `--tide-border` | `#e6dce1` | `#33262d` |
| `--tide-border2` | `#948a8f` | `#6e6167` |
| `--tide-ink` | `#22161c` | `#f0e6ea` |
| `--tide-sub` | `#6a5861` | `#ad9aa3` |
| `--tide-faint` | `#786b72` | `#8a7d84` |
| `--tide-accent` | `#b02a6b` | `#f283b6` |
| `--tide-accent-hover` | `#95225a` | `#f5a0c7` |
| `--tide-accent-soft` | `#f8e6ee` | `#3a1f2c` |
| `--tide-accent-fg` | `#ffffff` | `#140e11` |
| `--tide-masthead` | `#321a27` | `#21161b` |

### Abyss

Pale mist, deep indigo. `data-tide-palette="abyss"`

| Light | Dark |
|-------|------|
| ![Abyss palette in light mode](screenshots/abyss-light.png) | ![Abyss palette in dark mode](screenshots/abyss-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | `#f3f5fa` | `#0a0d18` |
| `--tide-surface` | `#ffffff` | `#101422` |
| `--tide-surface2` | `#e8ecf5` | `#161b2c` |
| `--tide-list-hover` | `#f9fafd` | `#161b2c` |
| `--tide-border` | `#dae0ee` | `#222941` |
| `--tide-border2` | `#878c9a` | `#5b637b` |
| `--tide-ink` | `#131a2b` | `#e6e9f5` |
| `--tide-sub` | `#525d78` | `#969fb9` |
| `--tide-faint` | `#687083` | `#798096` |
| `--tide-accent` | `#2f4fc4` | `#7f9cff` |
| `--tide-accent-hover` | `#2741a6` | `#9bb2ff` |
| `--tide-accent-soft` | `#e5eafa` | `#1a2447` |
| `--tide-accent-fg` | `#ffffff` | `#0a0d18` |
| `--tide-masthead` | `#121a3a` | `#0d1124` |

### Beacon

Clear sky, signal blue, with status colors that stay apart for color-blind readers. `data-tide-palette="beacon"`

| Light | Dark |
|-------|------|
| ![Beacon palette in light mode](screenshots/beacon-light.png) | ![Beacon palette in dark mode](screenshots/beacon-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | `#f4f6f9` | `#0c1016` |
| `--tide-surface` | `#ffffff` | `#12171f` |
| `--tide-surface2` | `#e9edf3` | `#181e28` |
| `--tide-list-hover` | `#f9fafc` | `#181e28` |
| `--tide-border` | `#dbe1ea` | `#232b38` |
| `--tide-border2` | `#888d96` | `#5e6673` |
| `--tide-ink` | `#141b26` | `#e6eaf0` |
| `--tide-sub` | `#545f70` | `#97a2b3` |
| `--tide-faint` | `#68707c` | `#798290` |
| `--tide-accent` | `#235fe2` | `#8ca7f7` |
| `--tide-accent-hover` | `#1e52c2` | `#a1b7f8` |
| `--tide-accent-soft` | `#e9effc` | `#272f44` |
| `--tide-accent-fg` | `#ffffff` | `#0c1016` |
| `--tide-masthead` | `#14233b` | `#0e141d` |
| `--tide-ok` | `#0b3e12` | `#69f4f0` |
| `--tide-warn` | `#645c14` | `#e1c74f` |
| `--tide-danger` | `#8d1071` | `#d87876` |

### Anemone

Pale lilac, violet, with status colors that stay apart for color-blind readers. `data-tide-palette="anemone"`

| Light | Dark |
|-------|------|
| ![Anemone palette in light mode](screenshots/anemone-light.png) | ![Anemone palette in dark mode](screenshots/anemone-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | `#f7f5fa` | `#100d16` |
| `--tide-surface` | `#ffffff` | `#17131f` |
| `--tide-surface2` | `#eeeaf4` | `#1e1928` |
| `--tide-list-hover` | `#fbfafd` | `#1e1928` |
| `--tide-border` | `#e2dcec` | `#2b2438` |
| `--tide-border2` | `#908a99` | `#686178` |
| `--tide-ink` | `#1c1626` | `#ece8f2` |
| `--tide-sub` | `#5f566e` | `#a59db3` |
| `--tide-faint` | `#746d80` | `#837c8e` |
| `--tide-accent` | `#692fc1` | `#a782e0` |
| `--tide-accent-hover` | `#5a28a6` | `#b799e6` |
| `--tide-accent-soft` | `#f0eaf9` | `#2f2640` |
| `--tide-accent-fg` | `#ffffff` | `#100d16` |
| `--tide-masthead` | `#261a3d` | `#150f20` |
| `--tide-ok` | `#0b267d` | `#94d0f4` |
| `--tide-warn` | `#663305` | `#ecdf68` |
| `--tide-danger` | `#b72d6b` | `#ec8e78` |
<!-- /generated:palettes -->

## Customizing the palette

All colors are CSS custom properties defined at the top of `theme.css` (prefixed `--tide-*`), which are then mapped onto Bootstrap's `--bs-*` variables. Tide sits under `:root`/`[data-bs-theme="light"]` and `[data-bs-theme="dark"]`; each alternative palette sits under `[data-tide-palette="<name>"]` and `[data-tide-palette="<name>"][data-bs-theme="dark"]`.

To retheme, change the `--tide-accent` / `--tide-accent-rgb` / `--tide-accent-hover` / `--tide-accent-hover-rgb` / `--tide-accent-soft` / `--tide-accent-fg` values in both the light and dark blocks - everything else (buttons, focus ring, links, active states, swell) derives from them. `--tide-accent-fg` is the text color drawn on an accent fill.

To add a palette:

1. Copy one of the alternative palette pairs in `theme.css`, rename it, and change the values. Keep the `/* Name - description */` comment above it; the readme takes the description from there. The dark block has to set every token the light block sets.
2. Run `node scripts/contrast.mjs theme.css` and adjust the values until it passes.
3. Add the palette to the `<select>` in `index.html` and to the list of values in this readme and in the header of `theme.css`.
4. Regenerate the screenshots and tables (below).

A palette can also set its own `--tide-ok`, `--tide-warn` and `--tide-danger` (with their `-rgb` twins), as Beacon and Anemone do. Success and danger buttons, badges and validation text follow those tokens. Add `--tide-cvd-safe: 1;` to both blocks to make the checker fail when the accent and the status colors are not at least 0.1 apart in every color blindness simulation.

## Accessibility

The theme is reviewed against WCAG 2.2 AA in [WCAG.md](WCAG.md). In short:

- **Contrast** - every palette is checked in both modes: 4.5:1 for text and 3:1 for control edges and marks.
- **Focus** - a visible ring on every control, white on the masthead, drawn as an outline in forced-colors mode, and kept clear of a sticky masthead.
- **Layout** - the showcase page reflows at 320px, survives the WCAG text spacing overrides, and its targets meet the 24px minimum or its spacing exception.
- **Motion** - the shimmer, pulse and press effects stop under `prefers-reduced-motion`, and nothing loops for more than five seconds outside a loading state.
- **Color alone** - in seven of the palettes the green, amber and red status colors are hard to tell apart with a color vision deficiency, so always pair them with a word or an icon, as `index.html` does. Beacon and Anemone use status colors that stay distinct; choose one of them when that matters.

Rerun the contrast check after changing any color:

```sh
node scripts/contrast.mjs theme.css
```

It exits non-zero when a pair fails. `--markdown` prints the full tables, `--swatches` prints the palette tables used above, and `--cvd` prints the color vision report.

## Regenerating screenshots and tables

After changing a color, a palette or the showcase page:

```sh
node scripts/contrast.mjs theme.css   # check contrast first
scripts/screenshots.sh                # re-render screenshots/<palette>-<mode>.png
node scripts/docs.mjs                 # rewrite the generated tables in README.md and WCAG.md
```

- `scripts/screenshots.sh` needs Chrome or Chromium and network access (the page loads Bootstrap and the fonts from their CDNs). It reads the palette list from `theme.css`. Pass palette names to render only those (`scripts/screenshots.sh harbor dune`), and set `CHROME` to use a specific browser binary. Each image is the top 1280x1000 of `index.html?palette=<name>&mode=<light|dark>`.
- `scripts/docs.mjs` rewrites only the regions between `<!-- generated:... -->` markers: the palette sections here, and the result tables and counts in `WCAG.md`. `node scripts/docs.mjs --check` changes nothing and exits non-zero if either file is out of date.
- The findings and the before and after tables in `WCAG.md` are a written record of the review and are not regenerated.

## Bootstrap JS

Interactive components (tabs, pills, dropdown, modal, toast, tooltip, popover, offcanvas, accordion) need Bootstrap's bundle, exactly as in vanilla Bootstrap:

```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
```

Tooltips/popovers still require the usual opt-in init (see the bottom of `index.html`).

## Version

Built against **Bootstrap 5.3.3**. Should work on any 5.3.x. Not compatible with Bootstrap 4 (different variable system).

## Prompt for Cursor / Claude Code

Paste this into Cursor or Claude Code (with `theme.css` in the repo) when you want an agent to build UI with the theme:

---

This project uses the **Tide theme for Bootstrap 5.3** - a theme layer in `theme.css` that restyles stock Bootstrap. Read `theme.css` and the README in that folder before writing UI.

Rules:
- Use **plain Bootstrap 5.3 markup and components only** - no other component library, no bespoke CSS unless I ask. The theme styles stock classes; don't fight it.
- Ensure Bootstrap's CSS loads first and `theme.css` loads **after** it. Interactive components need the Bootstrap JS bundle.
- Color mode is Bootstrap-native: `data-bs-theme="light"` or `"dark"` on `<html>`. Support both; don't hardcode colors - rely on the theme tokens.
- The palette is `data-tide-palette` on `<html>` (absent for Tide). Don't hardcode it in components.
- Do **not** invent hex colors. All color comes from the `--tide-*` custom properties (mapped onto `--bs-*`) in `theme.css`. If a color has to change, change the tokens in both the light and dark blocks and run `node scripts/contrast.mjs theme.css`.
- Text on an accent fill uses `var(--tide-accent-fg)`, never a hardcoded white.
- Use these theme conventions where they apply:
  - Filled top bar: `<nav class="navbar masthead">`
  - Primary CTA (grain + glow): `.btn.btn-primary`; busy state: set `aria-busy="true"` and ignore activation while busy
  - Segmented control: `.btn-group.segmented` with `.btn-check` + `.btn` labels
  - Card grid: `.tide-grid` of `.card` (add `.tide-hover` for row/tile hover)
  - Status pills: `.badge.tint-ok` / `.tint-warn` / `.tint-danger` / `.tint-neutral`
  - Resource tabs: native `.nav.nav-underline` + `data-bs-toggle="tab"`
  - Settings sidebar (inset accent bar): `.nav.flex-column.nav-pills.settings-nav` + `data-bs-toggle="pill"` driving a `.tab-content`; danger item = `.nav-link.text-danger`
  - Terminal/log output: `.log-pane`; login status message: `.login-banner`
- Follow the markup in `index.html`: every input has a label tied to it, icon-only buttons have an `aria-label`, card titles are headings, and status is never shown by color alone.
- Keep spacing compact and typography in IBM Plex (already set by the theme); use the monospace font (`.font-monospace`) for identifiers, hosts, URLs, keys, and secrets.

When you add UI, match the look already established by `index.html` in the theme folder.

---
