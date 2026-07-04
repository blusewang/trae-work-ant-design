# Ant Design (Vue 4.x) Design System

> Light-first product design system (28 components covering General / Layout / Navigation / Data Entry / Data Display / Feedback, plus 2 UI Kits). Tokens authored verbatim from the Ant Design 5 token system; component/UI-Kit references derived from [antdv.com/components/overview-cn](https://antdv.com/components/overview-cn).

## Library Layout

> The library root directory shown below is named `AntDesign/` for documentation. The **deployed location is consumer-defined** — it can be `node_modules/@antd/core/`, `packages/design/ant-design/`, a CDN base URL, or anywhere else. All paths in this document are **relative to the library root**; treat the root prefix as `{ANT_ROOT}` and resolve it from your consumer project.

```
{ANT_ROOT}/                      # AntDesign library root (location is consumer-defined)
├── colors_and_type.css          # Authoritative token source (verbatim, light-only)
├── css.json                     # Machine-readable token projection
├── scaffold.css                 # Page chrome: reset, layout helpers, shared atoms (hand-authored)
├── components.css               # Aggregated component class definitions — AUTO-GENERATED
├── extract-components-css.mjs   # Regen script: extracts @component-css markers → components.css
├── icons.js                     # Inline SVG icon-sprite renderer (846 icons from @ant-design/icons v6.3.1)
├── assets/
│   └── icons/                   # 846 standalone SVG icon files (viewBox 64 64 896 896, fill="currentColor")
├── uikit-plan.json              # Component whitelist + slot assignments + screen blueprint
├── library-consumption.json     # Recommended downstream read order for agents
├── components/                  # Component layer (1 JSON contract per slug, 28 total)
│   ├── index.json
│   ├── button.json              │ ├── list.json
│   ├── typography.json          │ ├── table.json
│   ├── grid.json                │ ├── tabs.json
│   ├── space.json               │ ├── tag.json
│   ├── divider.json             │ ├── statistic.json
│   ├── breadcrumb.json          │ ├── alert.json
│   ├── menu.json                │ ├── modal.json
│   ├── pagination.json          │ ├── message.json
│   ├── steps.json               │ ├── progress.json
│   ├── input.json               │ └── spin.json
│   ├── select.json              │
│   ├── checkbox.json            │
│   ├── radio.json               │
│   ├── switch.json              │
│   └── form.json                │
├── preview/                     # 28 component preview pages (1 HTML per slug)
└── ui_kits/                     # Page-level showcases composing components + tokens
    ├── dashboard/index.html
    └── form-page/index.html
```

> `scaffold.css` is hand-authored and stable. `components.css` is **regenerated** by `extract-components-css.mjs`, which scans every `preview/component-*.html` for the CSS between `/* @component-css-start */` and `/* @component-css-end */` markers inside its `<style>` block and aggregates the result. Edit component CSS in the preview HTML, then re-run the script — never edit `components.css` directly.

## Brand Essentials

- **Surface**: light canvas `--colorBgContainer #ffffff`, layout background `--colorBgLayout #f5f5f5`, elevated surfaces `--colorBgElevated #ffffff`.
- **Primary text**: `--colorText rgba(0,0,0,.88)`; secondary `--colorTextSecondary rgba(0,0,0,.65)`; tertiary/quaternary for muted content.
- **Brand accent**: `--colorPrimary #1677ff` (blue-6), with `--colorPrimaryHover #4096ff` (blue-5) and `--colorPrimaryActive #0958d9` (blue-7).
- **Status palette**: success `--colorSuccess #52c41a` (green-6), warning `--colorWarning #faad14` (gold-6), error `--colorError #ff4d4f` (red-6), info `--colorInfo #1677ff` (follows primary). Each has `Bg / BgHover / Border / BorderHover / Hover / Active / Text / TextHover / TextActive` map tokens.
- **Palettes**: blue/green/gold/red 1–10 scale; neutral gray 1–13 (1 = white, 13 = black).
- **Typography**: system font stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, ...`), monospace (`SFMono-Regular, Consolas, ...`). Font sizes: SM 12 / base 14 / LG 16 / XL 20 / Heading-1 38 / Heading-2 30 / Heading-3 24 / Heading-4 20 / Heading-5 16. Line-height 1.5715.
- **Radii**: `--borderRadius 6px` (default), `--borderRadiusLG 8px`, `--borderRadiusSM 4px`, `--borderRadiusXS 2px`. Circles use `border-radius: 50%`.
- **Spacers**: `--marginXXS 4px` → `--marginXXL 48px`; `--paddingXXS 4px` → `--paddingXL 32px` (4-px step).
- **Control heights**: XS 16 / SM 24 / default 32 / LG 40 / XXL 48.
- **Motion**: fast .1s / mid .2s / slow .3s; eases `--motionEaseInOut`, `--motionEaseOut`, `--motionEaseIn`.
- **Shadows**: `--boxShadow`, `--boxShadowSecondary`, `--boxShadowTertiary` (multi-layer soft shadows).
- **Z-index**: popup base 1000; modal/drawer 1000; popconfirm 1030; tooltip 1060; message 1100; notification 1010.

## Token Naming Convention

Tokens preserve the Ant Design 5 source naming verbatim. There are no portable aliases — components consume the source variables directly:

- **Seed tokens**: `--colorPrimary`, `--colorSuccess`, `--colorWarning`, `--colorError`, `--colorInfo`, `--fontSize`, `--lineWidth`, `--borderRadius`, etc.
- **Map tokens** (per status): `--color{Status}Bg`, `--color{Status}BgHover`, `--color{Status}Border`, `--color{Status}BorderHover`, `--color{Status}Hover`, `--color{Status}Active`, `--color{Status}Text`, `--color{Status}TextHover`, `--color{Status}TextActive`.
- **Alias tokens — text**: `--colorText`, `--colorTextSecondary`, `--colorTextTertiary`, `--colorTextQuaternary`.
- **Alias tokens — background**: `--colorBgContainer`, `--colorBgElevated`, `--colorBgLayout`, `--colorBgSpotlight`, `--colorBgContainerDisabled`, `--colorBgBlur`.
- **Alias tokens — fill**: `--colorFill`, `--colorFillSecondary`, `--colorFillTertiary`, `--colorFillQuaternary`.
- **Alias tokens — border**: `--colorBorder`, `--colorBorderSecondary`, `--colorSplit`.
- **Alias tokens — text-on-bg**: `--colorBgTextHover`, `--colorBgTextActive`.
- **Alias tokens — weak/inverse**: `--colorTextLightSolid` (#ffffff), `--colorWhite`.
- **Component tokens**: `--buttonPrimaryBg`, `--buttonDefaultBorderColor`, `--inputBorderColor`, `--cardBorderColor`, `--tableHeaderBg`, `--tableRowSelectedBg`, `--menuItemSelectedBg`, `--tagDefaultBg`, `--modalHeadingColor`, `--alertInfoBg`, etc.
- **Palettes**: `--{blue|green|gold|red}-1..10`, `--gray-1..13`.
- **Type**: `--fontSize`, `--fontSizeSM`, `--fontSizeLG`, `--fontSizeXL`, `--fontSizeHeading1..5`, `--lineHeight`, `--lineHeightLG`.
- **Spacing**: `--marginXXS..XXL`, `--paddingXXS..XL` (+ `--paddingContentHorizontal/Vertical[LG|SM]`).
- **Sizes**: `--controlHeight`, `--controlHeightSM`, `--controlHeightLG`, `--controlHeightXS`, `--controlHeightXXL`.
- **Motion**: `--motionDurationFast/Mid/Slow`, `--motionEaseInOut/Out/In`.
- **Z-index**: `--zIndexPopupBase`, `--zIndexModal`, `--zIndexDrawer`, `--zIndexPopconfirm`, `--zIndexTooltip`, `--zIndexMessage`, `--zIndexNotification`.

> Components reference tokens directly via `var(--token-name)`. Do **not** rename tokens; do **not** introduce new color scales. Token sources already carry units (`--lineWidth: 1px`, `--borderRadius: 6px`, `--fontSize: 14px`) — use them directly, never wrap in `calc(var(--token) * 1px)` (that is invalid CSS).

## Components (28)

| Slug | Category | Notes |
|------|----------|-------|
| button | general | 5 variants (primary/default/dashed/text/link) + danger modifier + ghost; sizes lg/default/sm; loading; icon-only; button-group |
| typography | general | Title h1–h5, paragraph, text variants (secondary/success/warning/danger), mark/code/kbd/underline/delete/strong |
| grid | layout | 24-column grid: span 6/8/12/16, offset 4/8, gutter 8/16/24 |
| space | layout | horizontal/vertical, 3 sizes, align start/center/end, wrap |
| divider | layout | horizontal/vertical, with-text left/center/right, dashed, plain |
| breadcrumb | navigation | basic + custom separator + with-icon |
| menu | navigation | horizontal + inline modes, selected/active states |
| pagination | navigation | numeric pages + prev/next + ellipsis + sizes (default/small) |
| steps | navigation | wait/process/finish/error states, horizontal/vertical |
| input | data-entry | default/sizes/affix/textarea/search/error/disabled, with prefix/suffix icons |
| select | data-entry | default/sizes/multiple/tags/disabled, dropdown items |
| checkbox | data-entry | default/checked/indeterminate/disabled, group |
| radio | data-entry | default/checked/disabled, button-group (segmented) |
| switch | data-entry | on/off, sizes (default/small), disabled, loading |
| form | data-entry | composed registration form, label/required-mark, validation states (error/success) |
| avatar | data-display | image/text-initials/icon, sizes (lg/default/sm), shapes (circle/square), with-badge |
| badge | data-display | count/overflow(99+)/dot/text/status-colors (success/processing/error/warning) |
| card | data-display | bordered/borderless/with-actions/simple/with-cover |
| list | data-display | simple/header-footer/item-meta (avatar+title+desc)/with-actions/vertical |
| table | data-display | default/bordered/middle/small sizes, row-selection, sortable header, selected-row, status-tag cells |
| tabs | data-display | line (default + ink-bar) / card, leading-icon, badge-count |
| tag | data-display | default/status-colors (success/processing/error/warning)/preset-colorful/closable/checkable/borderless |
| statistic | data-display | default/prefix(currency or icon)/suffix(unit)/colored-status/countdown(hero size) |
| alert | feedback | 4 types (success/info/warning/error) × simple/with-description, closable, banner |
| modal | feedback | default mask+dialog / confirm (info/success/error) / centered, footer actions |
| message | feedback | 5 types (success/info/warning/error/loading), inline toast, stacked |
| progress | feedback | line / circle / dashboard × status (default/success/exception) × size |
| spin | feedback | sizes (default/small/large), with-tip, nested-loading (overlay on dimmed content) |

## UI Kits (2)

| Type | Composition |
|------|-------------|
| dashboard | page header + alert banner + 4 KPI stats (statistic) + filter toolbar (input/select/button) + data table (8 rows, selection, status tags, sortable) + pagination + chart card + activity list |
| form-page | breadcrumb + page header + steps (3-step, current=2) + 2-col layout (form card with 8 fields + tips card with alerts and list) + action footer |

Each UI Kit is a single, self-contained static `index.html` that links `../../colors_and_type.css` and `../../components.css`, renders icons via `../../icons.js`, and ships with a sibling `quality-report.json`. The shell is capped at `max-width: 1184px` per design-library-creator skill spec — UI Kits are showcases, not real-canvas page templates (see README → "Downstream Consumption Guide").

## Icons

Two deliverables (auto-generated from `@ant-design/icons` v6.3.1):

1. **Inline sprite** (`icons.js`) — 846 Ant Design icons. Rendered via `<span class="ant-icon" data-icon="{name}" data-size="{n}"></span>` + `AntIcons.render()`.
2. **Standalone SVGs** (`assets/icons/`) — same 846 icons as individual `.svg` files.

Icons use viewBox `64 64 896 896` with `fill="currentColor"`, inheriting color from the parent.

Icon naming convention:
- **Outlined** (default): base name only — `search`, `folder`, `check-circle`
- **Filled**: base name + `-filled` — `check-circle-filled`, `star-filled`
- **Two-tone**: base name + `-twotone` — `alert-twotone`, `account-book-twotone`

All 846 icons from `@ant-design/icons` are included, covering:
directional, action, status, suggestion, user, data/file, media, chart, navigation, layout, text editor, border/radius, brand/platform, social, and more.

## Authoring Rules

1. **Never hardcode hex/rem/px values.** Always reference `var(--token)`. The ONLY allowed raw literals: `border-radius: 50%` (circles), `border-radius: 0`, percentages (`100%`, `50%`), `transform: rotate(Ndeg)`, `opacity: N`, `line-height: 1`, grid counts (`repeat(N, minmax(0, 1fr))`), and keyframe `from`/`to` degree values. Gaps must be `var(--margin*)` etc., never raw px.
2. **Token sources already carry units.** `--lineWidth: 1px`, `--borderRadius: 6px`, `--fontSize: 14px` — use them DIRECTLY (`border: var(--lineWidth) var(--lineType) var(--colorBorder);`). Never wrap in `calc(var(--token) * 1px)` (invalid: length × length).
3. **Status color is local.** Tag/cell-level colorization only — never tint full table rows with status backgrounds (except the dedicated `--tableRowSelectedBg` for selection).
4. **Borders stay neutral.** `--colorBorder` (#d9d9d9) for default control borders; `--colorBorderSecondary` (#f0f0f0) for card/table-internal separators. Only state-specific borders use status/brand tokens.
5. **Icons inherit color.** Rendered via `icons.js` with `fill="currentColor"`; size via `data-size`. Icon color follows `color` on the parent (e.g. `.ant-btn > .ant-icon { color: currentColor; }`).

## Out of Scope (Not Generated)

- Token-only previews (`colors`, `typography`, `spacing`, `radius`) — foundational previews are NOT included; they are represented purely by `colors_and_type.css` + `css.json`.
- Auto-derived dark theme — source tokens are light-only (`/* @light-only */`). Ant Design 5 supports algorithmic dark theme via `theme.darkAlgorithm`, but that is a runtime concern, not a static-token one.
- React/Vue interactivity — UI Kits ship as static HTML showcases (no framework runtime). Component previews are also static HTML with inline state matrices (hover/active states rendered via inline `style` applying the hover/active token values, since there's no JS).

## Conversation Continuity

- Add components: author `preview/component-{slug}.html` (with `@component-css` markers) + `components/{slug}.json`, append to `components/index.json`, re-run `extract-components-css.mjs`.
- Refine tokens or rename groups: edit `colors_and_type.css` (+ mirror in `css.json` if machine-readable projection needed), then re-run the extraction script if component CSS depends on the changed tokens.
- Generate an additional kit (e.g., mobile / marketing site): create `ui_kits/{type}/index.html` + `quality-report.json`, mirroring the existing kits' shell pattern (`.uikit-shell` capped at 1184px, downstream-consumption notice comment, page-chrome-only `<style>`).
