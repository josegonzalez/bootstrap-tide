# bootstrap-tide

bootstrap-tide is a theme layer for stock Bootstrap 5.3: one CSS file that restyles Bootstrap's own classes with IBM Plex type, soft corners, grain-finish primary buttons and a filled masthead. It ships nine palettes, each with a light and a dark mode, two of them built for color-blind readers.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/tide-dark.png">
  <img src="docs/screenshots/tide-light.png" alt="The bootstrap-tide showcase page, shown in light or dark mode to match your system setting">
</picture>

## Installation

Clone the repository and copy `theme.css` into your project:

```sh
git clone https://github.com/josegonzalez/bootstrap-tide.git
cp bootstrap-tide/theme.css assets/css/theme.css
```

See the [Getting started](docs/getting-started.md#installation) guide for load order and fonts.

Once installed, load `theme.css` after Bootstrap's CSS and write normal Bootstrap markup.

## Usage

Load Bootstrap 5.3 first and `theme.css` second:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="assets/css/theme.css">
```

Pick the color mode with Bootstrap's own attribute on `<html>`:

```html
<html data-bs-theme="dark">
```

Pick a palette with `data-tide-palette` on the same element, or leave it off for Tide:

```html
<html data-bs-theme="dark" data-tide-palette="harbor">
```

Use stock Bootstrap classes, and add `masthead` to a navbar for the filled top bar:

```html
<nav class="navbar masthead">
  <a class="navbar-brand" href="/">Example</a>
</nav>
<button class="btn btn-primary" type="button">Continue</button>
```

Check contrast after changing any color:

```sh
node scripts/contrast.mjs theme.css
```

See the [command reference](docs/command-reference.md) for all flags and options.

## Documentation

- [Getting started](docs/getting-started.md) - why bootstrap-tide, installation, and your first themed page
- [Command reference](docs/command-reference.md) - the three maintenance scripts and their flags
- [Palettes](docs/palettes.md) - screenshots and color values for all nine palettes
- [Components](docs/components.md) - the classes and attributes that unlock the theme-specific looks
- [Custom palettes](docs/custom-palettes.md) - changing the accent, adding a palette, and regenerating the docs
- [Accessibility](docs/accessibility.md) - what the theme guarantees, what it leaves to you, and what was never tested
- [Agent prompt](docs/agent-prompt.md) - a prompt for building UI with the theme in Cursor or Claude Code

## License

[MIT](LICENSE)
