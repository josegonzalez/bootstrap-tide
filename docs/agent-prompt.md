# Agent prompt

This is a prompt to paste into Cursor or Claude Code when you want a coding agent to build UI with bootstrap-tide. Use it once `theme.css` is in your repository.

Without it, an agent tends to treat a themed project like stock Bootstrap: it hardcodes hex colors, adds its own CSS, or puts white text on an accent fill that is light in dark mode. The prompt states the theme's rules up front so the output matches the rest of your UI.

## The prompt

Paste everything in the block below. It refers to `theme.css` and to `index.html`, the showcase page, so copy `index.html` into the repository as well if you want the agent to follow its markup.

```markdown
This project uses bootstrap-tide, a theme for Bootstrap 5.3. It is a theme layer in `theme.css` that restyles stock Bootstrap. Read `theme.css` before writing UI.

Rules:

- Use plain Bootstrap 5.3 markup and components only. No other component library, and no bespoke CSS unless I ask. The theme styles stock classes; don't fight it.
- Ensure Bootstrap's CSS loads first and `theme.css` loads after it. Interactive components need the Bootstrap JS bundle.
- Color mode is Bootstrap-native: `data-bs-theme="light"` or `"dark"` on `<html>`. Support both. Don't hardcode colors; rely on the theme tokens.
- The palette is `data-tide-palette` on `<html>` (absent for Tide). Don't hardcode it in components.
- Do not invent hex colors. All color comes from the `--tide-*` custom properties (mapped onto `--bs-*`) in `theme.css`. If a color has to change, change the tokens in both the light and dark blocks and run `node scripts/contrast.mjs theme.css`.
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

When you add UI, match the look already established by `index.html`.
```

- The line about `node scripts/contrast.mjs theme.css` only works if you also copied `scripts/contrast.mjs`. Remove that sentence if you did not.
- The prompt names the conventions but not their reasons. Those are in [Components](components.md).

## See also

- [Components](components.md) - the conventions in the prompt, with complete markup
- [Getting started](getting-started.md) - installing the theme before you hand the prompt to an agent
- [Accessibility](accessibility.md#what-is-left-to-you) - the markup rules the prompt asks the agent to follow
