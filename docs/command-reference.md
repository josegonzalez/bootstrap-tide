# Command reference

bootstrap-tide has no command-line tool of its own. It has three maintenance scripts in `scripts/`, which you run from the repository root after changing a color, a palette or the showcase page.

You do not need any of them to use the theme. They exist so that a color change is checked and the docs stay in step with `theme.css`.

Run them in this order, because the screenshots and tables should only be regenerated from colors that pass:

```sh
node scripts/contrast.mjs theme.css
scripts/screenshots.sh
node scripts/docs.mjs
```

## scripts/contrast.mjs

`contrast.mjs` checks every foreground and background pair the theme draws against WCAG 2.2 AA, for every palette in both modes. Run it after changing any color.

It reads the `--tide-*` tokens straight out of `theme.css`, so it catches a failing pair before you look at the page. It needs Node.js and has no dependencies.

```sh
node scripts/contrast.mjs theme.css
```

Example output:

```text
pass tide light: 55/55
pass tide dark: 55/55
pass harbor light: 55/55
pass harbor dark: 55/55
```

| Argument or flag | Description |
|------------------|-------------|
| `[file]` | Path to the theme file. Defaults to `theme.css` in the current directory, so pass it when you run the script from somewhere else. |
| (no flag) | Prints one line per palette and mode and exits with status 1 if any pair fails, so it can gate a commit or a CI job. |
| `--markdown` | Prints every checked pair with its ratio and minimum as markdown tables. Use it to see which pair failed and by how much. |
| `--swatches` | Prints each palette's color values as markdown tables. |
| `--cvd` | Prints the color blindness report: how far apart the accent and the status colors stay under protanopia, deuteranopia and tritanopia. It is informational and does not change the exit status. |

- Text pairs are held to 4.5:1. Control edges and marks that carry meaning without text are held to 3:1.
- It also fails when an `-rgb` token does not match its hex token, when a palette's dark block is missing a token its light block sets, or when a palette that declares `--tide-cvd-safe` has two of its accent and status colors closer than 0.1.

## scripts/screenshots.sh

`screenshots.sh` re-renders the images in `docs/screenshots/` with headless Chrome. Run it after changing a color, a palette or `index.html`.

It reads the palette list from `theme.css`, so a new palette is picked up without editing the script.

```sh
scripts/screenshots.sh
```

Example output:

```text
wrote docs/screenshots/tide-light.png
wrote docs/screenshots/tide-dark.png
```

| Argument or variable | Description |
|----------------------|-------------|
| `[palette ...]` | Palette names to render, for example `scripts/screenshots.sh harbor dune`. With no names it renders every palette, which takes longer. |
| `CHROME` | Path to the browser binary. Set it when Chrome or Chromium is not in a standard location; otherwise the script finds it. |

- It needs Chrome or Chromium, and network access, because the page loads Bootstrap and the fonts from their CDNs.
- Each image is the top 1280x1000 of `index.html?palette=<name>&mode=<light|dark>`, written to `docs/screenshots/<palette>-<mode>.png`.
- It exits with a non-zero status if an image comes out empty.

## scripts/docs.mjs

`docs.mjs` rewrites the generated parts of the docs from `theme.css`. Run it last, after the colors pass and the screenshots are current.

Without it, the color values in the docs would have to be copied by hand and would drift from the theme.

```sh
node scripts/docs.mjs
```

Example output:

```text
docs/palettes.md: updated
docs/accessibility.md: up to date
docs/swatches/: updated (235 colors)
```

| Flag | Description |
|------|-------------|
| (no flag) | Rewrites the generated regions in place and updates `docs/swatches/`. |
| `--check` | Changes nothing and exits with status 1 if a file or `docs/swatches/` is out of date. Use it in CI to catch a color change that was committed without regenerating. |

- It rewrites only the regions between `<!-- generated:NAME -->` and `<!-- /generated:NAME -->` markers: the palette sections in [palettes.md](palettes.md), and the contrast count and the color blindness table in [accessibility.md](accessibility.md). Everything outside the markers is written by hand and left alone.
- It writes one SVG chip to `docs/swatches/` for each color in the palette tables and removes chips that are no longer used.
- A palette's one-line description comes from the `/* Name - description */` comment above its block in `theme.css`.

## See also

- [Custom palettes](custom-palettes.md#adding-a-palette) - the full sequence for adding a palette, which uses all three scripts
- [Accessibility](accessibility.md#contrast) - what the contrast check covers and what it does not
