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
- **`scripts/docs.mjs`** - rewrites the generated tables in this readme and in `WCAG.md`, and the color chips in `swatches/`.
- **`WCAG.md`** - the WCAG review of every palette.
- **`screenshots/`** - the images used in this readme.
- **`swatches/`** - one small SVG chip for each color in the palette tables below.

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
| `--tide-ok` | <img src="swatches/15764b.svg" width="16" height="16" alt=""> `#15764b` | <img src="swatches/3fb37f.svg" width="16" height="16" alt=""> `#3fb37f` |
| `--tide-warn` | <img src="swatches/885e11.svg" width="16" height="16" alt=""> `#885e11` | <img src="swatches/d6a54a.svg" width="16" height="16" alt=""> `#d6a54a` |
| `--tide-danger` | <img src="swatches/b83c37.svg" width="16" height="16" alt=""> `#b83c37` | <img src="swatches/e8756e.svg" width="16" height="16" alt=""> `#e8756e` |
<!-- /generated:status -->

<!-- generated:palettes -->
### Tide

Warm paper, coral by day, blue by night. Default, no attribute needed.

| Light | Dark |
|-------|------|
| ![Tide palette in light mode](screenshots/tide-light.png) | ![Tide palette in dark mode](screenshots/tide-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | <img src="swatches/f7f5f2.svg" width="16" height="16" alt=""> `#f7f5f2` | <img src="swatches/0f1114.svg" width="16" height="16" alt=""> `#0f1114` |
| `--tide-surface` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/16181d.svg" width="16" height="16" alt=""> `#16181d` |
| `--tide-surface2` | <img src="swatches/f0ede8.svg" width="16" height="16" alt=""> `#f0ede8` | <img src="swatches/1c1f25.svg" width="16" height="16" alt=""> `#1c1f25` |
| `--tide-list-hover` | <img src="swatches/faf8f5.svg" width="16" height="16" alt=""> `#faf8f5` | <img src="swatches/1c1f25.svg" width="16" height="16" alt=""> `#1c1f25` |
| `--tide-border` | <img src="swatches/e7e2da.svg" width="16" height="16" alt=""> `#e7e2da` | <img src="swatches/262a31.svg" width="16" height="16" alt=""> `#262a31` |
| `--tide-border2` | <img src="swatches/8f8b83.svg" width="16" height="16" alt=""> `#8f8b83` | <img src="swatches/63676e.svg" width="16" height="16" alt=""> `#63676e` |
| `--tide-ink` | <img src="swatches/1e1b17.svg" width="16" height="16" alt=""> `#1e1b17` | <img src="swatches/e9ebee.svg" width="16" height="16" alt=""> `#e9ebee` |
| `--tide-sub` | <img src="swatches/6b6459.svg" width="16" height="16" alt=""> `#6b6459` | <img src="swatches/9aa1ad.svg" width="16" height="16" alt=""> `#9aa1ad` |
| `--tide-faint` | <img src="swatches/766f65.svg" width="16" height="16" alt=""> `#766f65` | <img src="swatches/7c838e.svg" width="16" height="16" alt=""> `#7c838e` |
| `--tide-accent` | <img src="swatches/b64509.svg" width="16" height="16" alt=""> `#b64509` | <img src="swatches/6ca4f8.svg" width="16" height="16" alt=""> `#6ca4f8` |
| `--tide-accent-hover` | <img src="swatches/a03d08.svg" width="16" height="16" alt=""> `#a03d08` | <img src="swatches/8fbcff.svg" width="16" height="16" alt=""> `#8fbcff` |
| `--tide-accent-soft` | <img src="swatches/fdece3.svg" width="16" height="16" alt=""> `#fdece3` | <img src="swatches/16233a.svg" width="16" height="16" alt=""> `#16233a` |
| `--tide-accent-fg` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/0f1114.svg" width="16" height="16" alt=""> `#0f1114` |
| `--tide-masthead` | <img src="swatches/22303e.svg" width="16" height="16" alt=""> `#22303e` | <img src="swatches/1f2124.svg" width="16" height="16" alt=""> `#1f2124` |

### Harbor

Cool fog, deep teal. `data-tide-palette="harbor"`

| Light | Dark |
|-------|------|
| ![Harbor palette in light mode](screenshots/harbor-light.png) | ![Harbor palette in dark mode](screenshots/harbor-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | <img src="swatches/f3f6f8.svg" width="16" height="16" alt=""> `#f3f6f8` | <img src="swatches/0c1316.svg" width="16" height="16" alt=""> `#0c1316` |
| `--tide-surface` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/121b1f.svg" width="16" height="16" alt=""> `#121b1f` |
| `--tide-surface2` | <img src="swatches/e9eef2.svg" width="16" height="16" alt=""> `#e9eef2` | <img src="swatches/182329.svg" width="16" height="16" alt=""> `#182329` |
| `--tide-list-hover` | <img src="swatches/f9fbfc.svg" width="16" height="16" alt=""> `#f9fbfc` | <img src="swatches/182329.svg" width="16" height="16" alt=""> `#182329` |
| `--tide-border` | <img src="swatches/dce3e9.svg" width="16" height="16" alt=""> `#dce3e9` | <img src="swatches/233139.svg" width="16" height="16" alt=""> `#233139` |
| `--tide-border2` | <img src="swatches/878d93.svg" width="16" height="16" alt=""> `#878d93` | <img src="swatches/5b6971.svg" width="16" height="16" alt=""> `#5b6971` |
| `--tide-ink` | <img src="swatches/15202a.svg" width="16" height="16" alt=""> `#15202a` | <img src="swatches/e4edf0.svg" width="16" height="16" alt=""> `#e4edf0` |
| `--tide-sub` | <img src="swatches/566473.svg" width="16" height="16" alt=""> `#566473` | <img src="swatches/91a4ad.svg" width="16" height="16" alt=""> `#91a4ad` |
| `--tide-faint` | <img src="swatches/67707b.svg" width="16" height="16" alt=""> `#67707b` | <img src="swatches/77858d.svg" width="16" height="16" alt=""> `#77858d` |
| `--tide-accent` | <img src="swatches/0d6f7b.svg" width="16" height="16" alt=""> `#0d6f7b` | <img src="swatches/4cc3d1.svg" width="16" height="16" alt=""> `#4cc3d1` |
| `--tide-accent-hover` | <img src="swatches/0b626c.svg" width="16" height="16" alt=""> `#0b626c` | <img src="swatches/6dd0db.svg" width="16" height="16" alt=""> `#6dd0db` |
| `--tide-accent-soft` | <img src="swatches/e3eff0.svg" width="16" height="16" alt=""> `#e3eff0` | <img src="swatches/1a3238.svg" width="16" height="16" alt=""> `#1a3238` |
| `--tide-accent-fg` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/0f1114.svg" width="16" height="16" alt=""> `#0f1114` |
| `--tide-masthead` | <img src="swatches/0f2a36.svg" width="16" height="16" alt=""> `#0f2a36` | <img src="swatches/0a181e.svg" width="16" height="16" alt=""> `#0a181e` |

### Graphite

Neutral grey, violet. `data-tide-palette="graphite"`

| Light | Dark |
|-------|------|
| ![Graphite palette in light mode](screenshots/graphite-light.png) | ![Graphite palette in dark mode](screenshots/graphite-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | <img src="swatches/f5f5f6.svg" width="16" height="16" alt=""> `#f5f5f6` | <img src="swatches/0e0e10.svg" width="16" height="16" alt=""> `#0e0e10` |
| `--tide-surface` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/17171a.svg" width="16" height="16" alt=""> `#17171a` |
| `--tide-surface2` | <img src="swatches/ececee.svg" width="16" height="16" alt=""> `#ececee` | <img src="swatches/1e1e22.svg" width="16" height="16" alt=""> `#1e1e22` |
| `--tide-list-hover` | <img src="swatches/fafafa.svg" width="16" height="16" alt=""> `#fafafa` | <img src="swatches/1e1e22.svg" width="16" height="16" alt=""> `#1e1e22` |
| `--tide-border` | <img src="swatches/e1e1e4.svg" width="16" height="16" alt=""> `#e1e1e4` | <img src="swatches/2a2a2f.svg" width="16" height="16" alt=""> `#2a2a2f` |
| `--tide-border2` | <img src="swatches/8b8b8e.svg" width="16" height="16" alt=""> `#8b8b8e` | <img src="swatches/65656b.svg" width="16" height="16" alt=""> `#65656b` |
| `--tide-ink` | <img src="swatches/18181b.svg" width="16" height="16" alt=""> `#18181b` | <img src="swatches/ececef.svg" width="16" height="16" alt=""> `#ececef` |
| `--tide-sub` | <img src="swatches/5c5c66.svg" width="16" height="16" alt=""> `#5c5c66` | <img src="swatches/a0a0a9.svg" width="16" height="16" alt=""> `#a0a0a9` |
| `--tide-faint` | <img src="swatches/6f6f75.svg" width="16" height="16" alt=""> `#6f6f75` | <img src="swatches/818188.svg" width="16" height="16" alt=""> `#818188` |
| `--tide-accent` | <img src="swatches/5b46d1.svg" width="16" height="16" alt=""> `#5b46d1` | <img src="swatches/a596f7.svg" width="16" height="16" alt=""> `#a596f7` |
| `--tide-accent-hover` | <img src="swatches/4c39b8.svg" width="16" height="16" alt=""> `#4c39b8` | <img src="swatches/b7abf9.svg" width="16" height="16" alt=""> `#b7abf9` |
| `--tide-accent-soft` | <img src="swatches/ebe9f9.svg" width="16" height="16" alt=""> `#ebe9f9` | <img src="swatches/2b2939.svg" width="16" height="16" alt=""> `#2b2939` |
| `--tide-accent-fg` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/0f1114.svg" width="16" height="16" alt=""> `#0f1114` |
| `--tide-masthead` | <img src="swatches/1c1c21.svg" width="16" height="16" alt=""> `#1c1c21` | <img src="swatches/1b1b1f.svg" width="16" height="16" alt=""> `#1b1b1f` |

### Dune

Sand and amber. `data-tide-palette="dune"`

| Light | Dark |
|-------|------|
| ![Dune palette in light mode](screenshots/dune-light.png) | ![Dune palette in dark mode](screenshots/dune-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | <img src="swatches/faf6ef.svg" width="16" height="16" alt=""> `#faf6ef` | <img src="swatches/12100c.svg" width="16" height="16" alt=""> `#12100c` |
| `--tide-surface` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/1a1712.svg" width="16" height="16" alt=""> `#1a1712` |
| `--tide-surface2` | <img src="swatches/f2ebdf.svg" width="16" height="16" alt=""> `#f2ebdf` | <img src="swatches/221e17.svg" width="16" height="16" alt=""> `#221e17` |
| `--tide-list-hover` | <img src="swatches/fcfaf6.svg" width="16" height="16" alt=""> `#fcfaf6` | <img src="swatches/221e17.svg" width="16" height="16" alt=""> `#221e17` |
| `--tide-border` | <img src="swatches/e8dfcf.svg" width="16" height="16" alt=""> `#e8dfcf` | <img src="swatches/2f2a21.svg" width="16" height="16" alt=""> `#2f2a21` |
| `--tide-border2` | <img src="swatches/968d7e.svg" width="16" height="16" alt=""> `#968d7e` | <img src="swatches/6b665d.svg" width="16" height="16" alt=""> `#6b665d` |
| `--tide-ink` | <img src="swatches/221a10.svg" width="16" height="16" alt=""> `#221a10` | <img src="swatches/efe9df.svg" width="16" height="16" alt=""> `#efe9df` |
| `--tide-sub` | <img src="swatches/6e604c.svg" width="16" height="16" alt=""> `#6e604c` | <img src="swatches/aaa08f.svg" width="16" height="16" alt=""> `#aaa08f` |
| `--tide-faint` | <img src="swatches/7a6f5e.svg" width="16" height="16" alt=""> `#7a6f5e` | <img src="swatches/878073.svg" width="16" height="16" alt=""> `#878073` |
| `--tide-accent` | <img src="swatches/a64b06.svg" width="16" height="16" alt=""> `#a64b06` | <img src="swatches/f0a74a.svg" width="16" height="16" alt=""> `#f0a74a` |
| `--tide-accent-hover` | <img src="swatches/8c3f05.svg" width="16" height="16" alt=""> `#8c3f05` | <img src="swatches/f3b86b.svg" width="16" height="16" alt=""> `#f3b86b` |
| `--tide-accent-soft` | <img src="swatches/f4e9e1.svg" width="16" height="16" alt=""> `#f4e9e1` | <img src="swatches/382b1a.svg" width="16" height="16" alt=""> `#382b1a` |
| `--tide-accent-fg` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/0f1114.svg" width="16" height="16" alt=""> `#0f1114` |
| `--tide-masthead` | <img src="swatches/33261a.svg" width="16" height="16" alt=""> `#33261a` | <img src="swatches/211c15.svg" width="16" height="16" alt=""> `#211c15` |

### Kelp

Sea glass, olive green. `data-tide-palette="kelp"`

| Light | Dark |
|-------|------|
| ![Kelp palette in light mode](screenshots/kelp-light.png) | ![Kelp palette in dark mode](screenshots/kelp-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | <img src="swatches/f4f7f2.svg" width="16" height="16" alt=""> `#f4f7f2` | <img src="swatches/0c140f.svg" width="16" height="16" alt=""> `#0c140f` |
| `--tide-surface` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/121c15.svg" width="16" height="16" alt=""> `#121c15` |
| `--tide-surface2` | <img src="swatches/e9efe6.svg" width="16" height="16" alt=""> `#e9efe6` | <img src="swatches/18241b.svg" width="16" height="16" alt=""> `#18241b` |
| `--tide-list-hover` | <img src="swatches/f9fbf8.svg" width="16" height="16" alt=""> `#f9fbf8` | <img src="swatches/18241b.svg" width="16" height="16" alt=""> `#18241b` |
| `--tide-border` | <img src="swatches/dbe4d7.svg" width="16" height="16" alt=""> `#dbe4d7` | <img src="swatches/223227.svg" width="16" height="16" alt=""> `#223227` |
| `--tide-border2` | <img src="swatches/889085.svg" width="16" height="16" alt=""> `#889085` | <img src="swatches/5b6a5f.svg" width="16" height="16" alt=""> `#5b6a5f` |
| `--tide-ink` | <img src="swatches/172117.svg" width="16" height="16" alt=""> `#172117` | <img src="swatches/e4efe6.svg" width="16" height="16" alt=""> `#e4efe6` |
| `--tide-sub` | <img src="swatches/55655a.svg" width="16" height="16" alt=""> `#55655a` | <img src="swatches/93a898.svg" width="16" height="16" alt=""> `#93a898` |
| `--tide-faint` | <img src="swatches/68736a.svg" width="16" height="16" alt=""> `#68736a` | <img src="swatches/75877b.svg" width="16" height="16" alt=""> `#75877b` |
| `--tide-accent` | <img src="swatches/486f1c.svg" width="16" height="16" alt=""> `#486f1c` | <img src="swatches/a3d55c.svg" width="16" height="16" alt=""> `#a3d55c` |
| `--tide-accent-hover` | <img src="swatches/3f6219.svg" width="16" height="16" alt=""> `#3f6219` | <img src="swatches/b7e07c.svg" width="16" height="16" alt=""> `#b7e07c` |
| `--tide-accent-soft` | <img src="swatches/e8f1dc.svg" width="16" height="16" alt=""> `#e8f1dc` | <img src="swatches/22331a.svg" width="16" height="16" alt=""> `#22331a` |
| `--tide-accent-fg` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/0c140f.svg" width="16" height="16" alt=""> `#0c140f` |
| `--tide-masthead` | <img src="swatches/16291c.svg" width="16" height="16" alt=""> `#16291c` | <img src="swatches/0b1a11.svg" width="16" height="16" alt=""> `#0b1a11` |

### Urchin

Shell pink, magenta. `data-tide-palette="urchin"`

| Light | Dark |
|-------|------|
| ![Urchin palette in light mode](screenshots/urchin-light.png) | ![Urchin palette in dark mode](screenshots/urchin-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | <img src="swatches/f8f4f6.svg" width="16" height="16" alt=""> `#f8f4f6` | <img src="swatches/140e11.svg" width="16" height="16" alt=""> `#140e11` |
| `--tide-surface` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/1c1418.svg" width="16" height="16" alt=""> `#1c1418` |
| `--tide-surface2` | <img src="swatches/f0e9ed.svg" width="16" height="16" alt=""> `#f0e9ed` | <img src="swatches/251b20.svg" width="16" height="16" alt=""> `#251b20` |
| `--tide-list-hover` | <img src="swatches/fcf9fa.svg" width="16" height="16" alt=""> `#fcf9fa` | <img src="swatches/251b20.svg" width="16" height="16" alt=""> `#251b20` |
| `--tide-border` | <img src="swatches/e6dce1.svg" width="16" height="16" alt=""> `#e6dce1` | <img src="swatches/33262d.svg" width="16" height="16" alt=""> `#33262d` |
| `--tide-border2` | <img src="swatches/948a8f.svg" width="16" height="16" alt=""> `#948a8f` | <img src="swatches/6e6167.svg" width="16" height="16" alt=""> `#6e6167` |
| `--tide-ink` | <img src="swatches/22161c.svg" width="16" height="16" alt=""> `#22161c` | <img src="swatches/f0e6ea.svg" width="16" height="16" alt=""> `#f0e6ea` |
| `--tide-sub` | <img src="swatches/6a5861.svg" width="16" height="16" alt=""> `#6a5861` | <img src="swatches/ad9aa3.svg" width="16" height="16" alt=""> `#ad9aa3` |
| `--tide-faint` | <img src="swatches/786b72.svg" width="16" height="16" alt=""> `#786b72` | <img src="swatches/8a7d84.svg" width="16" height="16" alt=""> `#8a7d84` |
| `--tide-accent` | <img src="swatches/b02a6b.svg" width="16" height="16" alt=""> `#b02a6b` | <img src="swatches/f283b6.svg" width="16" height="16" alt=""> `#f283b6` |
| `--tide-accent-hover` | <img src="swatches/95225a.svg" width="16" height="16" alt=""> `#95225a` | <img src="swatches/f5a0c7.svg" width="16" height="16" alt=""> `#f5a0c7` |
| `--tide-accent-soft` | <img src="swatches/f8e6ee.svg" width="16" height="16" alt=""> `#f8e6ee` | <img src="swatches/3a1f2c.svg" width="16" height="16" alt=""> `#3a1f2c` |
| `--tide-accent-fg` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/140e11.svg" width="16" height="16" alt=""> `#140e11` |
| `--tide-masthead` | <img src="swatches/321a27.svg" width="16" height="16" alt=""> `#321a27` | <img src="swatches/21161b.svg" width="16" height="16" alt=""> `#21161b` |

### Abyss

Pale mist, deep indigo. `data-tide-palette="abyss"`

| Light | Dark |
|-------|------|
| ![Abyss palette in light mode](screenshots/abyss-light.png) | ![Abyss palette in dark mode](screenshots/abyss-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | <img src="swatches/f3f5fa.svg" width="16" height="16" alt=""> `#f3f5fa` | <img src="swatches/0a0d18.svg" width="16" height="16" alt=""> `#0a0d18` |
| `--tide-surface` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/101422.svg" width="16" height="16" alt=""> `#101422` |
| `--tide-surface2` | <img src="swatches/e8ecf5.svg" width="16" height="16" alt=""> `#e8ecf5` | <img src="swatches/161b2c.svg" width="16" height="16" alt=""> `#161b2c` |
| `--tide-list-hover` | <img src="swatches/f9fafd.svg" width="16" height="16" alt=""> `#f9fafd` | <img src="swatches/161b2c.svg" width="16" height="16" alt=""> `#161b2c` |
| `--tide-border` | <img src="swatches/dae0ee.svg" width="16" height="16" alt=""> `#dae0ee` | <img src="swatches/222941.svg" width="16" height="16" alt=""> `#222941` |
| `--tide-border2` | <img src="swatches/878c9a.svg" width="16" height="16" alt=""> `#878c9a` | <img src="swatches/5b637b.svg" width="16" height="16" alt=""> `#5b637b` |
| `--tide-ink` | <img src="swatches/131a2b.svg" width="16" height="16" alt=""> `#131a2b` | <img src="swatches/e6e9f5.svg" width="16" height="16" alt=""> `#e6e9f5` |
| `--tide-sub` | <img src="swatches/525d78.svg" width="16" height="16" alt=""> `#525d78` | <img src="swatches/969fb9.svg" width="16" height="16" alt=""> `#969fb9` |
| `--tide-faint` | <img src="swatches/687083.svg" width="16" height="16" alt=""> `#687083` | <img src="swatches/798096.svg" width="16" height="16" alt=""> `#798096` |
| `--tide-accent` | <img src="swatches/2f4fc4.svg" width="16" height="16" alt=""> `#2f4fc4` | <img src="swatches/7f9cff.svg" width="16" height="16" alt=""> `#7f9cff` |
| `--tide-accent-hover` | <img src="swatches/2741a6.svg" width="16" height="16" alt=""> `#2741a6` | <img src="swatches/9bb2ff.svg" width="16" height="16" alt=""> `#9bb2ff` |
| `--tide-accent-soft` | <img src="swatches/e5eafa.svg" width="16" height="16" alt=""> `#e5eafa` | <img src="swatches/1a2447.svg" width="16" height="16" alt=""> `#1a2447` |
| `--tide-accent-fg` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/0a0d18.svg" width="16" height="16" alt=""> `#0a0d18` |
| `--tide-masthead` | <img src="swatches/121a3a.svg" width="16" height="16" alt=""> `#121a3a` | <img src="swatches/0d1124.svg" width="16" height="16" alt=""> `#0d1124` |

### Beacon

Clear sky, signal blue, with status colors that stay apart for color-blind readers. `data-tide-palette="beacon"`

| Light | Dark |
|-------|------|
| ![Beacon palette in light mode](screenshots/beacon-light.png) | ![Beacon palette in dark mode](screenshots/beacon-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | <img src="swatches/f4f6f9.svg" width="16" height="16" alt=""> `#f4f6f9` | <img src="swatches/0c1016.svg" width="16" height="16" alt=""> `#0c1016` |
| `--tide-surface` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/12171f.svg" width="16" height="16" alt=""> `#12171f` |
| `--tide-surface2` | <img src="swatches/e9edf3.svg" width="16" height="16" alt=""> `#e9edf3` | <img src="swatches/181e28.svg" width="16" height="16" alt=""> `#181e28` |
| `--tide-list-hover` | <img src="swatches/f9fafc.svg" width="16" height="16" alt=""> `#f9fafc` | <img src="swatches/181e28.svg" width="16" height="16" alt=""> `#181e28` |
| `--tide-border` | <img src="swatches/dbe1ea.svg" width="16" height="16" alt=""> `#dbe1ea` | <img src="swatches/232b38.svg" width="16" height="16" alt=""> `#232b38` |
| `--tide-border2` | <img src="swatches/888d96.svg" width="16" height="16" alt=""> `#888d96` | <img src="swatches/5e6673.svg" width="16" height="16" alt=""> `#5e6673` |
| `--tide-ink` | <img src="swatches/141b26.svg" width="16" height="16" alt=""> `#141b26` | <img src="swatches/e6eaf0.svg" width="16" height="16" alt=""> `#e6eaf0` |
| `--tide-sub` | <img src="swatches/545f70.svg" width="16" height="16" alt=""> `#545f70` | <img src="swatches/97a2b3.svg" width="16" height="16" alt=""> `#97a2b3` |
| `--tide-faint` | <img src="swatches/68707c.svg" width="16" height="16" alt=""> `#68707c` | <img src="swatches/798290.svg" width="16" height="16" alt=""> `#798290` |
| `--tide-accent` | <img src="swatches/235fe2.svg" width="16" height="16" alt=""> `#235fe2` | <img src="swatches/8ca7f7.svg" width="16" height="16" alt=""> `#8ca7f7` |
| `--tide-accent-hover` | <img src="swatches/1e52c2.svg" width="16" height="16" alt=""> `#1e52c2` | <img src="swatches/a1b7f8.svg" width="16" height="16" alt=""> `#a1b7f8` |
| `--tide-accent-soft` | <img src="swatches/e9effc.svg" width="16" height="16" alt=""> `#e9effc` | <img src="swatches/272f44.svg" width="16" height="16" alt=""> `#272f44` |
| `--tide-accent-fg` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/0c1016.svg" width="16" height="16" alt=""> `#0c1016` |
| `--tide-masthead` | <img src="swatches/14233b.svg" width="16" height="16" alt=""> `#14233b` | <img src="swatches/0e141d.svg" width="16" height="16" alt=""> `#0e141d` |
| `--tide-ok` | <img src="swatches/0b3e12.svg" width="16" height="16" alt=""> `#0b3e12` | <img src="swatches/69f4f0.svg" width="16" height="16" alt=""> `#69f4f0` |
| `--tide-warn` | <img src="swatches/645c14.svg" width="16" height="16" alt=""> `#645c14` | <img src="swatches/e1c74f.svg" width="16" height="16" alt=""> `#e1c74f` |
| `--tide-danger` | <img src="swatches/8d1071.svg" width="16" height="16" alt=""> `#8d1071` | <img src="swatches/d87876.svg" width="16" height="16" alt=""> `#d87876` |

### Anemone

Pale lilac, violet, with status colors that stay apart for color-blind readers. `data-tide-palette="anemone"`

| Light | Dark |
|-------|------|
| ![Anemone palette in light mode](screenshots/anemone-light.png) | ![Anemone palette in dark mode](screenshots/anemone-dark.png) |

| Token | Light | Dark |
|-------|-------|------|
| `--tide-bg` | <img src="swatches/f7f5fa.svg" width="16" height="16" alt=""> `#f7f5fa` | <img src="swatches/100d16.svg" width="16" height="16" alt=""> `#100d16` |
| `--tide-surface` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/17131f.svg" width="16" height="16" alt=""> `#17131f` |
| `--tide-surface2` | <img src="swatches/eeeaf4.svg" width="16" height="16" alt=""> `#eeeaf4` | <img src="swatches/1e1928.svg" width="16" height="16" alt=""> `#1e1928` |
| `--tide-list-hover` | <img src="swatches/fbfafd.svg" width="16" height="16" alt=""> `#fbfafd` | <img src="swatches/1e1928.svg" width="16" height="16" alt=""> `#1e1928` |
| `--tide-border` | <img src="swatches/e2dcec.svg" width="16" height="16" alt=""> `#e2dcec` | <img src="swatches/2b2438.svg" width="16" height="16" alt=""> `#2b2438` |
| `--tide-border2` | <img src="swatches/908a99.svg" width="16" height="16" alt=""> `#908a99` | <img src="swatches/686178.svg" width="16" height="16" alt=""> `#686178` |
| `--tide-ink` | <img src="swatches/1c1626.svg" width="16" height="16" alt=""> `#1c1626` | <img src="swatches/ece8f2.svg" width="16" height="16" alt=""> `#ece8f2` |
| `--tide-sub` | <img src="swatches/5f566e.svg" width="16" height="16" alt=""> `#5f566e` | <img src="swatches/a59db3.svg" width="16" height="16" alt=""> `#a59db3` |
| `--tide-faint` | <img src="swatches/746d80.svg" width="16" height="16" alt=""> `#746d80` | <img src="swatches/837c8e.svg" width="16" height="16" alt=""> `#837c8e` |
| `--tide-accent` | <img src="swatches/692fc1.svg" width="16" height="16" alt=""> `#692fc1` | <img src="swatches/a782e0.svg" width="16" height="16" alt=""> `#a782e0` |
| `--tide-accent-hover` | <img src="swatches/5a28a6.svg" width="16" height="16" alt=""> `#5a28a6` | <img src="swatches/b799e6.svg" width="16" height="16" alt=""> `#b799e6` |
| `--tide-accent-soft` | <img src="swatches/f0eaf9.svg" width="16" height="16" alt=""> `#f0eaf9` | <img src="swatches/2f2640.svg" width="16" height="16" alt=""> `#2f2640` |
| `--tide-accent-fg` | <img src="swatches/ffffff.svg" width="16" height="16" alt=""> `#ffffff` | <img src="swatches/100d16.svg" width="16" height="16" alt=""> `#100d16` |
| `--tide-masthead` | <img src="swatches/261a3d.svg" width="16" height="16" alt=""> `#261a3d` | <img src="swatches/150f20.svg" width="16" height="16" alt=""> `#150f20` |
| `--tide-ok` | <img src="swatches/0b267d.svg" width="16" height="16" alt=""> `#0b267d` | <img src="swatches/94d0f4.svg" width="16" height="16" alt=""> `#94d0f4` |
| `--tide-warn` | <img src="swatches/663305.svg" width="16" height="16" alt=""> `#663305` | <img src="swatches/ecdf68.svg" width="16" height="16" alt=""> `#ecdf68` |
| `--tide-danger` | <img src="swatches/b72d6b.svg" width="16" height="16" alt=""> `#b72d6b` | <img src="swatches/ec8e78.svg" width="16" height="16" alt=""> `#ec8e78` |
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
node scripts/docs.mjs                 # rewrite the generated tables in README.md and WCAG.md, and swatches/
```

- `scripts/screenshots.sh` needs Chrome or Chromium and network access (the page loads Bootstrap and the fonts from their CDNs). It reads the palette list from `theme.css`. Pass palette names to render only those (`scripts/screenshots.sh harbor dune`), and set `CHROME` to use a specific browser binary. Each image is the top 1280x1000 of `index.html?palette=<name>&mode=<light|dark>`.
- `scripts/docs.mjs` rewrites only the regions between `<!-- generated:... -->` markers: the palette sections here, and the result tables and counts in `WCAG.md`. It also writes one SVG chip to `swatches/` for each color in the palette tables and removes chips that are no longer used. `node scripts/docs.mjs --check` changes nothing and exits non-zero if either file or `swatches/` is out of date.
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
