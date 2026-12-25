# WCAG review

A review of `theme.css` and the showcase page `index.html` against WCAG 2.2 level AA: the nine palettes in light and dark mode, plus focus, target size, reflow, text spacing, motion, forced colors, color vision and the showcase markup.

- **Reviewed:** 2026-12-25
- **Against:** Bootstrap 5.3.3, Chrome 159.0.8154.113 on macOS
- **Tools:** `scripts/contrast.mjs` for contrast and color vision, Chrome DevTools emulation and in-page measurement for everything rendered

## Result

| Criterion | Level | How it was checked | Result |
|-----------|-------|--------------------|--------|
| 1.3.1 Info and relationships | A | Read through `index.html` | Fixed in the showcase page |
| 1.3.5 Identify input purpose | AA | Read through `index.html` | Fixed in the showcase page |
| 1.4.1 Use of color | A | Inventory of every use of color, and color blindness simulation | Pass; two palettes added for color-blind readers |
| 1.4.3 Contrast (minimum) | AA | Checker, all palettes and modes | Pass after fixes |
| 1.4.4 Resize text | AA | Font sizes in the theme, and the 320px measurement | Pass after fixes |
| 1.4.10 Reflow | AA | Measured at 320 CSS px | Pass after fixes |
| 1.4.11 Non-text contrast | AA | Checker, all palettes and modes | Pass after fixes |
| 1.4.12 Text spacing | AA | Spacing overrides injected at 1280px and 320px | Pass after a fix |
| 2.1.1 Keyboard | A | Read through `index.html` and the busy state | Fixed; not walked through by hand |
| 2.2.2 Pause, stop, hide | A | Every animation in the theme | Pass after a fix |
| 2.4.1 Bypass blocks | A | Read through `index.html` | Fixed in the showcase page |
| 2.4.6 Headings and labels | AA | Read through `index.html` | Fixed in the showcase page |
| 2.4.7 Focus visible | AA | Checker, forced-colors emulation, screenshots | Pass after fixes |
| 2.4.11 Focus not obscured (minimum) | AA | Focused every target under the sticky masthead | Pass after a fix |
| 2.5.8 Target size (minimum) | AA | Measured every target at 1280px and 320px | Pass, seven targets through the spacing exception |
| 4.1.2 Name, role, value | A | Read through `index.html`, Chrome issues panel | Fixed in the showcase page |

<!-- generated:contrast-summary -->
Contrast: all 9 palettes pass in both modes, 990 of 990 checked pairs (55 pairs for each of the 18 palette and mode combinations).
<!-- /generated:contrast-summary -->

The four palettes that existed before this review (Tide, Harbor, Graphite, Dune) did not pass as they were: 88 pairs failed across their eight combinations, plus the log pane timestamp.

What is still not covered is listed under [Still not covered](#still-not-covered).

## Scope and method

### Contrast

- **SC 1.4.3** - 4.5:1 for text. The 3:1 allowance for large text is not used; all text is held to 4.5:1.
- **SC 1.4.11** - 3:1 for control edges (inputs, selects, checkboxes, switches, outlined buttons) and for marks that carry meaning without text (focus ring edge, check marks, switch knobs, checked controls, progress bar, active tab underline, status dots, validation borders).
- Ratios are computed by `scripts/contrast.mjs` with the WCAG relative luminance formula, straight from the `--tide-*` tokens in `theme.css`, resolved per palette and mode the way the cascade resolves them. Translucent layers (tint badges, masthead link and chip) are composited onto their background first.
- The primary button's grain finish is modeled: the checker takes the lightest and darkest fill the 12% overlay gradient produces, with the hover brightness applied, and checks the button text against both.
- The checker also verifies that each `-rgb` token matches its hex token, that every palette's dark block sets all the tokens its light block sets, and that the colors written into the check mark and switch knob data URIs match `--tide-check-fg` and `--tide-knob`.

```sh
node scripts/contrast.mjs theme.css            # summary, exits non-zero on a failure
node scripts/contrast.mjs theme.css --markdown # the full tables at the end of this file
node scripts/contrast.mjs theme.css --cvd      # the color vision report
node scripts/docs.mjs                          # rewrite the generated tables in this file
```

The counts and tables marked as generated in this file come from `scripts/docs.mjs`. The findings and the before and after tables are a record of the review and are not regenerated.

Pairs checked for each palette and mode:

| Foreground | Backgrounds | Minimum |
|------------|-------------|---------|
| `ink`, `sub` | `bg`, `surface`, `surface2`, `accent-soft` | 4.5 |
| `faint` (form labels, table headers, placeholders) | `bg`, `surface` | 4.5 |
| `accent` as text (links, outline button, pagination) | `bg`, `surface`, `surface2`, `accent-soft`, `list-hover` | 4.5 |
| `accent-hover` as text | `bg`, `surface`, `accent-soft` | 4.5 |
| `accent-fg` (text on an accent fill) | `accent`, primary button highlight on hover, primary button shade | 4.5 |
| `ok`, `warn`, `danger` as text | `bg`, `surface`, their own tint badge | 4.5 |
| Masthead link, masthead chip, tooltip text | `masthead` | 4.5 |
| Log pane text, timestamp, process, warning, error | log pane background | 4.5 |
| `status-fg` (text on success and danger buttons) | `ok` and `danger` fills, at rest and on hover | 4.5 |
| `accent` as a mark | `bg`, `surface` | 3 |
| `border2` as a control edge | `bg`, `surface` | 3 |
| `ok`, `warn`, `danger` as a mark | `bg`, `surface` | 3 |
| `check-fg` (check mark, checked switch knob) | `accent` | 3 |
| `knob` (unchecked switch knob) | `bg` | 3 |
| Focus edge on the masthead | `masthead` | 3 |

### Rendered measurements

Target size, focus, reflow and text spacing were measured in Chrome on `index.html` with a script run in the page, at 1280x800 and at 320x640, in the Tide palette. Layout does not depend on the palette, so the other palettes were not measured separately. Content that is closed by default (the modal, the drawer, the toast, the inactive settings panes) was not part of these measurements; the expanded mobile navigation was measured on its own.

## Contrast findings

1. **Tide's light accent was too light.** Coral `#ec6350` gave 3.25:1 under white button text and 2.8-3.25:1 as link text. `--tide-accent` is now `#b64509`, a deeper coral moved toward orange to keep it apart from the danger red (see [Color blindness](#color-blindness)), with the hover color and soft tint retuned to match. Harbor's light accent needed a small nudge for the button highlight; the Graphite and Dune accents already passed.
2. **`faint` text failed in every palette and mode** (2.4-3.6:1). It is used for form labels, table headers and placeholders, so it was darkened in light mode and lightened in dark mode until it reached 4.5:1 on `bg` and `surface`. It is not checked on `surface2`; use `sub` there.
3. **White text on the accent in dark mode.** The dark accents are light colors, and nav pills, the primary badge, pagination, the segmented control, the active list group item and the active dropdown item all drew hardcoded white on them (2.0-2.5:1). Only the primary button switched to dark text. A new `--tide-accent-fg` token now carries the text color for every accent fill.
4. **Status colors.** In light mode `ok` and `warn` fell under 4.5:1 on the page background and all three failed on their tint badges (3.9-4.2:1), so the light values were deepened. The tint backgrounds were hardcoded to the light values in both modes; they now follow the mode through `--tide-ok-rgb` / `--tide-warn-rgb` / `--tide-danger-rgb`.
5. **Control edges.** Inputs and selects were outlined with the hairline `border` (1.2-1.4:1) and buttons with `border2` (1.5-1.65:1). `border2` was raised to 3:1 against `bg` and `surface`, and inputs, selects, input group addons, checkboxes, switches and the segmented control now use it. `border` stays a hairline for cards, tables and dividers, which do not need 3:1.
6. **Tooltips in dark mode.** The tooltip background is the masthead color, but its text kept Bootstrap's default, the page background, which is dark on dark in dark mode (1.0-1.2:1). Tooltip text is now white.
7. **Log pane timestamp** was 3.30:1 and is now 4.62:1.
8. **Link hover color.** Bootstrap 5.3 colors links from `--bs-link-hover-color-rgb`, which the theme did not set, so hovered links fell back to Bootstrap's blue. It is now mapped to `--tide-accent-hover-rgb`, which is checked as text.
9. **Text utilities.** `.text-success`, `.text-warning` and `.text-danger` used Bootstrap's stock colors (stock warning yellow is 1.63:1 on white, stock danger red is 4.16:1 on Tide's light page background). They now use the status tokens.
10. **Check marks and checked switch knobs in dark mode.** Bootstrap draws them white, and on the light dark-mode accents that is 2.0-2.5:1 against a 3:1 minimum. They are now drawn in `--tide-check-fg`, which is dark in dark mode (7.5-9.3:1). Indeterminate checkboxes also kept Bootstrap's blue fill and now use the accent.
11. **Unchecked switch knobs.** Bootstrap's knob is 25% black or white, which is 1.8:1 in light mode and 2.2:1 in dark mode, and it turned Bootstrap blue on focus. It is now `--tide-knob` in every state (3.9:1 light, 6.7-6.9:1 dark).
12. **Focus ring on the masthead.** The focus edge is the accent, which was only checked against `bg` and `surface`. On the dark masthead the light accents of Harbor, Graphite and Dune were 2.5-2.7:1, and Tide's deepened accent would have been about the same. Controls on the masthead now get a white ring.
13. **Success and danger buttons.** `.btn-success` and `.btn-danger` kept Bootstrap's green and red in every palette and both modes, with white text at 4.53:1. They now take their fill from `--tide-ok` and `--tide-danger` and their text from `--tide-status-fg`, so they follow the mode and the palette, and both are checked at rest and on hover.

Bootstrap draws check marks and knobs as SVG data URIs, which cannot read custom properties, so findings 10 and 11 write the two colors into the rules as well as the tokens. The checker fails if they drift apart.

### Before and after

Every pair that failed with the original values, and its ratio now. "White text" rows compare the hardcoded white of the original with `--tide-accent-fg`.

