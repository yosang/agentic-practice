# Rules for HTML and CSS in this folder

Build clean, semantic HTML and modular CSS without JavaScript or external frameworks.

## Architecture and structure

- `index.html` must only link to `css/styles.css`. No inline `style=""` attributes or `<style>` blocks.
- `css/styles.css` must only contain `@import url(...)` lines, no direct CSS rules.
- Put the base files (`variables.css`, `reset.css`, and `layout.css`) in `css/imports/`, and split components into their own CSS files under `css/`.
- Collect colors, spacing, and border radius as CSS variables in `:root` inside `variables.css` and use them consistently.
- Write mobile first, responsive CSS, including a simple navigation that works on both mobile and desktop without JavaScript.