# Getting started

This guide explains what bootstrap-tide is for, how to add it to a project, and how to get a first themed page on screen.

## Why bootstrap-tide

bootstrap-tide is one CSS file, `theme.css`, that you load after Bootstrap 5.3. It restyles Bootstrap's own classes: IBM Plex type, soft corners, grain-finish primary buttons, a glow on hover, an accent focus ring, a filled masthead, and a top-centered "swell" background wash.

The usual way to restyle Bootstrap is to rebuild it from Sass with your own variables, which adds a build step and ties you to Bootstrap's source. bootstrap-tide overrides Bootstrap's CSS custom properties and a handful of component selectors instead, so it works with the prebuilt Bootstrap file from a CDN and your markup stays plain Bootstrap.

It ships nine palettes, each with a light and a dark mode. You switch between them with an attribute, not by swapping files.

## Installation

bootstrap-tide has no package and no CDN build. You copy `theme.css` into your project.

Copying one file keeps the theme under your control: there is nothing to update behind your back, and you can change a color in place.

```sh
git clone https://github.com/josegonzalez/bootstrap-tide.git
cp bootstrap-tide/theme.css assets/css/theme.css
```

- `theme.css` is the only file you need at runtime.
- `index.html` in the repository is a showcase page with every themed component, a palette picker and a light and dark toggle. It is a reference to copy markup from, not something to deploy.
- bootstrap-tide is built against Bootstrap 5.3.3 and should work on any 5.3.x. It is not compatible with Bootstrap 4, which has a different variable system.

## Your first themed page

Load Bootstrap's CSS first and `theme.css` second, then set the color mode on `<html>`.

The order matters because the theme overrides Bootstrap. If `theme.css` loads first, Bootstrap's own values win and the page looks like stock Bootstrap.

```html
<!doctype html>
<html lang="en" data-bs-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Example</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="assets/css/theme.css">
</head>
<body>
  <nav class="navbar masthead">
    <div class="container">
      <a class="navbar-brand" href="/">Example</a>
    </div>
  </nav>
  <main class="container py-4">
    <h1>Hello</h1>
    <button class="btn btn-primary" type="button">Continue</button>
  </main>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
```

- The IBM Plex Sans and Mono webfonts are pulled in by an `@import` at the top of `theme.css`, so no font tags are needed.
- If your build inlines or bundles CSS, keep that `@import` at the very top of the output, or move the fonts to a `<link>` in `<head>`. An `@import` that is not at the top of a stylesheet is ignored.
- The background swell is applied to `<body>` automatically.

## Color mode

The mode is Bootstrap's own `data-bs-theme` attribute on `<html>`, set to `light` or `dark`.

bootstrap-tide reuses Bootstrap's attribute so that Bootstrap's components and the theme always agree on the mode. A separate theme attribute could drift out of step with it.

```html
<html data-bs-theme="dark">
```

Toggle it at runtime by setting the attribute:

```js
const root = document.documentElement;
root.setAttribute('data-bs-theme', root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
```

## Palette

The palette is the `data-tide-palette` attribute on the same element. Leave it off for Tide, the default.

Every palette lives in the same `theme.css`, so switching is an attribute change with no extra request.

```html
<html data-bs-theme="dark" data-tide-palette="harbor">
```

The values are `harbor`, `graphite`, `dune`, `kelp`, `urchin`, `abyss`, `beacon` and `anemone`. Switch at runtime by setting or removing the attribute:

```js
document.documentElement.setAttribute('data-tide-palette', 'kelp');
document.documentElement.removeAttribute('data-tide-palette'); // back to Tide
```

## See also

- [Palettes](palettes.md) - what each palette looks like, with its color values
- [Components](components.md) - the classes that unlock the masthead, the segmented control and the other theme-specific looks
- [Accessibility](accessibility.md#color-blindness) - which palettes to choose when status colors must stay distinct
