# Components

bootstrap-tide has no component library of its own. It styles Bootstrap's stock classes (`.btn`, `.card`, `.nav-*`, `.form-control`, `.badge`, `.modal`, `.toast` and the rest), so most pages need nothing beyond normal Bootstrap markup. This guide covers the few classes and attributes that unlock a theme-specific look.

For complete markup of every component, open `index.html` from the repository. It is the reference to copy from.

## Theme conventions

Each of these is a class or attribute you add to otherwise standard Bootstrap markup.

They are opt-in so that the theme does not change the meaning of a stock class. A plain `.navbar` or `.nav-pills` keeps its Bootstrap look until you ask for the themed one.

```html
<nav class="navbar masthead">
  <div class="container">
    <a class="navbar-brand" href="/">Example</a>
  </div>
</nav>

<div class="tide-grid">
  <div class="card tide-hover">
    <div class="card-body">
      <span class="badge tint-ok">active</span>
    </div>
  </div>
</div>
```

| Want | Use | Notes |
|------|-----|-------|
| Filled top bar | `<nav class="navbar masthead">` | Stays dark in both modes. Controls inside it get a white focus ring, because the accent ring does not show against the fill. |
| Primary button | `<button class="btn btn-primary">` | Carries the grain finish and the glow on hover. Its text color comes from the palette, so do not set it yourself. |
| Card grid | `<div class="tide-grid">` of `.card` | Add `.tide-hover` to a card for the hover state. |
| Status pill | `.badge.tint-ok`, `.tint-warn`, `.tint-danger`, `.tint-neutral` | A tinted background with status-colored text. Put a word in it; see [Accessibility](accessibility.md#what-is-left-to-you). |
| Resource tabs | `.nav.nav-underline` with `data-bs-toggle="tab"` | Bootstrap's own underline tabs, restyled. |
| Settings sidebar | `.nav.flex-column.nav-pills.settings-nav` with `data-bs-toggle="pill"` | The inset accent bar is scoped to `.settings-nav`, so plain horizontal `.nav-pills` keep Bootstrap's filled active state. |
| Terminal or log pane | `<div class="log-pane">` | Stays dark in both modes. |
| Login message banner | `<div class="login-banner">` | |
| Background swell | nothing | Applied to `<body>` automatically. |

## Segmented control

A segmented control is a row of joined options where exactly one is selected, such as Day, Week and Month. Use `.btn-group.segmented` around Bootstrap's `.btn-check` inputs and their `.btn` labels.

It is built on radio inputs, not on buttons with a script, so the selection works without JavaScript and is announced as a radio group.

```html
<div class="btn-group segmented" role="group" aria-label="View">
  <input type="radio" class="btn-check" name="view" id="view-day" autocomplete="off">
  <label class="btn" for="view-day">Day</label>
  <input type="radio" class="btn-check" name="view" id="view-week" autocomplete="off" checked>
  <label class="btn" for="view-week">Week</label>
  <input type="radio" class="btn-check" name="view" id="view-month" autocomplete="off">
  <label class="btn" for="view-month">Month</label>
</div>
```

## Busy button

A busy button shows a shimmer while an action is running. Set `aria-busy="true"` on a `.btn`, or add the `.is-busy` class.

Prefer the attribute, because it drives the look and tells assistive technology the button is busy in one step. CSS cannot block keyboard activation, so your script has to ignore activation while the button is busy, or a second press submits twice.

```html
<button class="btn btn-primary" type="button" id="submit">Submit</button>
<script>
  const button = document.getElementById('submit');
  button.addEventListener('click', function () {
    if (button.getAttribute('aria-busy') === 'true') { return; }
    button.setAttribute('aria-busy', 'true');
    button.setAttribute('aria-disabled', 'true');
    setTimeout(function () {
      button.removeAttribute('aria-busy');
      button.removeAttribute('aria-disabled');
    }, 2200);
  });
</script>
```

- The timeout stands in for your own request; remove the attributes when it finishes.
- Under `prefers-reduced-motion: reduce` the shimmer stops and the label stays visible.

## Success and danger buttons

`.btn-success` and `.btn-danger` take their fill from the palette's `--tide-ok` and `--tide-danger` tokens, not from Bootstrap's fixed green and red.

This keeps them in step with the mode and the palette. In dark mode the fill is lighter and the text is dark, the same way the primary button flips.

```html
<button class="btn btn-success" type="button">Save</button>
<button class="btn btn-danger" type="button">Delete</button>
```

- The fill does not darken on hover or press. Hover adds the glow ring and a slight brightness lift.
- `.btn-warning`, `.btn-info` and the contextual alerts other than `.alert-primary` keep Bootstrap's colors.

## Bootstrap JavaScript

Interactive components (tabs, pills, dropdown, modal, toast, tooltip, popover, offcanvas, accordion) need Bootstrap's bundle, exactly as in stock Bootstrap.

bootstrap-tide is CSS only and ships no script, so nothing opens or switches without the bundle.

```html
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script>
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) { new bootstrap.Tooltip(el); });
</script>
```

- Tooltips and popovers still need Bootstrap's usual opt-in initialization, shown in the second block.

## See also

- [Getting started](getting-started.md#your-first-themed-page) - the page skeleton these snippets go into
- [Accessibility](accessibility.md) - focus, motion and the markup the theme expects from you
- [Agent prompt](agent-prompt.md) - the same conventions, written as rules for a coding agent
