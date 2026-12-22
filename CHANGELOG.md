# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Changes for releases up to and including v18.6.2 are documented in the
[GitHub releases](https://github.com/minvws/nl-rdo-manon/releases).

## [Unreleased]

## [20.0.0] - 2026-12-22

### Added

- Dialog component, based on the native `<dialog>` element and opened with
  invoker commands (`commandfor` and `command`). `dialog.js` adds a fallback
  for browsers that do not support invoker commands
  ([#1584](https://github.com/minvws/nl-rdo-manon/issues/1584)).

### Changed

- **Breaking:** accordion items are native `<details>` elements with a
  `<summary>`. The browser opens and closes them, so the accordion no longer
  needs JavaScript and works the same without it. The `$accordion-button-*`
  variables now style the `<summary>`
  ([#1101](https://github.com/minvws/nl-rdo-manon/issues/1101)). To migrate:
  - Wrap each item in a `<details>` element. In a `div.accordion` or
    `section.accordion` the `<details>` replaces the item `<div>`; in a
    `ul.accordion` it goes inside the `<li>`.
  - Put the item heading inside a `<summary>`:
    `<summary><h3>Title</h3></summary>`. Remove the heading `id` and the
    `aria-labelledby` on the content `<div>`.
  - Items are closed by default. Replace `data-expanded="true"` on the heading
    with the `open` attribute on the `<details>`. The first item no longer opens
    on its own: add `open` to it to keep that behaviour.
  - Remove the `@minvws/manon/js/accordion.js` import.
- **Breaking:** the `rijkshuisstijl-2008` theme variants
  (`@minvws/manon-themes/rijkshuisstijl-2008/variants/*`) no longer include all
  components. Like the other themes, a variant now only configures Manon when
  imported with Sass. Add `@use "@minvws/manon/components/bundles/all";` (or the
  components you need) after the variant. The prebuilt CSS in `dist/` is
  unchanged and still contains all components
  ([#1592](https://github.com/minvws/nl-rdo-manon/pull/1592)).

### Removed

- **Breaking:** `accordion.js` and the `js-accordion-loaded` class on `<body>`
  ([#1101](https://github.com/minvws/nl-rdo-manon/issues/1101)).

### Fixed

- Sidemenu: menus taller than the viewport now scroll, so every item can be
  reached. `$sidemenu-main-max-height` now defaults to `100dvh`
  ([#1593](https://github.com/minvws/nl-rdo-manon/pull/1593)).

- Documentation: clarified that a Sass theme contains no components, while the
  prebuilt CSS does. Fixed broken download, CDN and installation links
  ([#1592](https://github.com/minvws/nl-rdo-manon/pull/1592)).

## [19.0.1] - 2026-10-08

### Fixed

- Sidemenu: nested lists no longer add extra space below the item that contains
  them, so all items in the menu are spaced evenly
  ([#1569](https://github.com/minvws/nl-rdo-manon/pull/1569)).

## [19.0.0] - 2026-10-05

### Added

- `publiccode.yml` describing the project
  ([#1543](https://github.com/minvws/nl-rdo-manon/pull/1543)).
- No-JS documentation for interactive components, describing their behavior
  without JavaScript
  ([#1506](https://github.com/minvws/nl-rdo-manon/pull/1506)).
- Browser support policy based on the Rijksoverheid browser support guideline,
  defined in `.browserslistrc`; linting now fails on CSS features unsupported by
  these browsers ([#1546](https://github.com/minvws/nl-rdo-manon/pull/1546)).
- npm packages are now published with provenance
  ([#1439](https://github.com/minvws/nl-rdo-manon/pull/1439),
  [#1519](https://github.com/minvws/nl-rdo-manon/pull/1519)).
- This changelog
  ([#1547](https://github.com/minvws/nl-rdo-manon/pull/1547)).
- `$form-fieldset-group-margin-bottom` and `$form-fieldset-label-display`
  variables to space labels, fields and groups inside a fieldset
  ([#1548](https://github.com/minvws/nl-rdo-manon/pull/1548)).
- `$skip-to-content-position`, `$skip-to-content-top`, `$skip-to-content-left`,
  `$skip-to-content-transform` and `$skip-to-content-z-index` variables to
  position the focused skip link
  ([#1548](https://github.com/minvws/nl-rdo-manon/pull/1548)).

### Changed

- **BREAKING:** Accordion items now use heading markup; the toggle button is
  generated inside the item heading by JavaScript instead of being part of the
  HTML. Items with a `<button>` instead of a heading are no longer styled or
  initialized ([#1515](https://github.com/minvws/nl-rdo-manon/pull/1515)). To
  migrate:
  - Replace the item's `<button>` with an `<h2>`–`<h6>` containing the button
    text; do not put a `<button>` inside the heading.
  - Replace `aria-expanded` on the button with `data-expanded` on the heading to
    set the initial state.
- Improved accessibility of the language selector. The `aria-expanded` state
  moved from `.language-selector-options` to its `<button>`, so custom styles or
  scripts that target `div[aria-expanded]` need updating. Without JavaScript the
  list of languages is always visible
  ([#1469](https://github.com/minvws/nl-rdo-manon/pull/1469),
  [#1505](https://github.com/minvws/nl-rdo-manon/pull/1505)).
- The sidemenu breakpoint changed from `50rem` to `25rem` for all themes, so the
  sidemenu is shown next to the content on smaller screens
  ([#1459](https://github.com/minvws/nl-rdo-manon/pull/1459)).
- Improved accessibility of expando rows and the relation between the button and
  the expanded details row
  ([#1468](https://github.com/minvws/nl-rdo-manon/pull/1468),
  [#1496](https://github.com/minvws/nl-rdo-manon/pull/1496)).
- Improved accessibility of table checkboxes by linking labels and checkboxes,
  and of table headers with a select-all checkbox
  ([#1467](https://github.com/minvws/nl-rdo-manon/pull/1467),
  [#1504](https://github.com/minvws/nl-rdo-manon/pull/1504)).

### Fixed

- Buttons, inputs, selects and textareas now use the font of the page when the
  theme does not set a font for them
  ([#1548](https://github.com/minvws/nl-rdo-manon/pull/1548)).
- Icore Open: spacing between label and field, and between groups, inside a
  fieldset now matches forms without a fieldset
  ([#1548](https://github.com/minvws/nl-rdo-manon/pull/1548)).
- Icore Open: the focused skip link is shown on top of the header instead of
  being squeezed into it, so the navigation no longer shifts
  ([#1548](https://github.com/minvws/nl-rdo-manon/pull/1548)).
- Secondary link buttons keep their styling after the link has been visited
  ([#1548](https://github.com/minvws/nl-rdo-manon/pull/1548)).
- Sidemenu nav gap calculation no longer fails when the element is missing
  ([#1538](https://github.com/minvws/nl-rdo-manon/pull/1538)).
- Removed unnecessary whitespace within the sidemenu in Rijkshuisstijl 2008
  ([#1459](https://github.com/minvws/nl-rdo-manon/pull/1459)).
- The `.horizontal-center` utility now compiles standalone and uses
  `$horizontal-center-max-width`
  ([#1511](https://github.com/minvws/nl-rdo-manon/pull/1511)).
- Type checking no longer fails on dependency declaration files
  ([#1545](https://github.com/minvws/nl-rdo-manon/pull/1545)).
- Documentation: code examples no longer show literal backticks, and the copy
  button no longer copies an empty string
  ([#1512](https://github.com/minvws/nl-rdo-manon/pull/1512)).
- Documentation: corrected SCSS import paths in the quick start guide
  ([#1511](https://github.com/minvws/nl-rdo-manon/pull/1511)).

[unreleased]: https://github.com/minvws/nl-rdo-manon/compare/v19.0.1...HEAD
[19.0.1]: https://github.com/minvws/nl-rdo-manon/compare/v19.0.0...v19.0.1
[19.0.0]: https://github.com/minvws/nl-rdo-manon/compare/v18.6.2...v19.0.0
