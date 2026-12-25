# Accessibility

bootstrap-tide was reviewed against WCAG 2.2 level AA. This guide says what the theme guarantees, what it leaves to the page you build, and what was never tested.

A theme can only guarantee what it draws: colors, focus rings, motion. Structure, labels and names come from your markup, so a page built with bootstrap-tide still needs its own review.

## Contrast

Every palette is checked in both modes: 4.5:1 for text and 3:1 for control edges and for marks that carry meaning without text, such as the focus ring edge, check marks and switch knobs.

The check runs on the `--tide-*` tokens, so it has to be rerun after any color change. A color that looks fine can still fail as link text or as text on a tinted badge.

```sh
node scripts/contrast.mjs theme.css
```

<!-- generated:contrast-summary -->
Contrast: all 9 palettes pass in both modes, 990 of 990 checked pairs (55 pairs for each of the 18 palette and mode combinations).
<!-- /generated:contrast-summary -->

- The 3:1 allowance for large text is not used. All text is held to 4.5:1.
- The primary button's grain finish is modeled: the text is checked against the lightest and darkest fill the gradient produces, with the hover brightness applied.
- `--tide-border`, the hairline on cards, tables and list groups, is below 3:1 by design. These lines separate content; none of them is the only way to identify a control. Control edges use `--tide-border2`, which is checked.
- Disabled controls are exempt from the minimums and are not checked.

## Focus, layout and motion

These hold for every palette, because they do not depend on color values.

- **Focus.** Every control gets a visible ring. It is white on the masthead, drawn as an outline in forced-colors mode, and kept clear of a sticky or fixed masthead with `scroll-padding-top`.
- **Layout.** The showcase page reflows at 320 CSS px with no horizontal scroll and survives the WCAG text spacing overrides. Its targets meet the 24px minimum or the spacing exception.
- **Motion.** The shimmer, pulse and press effects stop under `prefers-reduced-motion: reduce`. Nothing loops for more than five seconds outside a loading state.

## Color blindness

In seven of the nine palettes the green, amber and red status colors are hard to tell apart with a color vision deficiency. Beacon and Anemone use status colors that stay distinct; choose one of them when that matters.

WCAG does not require status colors to be distinguishable, only that color is not the sole cue. The table goes further and measures it. Each palette's accent and three status colors are compared in pairs under simulated protanopia, deuteranopia and tritanopia, as a distance in OKLab where about 0.02 is just noticeable. A palette counts as distinct when every pair stays at least 0.1 apart.

```sh
node scripts/contrast.mjs theme.css --cvd
```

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

- "Lightness only" is the separation left with no color vision at all. It is reported but is not part of the verdict. Even in Beacon and Anemone it is small, so labels are still the dependable cue there.
- The seven original palettes were left as they are, because a distinct set needs different hues (for example a dark green, an olive and a magenta in light mode) and that would have changed every palette's look.
- In Tide's light mode the accent sits close to `danger`. A primary and a destructive button are told apart by their labels.
- The 0.1 threshold is a working choice, not a standard, and the simulations are a model. Nothing here was checked by a color-blind person.
- The check and exclamation icons inside validated form fields are Bootstrap's own green and red images in every palette.

## What is left to you

The theme never relies on color alone, but only if your markup supplies the second cue. `index.html` shows the pattern for each of these.

- **Status.** Put a word or an icon with every status color: text in a badge, a message under an invalid field.
- **Labels and names.** Tie every input to a `<label>`, and give icon-only buttons an `aria-label`.
- **Structure.** Make card titles real headings, and name groups such as navigation, pagination and segmented controls.
- **Busy buttons.** Ignore activation while a button is busy; see [Components](components.md#busy-button).
- **New rules.** The checker reads tokens. A rule you add that hardcodes a color is not checked.

## Not covered

These were not tested, so treat them as unknown, not as passing.

- **Assistive technology.** Nothing was tested with a screen reader, voice control or a switch device, and no keyboard walk-through was done by hand.
- **Bootstrap's own behavior.** Focus trapping in the modal and drawer, arrow keys in tabs and dropdowns, and tooltip and popover behavior on hover and focus come from Bootstrap's script and were not tested.
- **Closed content.** The modal, drawer, toast, popover, open dropdown, open accordion and inactive settings panes were not part of the rendered measurements.
- **Other browsers.** Everything rendered was checked in Chrome only. The forced-colors result comes from Chrome's emulation, not from Windows.
- **Rendered pixels.** Contrast is computed from the tokens, not sampled from the screen, and the fine noise of the grain finish is not modeled, only the gradient under it.
- **Some pairs.** Status colors and `--tide-accent-hover` on `--tide-surface2`, and the range slider track, are not checked.
- **Stock Bootstrap colors.** `.btn-warning`, `.btn-info` and the contextual alerts other than `.alert-primary` keep Bootstrap's colors and were not checked.

## See also

- [Command reference](command-reference.md#scriptscontrastmjs) - every flag of the contrast checker
- [Palettes](palettes.md) - Beacon and Anemone, with their own status colors
- [Custom palettes](custom-palettes.md#own-status-colors) - making your own palette enforce the color blindness check