| Palette | Mode | Pair | Before | After | Minimum |
|---------|------|------|--------|-------|---------|
| Tide | light | faint on bg | 2.40 | 4.56 | 4.5 |
| Tide | light | faint on surface | 2.62 | 4.96 | 4.5 |
| Tide | light | accent on bg | 2.98 | 5.02 | 4.5 |
| Tide | light | accent on surface | 3.25 | 5.46 | 4.5 |
| Tide | light | accent on surface2 | 2.78 | 4.68 | 4.5 |
| Tide | light | accent on accent-soft | 2.79 | 4.76 | 4.5 |
| Tide | light | accent on list-hover | 3.06 | 5.15 | 4.5 |
| Tide | light | accent-hover on bg | 3.76 | 6.10 | 4.5 |
| Tide | light | accent-hover on surface | 4.09 | 6.63 | 4.5 |
| Tide | light | accent-hover on accent-soft | 3.52 | 5.78 | 4.5 |
| Tide | light | white text on accent fill | 3.25 | 5.46 | 4.5 |
| Tide | light | white text on primary button highlight (hover) | 2.76 | 4.59 | 4.5 |
| Tide | light | white text on primary button shade | 3.53 | 6.09 | 4.5 |
| Tide | light | ok on bg | 4.27 | 5.18 | 4.5 |
| Tide | light | ok on its tint badge | 3.87 | 4.63 | 4.5 |
| Tide | light | warn on bg | 4.36 | 5.28 | 4.5 |
| Tide | light | warn on its tint badge | 3.87 | 4.60 | 4.5 |
| Tide | light | danger on its tint badge | 4.15 | 4.56 | 4.5 |
| Tide | light | unchecked switch knob on bg | 1.82 | 3.94 | 3 |
| Tide | light | accent mark on bg | 2.98 | 5.02 | 3 |
| Tide | light | input edge on bg (was border, now border2) | 1.18 | 3.12 | 3 |
| Tide | light | button edge on surface (border2) | 1.50 | 3.39 | 3 |
| Tide | dark | faint on bg | 3.52 | 4.95 | 4.5 |
| Tide | dark | faint on surface | 3.30 | 4.65 | 4.5 |
| Tide | dark | white text on accent fill (pills, badge, pagination, segmented, list group) | 2.53 | 7.48 | 4.5 |
| Tide | dark | tooltip text on masthead | 1.17 | 16.14 | 4.5 |
| Tide | dark | check mark and checked switch knob on accent | 2.53 | 7.48 | 3 |
| Tide | dark | unchecked switch knob on bg | 2.23 | 6.72 | 3 |
| Tide | dark | input edge on bg (was border, now border2) | 1.31 | 3.33 | 3 |
| Tide | dark | button edge on surface (border2) | 1.53 | 3.13 | 3 |
| Harbor | light | faint on bg | 2.58 | 4.63 | 4.5 |
| Harbor | light | faint on surface | 2.80 | 5.02 | 4.5 |
| Harbor | light | white text on primary button highlight (hover) | 4.26 | 4.59 | 4.5 |
| Harbor | light | ok on bg | 4.28 | 5.19 | 4.5 |
| Harbor | light | ok on its tint badge | 3.87 | 4.63 | 4.5 |
| Harbor | light | warn on bg | 4.37 | 5.29 | 4.5 |
| Harbor | light | warn on its tint badge | 3.87 | 4.60 | 4.5 |
| Harbor | light | danger on its tint badge | 4.15 | 4.56 | 4.5 |
| Harbor | light | focus edge on masthead | 2.73 | 14.95 | 3 |
| Harbor | light | unchecked switch knob on bg | 1.82 | 3.95 | 3 |
| Harbor | light | input edge on bg (was border, now border2) | 1.19 | 3.09 | 3 |
| Harbor | light | button edge on surface (border2) | 1.52 | 3.35 | 3 |
| Harbor | dark | faint on bg | 3.64 | 4.93 | 4.5 |
| Harbor | dark | faint on surface | 3.39 | 4.59 | 4.5 |
| Harbor | dark | white text on accent fill (pills, badge, pagination, segmented, list group) | 2.09 | 9.03 | 4.5 |
| Harbor | dark | tooltip text on masthead | 1.04 | 18.07 | 4.5 |
| Harbor | dark | check mark and checked switch knob on accent | 2.09 | 9.03 | 3 |
| Harbor | dark | unchecked switch knob on bg | 2.22 | 6.66 | 3 |
| Harbor | dark | input edge on bg (was border, now border2) | 1.40 | 3.31 | 3 |
| Harbor | dark | button edge on surface (border2) | 1.65 | 3.08 | 3 |
| Graphite | light | faint on bg | 2.56 | 4.58 | 4.5 |
| Graphite | light | faint on surface | 2.79 | 4.99 | 4.5 |
| Graphite | light | ok on bg | 4.26 | 5.17 | 4.5 |
| Graphite | light | ok on its tint badge | 3.87 | 4.63 | 4.5 |
| Graphite | light | warn on bg | 4.36 | 5.27 | 4.5 |
| Graphite | light | warn on its tint badge | 3.87 | 4.60 | 4.5 |
| Graphite | light | danger on its tint badge | 4.15 | 4.56 | 4.5 |
| Graphite | light | focus edge on masthead | 2.62 | 16.97 | 3 |
| Graphite | light | unchecked switch knob on bg | 1.82 | 3.94 | 3 |
| Graphite | light | input edge on bg (was border, now border2) | 1.20 | 3.12 | 3 |
| Graphite | light | button edge on surface (border2) | 1.55 | 3.40 | 3 |
| Graphite | dark | faint on bg | 3.34 | 4.99 | 4.5 |
| Graphite | dark | faint on surface | 3.10 | 4.62 | 4.5 |
| Graphite | dark | white text on accent fill (pills, badge, pagination, segmented, list group) | 2.53 | 7.48 | 4.5 |
| Graphite | dark | tooltip text on masthead | 1.12 | 17.17 | 4.5 |
| Graphite | dark | check mark and checked switch knob on accent | 2.53 | 7.48 | 3 |
| Graphite | dark | unchecked switch knob on bg | 2.18 | 6.85 | 3 |
| Graphite | dark | input edge on bg (was border, now border2) | 1.35 | 3.33 | 3 |
| Graphite | dark | button edge on surface (border2) | 1.59 | 3.09 | 3 |
| Dune | light | faint on bg | 2.55 | 4.57 | 4.5 |
| Dune | light | faint on surface | 2.75 | 4.93 | 4.5 |
| Dune | light | ok on bg | 4.31 | 5.23 | 4.5 |
| Dune | light | ok on its tint badge | 3.87 | 4.63 | 4.5 |
| Dune | light | warn on bg | 4.40 | 5.33 | 4.5 |
| Dune | light | warn on its tint badge | 3.87 | 4.60 | 4.5 |
| Dune | light | danger on its tint badge | 4.15 | 4.56 | 4.5 |
| Dune | light | focus edge on masthead | 2.53 | 14.66 | 3 |
| Dune | light | unchecked switch knob on bg | 1.82 | 3.98 | 3 |
| Dune | light | input edge on bg (was border, now border2) | 1.23 | 3.04 | 3 |
| Dune | light | button edge on surface (border2) | 1.58 | 3.28 | 3 |
| Dune | dark | faint on bg | 3.16 | 4.85 | 4.5 |
| Dune | dark | faint on surface | 2.97 | 4.57 | 4.5 |
| Dune | dark | white text on accent fill (pills, badge, pagination, segmented, list group) | 2.03 | 9.30 | 4.5 |
| Dune | dark | tooltip text on masthead | 1.12 | 16.91 | 4.5 |
| Dune | dark | check mark and checked switch knob on accent | 2.03 | 9.30 | 3 |
| Dune | dark | unchecked switch knob on bg | 2.21 | 6.75 | 3 |
| Dune | dark | input edge on bg (was border, now border2) | 1.33 | 3.33 | 3 |
| Dune | dark | button edge on surface (border2) | 1.54 | 3.13 | 3 |
| All | both | log timestamp on log pane | 3.30 | 4.62 | 4.5 |

### Values changed

| Palette | Mode | Token | Before | After |
|---------|------|-------|--------|-------|
| Tide | light | `--tide-border2` | `#d8d2c7` | `#8f8b83` |
| Tide | light | `--tide-faint` | `#a89f90` | `#766f65` |
| Tide | light | `--tide-accent` | `#ec6350` | `#b64509` |
| Tide | light | `--tide-accent-hover` | `#d94f3c` | `#a03d08` |
| Tide | light | `--tide-accent-soft` | `#fceae7` | `#fdece3` |
| Tide | dark | `--tide-border2` | `#343943` | `#63676e` |
| Tide | dark | `--tide-faint` | `#636b78` | `#7c838e` |
| Harbor | light | `--tide-border2` | `#c9d3dc` | `#878d93` |
| Harbor | light | `--tide-faint` | `#8f9cab` | `#67707b` |
| Harbor | light | `--tide-accent` | `#0e7480` | `#0d6f7b` |
| Harbor | light | `--tide-accent-hover` | `#0b616b` | `#0b626c` |
| Harbor | dark | `--tide-border2` | `#2f414b` | `#5b6971` |
| Harbor | dark | `--tide-faint` | `#5f7079` | `#77858d` |
| Graphite | light | `--tide-border2` | `#cfcfd4` | `#8b8b8e` |
| Graphite | light | `--tide-faint` | `#9a9aa3` | `#6f6f75` |
| Graphite | dark | `--tide-border2` | `#3a3a41` | `#65656b` |
| Graphite | dark | `--tide-faint` | `#65656e` | `#818188` |
| Dune | light | `--tide-border2` | `#d9ccb6` | `#968d7e` |
| Dune | light | `--tide-faint` | `#a99a83` | `#7a6f5e` |
| Dune | dark | `--tide-border2` | `#3f382c` | `#6b665d` |
| Dune | dark | `--tide-faint` | `#6b6252` | `#878073` |
| All | light | `--tide-ok` | `#188554` | `#15764b` |
| All | light | `--tide-warn` | `#996a13` | `#885e11` |
| All | light | `--tide-danger` | `#c4403a` | `#b83c37` |
| All | both | `--tide-log-time` | `#5b6672` | `#747d87` |

### New palettes

