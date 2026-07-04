# Ant Design (Vue 4.x) Design Library

A light-first design system distilled from [Ant Design Vue 4.x / Ant Design 5](https://antdv.com/components/overview-cn) — **28 components** covering General / Layout / Navigation / Data Entry / Data Display / Feedback categories, plus 2 page-level UI Kits (`dashboard`, `form-page`). The canonical token source is `colors_and_type.css` (+ `css.json`).

## Open the Showcases

All HTML files reference `colors_and_type.css` via relative paths and run as static pages.

| Showcase | Path |
|----------|------|
| Component — Button | `preview/component-button.html` |
| Component — Table | `preview/component-table.html` |
| Component — Form | `preview/component-form.html` |
| Component — Alert | `preview/component-alert.html` |
| UI Kit — Dashboard | `ui_kits/dashboard/index.html` |
| UI Kit — Form Page | `ui_kits/form-page/index.html` |

See [components/index.json](./components/index.json) for the full list of 28 components.

## What's Inside

- `colors_and_type.css` — authoritative token source (Ant Design 5 seed/map/alias/component tokens, light-only, marked `/* @light-only */` with `/* @group-priority: blue, green, gold, red, neutral, status */`).
- `css.json` — machine-readable token projection (`color`, `font`, `radius`, `spacing`, `size`, `shadow`).
- `scaffold.css` — page chrome: reset, body/html, headings, layout helpers (`.row`, `.col`, `.grid-*`, `.stack-*`), preview-page atoms (`.pv-header`, `.pv-section*`), shared atoms (`.ant-tooltip`, `.ant-popover`, `.ant-empty`, `.ant-code`, `.mono`/`.num`). Hand-authored. Uses Inter via Google Fonts import.
- `components/` — 28 component slugs (`{slug}.json` + a shared `index.json`). Each contract carries `category`, `tokensConsumed`, `domAnatomy`, and `provenance`.
- `preview/` — 28 component preview pages (`component-{slug}.html`). Each page embeds the canonical CSS for its `.ant-*` classes inside `<style>` between `/* @component-css-start */` and `/* @component-css-end */` markers.
- `ui_kits/` — 2 page-level showcases (`dashboard`, `form-page`), each as a single static `index.html` with a sibling `quality-report.json`.
- `components.css` — aggregated component class definitions, **auto-generated** from the marker blocks above by `extract-components-css.mjs`. Do not edit by hand — regenerate after editing the corresponding `preview/component-*.html` file.
- `extract-components-css.mjs` — Node ESM script that scans every `preview/component-*.html` for the `@component-css` marker blocks and aggregates them into `components.css`. (On systems without Node, a one-shot PowerShell equivalent can be substituted; the `.mjs` is the canonical regen tool.)
- `uikit-plan.json` — component whitelist (2 core + 26 support) and slot assignments derived from `components/index.json`.
- `library-consumption.json` — recommended downstream read order for agents consuming this library.
- `icons.js` — inline SVG icon-sprite renderer (846 Ant Design icons from `@ant-design/icons` v6.3.1). Renders via `<span class="ant-icon" data-icon="{name}" data-size="{n}"></span>` + `AntIcons.render()`.
- `assets/icons/` — 846 standalone SVG icon files (viewBox `64 64 896 896`, `fill="currentColor"`), matching the sprite set one-to-one. Use directly as `<img>` or inline for recoloring.

## Token Highlights

| Group | Examples |
|-------|----------|
| Seed | `--colorPrimary #1677ff`, `--colorSuccess #52c41a`, `--colorWarning #faad14`, `--colorError #ff4d4f`, `--colorInfo #1677ff` |
| Map (primary) | `--colorPrimaryBg/Hover/Border/BorderHover/Active`, `--colorPrimaryText/Hover/Active` |
| Alias — text | `--colorText rgba(0,0,0,.88)`, `--colorTextSecondary`, `--colorTextTertiary`, `--colorTextQuaternary` |
| Alias — background | `--colorBgContainer #ffffff`, `--colorBgElevated`, `--colorBgLayout #f5f5f5`, `--colorBgContainerDisabled` |
| Alias — fill | `--colorFill`, `--colorFillSecondary`, `--colorFillTertiary`, `--colorFillQuaternary` |
| Alias — border | `--colorBorder #d9d9d9`, `--colorBorderSecondary #f0f0f0`, `--colorSplit` |
| Palettes | `--blue-1..10`, `--green-1..10`, `--gold-1..10`, `--red-1..10`, `--gray-1..13` |
| Component — Button | `--buttonPrimaryBg/Color/HoverBg/ActiveBg`, `--buttonDefaultBg/BorderColor/HoverColor`, `--buttonDangerBg`, `--buttonPaddingHorizontal/SM/LG` |
| Component — Input | `--inputBg`, `--inputBorderColor`, `--inputHoverBorderColor`, `--inputActiveBorderColor`, `--inputPlaceholderColor` |
| Component — Card | `--cardBg`, `--cardBorderColor`, `--cardHeaderBg`, `--cardHeaderHeight`, `--cardPadding` |
| Component — Table | `--tableHeaderBg #fafafa`, `--tableRowHoverBg`, `--tableRowSelectedBg #e6f4ff`, `--tableCellPadding` |
| Component — Menu | `--menuBg`, `--menuItemSelectedBg #e6f4ff`, `--menuItemSelectedColor #1677ff` |
| Component — Alert | `--alertInfoBg`, `--alertSuccessBg`, `--alertWarningBg`, `--alertErrorBg` |
| Type | `--fontSize 14px`, `--fontSizeSM 12px`, `--fontSizeLG 16px`, `--fontSizeXL 20px`, `--fontSizeHeading1..5` |
| Radii | `--borderRadius 6px`, `--borderRadiusLG 8px`, `--borderRadiusSM 4px`, `--borderRadiusXS 2px` |
| Spacing | `--marginXXS 4px` → `--marginXXL 48px`, `--paddingXXS 4px` → `--paddingXL 32px` |
| Control sizes | `--controlHeight 32px`, `--controlHeightSM 24px`, `--controlHeightLG 40px`, `--controlHeightXS 16px` |
| Motion | `--motionDurationFast .1s`, `--motionDurationMid .2s`, `--motionDurationSlow .3s`, `--motionEaseInOut/Out/In` |
| Z-index | `--zIndexPopupBase 1000`, `--zIndexModal`, `--zIndexMessage 1100`, `--zIndexTooltip 1060` |

## Naming Convention

Tokens **preserve the Ant Design source naming verbatim** — seed tokens (`--colorPrimary`), map tokens (`--colorPrimaryBg`), alias tokens (`--colorText`, `--colorBgContainer`), and component tokens (`--buttonPrimaryBg`, `--menuItemSelectedBg`) all use the exact Ant Design 5 names. Components consume `var(--token)` directly. Do not rename, scale-up, or invent values; if a missing variant is needed, extend `colors_and_type.css` first.

## Components (28)

| Slug | Category | Notes |
|------|----------|-------|
| button | general | 5 variants (primary/default/dashed/text/link) + danger + ghost, 3 sizes, loading, icon-only, group |
| typography | general | Title h1–h5, paragraph, text variants, mark/code/kbd/underline/delete/strong |
| grid | layout | 24-col grid: span/offset/gutter |
| space | layout | horizontal/vertical, 3 sizes, align, wrap |
| divider | layout | horizontal/vertical, with-text, dashed |
| breadcrumb | navigation | basic + separator + with-icon |
| menu | navigation | horizontal + inline modes, selected state |
| pagination | navigation | numeric + prev/next + ellipsis + sizes |
| steps | navigation | wait/process/finish/error states |
| input | data-entry | default/sizes/affix/textarea/search/error/disabled |
| select | data-entry | default/sizes/multiple/tags/disabled |
| checkbox | data-entry | default/checked/indeterminate/disabled/group |
| radio | data-entry | default/checked/disabled/button-group |
| switch | data-entry | on/off/sizes/disabled/loading |
| form | data-entry | composed registration form, validation states |
| avatar | data-display | image/text/icon, sizes, shapes, with-badge |
| badge | data-display | count/overflow/dot/text/status colors |
| card | data-display | bordered/borderless/actions/simple/cover |
| list | data-display | simple/header-footer/meta/actions/vertical |
| table | data-display | bordered/sizes/selection/sort/selected-row/status-tag |
| tabs | data-display | line/card/icon/badge |
| tag | data-display | default/status/preset/closable/checkable/borderless |
| statistic | data-display | default/prefix/suffix/status/countdown |
| alert | feedback | 4 types × simple/with-description, closable, banner |
| modal | feedback | default/confirm/info/success/error/centered |
| message | feedback | 5 types (success/info/warning/error/loading) |
| progress | feedback | line/circle/dashboard × status × size |
| spin | feedback | sizes/with-tip/nested-loading |

## UI Kits (2)

| Type | Composition |
|------|-------------|
| dashboard | page header + alert banner + 4 KPI stats + filter toolbar + data table + pagination + chart card + activity list |
| form-page | breadcrumb + page header + steps + 2-col (form card + tips card) + action footer |

Each UI Kit is a single, self-contained static `index.html` that links `../../colors_and_type.css` and `../../components.css`, renders icons via `../../icons.js`, and ships with a sibling `quality-report.json`. The shell is capped at `max-width: 1184px` per design-library-creator skill spec — UI Kits are showcases, not real-canvas page templates (see "Downstream Consumption Guide" below).

## Generation Notes

- Tokens authored verbatim from the Ant Design 5 token system (seed → map → alias → component), preserving the official names. No alias layer introduced beyond Ant Design's own.
- Color palettes follow Ant Design's 1–10 scale (1 = lightest, 10 = darkest); neutral gray extends to 13.
- Foundational token-preview pages (`colors`, `typography`, `spacing`, `radius`) are intentionally **not** present — they are represented by `colors_and_type.css` + `css.json` only.
- UI Kits ship as static HTML showcases (no React / no Babel), capped at `max-width: 1184px` per design-library-creator skill spec.

## Downstream Consumption Guide (重要)

本设计系统三层契约，下游消费时**按场景挑文件**，不要盲目复制 UIKit。

### 三层契约

| 层 | 文件 | 用途 | 是否可直接复制 |
|---|---|---|---|
| **Tokens** | `colors_and_type.css` + `css.json` | 颜色/字号/圆角/间距等设计语言 | ✅ 直接 link 或读 css.json |
| **Components** | `components.css` + `preview/component-*.html` | 单个组件的 markup + class | ✅ 复制 markup，引用 components.css |
| **UIKit Showcase** | `ui_kits/{type}/index.html` | 页面级**样品展示**（max-width 1184px） | ❌ **不要直接复制根容器** |

### UIKit 是 Showcase，不是 Page Template

UIKit 受 design-library-creator skill 硬约束：`max-width: 1184px` + 不允许 `transform: scale`。它是**给设计师看产品长什么样的样品**，不是给开发抄到 1920/2560 真实画布的母版。直接 copy 会导致两侧大片留白。

### 正确的下游消费流程

```
你要做：在自己画布上生成一个后台仪表盘
  ↓
1. 读 ui_kits/dashboard/index.html → 看页面"结构骨架"
   （page-header + stats + toolbar + table + footer）
  ↓
2. 看每个 region 用了哪些 .ant-* 类
   （stats 用 .ant-statistic、table 用 .ant-table ...）
  ↓
3. 进 preview/component-{slug}.html 拿干净的组件 markup
   （preview 不带 1184 容器，组件级是 fluid 的）
  ↓
4. 在你自己的画布上写外层 grid
   - 不要继承 UIKit 的 .uikit-shell (max-width: 1184)
   - 不要继承 UIKit 的根 grid-template-columns（那是为 1184 调的比例）
   - 只继承组件层级的 markup + class
   - 顶层用 100vw / 100% / auto-fit grid 自适应你的画布
```

### 快速参考表

| 你想做什么 | 应该读 |
|---|---|
| 用品牌色/字号/间距 token | [colors_and_type.css](./colors_and_type.css) 或 [css.json](./css.json) |
| 写一个按钮 / 表单 / 表格 | `preview/component-{slug}.html` + `components.css` |
| 写一个完整的页面（自定义画布） | UIKit 看**结构思路** + preview 拿组件 markup + 自己写外层 grid |
| 看有哪些组件可用 | [components/index.json](./components/index.json) |

### UIKit 内层组件其实是流体的

注意：UIKit 的 1184 限制只在**最外层 `.uikit-shell` 容器**。内层所有 `.ant-*` 组件都是 fluid 的（`min-width: 0` + `1fr` + `minmax(0, 1fr)`）。所以正确做法是：把内层 region 整段 copy 出来，外层换成你自己的画布尺寸 grid。

## Icons

Two icon deliverables (auto-generated from `@ant-design/icons` v6.3.1):

1. **Inline sprite** (`icons.js`) — 846 Ant Design icons (outlined / filled / two-tone variants). Renders via `data-icon` attribute + `AntIcons.render()`.
2. **Standalone SVGs** (`assets/icons/`) — same 846 icons as individual `.svg` files (viewBox `64 64 896 896`, `fill="currentColor"`).

Sprite usage:
```html
<script src="icons.js"></script>
<span class="ant-icon" data-icon="search" data-size="14"></span>
<script>AntIcons.render();</script>
```

Standalone SVG usage:
```html
<img src="assets/icons/folder.svg" width="16" height="16" alt="">
<!-- or inline for recolor via CSS color -->
<svg style="color: var(--colorPrimary)"><use href="assets/icons/check.svg#icon"></use></svg>
```

Icon naming: outlined icons use the base name (e.g., `search`, `folder`), filled variants append `-filled` (e.g., `check-circle-filled`), two-tone variants append `-twotone` (e.g., `alert-twotone`).

Icon categories: directional, action, status, user, data/file, media, chart, navigation, layout, text editor, border/radius, brand/platform, and more.

## Next Steps

- Refine or extend tokens → edit `colors_and_type.css`, then re-run `extract-components-css.mjs` if component CSS also changed.
- Add new components → author `preview/component-{slug}.html` (with `@component-css` markers) + `components/{slug}.json`, append to `components/index.json`, re-run the extraction script.
- Spin up an additional kit type → create `ui_kits/{type}/index.html` + `quality-report.json`, mirroring the existing kits' shell pattern.