Kelp, Urchin and Abyss follow the same token structure as the others and were tuned with the checker, so they have no "before". The same goes for Beacon and Anemone, which were added by the [color blindness](#color-blindness) review. Their full results are at the end of this file.

## Focus

- **Focus visible (SC 2.4.7).** Every control gets a 3px `accent-soft` halo with a 1px `accent` edge; the edge is 3:1 or better against `bg` and `surface` in every palette. On the masthead the ring is white (finding 12).
- **Forced colors.** The ring was drawn with `box-shadow` and `outline: none`, and forced-colors mode (Windows high contrast) drops box shadows, which left no focus indicator at all. The rule now sets a transparent outline, which that mode paints. Checked with Chrome's forced-colors emulation: a focused button reports a 2px solid outline and no box shadow, and the screenshot shows the ring. The same media query also gives the active tab, settings item, pill, page and segmented option a system highlight, since their fills are dropped too.
- **Focus not obscured (SC 2.4.11).** The masthead is sticky, so content scrolled into view by focus can land underneath it. With the 59 targets outside the masthead focused in reverse order, three ended up under the masthead. The theme now sets `scroll-padding-top` on the page whenever a sticky or fixed masthead is present, and the same run finds none.

## Target size (SC 2.5.8)

All visible targets on the showcase page were measured: 60 at 1280px and 61 at 320px. Seven are smaller than 24 by 24 CSS px, the same seven at both widths:

| Target | Size | Passes through |
|--------|------|----------------|
| Breadcrumb links (2) | 49 x 18 | Spacing exception |
| Switches (2) | 32 x 16 | Spacing exception |
| "Open" links on the cards (3) | 50 x 19 | Spacing exception |

For each of them a 24px circle centered on the target touches no other target, so they meet the criterion through its spacing exception. Small buttons are 31px tall and the expanded mobile navigation's targets are 31-40px tall. Nothing was resized.

## Resize, reflow and text spacing

- **Resize text (SC 1.4.4).** The theme had three font sizes in `px` (the log pane, the login banner and the underline tabs), which ignore the reader's default font size. They are now in `rem`.
- **Reflow (SC 1.4.10).** At 320 CSS px the page has no horizontal scroll and no element extends past the viewport. Getting there needed two fixes in the showcase page: the masthead had no toggler, so below the `lg` breakpoint its navigation and controls were hidden with no way to reach them, and the title row did not wrap. The theme now styles the toggler for the masthead.
- **Text spacing (SC 1.4.12).** With line height 1.5, letter spacing 0.12em, word spacing 0.16em and paragraph spacing 2em forced on every element, nothing is clipped at either width. At 320px the log toolbar pushed the page 7px wider than the viewport until it was allowed to wrap.

## Motion

- **Pause, stop, hide (SC 2.2.2).** The log status dot pulsed forever next to other content. It now pulses three times (4.8 seconds) and stops. The remaining looping animations are the busy shimmer, the spinners and Bootstrap's skeleton placeholders, which only run while something is loading.
- **Reduced motion.** Under `prefers-reduced-motion: reduce` the shimmer, the pulse, the press transforms and the hover transitions stop. The busy button used to hide its label behind the shimmer; with the shimmer stopped that would have left a blank button, so in this mode the label stays visible under a still sheen.

## Busy button

`.is-busy` made the label transparent and blocked the pointer, but the button stayed focusable and could be activated from the keyboard, and nothing told assistive technology it was busy. The theme now also styles `aria-busy="true"`, so one attribute drives the look and exposes the state. CSS cannot block keyboard activation, so the script that sets the attribute has to ignore activation while busy; the showcase page shows the pattern (it also sets `aria-disabled`).

## Color blindness

WCAG's requirement here is SC 1.4.1: color must not be the only way information is conveyed. This review checks that, and then goes a step further and asks whether the colors that carry meaning can still be told apart by someone who is color-blind.

### Method

- **Inventory.** Every place the theme uses color to say something was listed, along with what else says the same thing.
- **Simulation.** `node scripts/contrast.mjs theme.css --cvd` simulates protanopia and deuteranopia (the two red-green types, which together cover most color blindness) and tritanopia (blue-yellow), at full severity, with the model of Machado, Oliveira and Fernandes (2009). Milder forms fall between normal vision and these.
- **Separation.** The accent and the three status colors are compared in pairs, as a distance in OKLab, where about 0.02 is just noticeable. A palette counts as distinct when all six pairs stay at least 0.1 apart with normal vision and in all three simulations. That threshold is a working choice, not a standard.
- **Lightness only.** The last column of the table is the separation left when only lightness is seen, which is the case with no color vision at all (achromatopsia, which is rare). It is reported but is not part of the verdict.

### Where color carries meaning

| Element | What the color says | What else says it |
|---------|---------------------|-------------------|
| Status badges | success, warning, danger | The word in the badge |
| Form validation | valid, invalid | A check or exclamation icon in the field and a message under it |
| Success and danger buttons | safe, destructive | The label |
| Primary button | the main action | A filled shape next to outlined ones |
| Links in text | it is a link | An underline |
| Breadcrumb links | it is a link | Position in the trail only; they are not underlined |
| Active tab | the current tab | A bar under it and darker text |
| Active pill, segment, page | the current item | A filled shape |
| Checkbox and switch | on, off | The check mark, the knob position |
| Log pane lines | severity | The words "warn" and "error" in the showcase page |
| Status dot | connected | The label next to it |
| Progress bar | how far along | The length of the bar |
| Focus | which control has focus | The ring around it |

Nothing in the theme relies on color alone, so SC 1.4.1 is met in every palette. The one place that did rely on color was the log pane in the showcase page, where warning and error lines differed only in the color of the source name; that was fixed earlier in this review.

### Findings

<!-- generated:cvd-verdict -->
| Palette | Mode | Closest pair | Separation | Lightness only | Verdict |
|---------|------|--------------|------------|----------------|---------|
| Tide | light | accent / danger (tritanopia) | 0.01 | 0.00 | relies on labels |
| Tide | dark | ok / danger (deuteranopia) | 0.04 | 0.01 | relies on labels |
| Harbor | light | accent / ok (tritanopia) | 0.01 | 0.00 | relies on labels |
| Harbor | dark | ok / danger (deuteranopia) | 0.04 | 0.02 | relies on labels |
| Graphite | light | warn / danger (deuteranopia) | 0.03 | 0.00 | relies on labels |
| Graphite | dark | ok / danger (deuteranopia) | 0.04 | 0.01 | relies on labels |
| Dune | light | accent / warn (deuteranopia) | 0.02 | 0.00 | relies on labels |
| Dune | dark | accent / warn (protanopia) | 0.02 | 0.03 | relies on labels |
| Kelp | light | accent / warn (protanopia) | 0.02 | 0.00 | relies on labels |
| Kelp | dark | ok / danger (deuteranopia) | 0.04 | 0.03 | relies on labels |
| Urchin | light | accent / danger (tritanopia) | 0.03 | 0.00 | relies on labels |
| Urchin | dark | ok / danger (deuteranopia) | 0.04 | 0.02 | relies on labels |
| Abyss | light | warn / danger (deuteranopia) | 0.03 | 0.00 | relies on labels |
| Abyss | dark | ok / danger (deuteranopia) | 0.04 | 0.00 | relies on labels |
| Beacon | light | ok / warn (protanopia) | 0.13 | 0.05 | distinct |
| Beacon | dark | warn / danger (deuteranopia) | 0.17 | 0.07 | distinct |
| Anemone | light | accent / ok (tritanopia) | 0.14 | 0.06 | distinct |
| Anemone | dark | accent / ok (deuteranopia) | 0.16 | 0.06 | distinct |
<!-- /generated:cvd-verdict -->

1. **None of the seven original palettes keeps its status colors apart.** They share one green, amber and red, and the closest pair is 0.03-0.04 apart in simulation: `ok` and `danger`, or `warn` and `danger`, look alike with a red-green deficiency. In several light palettes the accent also lands on a status color (Harbor's teal on `ok`, Dune's and Kelp's on `warn`, Tide's and Urchin's on `danger`).
2. **Fixing that in place would change every palette.** A search over colors that still pass the contrast checks shows what a distinct set needs: hues spread along the blue-yellow axis and stepped in lightness, for example a dark green, an olive and a magenta in light mode in place of green, amber and red. That is a different look, so the seven palettes were left as they are. They remain usable because every status has a second cue.
3. **Two palettes were added for color-blind readers.** Beacon (blue accent) and Anemone (violet accent) set their own `ok`, `warn` and `danger`. Their accent and status colors were chosen by that search to maximize the smallest separation across normal vision and the three simulations, with a floor on lightness separation as well, so they are distinct in the table above and are the only palettes with a usable lightness-only separation. They carry a `--tide-cvd-safe` token, which makes the checker fail if a later edit brings any pair under 0.1.
4. **Success and danger buttons could not follow a palette.** They were Bootstrap's own green and red everywhere, which would have defeated the new palettes. They now use the status tokens (contrast finding 13).
5. **Tide's light accent sits close to `danger`.** Deepening the coral for contrast finding 1 first produced `#c13c28`, which was 0.02 from `danger` with normal vision, the same color for practical purposes. The accent was then moved toward orange. At `#b64509` it is 0.04 from `danger` with normal vision and 0.01 in the worst simulation. That is visible side by side for most people but not for everyone: the 4.5:1 requirement keeps the accent dark, and going further toward orange turns it into Dune's amber. A primary and a destructive button in Tide light are told apart by their labels.
6. **Contrast under simulation.** WCAG defines contrast on the colors as authored, so pairs that drop under their minimum in a simulation are not failures. The ones that do are the pairs that pass with little margin (status text on tint badges, light accents as text), which are the ones to give more room if a palette is changed.

<!-- generated:cvd-summary -->
Of the 72 pairs in the table below, 30 are close (under 0.1) in at least one simulation. Rerunning the contrast checks on the simulated colors puts 64 pairs under their minimum, all of them text pairs, the lowest at 3.57:1.
<!-- /generated:cvd-summary -->

### Limits

- The simulations are a model, and nothing here was checked by a color-blind person.
- Validation icons inside form fields are Bootstrap's own green and red images in every palette. Their shapes differ, so they still read, but they do not follow the status tokens.
- The lightness-only separation of Beacon and Anemone is small (0.05-0.07). With no color vision, labels are still the dependable cue.

<details>
<summary>All pairs</summary>

Shared status pairs are listed once, under Tide. Beacon and Anemone have their own status colors and are listed in full.

<!-- generated:cvd-table -->
| Palette | Mode | Pair | Normal | Closest under simulation | Note |
|---------|------|------|--------|--------------------------|------|
| Tide | light | ok / danger | 0.25 | 0.07 (deuteranopia) | close |
| Tide | light | ok / warn | 0.14 | 0.07 (protanopia) | close |
| Tide | light | warn / danger | 0.12 | 0.03 (deuteranopia) | close |
| Tide | light | accent / ok | 0.23 | 0.08 (protanopia) | close |
| Tide | light | accent / warn | 0.10 | 0.02 (protanopia) | close |
| Tide | light | accent / danger | 0.04 | 0.01 (tritanopia) | close |
| Tide | dark | ok / danger | 0.25 | 0.04 (deuteranopia) | close |
| Tide | dark | ok / warn | 0.17 | 0.06 (protanopia) | close |
| Tide | dark | warn / danger | 0.14 | 0.07 (deuteranopia) | close |
| Tide | dark | accent / ok | 0.20 | 0.04 (tritanopia) | close |
| Tide | dark | accent / warn | 0.26 | 0.22 (tritanopia) |  |
| Tide | dark | accent / danger | 0.25 | 0.20 (protanopia) |  |
| Harbor | light | accent / ok | 0.09 | 0.01 (tritanopia) | close |
| Harbor | light | accent / warn | 0.17 | 0.14 (protanopia) |  |
| Harbor | light | accent / danger | 0.25 | 0.11 (protanopia) |  |
| Harbor | dark | accent / ok | 0.12 | 0.08 (tritanopia) | close |
| Harbor | dark | accent / warn | 0.20 | 0.17 (protanopia) |  |
| Harbor | dark | accent / danger | 0.26 | 0.13 (deuteranopia) |  |
| Graphite | light | accent / ok | 0.28 | 0.07 (tritanopia) | close |
| Graphite | light | accent / warn | 0.30 | 0.17 (tritanopia) |  |
| Graphite | light | accent / danger | 0.29 | 0.25 (protanopia) |  |
| Graphite | dark | accent / ok | 0.25 | 0.11 (tritanopia) |  |
| Graphite | dark | accent / warn | 0.25 | 0.13 (tritanopia) |  |
| Graphite | dark | accent / danger | 0.21 | 0.20 (protanopia) |  |
| Dune | light | accent / ok | 0.20 | 0.08 (protanopia) | close |
| Dune | light | accent / warn | 0.07 | 0.02 (deuteranopia) | close |
| Dune | light | accent / danger | 0.06 | 0.03 (deuteranopia) | close |
| Dune | dark | accent / ok | 0.21 | 0.07 (protanopia) | close |
| Dune | dark | accent / warn | 0.04 | 0.02 (protanopia) | close |
| Dune | dark | accent / danger | 0.14 | 0.10 (tritanopia) |  |
| Kelp | light | accent / ok | 0.05 | 0.05 (tritanopia) | close |
| Kelp | light | accent / warn | 0.11 | 0.02 (protanopia) | close |
| Kelp | light | accent / danger | 0.23 | 0.05 (deuteranopia) | close |
| Kelp | dark | accent / ok | 0.15 | 0.13 (protanopia) |  |
| Kelp | dark | accent / warn | 0.13 | 0.06 (deuteranopia) | close |
| Kelp | dark | accent / danger | 0.27 | 0.12 (deuteranopia) |  |
| Urchin | light | accent / ok | 0.28 | 0.04 (deuteranopia) | close |
| Urchin | light | accent / warn | 0.19 | 0.10 (deuteranopia) | close |
| Urchin | light | accent / danger | 0.09 | 0.03 (tritanopia) | close |
| Urchin | dark | accent / ok | 0.28 | 0.08 (deuteranopia) | close |
| Urchin | dark | accent / warn | 0.19 | 0.07 (tritanopia) | close |
| Urchin | dark | accent / danger | 0.10 | 0.06 (tritanopia) | close |
| Abyss | light | accent / ok | 0.25 | 0.05 (tritanopia) | close |
| Abyss | light | accent / warn | 0.29 | 0.18 (tritanopia) |  |
| Abyss | light | accent / danger | 0.30 | 0.23 (protanopia) |  |
| Abyss | dark | accent / ok | 0.23 | 0.05 (tritanopia) | close |
| Abyss | dark | accent / warn | 0.27 | 0.20 (tritanopia) |  |
| Abyss | dark | accent / danger | 0.25 | 0.21 (protanopia) |  |
| Beacon | light | ok / danger | 0.29 | 0.15 (deuteranopia) |  |
| Beacon | light | ok / warn | 0.16 | 0.13 (protanopia) |  |
| Beacon | light | warn / danger | 0.24 | 0.14 (deuteranopia) |  |
| Beacon | light | accent / ok | 0.34 | 0.24 (tritanopia) |  |
| Beacon | light | accent / warn | 0.30 | 0.16 (tritanopia) |  |
| Beacon | light | accent / danger | 0.26 | 0.18 (deuteranopia) |  |
| Beacon | dark | ok / danger | 0.32 | 0.22 (deuteranopia) |  |
| Beacon | dark | ok / warn | 0.20 | 0.18 (deuteranopia) |  |
| Beacon | dark | warn / danger | 0.22 | 0.17 (deuteranopia) |  |
| Beacon | dark | accent / ok | 0.21 | 0.18 (tritanopia) |  |
| Beacon | dark | accent / warn | 0.27 | 0.18 (tritanopia) |  |
| Beacon | dark | accent / danger | 0.21 | 0.18 (deuteranopia) |  |
| Anemone | light | ok / danger | 0.32 | 0.14 (protanopia) |  |
| Anemone | light | ok / warn | 0.24 | 0.17 (tritanopia) |  |
| Anemone | light | warn / danger | 0.21 | 0.15 (protanopia) |  |
| Anemone | light | accent / ok | 0.19 | 0.14 (tritanopia) |  |
| Anemone | light | accent / warn | 0.28 | 0.15 (tritanopia) |  |
| Anemone | light | accent / danger | 0.21 | 0.15 (protanopia) |  |
| Anemone | dark | ok / danger | 0.22 | 0.16 (deuteranopia) |  |
| Anemone | dark | ok / warn | 0.21 | 0.16 (tritanopia) |  |
| Anemone | dark | warn / danger | 0.21 | 0.16 (deuteranopia) |  |
| Anemone | dark | accent / ok | 0.20 | 0.16 (deuteranopia) |  |
| Anemone | dark | accent / warn | 0.35 | 0.23 (tritanopia) |  |
| Anemone | dark | accent / danger | 0.20 | 0.16 (tritanopia) |  |
<!-- /generated:cvd-table -->

</details>

## Showcase page markup

`index.html` is the reference people copy, so it was read through for SC 1.3.1, 1.3.5, 2.1.1, 2.4.1, 2.4.6 and 4.1.2. What changed:

- **Labels.** Every input, select and range now has a `<label for>` or an `aria-label`; before, most labels were not tied to their field. Two switches had no accessible name at all.
- **Groups.** The segmented controls, the settings tab list, the pagination and the main navigation have names. The "View" and "Progress" captions were `<label>` elements pointing at nothing; they now label their group through `aria-labelledby`.
- **Buttons and links.** The three close buttons have an `aria-label`, the pagination arrows are named "Previous" and "Next", and the "Open" text on each card is a real link named after its card instead of a `div`.
- **Tabs, dialogs and live regions.** Settings tabs and panes are tied together with `aria-controls` and `aria-labelledby`, the modal and the drawer are labelled by their titles, the toast is a live region, and the spinners are hidden from assistive technology next to visible loading text.
- **Headings.** Card titles are `h2` elements, accordion headers `h3`, and the modal and drawer titles `h2`; before, the page went from the `h1` straight to unstructured `div` titles and `h5`.
- **Form details.** The email and sign-in fields have `type` and `autocomplete` values, and the invalid field has `aria-invalid` and is described by its error message.
- **Keyboard.** A "Skip to main content" link is the first stop, the log pane can be focused so it can be scrolled from the keyboard, and the disabled pagination link is out of the tab order.
- **Current item.** The active navigation link, tab, page and drawer item carry `aria-current`.

After these changes Chrome's issues panel reports nothing for the page.

## Still not covered

- **Assistive technology.** Nothing here was tested with a screen reader, voice control or a switch device, and no keyboard walk-through was done by hand. The markup follows the documented patterns; how it is announced was not verified.
- **Bootstrap's own behavior.** Focus trapping in the modal and drawer, arrow keys in tabs and dropdowns, and tooltip and popover behavior on hover and focus (SC 1.4.13) come from Bootstrap's script and were not tested.
- **Closed content.** The modal, drawer, toast, popover, open dropdown, open accordion and inactive settings panes were not part of the rendered measurements.
- **Other browsers.** Everything rendered was checked in Chrome only. The forced-colors result comes from Chrome's emulation, not from Windows.
- **Rendered pixels.** Contrast is computed from the tokens, not sampled from the screen, and the fine noise of the grain finish is not modeled, only the gradient under it.
- **Hardcoded colors in new rules.** The checker reads tokens. A new component rule that hardcodes a color on an accent fill would not be caught.
- **Pairs outside the list.** Status colors and `accent-hover` on `surface2`, and the range slider track, are not checked.
- **Stock Bootstrap components.** `.btn-warning`, `.btn-info` and the contextual alerts other than `.alert-primary` keep Bootstrap's colors and were not checked.
- **Decorative hairlines.** `--tide-border` on cards, tables, list groups and `hr` is below 3:1 by design. These lines separate content; none of them is the only way to identify a control.
- **Disabled controls** are exempt from the contrast minimums and are not checked.
- **Pages built with the theme.** This review covers the theme and its showcase page. A page that uses the theme still has to get its own structure, names and content right.

## Full results

<!-- generated:results -->
<details>
<summary>Tide light</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.76 | 4.5 | pass |
| ink on surface | 17.15 | 4.5 | pass |
| ink on surface2 | 14.69 | 4.5 | pass |
| ink on accent-soft | 14.93 | 4.5 | pass |
| sub on bg | 5.37 | 4.5 | pass |
| sub on surface | 5.85 | 4.5 | pass |
| sub on surface2 | 5.01 | 4.5 | pass |
| sub on accent-soft | 5.09 | 4.5 | pass |
| faint on bg | 4.56 | 4.5 | pass |
| faint on surface | 4.96 | 4.5 | pass |
| accent on bg | 5.02 | 4.5 | pass |
| accent on surface | 5.46 | 4.5 | pass |
| accent on surface2 | 4.68 | 4.5 | pass |
| accent on accent-soft | 4.76 | 4.5 | pass |
| accent on list-hover | 5.15 | 4.5 | pass |
| accent-hover on bg | 6.10 | 4.5 | pass |
| accent-hover on surface | 6.63 | 4.5 | pass |
| accent-hover on accent-soft | 5.78 | 4.5 | pass |
| accent-fg on accent | 5.46 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 4.59 | 4.5 | pass |
| accent-fg on primary button shade | 6.09 | 4.5 | pass |
| ok on bg | 5.18 | 4.5 | pass |
| ok on surface | 5.64 | 4.5 | pass |
| ok on its tint badge | 4.63 | 4.5 | pass |
| warn on bg | 5.28 | 4.5 | pass |
| warn on surface | 5.74 | 4.5 | pass |
| warn on its tint badge | 4.60 | 4.5 | pass |
| danger on bg | 5.16 | 4.5 | pass |
| danger on surface | 5.62 | 4.5 | pass |
| danger on its tint badge | 4.56 | 4.5 | pass |
| masthead link on masthead | 10.36 | 4.5 | pass |
| masthead chip text on chip | 8.10 | 4.5 | pass |
| tooltip text on masthead | 13.46 | 4.5 | pass |
| focus edge on masthead | 13.46 | 3 | pass |
| check mark and checked switch knob on accent | 5.46 | 3 | pass |
| unchecked switch knob on bg | 3.94 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 5.64 | 4.5 | pass |
| status-fg on ok button (hover) | 5.30 | 4.5 | pass |
| status-fg on danger button | 5.62 | 4.5 | pass |
| status-fg on danger button (hover) | 5.27 | 4.5 | pass |
| accent mark on bg | 5.02 | 3 | pass |
| accent mark on surface | 5.46 | 3 | pass |
| border2 control edge on bg | 3.12 | 3 | pass |
| border2 control edge on surface | 3.39 | 3 | pass |
| ok mark on bg | 5.18 | 3 | pass |
| ok mark on surface | 5.64 | 3 | pass |
| warn mark on bg | 5.28 | 3 | pass |
| warn mark on surface | 5.74 | 3 | pass |
| danger mark on bg | 5.16 | 3 | pass |
| danger mark on surface | 5.62 | 3 | pass |

</details>

<details>
<summary>Tide dark</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.83 | 4.5 | pass |
| ink on surface | 14.87 | 4.5 | pass |
| ink on surface2 | 13.82 | 4.5 | pass |
| ink on accent-soft | 13.16 | 4.5 | pass |
| sub on bg | 7.27 | 4.5 | pass |
| sub on surface | 6.83 | 4.5 | pass |
| sub on surface2 | 6.35 | 4.5 | pass |
| sub on accent-soft | 6.05 | 4.5 | pass |
| faint on bg | 4.95 | 4.5 | pass |
| faint on surface | 4.65 | 4.5 | pass |
| accent on bg | 7.48 | 4.5 | pass |
| accent on surface | 7.02 | 4.5 | pass |
| accent on surface2 | 6.53 | 4.5 | pass |
| accent on accent-soft | 6.22 | 4.5 | pass |
| accent on list-hover | 6.53 | 4.5 | pass |
| accent-hover on bg | 9.73 | 4.5 | pass |
| accent-hover on surface | 9.14 | 4.5 | pass |
| accent-hover on accent-soft | 8.09 | 4.5 | pass |
| accent-fg on accent | 7.48 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 9.02 | 4.5 | pass |
| accent-fg on primary button shade | 6.66 | 4.5 | pass |
| ok on bg | 7.17 | 4.5 | pass |
| ok on surface | 6.74 | 4.5 | pass |
| ok on its tint badge | 5.42 | 4.5 | pass |
| warn on bg | 8.41 | 4.5 | pass |
| warn on surface | 7.90 | 4.5 | pass |
| warn on its tint badge | 5.93 | 4.5 | pass |
| danger on bg | 6.48 | 4.5 | pass |
| danger on surface | 6.09 | 4.5 | pass |
| danger on its tint badge | 5.00 | 4.5 | pass |
| masthead link on masthead | 12.21 | 4.5 | pass |
| masthead chip text on chip | 9.69 | 4.5 | pass |
| tooltip text on masthead | 16.14 | 4.5 | pass |
| focus edge on masthead | 16.14 | 3 | pass |
| check mark and checked switch knob on accent | 7.48 | 3 | pass |
| unchecked switch knob on bg | 6.72 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 7.17 | 4.5 | pass |
| status-fg on ok button (hover) | 7.74 | 4.5 | pass |
| status-fg on danger button | 6.48 | 4.5 | pass |
| status-fg on danger button (hover) | 6.99 | 4.5 | pass |
| accent mark on bg | 7.48 | 3 | pass |
| accent mark on surface | 7.02 | 3 | pass |
| border2 control edge on bg | 3.33 | 3 | pass |
| border2 control edge on surface | 3.13 | 3 | pass |
| ok mark on bg | 7.17 | 3 | pass |
| ok mark on surface | 6.74 | 3 | pass |
| warn mark on bg | 8.41 | 3 | pass |
| warn mark on surface | 7.90 | 3 | pass |
| danger mark on bg | 6.48 | 3 | pass |
| danger mark on surface | 6.09 | 3 | pass |

</details>

<details>
<summary>Harbor light</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.21 | 4.5 | pass |
| ink on surface | 16.51 | 4.5 | pass |
| ink on surface2 | 14.13 | 4.5 | pass |
| ink on accent-soft | 14.05 | 4.5 | pass |
| sub on bg | 5.58 | 4.5 | pass |
| sub on surface | 6.06 | 4.5 | pass |
| sub on surface2 | 5.19 | 4.5 | pass |
| sub on accent-soft | 5.16 | 4.5 | pass |
| faint on bg | 4.63 | 4.5 | pass |
| faint on surface | 5.02 | 4.5 | pass |
| accent on bg | 5.41 | 4.5 | pass |
| accent on surface | 5.87 | 4.5 | pass |
| accent on surface2 | 5.03 | 4.5 | pass |
| accent on accent-soft | 5.00 | 4.5 | pass |
| accent on list-hover | 5.66 | 4.5 | pass |
| accent-hover on bg | 6.50 | 4.5 | pass |
| accent-hover on surface | 7.05 | 4.5 | pass |
| accent-hover on accent-soft | 6.00 | 4.5 | pass |
| accent-fg on accent | 5.87 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 4.59 | 4.5 | pass |
| accent-fg on primary button shade | 7.08 | 4.5 | pass |
| ok on bg | 5.19 | 4.5 | pass |
| ok on surface | 5.64 | 4.5 | pass |
| ok on its tint badge | 4.63 | 4.5 | pass |
| warn on bg | 5.29 | 4.5 | pass |
| warn on surface | 5.74 | 4.5 | pass |
| warn on its tint badge | 4.60 | 4.5 | pass |
| danger on bg | 5.17 | 4.5 | pass |
| danger on surface | 5.62 | 4.5 | pass |
| danger on its tint badge | 4.56 | 4.5 | pass |
| masthead link on masthead | 11.38 | 4.5 | pass |
| masthead chip text on chip | 9.03 | 4.5 | pass |
| tooltip text on masthead | 14.95 | 4.5 | pass |
| focus edge on masthead | 14.95 | 3 | pass |
| check mark and checked switch knob on accent | 5.87 | 3 | pass |
| unchecked switch knob on bg | 3.95 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 5.64 | 4.5 | pass |
| status-fg on ok button (hover) | 5.30 | 4.5 | pass |
| status-fg on danger button | 5.62 | 4.5 | pass |
| status-fg on danger button (hover) | 5.27 | 4.5 | pass |
| accent mark on bg | 5.41 | 3 | pass |
| accent mark on surface | 5.87 | 3 | pass |
| border2 control edge on bg | 3.09 | 3 | pass |
| border2 control edge on surface | 3.35 | 3 | pass |
| ok mark on bg | 5.19 | 3 | pass |
| ok mark on surface | 5.64 | 3 | pass |
| warn mark on bg | 5.29 | 3 | pass |
| warn mark on surface | 5.74 | 3 | pass |
| danger mark on bg | 5.17 | 3 | pass |
| danger mark on surface | 5.62 | 3 | pass |

</details>

<details>
<summary>Harbor dark</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.77 | 4.5 | pass |
| ink on surface | 14.70 | 4.5 | pass |
| ink on surface2 | 13.48 | 4.5 | pass |
| ink on accent-soft | 11.35 | 4.5 | pass |
| sub on bg | 7.25 | 4.5 | pass |
| sub on surface | 6.75 | 4.5 | pass |
| sub on surface2 | 6.19 | 4.5 | pass |
| sub on accent-soft | 5.21 | 4.5 | pass |
| faint on bg | 4.93 | 4.5 | pass |
| faint on surface | 4.59 | 4.5 | pass |
| accent on bg | 8.96 | 4.5 | pass |
| accent on surface | 8.35 | 4.5 | pass |
| accent on surface2 | 7.65 | 4.5 | pass |
| accent on accent-soft | 6.44 | 4.5 | pass |
| accent on list-hover | 7.65 | 4.5 | pass |
| accent-hover on bg | 10.44 | 4.5 | pass |
| accent-hover on surface | 9.73 | 4.5 | pass |
| accent-hover on accent-soft | 7.51 | 4.5 | pass |
| accent-fg on accent | 9.03 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 10.57 | 4.5 | pass |
| accent-fg on primary button shade | 8.36 | 4.5 | pass |
| ok on bg | 7.11 | 4.5 | pass |
| ok on surface | 6.63 | 4.5 | pass |
| ok on its tint badge | 5.30 | 4.5 | pass |
| warn on bg | 8.34 | 4.5 | pass |
| warn on surface | 7.77 | 4.5 | pass |
| warn on its tint badge | 5.83 | 4.5 | pass |
| danger on bg | 6.43 | 4.5 | pass |
| danger on surface | 5.99 | 4.5 | pass |
| danger on its tint badge | 4.94 | 4.5 | pass |
| masthead link on masthead | 13.47 | 4.5 | pass |
| masthead chip text on chip | 11.19 | 4.5 | pass |
| tooltip text on masthead | 18.07 | 4.5 | pass |
| focus edge on masthead | 18.07 | 3 | pass |
| check mark and checked switch knob on accent | 9.03 | 3 | pass |
| unchecked switch knob on bg | 6.66 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 7.17 | 4.5 | pass |
| status-fg on ok button (hover) | 7.74 | 4.5 | pass |
| status-fg on danger button | 6.48 | 4.5 | pass |
| status-fg on danger button (hover) | 6.99 | 4.5 | pass |
| accent mark on bg | 8.96 | 3 | pass |
| accent mark on surface | 8.35 | 3 | pass |
| border2 control edge on bg | 3.31 | 3 | pass |
| border2 control edge on surface | 3.08 | 3 | pass |
| ok mark on bg | 7.11 | 3 | pass |
| ok mark on surface | 6.63 | 3 | pass |
| warn mark on bg | 8.34 | 3 | pass |
| warn mark on surface | 7.77 | 3 | pass |
| danger mark on bg | 6.43 | 3 | pass |
| danger mark on surface | 5.99 | 3 | pass |

</details>

<details>
<summary>Graphite light</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 16.26 | 4.5 | pass |
| ink on surface | 17.72 | 4.5 | pass |
| ink on surface2 | 15.02 | 4.5 | pass |
| ink on accent-soft | 14.81 | 4.5 | pass |
| sub on bg | 6.07 | 4.5 | pass |
| sub on surface | 6.61 | 4.5 | pass |
| sub on surface2 | 5.60 | 4.5 | pass |
| sub on accent-soft | 5.52 | 4.5 | pass |
| faint on bg | 4.58 | 4.5 | pass |
| faint on surface | 4.99 | 4.5 | pass |
| accent on bg | 5.95 | 4.5 | pass |
| accent on surface | 6.48 | 4.5 | pass |
| accent on surface2 | 5.49 | 4.5 | pass |
| accent on accent-soft | 5.42 | 4.5 | pass |
| accent on list-hover | 6.21 | 4.5 | pass |
| accent-hover on bg | 7.46 | 4.5 | pass |
| accent-hover on surface | 8.12 | 4.5 | pass |
| accent-hover on accent-soft | 6.79 | 4.5 | pass |
| accent-fg on accent | 6.48 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 5.42 | 4.5 | pass |
| accent-fg on primary button shade | 7.27 | 4.5 | pass |
| ok on bg | 5.17 | 4.5 | pass |
| ok on surface | 5.64 | 4.5 | pass |
| ok on its tint badge | 4.63 | 4.5 | pass |
| warn on bg | 5.27 | 4.5 | pass |
| warn on surface | 5.74 | 4.5 | pass |
| warn on its tint badge | 4.60 | 4.5 | pass |
| danger on bg | 5.15 | 4.5 | pass |
| danger on surface | 5.62 | 4.5 | pass |
| danger on its tint badge | 4.56 | 4.5 | pass |
| masthead link on masthead | 12.77 | 4.5 | pass |
| masthead chip text on chip | 10.27 | 4.5 | pass |
| tooltip text on masthead | 16.97 | 4.5 | pass |
| focus edge on masthead | 16.97 | 3 | pass |
| check mark and checked switch knob on accent | 6.48 | 3 | pass |
| unchecked switch knob on bg | 3.94 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 5.64 | 4.5 | pass |
| status-fg on ok button (hover) | 5.30 | 4.5 | pass |
| status-fg on danger button | 5.62 | 4.5 | pass |
| status-fg on danger button (hover) | 5.27 | 4.5 | pass |
| accent mark on bg | 5.95 | 3 | pass |
| accent mark on surface | 6.48 | 3 | pass |
| border2 control edge on bg | 3.12 | 3 | pass |
| border2 control edge on surface | 3.40 | 3 | pass |
| ok mark on bg | 5.17 | 3 | pass |
| ok mark on surface | 5.64 | 3 | pass |
| warn mark on bg | 5.27 | 3 | pass |
| warn mark on surface | 5.74 | 3 | pass |
| danger mark on bg | 5.15 | 3 | pass |
| danger mark on surface | 5.62 | 3 | pass |

</details>

<details>
<summary>Graphite dark</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 16.36 | 4.5 | pass |
| ink on surface | 15.17 | 4.5 | pass |
| ink on surface2 | 14.09 | 4.5 | pass |
| ink on accent-soft | 12.04 | 4.5 | pass |
| sub on bg | 7.43 | 4.5 | pass |
| sub on surface | 6.90 | 4.5 | pass |
| sub on surface2 | 6.40 | 4.5 | pass |
| sub on accent-soft | 5.47 | 4.5 | pass |
| faint on bg | 4.99 | 4.5 | pass |
| faint on surface | 4.62 | 4.5 | pass |
| accent on bg | 7.63 | 4.5 | pass |
| accent on surface | 7.08 | 4.5 | pass |
| accent on surface2 | 6.57 | 4.5 | pass |
| accent on accent-soft | 5.62 | 4.5 | pass |
| accent on list-hover | 6.57 | 4.5 | pass |
| accent-hover on bg | 9.37 | 4.5 | pass |
| accent-hover on surface | 8.69 | 4.5 | pass |
| accent-hover on accent-soft | 6.90 | 4.5 | pass |
| accent-fg on accent | 7.48 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 9.13 | 4.5 | pass |
| accent-fg on primary button shade | 6.58 | 4.5 | pass |
| ok on bg | 7.32 | 4.5 | pass |
| ok on surface | 6.79 | 4.5 | pass |
| ok on its tint badge | 5.48 | 4.5 | pass |
| warn on bg | 8.58 | 4.5 | pass |
| warn on surface | 7.96 | 4.5 | pass |
| warn on its tint badge | 5.97 | 4.5 | pass |
| danger on bg | 6.61 | 4.5 | pass |
| danger on surface | 6.13 | 4.5 | pass |
| danger on its tint badge | 5.04 | 4.5 | pass |
| masthead link on masthead | 12.90 | 4.5 | pass |
| masthead chip text on chip | 10.41 | 4.5 | pass |
| tooltip text on masthead | 17.17 | 4.5 | pass |
| focus edge on masthead | 17.17 | 3 | pass |
| check mark and checked switch knob on accent | 7.48 | 3 | pass |
| unchecked switch knob on bg | 6.85 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 7.17 | 4.5 | pass |
| status-fg on ok button (hover) | 7.74 | 4.5 | pass |
| status-fg on danger button | 6.48 | 4.5 | pass |
| status-fg on danger button (hover) | 6.99 | 4.5 | pass |
| accent mark on bg | 7.63 | 3 | pass |
| accent mark on surface | 7.08 | 3 | pass |
| border2 control edge on bg | 3.33 | 3 | pass |
| border2 control edge on surface | 3.09 | 3 | pass |
| ok mark on bg | 7.32 | 3 | pass |
| ok mark on surface | 6.79 | 3 | pass |
| warn mark on bg | 8.58 | 3 | pass |
| warn mark on surface | 7.96 | 3 | pass |
| danger mark on bg | 6.61 | 3 | pass |
| danger mark on surface | 6.13 | 3 | pass |

</details>

<details>
<summary>Dune light</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.94 | 4.5 | pass |
| ink on surface | 17.17 | 4.5 | pass |
| ink on surface2 | 14.49 | 4.5 | pass |
| ink on accent-soft | 14.38 | 4.5 | pass |
| sub on bg | 5.67 | 4.5 | pass |
| sub on surface | 6.10 | 4.5 | pass |
| sub on surface2 | 5.15 | 4.5 | pass |
| sub on accent-soft | 5.11 | 4.5 | pass |
| faint on bg | 4.57 | 4.5 | pass |
| faint on surface | 4.93 | 4.5 | pass |
| accent on bg | 5.37 | 4.5 | pass |
| accent on surface | 5.78 | 4.5 | pass |
| accent on surface2 | 4.88 | 4.5 | pass |
| accent on accent-soft | 4.84 | 4.5 | pass |
| accent on list-hover | 5.55 | 4.5 | pass |
| accent-hover on bg | 6.89 | 4.5 | pass |
| accent-hover on surface | 7.42 | 4.5 | pass |
| accent-hover on accent-soft | 6.22 | 4.5 | pass |
| accent-fg on accent | 5.78 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 4.76 | 4.5 | pass |
| accent-fg on primary button shade | 6.60 | 4.5 | pass |
| ok on bg | 5.23 | 4.5 | pass |
| ok on surface | 5.64 | 4.5 | pass |
| ok on its tint badge | 4.63 | 4.5 | pass |
| warn on bg | 5.33 | 4.5 | pass |
| warn on surface | 5.74 | 4.5 | pass |
| warn on its tint badge | 4.60 | 4.5 | pass |
| danger on bg | 5.21 | 4.5 | pass |
| danger on surface | 5.62 | 4.5 | pass |
| danger on its tint badge | 4.56 | 4.5 | pass |
| masthead link on masthead | 11.20 | 4.5 | pass |
| masthead chip text on chip | 8.79 | 4.5 | pass |
| tooltip text on masthead | 14.66 | 4.5 | pass |
| focus edge on masthead | 14.66 | 3 | pass |
| check mark and checked switch knob on accent | 5.78 | 3 | pass |
| unchecked switch knob on bg | 3.98 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 5.64 | 4.5 | pass |
| status-fg on ok button (hover) | 5.30 | 4.5 | pass |
| status-fg on danger button | 5.62 | 4.5 | pass |
| status-fg on danger button (hover) | 5.27 | 4.5 | pass |
| accent mark on bg | 5.37 | 3 | pass |
| accent mark on surface | 5.78 | 3 | pass |
| border2 control edge on bg | 3.04 | 3 | pass |
| border2 control edge on surface | 3.28 | 3 | pass |
| ok mark on bg | 5.23 | 3 | pass |
| ok mark on surface | 5.64 | 3 | pass |
| warn mark on bg | 5.33 | 3 | pass |
| warn mark on surface | 5.74 | 3 | pass |
| danger mark on bg | 5.21 | 3 | pass |
| danger mark on surface | 5.62 | 3 | pass |

</details>

<details>
<summary>Dune dark</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.74 | 4.5 | pass |
| ink on surface | 14.80 | 4.5 | pass |
| ink on surface2 | 13.74 | 4.5 | pass |
| ink on accent-soft | 11.38 | 4.5 | pass |
| sub on bg | 7.36 | 4.5 | pass |
| sub on surface | 6.92 | 4.5 | pass |
| sub on surface2 | 6.42 | 4.5 | pass |
| sub on accent-soft | 5.32 | 4.5 | pass |
| faint on bg | 4.85 | 4.5 | pass |
| faint on surface | 4.57 | 4.5 | pass |
| accent on bg | 9.35 | 4.5 | pass |
| accent on surface | 8.79 | 4.5 | pass |
| accent on surface2 | 8.16 | 4.5 | pass |
| accent on accent-soft | 6.76 | 4.5 | pass |
| accent on list-hover | 8.16 | 4.5 | pass |
| accent-hover on bg | 10.75 | 4.5 | pass |
| accent-hover on surface | 10.11 | 4.5 | pass |
| accent-hover on accent-soft | 7.77 | 4.5 | pass |
| accent-fg on accent | 9.30 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 10.95 | 4.5 | pass |
| accent-fg on primary button shade | 8.56 | 4.5 | pass |
| ok on bg | 7.21 | 4.5 | pass |
| ok on surface | 6.78 | 4.5 | pass |
| ok on its tint badge | 5.48 | 4.5 | pass |
| warn on bg | 8.45 | 4.5 | pass |
| warn on surface | 7.95 | 4.5 | pass |
| warn on its tint badge | 5.95 | 4.5 | pass |
| danger on bg | 6.52 | 4.5 | pass |
| danger on surface | 6.13 | 4.5 | pass |
| danger on its tint badge | 5.02 | 4.5 | pass |
| masthead link on masthead | 12.73 | 4.5 | pass |
| masthead chip text on chip | 10.23 | 4.5 | pass |
| tooltip text on masthead | 16.91 | 4.5 | pass |
| focus edge on masthead | 16.91 | 3 | pass |
| check mark and checked switch knob on accent | 9.30 | 3 | pass |
| unchecked switch knob on bg | 6.75 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 7.17 | 4.5 | pass |
| status-fg on ok button (hover) | 7.74 | 4.5 | pass |
| status-fg on danger button | 6.48 | 4.5 | pass |
| status-fg on danger button (hover) | 6.99 | 4.5 | pass |
| accent mark on bg | 9.35 | 3 | pass |
| accent mark on surface | 8.79 | 3 | pass |
| border2 control edge on bg | 3.33 | 3 | pass |
| border2 control edge on surface | 3.13 | 3 | pass |
| ok mark on bg | 7.21 | 3 | pass |
| ok mark on surface | 6.78 | 3 | pass |
| warn mark on bg | 8.45 | 3 | pass |
| warn mark on surface | 7.95 | 3 | pass |
| danger mark on bg | 6.52 | 3 | pass |
| danger mark on surface | 6.13 | 3 | pass |

</details>

<details>
<summary>Kelp light</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.35 | 4.5 | pass |
| ink on surface | 16.58 | 4.5 | pass |
| ink on surface2 | 14.18 | 4.5 | pass |
| ink on accent-soft | 14.25 | 4.5 | pass |
| sub on bg | 5.72 | 4.5 | pass |
| sub on surface | 6.18 | 4.5 | pass |
| sub on surface2 | 5.29 | 4.5 | pass |
| sub on accent-soft | 5.32 | 4.5 | pass |
| faint on bg | 4.57 | 4.5 | pass |
| faint on surface | 4.94 | 4.5 | pass |
| accent on bg | 5.45 | 4.5 | pass |
| accent on surface | 5.89 | 4.5 | pass |
| accent on surface2 | 5.03 | 4.5 | pass |
| accent on accent-soft | 5.06 | 4.5 | pass |
| accent on list-hover | 5.66 | 4.5 | pass |
| accent-hover on bg | 6.54 | 4.5 | pass |
| accent-hover on surface | 7.06 | 4.5 | pass |
| accent-hover on accent-soft | 6.07 | 4.5 | pass |
| accent-fg on accent | 5.89 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 4.61 | 4.5 | pass |
| accent-fg on primary button shade | 7.09 | 4.5 | pass |
| ok on bg | 5.22 | 4.5 | pass |
| ok on surface | 5.64 | 4.5 | pass |
| ok on its tint badge | 4.63 | 4.5 | pass |
| warn on bg | 5.32 | 4.5 | pass |
| warn on surface | 5.74 | 4.5 | pass |
| warn on its tint badge | 4.60 | 4.5 | pass |
| danger on bg | 5.20 | 4.5 | pass |
| danger on surface | 5.62 | 4.5 | pass |
| danger on its tint badge | 4.56 | 4.5 | pass |
| masthead link on masthead | 11.67 | 4.5 | pass |
| masthead chip text on chip | 9.23 | 4.5 | pass |
| tooltip text on masthead | 15.35 | 4.5 | pass |
| focus edge on masthead | 15.35 | 3 | pass |
| check mark and checked switch knob on accent | 5.89 | 3 | pass |
| unchecked switch knob on bg | 3.97 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 5.64 | 4.5 | pass |
| status-fg on ok button (hover) | 5.30 | 4.5 | pass |
| status-fg on danger button | 5.62 | 4.5 | pass |
| status-fg on danger button (hover) | 5.27 | 4.5 | pass |
| accent mark on bg | 5.45 | 3 | pass |
| accent mark on surface | 5.89 | 3 | pass |
| border2 control edge on bg | 3.05 | 3 | pass |
| border2 control edge on surface | 3.29 | 3 | pass |
| ok mark on bg | 5.22 | 3 | pass |
| ok mark on surface | 5.64 | 3 | pass |
| warn mark on bg | 5.32 | 3 | pass |
| warn mark on surface | 5.74 | 3 | pass |
| danger mark on bg | 5.20 | 3 | pass |
| danger mark on surface | 5.62 | 3 | pass |

</details>

<details>
<summary>Kelp dark</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.85 | 4.5 | pass |
| ink on surface | 14.79 | 4.5 | pass |
| ink on surface2 | 13.61 | 4.5 | pass |
| ink on accent-soft | 11.43 | 4.5 | pass |
| sub on bg | 7.39 | 4.5 | pass |
| sub on surface | 6.90 | 4.5 | pass |
| sub on surface2 | 6.35 | 4.5 | pass |
| sub on accent-soft | 5.33 | 4.5 | pass |
| faint on bg | 4.91 | 4.5 | pass |
| faint on surface | 4.58 | 4.5 | pass |
| accent on bg | 10.89 | 4.5 | pass |
| accent on surface | 10.17 | 4.5 | pass |
| accent on surface2 | 9.36 | 4.5 | pass |
| accent on accent-soft | 7.86 | 4.5 | pass |
| accent on list-hover | 9.36 | 4.5 | pass |
| accent-hover on bg | 12.44 | 4.5 | pass |
| accent-hover on surface | 11.61 | 4.5 | pass |
| accent-hover on accent-soft | 8.97 | 4.5 | pass |
| accent-fg on accent | 10.89 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 12.60 | 4.5 | pass |
| accent-fg on primary button shade | 10.22 | 4.5 | pass |
| ok on bg | 7.10 | 4.5 | pass |
| ok on surface | 6.62 | 4.5 | pass |
| ok on its tint badge | 5.29 | 4.5 | pass |
| warn on bg | 8.32 | 4.5 | pass |
| warn on surface | 7.77 | 4.5 | pass |
| warn on its tint badge | 5.82 | 4.5 | pass |
| danger on bg | 6.41 | 4.5 | pass |
| danger on surface | 5.99 | 4.5 | pass |
| danger on its tint badge | 4.94 | 4.5 | pass |
| masthead link on masthead | 13.39 | 4.5 | pass |
| masthead chip text on chip | 11.09 | 4.5 | pass |
| tooltip text on masthead | 17.95 | 4.5 | pass |
| focus edge on masthead | 17.95 | 3 | pass |
| check mark and checked switch knob on accent | 11.01 | 3 | pass |
| unchecked switch knob on bg | 6.65 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 7.17 | 4.5 | pass |
| status-fg on ok button (hover) | 7.74 | 4.5 | pass |
| status-fg on danger button | 6.48 | 4.5 | pass |
| status-fg on danger button (hover) | 6.99 | 4.5 | pass |
| accent mark on bg | 10.89 | 3 | pass |
| accent mark on surface | 10.17 | 3 | pass |
| border2 control edge on bg | 3.27 | 3 | pass |
| border2 control edge on surface | 3.05 | 3 | pass |
| ok mark on bg | 7.10 | 3 | pass |
| ok mark on surface | 6.62 | 3 | pass |
| warn mark on bg | 8.32 | 3 | pass |
| warn mark on surface | 7.77 | 3 | pass |
| danger mark on bg | 6.41 | 3 | pass |
| danger mark on surface | 5.99 | 3 | pass |

</details>

<details>
<summary>Urchin light</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 16.06 | 4.5 | pass |
| ink on surface | 17.51 | 4.5 | pass |
| ink on surface2 | 14.66 | 4.5 | pass |
| ink on accent-soft | 14.63 | 4.5 | pass |
| sub on bg | 6.05 | 4.5 | pass |
| sub on surface | 6.60 | 4.5 | pass |
| sub on surface2 | 5.53 | 4.5 | pass |
| sub on accent-soft | 5.51 | 4.5 | pass |
| faint on bg | 4.65 | 4.5 | pass |
| faint on surface | 5.07 | 4.5 | pass |
| accent on bg | 5.68 | 4.5 | pass |
| accent on surface | 6.20 | 4.5 | pass |
| accent on surface2 | 5.19 | 4.5 | pass |
| accent on accent-soft | 5.18 | 4.5 | pass |
| accent on list-hover | 5.92 | 4.5 | pass |
| accent-hover on bg | 7.26 | 4.5 | pass |
| accent-hover on surface | 7.91 | 4.5 | pass |
| accent-hover on accent-soft | 6.61 | 4.5 | pass |
| accent-fg on accent | 6.20 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 5.25 | 4.5 | pass |
| accent-fg on primary button shade | 6.86 | 4.5 | pass |
| ok on bg | 5.17 | 4.5 | pass |
| ok on surface | 5.64 | 4.5 | pass |
| ok on its tint badge | 4.63 | 4.5 | pass |
| warn on bg | 5.27 | 4.5 | pass |
| warn on surface | 5.74 | 4.5 | pass |
| warn on its tint badge | 4.60 | 4.5 | pass |
| danger on bg | 5.15 | 4.5 | pass |
| danger on surface | 5.62 | 4.5 | pass |
| danger on its tint badge | 4.56 | 4.5 | pass |
| masthead link on masthead | 12.09 | 4.5 | pass |
| masthead chip text on chip | 9.69 | 4.5 | pass |
| tooltip text on masthead | 16.00 | 4.5 | pass |
| focus edge on masthead | 16.00 | 3 | pass |
| check mark and checked switch knob on accent | 6.20 | 3 | pass |
| unchecked switch knob on bg | 3.94 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 5.64 | 4.5 | pass |
| status-fg on ok button (hover) | 5.30 | 4.5 | pass |
| status-fg on danger button | 5.62 | 4.5 | pass |
| status-fg on danger button (hover) | 5.27 | 4.5 | pass |
| accent mark on bg | 5.68 | 3 | pass |
| accent mark on surface | 6.20 | 3 | pass |
| border2 control edge on bg | 3.06 | 3 | pass |
| border2 control edge on surface | 3.34 | 3 | pass |
| ok mark on bg | 5.17 | 3 | pass |
| ok mark on surface | 5.64 | 3 | pass |
| warn mark on bg | 5.27 | 3 | pass |
| warn mark on surface | 5.74 | 3 | pass |
| danger mark on bg | 5.15 | 3 | pass |
| danger mark on surface | 5.62 | 3 | pass |

</details>

<details>
<summary>Urchin dark</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.64 | 4.5 | pass |
| ink on surface | 14.80 | 4.5 | pass |
| ink on surface2 | 13.70 | 4.5 | pass |
| ink on accent-soft | 12.19 | 4.5 | pass |
| sub on bg | 7.20 | 4.5 | pass |
| sub on surface | 6.82 | 4.5 | pass |
| sub on surface2 | 6.31 | 4.5 | pass |
| sub on accent-soft | 5.61 | 4.5 | pass |
| faint on bg | 4.86 | 4.5 | pass |
| faint on surface | 4.60 | 4.5 | pass |
| accent on bg | 7.90 | 4.5 | pass |
| accent on surface | 7.48 | 4.5 | pass |
| accent on surface2 | 6.92 | 4.5 | pass |
| accent on accent-soft | 6.16 | 4.5 | pass |
| accent on list-hover | 6.92 | 4.5 | pass |
| accent-hover on bg | 9.75 | 4.5 | pass |
| accent-hover on surface | 9.23 | 4.5 | pass |
| accent-hover on accent-soft | 7.60 | 4.5 | pass |
| accent-fg on accent | 7.90 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 9.52 | 4.5 | pass |
| accent-fg on primary button shade | 7.11 | 4.5 | pass |
| ok on bg | 7.24 | 4.5 | pass |
| ok on surface | 6.85 | 4.5 | pass |
| ok on its tint badge | 5.58 | 4.5 | pass |
| warn on bg | 8.49 | 4.5 | pass |
| warn on surface | 8.03 | 4.5 | pass |
| warn on its tint badge | 6.03 | 4.5 | pass |
| danger on bg | 6.54 | 4.5 | pass |
| danger on surface | 6.19 | 4.5 | pass |
| danger on its tint badge | 5.07 | 4.5 | pass |
| masthead link on masthead | 13.15 | 4.5 | pass |
| masthead chip text on chip | 10.75 | 4.5 | pass |
| tooltip text on masthead | 17.57 | 4.5 | pass |
| focus edge on masthead | 17.57 | 3 | pass |
| check mark and checked switch knob on accent | 7.83 | 3 | pass |
| unchecked switch knob on bg | 6.78 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 7.17 | 4.5 | pass |
| status-fg on ok button (hover) | 7.74 | 4.5 | pass |
| status-fg on danger button | 6.48 | 4.5 | pass |
| status-fg on danger button (hover) | 6.99 | 4.5 | pass |
| accent mark on bg | 7.90 | 3 | pass |
| accent mark on surface | 7.48 | 3 | pass |
| border2 control edge on bg | 3.24 | 3 | pass |
| border2 control edge on surface | 3.07 | 3 | pass |
| ok mark on bg | 7.24 | 3 | pass |
| ok mark on surface | 6.85 | 3 | pass |
| warn mark on bg | 8.49 | 3 | pass |
| warn mark on surface | 8.03 | 3 | pass |
| danger mark on bg | 6.54 | 3 | pass |
| danger mark on surface | 6.19 | 3 | pass |

</details>

<details>
<summary>Abyss light</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.91 | 4.5 | pass |
| ink on surface | 17.35 | 4.5 | pass |
| ink on surface2 | 14.66 | 4.5 | pass |
| ink on accent-soft | 14.44 | 4.5 | pass |
| sub on bg | 6.02 | 4.5 | pass |
| sub on surface | 6.57 | 4.5 | pass |
| sub on surface2 | 5.55 | 4.5 | pass |
| sub on accent-soft | 5.47 | 4.5 | pass |
| faint on bg | 4.55 | 4.5 | pass |
| faint on surface | 4.96 | 4.5 | pass |
| accent on bg | 6.34 | 4.5 | pass |
| accent on surface | 6.92 | 4.5 | pass |
| accent on surface2 | 5.85 | 4.5 | pass |
| accent on accent-soft | 5.76 | 4.5 | pass |
| accent on list-hover | 6.63 | 4.5 | pass |
| accent-hover on bg | 8.05 | 4.5 | pass |
| accent-hover on surface | 8.78 | 4.5 | pass |
| accent-hover on accent-soft | 7.31 | 4.5 | pass |
| accent-fg on accent | 6.92 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 5.78 | 4.5 | pass |
| accent-fg on primary button shade | 7.80 | 4.5 | pass |
| ok on bg | 5.17 | 4.5 | pass |
| ok on surface | 5.64 | 4.5 | pass |
| ok on its tint badge | 4.63 | 4.5 | pass |
| warn on bg | 5.27 | 4.5 | pass |
| warn on surface | 5.74 | 4.5 | pass |
| warn on its tint badge | 4.60 | 4.5 | pass |
| danger on bg | 5.15 | 4.5 | pass |
| danger on surface | 5.62 | 4.5 | pass |
| danger on its tint badge | 4.56 | 4.5 | pass |
| masthead link on masthead | 12.77 | 4.5 | pass |
| masthead chip text on chip | 10.41 | 4.5 | pass |
| tooltip text on masthead | 17.01 | 4.5 | pass |
| focus edge on masthead | 17.01 | 3 | pass |
| check mark and checked switch knob on accent | 6.92 | 3 | pass |
| unchecked switch knob on bg | 3.94 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 5.64 | 4.5 | pass |
| status-fg on ok button (hover) | 5.30 | 4.5 | pass |
| status-fg on danger button | 5.62 | 4.5 | pass |
| status-fg on danger button (hover) | 5.27 | 4.5 | pass |
| accent mark on bg | 6.34 | 3 | pass |
| accent mark on surface | 6.92 | 3 | pass |
| border2 control edge on bg | 3.08 | 3 | pass |
| border2 control edge on surface | 3.36 | 3 | pass |
| ok mark on bg | 5.17 | 3 | pass |
| ok mark on surface | 5.64 | 3 | pass |
| warn mark on bg | 5.27 | 3 | pass |
| warn mark on surface | 5.74 | 3 | pass |
| danger mark on bg | 5.15 | 3 | pass |
| danger mark on surface | 5.62 | 3 | pass |

</details>

<details>
<summary>Abyss dark</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 16.00 | 4.5 | pass |
| ink on surface | 15.14 | 4.5 | pass |
| ink on surface2 | 14.13 | 4.5 | pass |
| ink on accent-soft | 12.50 | 4.5 | pass |
| sub on bg | 7.34 | 4.5 | pass |
| sub on surface | 6.95 | 4.5 | pass |
| sub on surface2 | 6.48 | 4.5 | pass |
| sub on accent-soft | 5.74 | 4.5 | pass |
| faint on bg | 4.93 | 4.5 | pass |
| faint on surface | 4.66 | 4.5 | pass |
| accent on bg | 7.48 | 4.5 | pass |
| accent on surface | 7.07 | 4.5 | pass |
| accent on surface2 | 6.60 | 4.5 | pass |
| accent on accent-soft | 5.84 | 4.5 | pass |
| accent on list-hover | 6.60 | 4.5 | pass |
| accent-hover on bg | 9.42 | 4.5 | pass |
| accent-hover on surface | 8.91 | 4.5 | pass |
| accent-hover on accent-soft | 7.36 | 4.5 | pass |
| accent-fg on accent | 7.48 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 9.05 | 4.5 | pass |
| accent-fg on primary button shade | 6.58 | 4.5 | pass |
| ok on bg | 7.35 | 4.5 | pass |
| ok on surface | 6.96 | 4.5 | pass |
| ok on its tint badge | 5.64 | 4.5 | pass |
| warn on bg | 8.62 | 4.5 | pass |
| warn on surface | 8.16 | 4.5 | pass |
| warn on its tint badge | 6.21 | 4.5 | pass |
| danger on bg | 6.64 | 4.5 | pass |
| danger on surface | 6.29 | 4.5 | pass |
| danger on its tint badge | 5.22 | 4.5 | pass |
| masthead link on masthead | 13.87 | 4.5 | pass |
| masthead chip text on chip | 11.77 | 4.5 | pass |
| tooltip text on masthead | 18.70 | 4.5 | pass |
| focus edge on masthead | 18.70 | 3 | pass |
| check mark and checked switch knob on accent | 7.30 | 3 | pass |
| unchecked switch knob on bg | 6.89 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 7.17 | 4.5 | pass |
| status-fg on ok button (hover) | 7.74 | 4.5 | pass |
| status-fg on danger button | 6.48 | 4.5 | pass |
| status-fg on danger button (hover) | 6.99 | 4.5 | pass |
| accent mark on bg | 7.48 | 3 | pass |
| accent mark on surface | 7.07 | 3 | pass |
| border2 control edge on bg | 3.24 | 3 | pass |
| border2 control edge on surface | 3.07 | 3 | pass |
| ok mark on bg | 7.35 | 3 | pass |
| ok mark on surface | 6.96 | 3 | pass |
| warn mark on bg | 8.62 | 3 | pass |
| warn mark on surface | 8.16 | 3 | pass |
| danger mark on bg | 6.64 | 3 | pass |
| danger mark on surface | 6.29 | 3 | pass |

</details>

<details>
<summary>Beacon light</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.97 | 4.5 | pass |
| ink on surface | 17.29 | 4.5 | pass |
| ink on surface2 | 14.72 | 4.5 | pass |
| ink on accent-soft | 15.00 | 4.5 | pass |
| sub on bg | 5.97 | 4.5 | pass |
| sub on surface | 6.47 | 4.5 | pass |
| sub on surface2 | 5.50 | 4.5 | pass |
| sub on accent-soft | 5.61 | 4.5 | pass |
| faint on bg | 4.62 | 4.5 | pass |
| faint on surface | 5.00 | 4.5 | pass |
| accent on bg | 5.10 | 4.5 | pass |
| accent on surface | 5.52 | 4.5 | pass |
| accent on surface2 | 4.70 | 4.5 | pass |
| accent on accent-soft | 4.79 | 4.5 | pass |
| accent on list-hover | 5.28 | 4.5 | pass |
| accent-hover on bg | 6.38 | 4.5 | pass |
| accent-hover on surface | 6.91 | 4.5 | pass |
| accent-hover on accent-soft | 5.99 | 4.5 | pass |
| accent-fg on accent | 5.52 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 4.57 | 4.5 | pass |
| accent-fg on primary button shade | 6.22 | 4.5 | pass |
| ok on bg | 11.33 | 4.5 | pass |
| ok on surface | 12.27 | 4.5 | pass |
| ok on its tint badge | 9.47 | 4.5 | pass |
| warn on bg | 6.29 | 4.5 | pass |
| warn on surface | 6.81 | 4.5 | pass |
| warn on its tint badge | 5.38 | 4.5 | pass |
| danger on bg | 7.93 | 4.5 | pass |
| danger on surface | 8.59 | 4.5 | pass |
| danger on its tint badge | 6.66 | 4.5 | pass |
| masthead link on masthead | 11.93 | 4.5 | pass |
| masthead chip text on chip | 9.51 | 4.5 | pass |
| tooltip text on masthead | 15.75 | 4.5 | pass |
| focus edge on masthead | 15.75 | 3 | pass |
| check mark and checked switch knob on accent | 5.52 | 3 | pass |
| unchecked switch knob on bg | 3.96 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 12.27 | 4.5 | pass |
| status-fg on ok button (hover) | 11.88 | 4.5 | pass |
| status-fg on danger button | 8.59 | 4.5 | pass |
| status-fg on danger button (hover) | 8.17 | 4.5 | pass |
| accent mark on bg | 5.10 | 3 | pass |
| accent mark on surface | 5.52 | 3 | pass |
| border2 control edge on bg | 3.08 | 3 | pass |
| border2 control edge on surface | 3.33 | 3 | pass |
| ok mark on bg | 11.33 | 3 | pass |
| ok mark on surface | 12.27 | 3 | pass |
| warn mark on bg | 6.29 | 3 | pass |
| warn mark on surface | 6.81 | 3 | pass |
| danger mark on bg | 7.93 | 3 | pass |
| danger mark on surface | 8.59 | 3 | pass |

</details>

<details>
<summary>Beacon dark</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.79 | 4.5 | pass |
| ink on surface | 14.89 | 4.5 | pass |
| ink on surface2 | 13.86 | 4.5 | pass |
| ink on accent-soft | 11.03 | 4.5 | pass |
| sub on bg | 7.39 | 4.5 | pass |
| sub on surface | 6.96 | 4.5 | pass |
| sub on surface2 | 6.48 | 4.5 | pass |
| sub on accent-soft | 5.16 | 4.5 | pass |
| faint on bg | 4.91 | 4.5 | pass |
| faint on surface | 4.63 | 4.5 | pass |
| accent on bg | 8.16 | 4.5 | pass |
| accent on surface | 7.69 | 4.5 | pass |
| accent on surface2 | 7.16 | 4.5 | pass |
| accent on accent-soft | 5.70 | 4.5 | pass |
| accent on list-hover | 7.16 | 4.5 | pass |
| accent-hover on bg | 9.66 | 4.5 | pass |
| accent-hover on surface | 9.11 | 4.5 | pass |
| accent-hover on accent-soft | 6.75 | 4.5 | pass |
| accent-fg on accent | 8.16 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 9.85 | 4.5 | pass |
| accent-fg on primary button shade | 7.27 | 4.5 | pass |
| ok on bg | 14.35 | 4.5 | pass |
| ok on surface | 13.53 | 4.5 | pass |
| ok on its tint badge | 9.59 | 4.5 | pass |
| warn on bg | 11.34 | 4.5 | pass |
| warn on surface | 10.69 | 4.5 | pass |
| warn on its tint badge | 7.58 | 4.5 | pass |
| danger on bg | 6.24 | 4.5 | pass |
| danger on surface | 5.88 | 4.5 | pass |
| danger on its tint badge | 4.87 | 4.5 | pass |
| masthead link on masthead | 13.74 | 4.5 | pass |
| masthead chip text on chip | 11.52 | 4.5 | pass |
| tooltip text on masthead | 18.48 | 4.5 | pass |
| focus edge on masthead | 18.48 | 3 | pass |
| check mark and checked switch knob on accent | 8.09 | 3 | pass |
| unchecked switch knob on bg | 6.78 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 14.23 | 4.5 | pass |
| status-fg on ok button (hover) | 15.46 | 4.5 | pass |
| status-fg on danger button | 6.18 | 4.5 | pass |
| status-fg on danger button (hover) | 6.66 | 4.5 | pass |
| accent mark on bg | 8.16 | 3 | pass |
| accent mark on surface | 7.69 | 3 | pass |
| border2 control edge on bg | 3.29 | 3 | pass |
| border2 control edge on surface | 3.10 | 3 | pass |
| ok mark on bg | 14.35 | 3 | pass |
| ok mark on surface | 13.53 | 3 | pass |
| warn mark on bg | 11.34 | 3 | pass |
| warn mark on surface | 10.69 | 3 | pass |
| danger mark on bg | 6.24 | 3 | pass |
| danger mark on surface | 5.88 | 3 | pass |

</details>

<details>
<summary>Anemone light</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 16.27 | 4.5 | pass |
| ink on surface | 17.62 | 4.5 | pass |
| ink on surface2 | 14.86 | 4.5 | pass |
| ink on accent-soft | 14.97 | 4.5 | pass |
| sub on bg | 6.37 | 4.5 | pass |
| sub on surface | 6.90 | 4.5 | pass |
| sub on surface2 | 5.82 | 4.5 | pass |
| sub on accent-soft | 5.86 | 4.5 | pass |
| faint on bg | 4.57 | 4.5 | pass |
| faint on surface | 4.95 | 4.5 | pass |
| accent on bg | 6.98 | 4.5 | pass |
| accent on surface | 7.56 | 4.5 | pass |
| accent on surface2 | 6.38 | 4.5 | pass |
| accent on accent-soft | 6.42 | 4.5 | pass |
| accent on list-hover | 7.27 | 4.5 | pass |
| accent-hover on bg | 8.47 | 4.5 | pass |
| accent-hover on surface | 9.17 | 4.5 | pass |
| accent-hover on accent-soft | 7.80 | 4.5 | pass |
| accent-fg on accent | 7.56 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 6.39 | 4.5 | pass |
| accent-fg on primary button shade | 8.45 | 4.5 | pass |
| ok on bg | 12.22 | 4.5 | pass |
| ok on surface | 13.23 | 4.5 | pass |
| ok on its tint badge | 10.09 | 4.5 | pass |
| warn on bg | 9.50 | 4.5 | pass |
| warn on surface | 10.29 | 4.5 | pass |
| warn on its tint badge | 7.77 | 4.5 | pass |
| danger on bg | 5.39 | 4.5 | pass |
| danger on surface | 5.83 | 4.5 | pass |
| danger on its tint badge | 4.69 | 4.5 | pass |
| masthead link on masthead | 12.22 | 4.5 | pass |
| masthead chip text on chip | 9.82 | 4.5 | pass |
| tooltip text on masthead | 16.18 | 4.5 | pass |
| focus edge on masthead | 16.18 | 3 | pass |
| check mark and checked switch knob on accent | 7.56 | 3 | pass |
| unchecked switch knob on bg | 3.96 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 13.23 | 4.5 | pass |
| status-fg on ok button (hover) | 12.85 | 4.5 | pass |
| status-fg on danger button | 5.83 | 4.5 | pass |
| status-fg on danger button (hover) | 5.48 | 4.5 | pass |
| accent mark on bg | 6.98 | 3 | pass |
| accent mark on surface | 7.56 | 3 | pass |
| border2 control edge on bg | 3.09 | 3 | pass |
| border2 control edge on surface | 3.34 | 3 | pass |
| ok mark on bg | 12.22 | 3 | pass |
| ok mark on surface | 13.23 | 3 | pass |
| warn mark on bg | 9.50 | 3 | pass |
| warn mark on surface | 10.29 | 3 | pass |
| danger mark on bg | 5.39 | 3 | pass |
| danger mark on surface | 5.83 | 3 | pass |

</details>

<details>
<summary>Anemone dark</summary>

| Pair | Ratio | Minimum | Result |
|------|-------|---------|--------|
| ink on bg | 15.94 | 4.5 | pass |
| ink on surface | 15.13 | 4.5 | pass |
| ink on surface2 | 14.20 | 4.5 | pass |
| ink on accent-soft | 11.81 | 4.5 | pass |
| sub on bg | 7.40 | 4.5 | pass |
| sub on surface | 7.02 | 4.5 | pass |
| sub on surface2 | 6.59 | 4.5 | pass |
| sub on accent-soft | 5.48 | 4.5 | pass |
| faint on bg | 4.80 | 4.5 | pass |
| faint on surface | 4.56 | 4.5 | pass |
| accent on bg | 6.33 | 4.5 | pass |
| accent on surface | 6.01 | 4.5 | pass |
| accent on surface2 | 5.64 | 4.5 | pass |
| accent on accent-soft | 4.70 | 4.5 | pass |
| accent on list-hover | 5.64 | 4.5 | pass |
| accent-hover on bg | 7.98 | 4.5 | pass |
| accent-hover on surface | 7.58 | 4.5 | pass |
| accent-hover on accent-soft | 5.92 | 4.5 | pass |
| accent-fg on accent | 6.33 | 4.5 | pass |
| accent-fg on primary button highlight (hover) | 7.96 | 4.5 | pass |
| accent-fg on primary button shade | 5.42 | 4.5 | pass |
| ok on bg | 11.54 | 4.5 | pass |
| ok on surface | 10.95 | 4.5 | pass |
| ok on its tint badge | 8.17 | 4.5 | pass |
| warn on bg | 14.04 | 4.5 | pass |
| warn on surface | 13.33 | 4.5 | pass |
| warn on its tint badge | 9.05 | 4.5 | pass |
| danger on bg | 7.98 | 4.5 | pass |
| danger on surface | 7.58 | 4.5 | pass |
| danger on its tint badge | 6.04 | 4.5 | pass |
| masthead link on masthead | 13.89 | 4.5 | pass |
| masthead chip text on chip | 11.79 | 4.5 | pass |
| tooltip text on masthead | 18.73 | 4.5 | pass |
| focus edge on masthead | 18.73 | 3 | pass |
| check mark and checked switch knob on accent | 6.22 | 3 | pass |
| unchecked switch knob on bg | 6.84 | 3 | pass |
| log-ink on log-bg | 13.80 | 4.5 | pass |
| log-time on log-bg | 4.62 | 4.5 | pass |
| log-proc on log-bg | 7.64 | 4.5 | pass |
| log-warn on log-bg | 8.59 | 4.5 | pass |
| log-err on log-bg | 6.62 | 4.5 | pass |
| status-fg on ok button | 11.33 | 4.5 | pass |
| status-fg on ok button (hover) | 12.30 | 4.5 | pass |
| status-fg on danger button | 7.84 | 4.5 | pass |
| status-fg on danger button (hover) | 8.47 | 4.5 | pass |
| accent mark on bg | 6.33 | 3 | pass |
| accent mark on surface | 6.01 | 3 | pass |
| border2 control edge on bg | 3.27 | 3 | pass |
| border2 control edge on surface | 3.11 | 3 | pass |
| ok mark on bg | 11.54 | 3 | pass |
| ok mark on surface | 10.95 | 3 | pass |
| warn mark on bg | 14.04 | 3 | pass |
| warn mark on surface | 13.33 | 3 | pass |
| danger mark on bg | 7.98 | 3 | pass |
| danger mark on surface | 7.58 | 3 | pass |

</details>
<!-- /generated:results -->
