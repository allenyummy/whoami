---
name: whoami Personal App Portal
description: Crisp, airy minimalist launchpad executing The Category Standard for Yulun's lets-* web applications.
colors:
  cobalt-action: "#2563eb"
  cobalt-deep: "#1d4ed8"
  cobalt-wash: "#dbeafe"
  mint-live-ink: "#047857"
  mint-live-tint: "#ecfdf5"
  cool-canvas: "#f8fafc"
  crisp-surface: "#ffffff"
  slate-mist: "#f1f5f9"
  hairline-slate: "#e2e8f0"
  slate-border-hover: "#cbd5e1"
  deep-slate-ink: "#0f172a"
  calm-slate: "#475569"
  muted-slate: "#64748b"
typography:
  display:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"Noto Sans TC\", \"Segoe UI\", sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"Noto Sans TC\", \"Segoe UI\", sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"Noto Sans TC\", \"Segoe UI\", sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  body-sm:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"Noto Sans TC\", \"Segoe UI\", sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  button:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"Noto Sans TC\", \"Segoe UI\", sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  caption:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"Noto Sans TC\", \"Segoe UI\", sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"Noto Sans TC\", \"Segoe UI\", sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0em"
rounded:
  sm: "8px"
  mark: "10px"
  md: "12px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "16px"
  card-gap: "20px"
  lg: "24px"
  xl: "48px"
  2xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-action}"
    textColor: "{colors.crisp-surface}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
    height: "42px"
    width: "100%"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-deep}"
    textColor: "{colors.crisp-surface}"
  button-social:
    backgroundColor: "transparent"
    textColor: "{colors.muted-slate}"
    rounded: "{rounded.sm}"
    size: "34px"
  button-social-hover:
    backgroundColor: "{colors.slate-mist}"
    textColor: "{colors.deep-slate-ink}"
  card-app:
    backgroundColor: "{colors.crisp-surface}"
    textColor: "{colors.deep-slate-ink}"
    rounded: "{rounded.md}"
    padding: "24px"
  card-more:
    backgroundColor: "{colors.slate-mist}"
    textColor: "{colors.muted-slate}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "24px"
  badge-live:
    backgroundColor: "{colors.mint-live-tint}"
    textColor: "{colors.mint-live-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  badge-mark:
    backgroundColor: "{colors.cool-canvas}"
    textColor: "{colors.deep-slate-ink}"
    rounded: "{rounded.mark}"
    size: "44px"
---

# Design System: whoami Personal App Portal

## Overview

**Creative North Star: "The Category Standard"**

This design system executes the modern minimalist personal app portal at full craft: airy, legible, and completely free of visual gimmicks. Its job is immediate recognition and one-click launching — visitors see Yulun's identity cleanly anchored at the top, scan a balanced grid of `lets-*` web applications in plain language, and open any app without friction on desktop or mobile.

The surface language relies on disciplined contrast between a soft cool-white canvas (`#f8fafc`), crisp white cards (`#ffffff`) bordered by hairline slate strokes (`#e2e8f0`), and deep slate typography (`#0f172a`). Color is rationed strictly: a single cobalt action accent (`#2563eb`) marks the primary launch button and keyboard focus ring, while a quiet mint tint (`#ecfdf5` / `#047857`) signals live deployment status. Every other element stays neutral so the apps and their bespoke geometric marks carry the page.

This system explicitly rejects novelty chrome, retro skeuomorphism, heavy drop shadows, and decorative gradients. Clarity, generous breathing room, and tactile hover feedback replace ornament.

**Key Characteristics:**
- Cool-white page ground paired with crisp white hairline cards and whisper-quiet slate shadows.
- Single-accent cobalt launch buttons that draw the eye straight to opening an app.
- Self-hosted variable `Manrope` typography with tight negative tracking on headings and calm slate body copy.
- Minimalist geometric SVG app marks (`24px`) framed inside subtle `44px` rounded square badges.
- Data-driven 3-column responsive grid that scales naturally from three apps to many, anchored by a quiet dashed expansion slot.

## Colors

A disciplined cool-slate neutral palette with one decisive cobalt primary action accent and a quiet mint status pair.

### Primary
- **Cobalt Action** (`#2563eb`): Primary `Open App` button background and `2px` `:focus-visible` keyboard focus outline.
- **Cobalt Deep** (`#1d4ed8`): Hover state fill for the primary `Open App` button, providing unmistakable interactive confirmation.
- **Cobalt Wash** (`#dbeafe`): Text selection highlight (`::selection`) background paired with Deep Slate Ink.

### Secondary
- **Mint Live Ink** (`#047857`): Text color inside the `Live` status pill next to each application title.
- **Mint Live Tint** (`#ecfdf5`): Soft pill background behind Mint Live Ink, keeping status legible without competing with the cobalt CTA.

### Neutral
- **Cool Canvas** (`#f8fafc`): Root page background (`html`/`body`) and the inset background of each `44px` app mark container.
- **Crisp Surface** (`#ffffff`): Elevated card backgrounds, circular avatar frame, and foreground label text on cobalt primary buttons.
- **Slate Mist** (`#f1f5f9`): Hover fill for monochrome social icon buttons and translucent (`rgba(241, 245, 249, 0.55)`) fill for the `+ More apps soon` expansion card.
- **Hairline Slate** (`#e2e8f0`): `1px` borders on app cards, app mark boxes, avatar ring, and the top divider of the copyright footer.
- **Slate Border Hover** (`#cbd5e1`): Strengthened `1px` card border on hover and `1.5px` dashed stroke on the `+ More apps soon` expansion card.
- **Deep Slate Ink** (`#0f172a`): Primary text color for the profile name, app titles, geometric app marks, and hovered social icons.
- **Calm Slate** (`#475569`): Secondary body copy for the profile bio and one-line app descriptions.
- **Muted Slate** (`#64748b`): Tertiary metadata including category labels, resting social icons, the `+ More apps soon` label, and footer copyright text.

### Named Rules
**The Single-Action Accent Rule.** Cobalt Action (`#2563eb`) is reserved exclusively for primary launch CTAs and keyboard focus rings. Never use cobalt for decorative icons, card borders, or body links.

**The Neutral-First Rule.** Over 90% of any viewport stays within the cool-slate neutral ramp (`#f8fafc` through `#0f172a`). Mint (`#ecfdf5` / `#047857`) appears only on compact status pills.

## Typography

**Display Font:** `Manrope` (self-hosted variable woff2, weights 400–800; fallback `-apple-system, BlinkMacSystemFont, "Noto Sans TC", "Segoe UI", sans-serif`)
**Body Font:** `Manrope` (same stack across all text roles for seamless visual cohesion)

**Character:** Clean geometric sans-serif with open counters and confident heavy weights. Tight negative letter-spacing on headings gives the portal crisp editorial authority, while relaxed line-height on body copy keeps descriptions effortless to scan.

### Hierarchy
- **Display** (`800`, `26px`, line-height `1.2`, tracking `-0.03em`): Profile name (`Yu-Lun Chiang`) in the centered header.
- **Headline** (`700`, `19px`, line-height `1.25`, tracking `-0.02em`): Application titles (`lets-xiangqi`, `lets-stock`, `lets-zone`) inside each card.
- **Body** (`400`, `15px`, line-height `1.55` base / `1.5` bio): Root document default and profile bio (constrained to `max-width: 40ch` for comfortable reading).
- **Body Small** (`400`, `14px`, line-height `1.5`): Concise one-line application notes inside cards.
- **Button** (`700`, `14px`, line-height `1.4`, tracking `-0.01em`): Primary `Open App` button label (and `600` weight on the `+ More apps soon` placeholder label).
- **Caption** (`400`, `13px`, line-height `1.55`): Footer copyright line.
- **Label** (`600` category / `700` pill, `12px`, line-height `1.3`): Card category metadata (`Game`, `Finance`, `Fitness`) and `Live` status pills.

### Named Rules
**The Tight-Headings Rule.** Apply negative tracking (`-0.03em` on Display, `-0.02em` on Headline, `-0.01em` on Buttons) to keep Manrope's geometric bowls crisp at bold weights; never add positive tracking to body copy.

## Layout

The portal is a single-column vertical flow centered inside a `960px` maximum-width container (`src/App.vue`), with the page spanning at least `100vh` so the copyright footer always rests cleanly at the bottom.

- **Page frame:** Desktop padding is `64px 24px 32px` with a `48px` vertical gap between the profile header and the application grid, and a `64px` top margin above the hairline footer (`padding-top: 24px`).
- **Profile anchor:** Centered horizontally within `max-width: 560px`, pairing the `80px` circular avatar on the left with the name, bio (`40ch` max), and social icon row on the right (`gap: 24px`).
- **Application grid:** CSS Grid set to `repeat(3, minmax(0, 1fr))` with a `20px` gap on desktop. The grid holds all data-driven `AppCard` items followed by the dashed `+ More apps soon` slot (`min-height: 196px`).
- **Tablet breakpoint (`<= 860px`):** The application grid reflows to `repeat(2, minmax(0, 1fr))` while keeping the `20px` gap and desktop header alignment.
- **Mobile breakpoint (`<= 600px`):** Page padding tightens to `28px 18px 28px`, section gap compresses to `24px`, and the application grid collapses to a single column (`1fr`) with a `16px` gap. The profile header stacks vertically and centers (`gap: 16px`), social icon touch targets enlarge to `40px × 40px`, primary buttons grow to `min-height: 44px`, the expansion card compacts to `min-height: 104px`, and footer top margin tightens to `44px`.

## Elevation & Depth

Depth is achieved through a restrained hybrid of `1px` hairline borders and whisper-soft slate-tinted shadows. Surfaces feel crisp and grounded at rest rather than floating; meaningful elevation appears only when the user hovers an interactive card, paired with a subtle `-2px` upward lift (`transition: 0.18s ease`). All transitions collapse to `0.01ms` under `prefers-reduced-motion: reduce`.

### Shadow Vocabulary
- **Card Rest** (`box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 1px 3px rgba(15, 23, 42, 0.03)`): Subtle grounding shadow applied to resting `AppCard` containers and the circular `.avatar-ring`.
- **Card Hover** (`box-shadow: 0 8px 24px -8px rgba(15, 23, 42, 0.1), 0 2px 6px -2px rgba(15, 23, 42, 0.05)`): Soft diffuse lift revealed on `AppCard:hover`, paired with `border-color: #cbd5e1` and `transform: translateY(-2px)`.

### Named Rules
**The Whisper-Shadow Rule.** Tint every shadow with Deep Slate Ink (`rgba(15, 23, 42, ...)`) rather than pure black, and keep resting opacity at or below `0.04` so cards read as crisp paper sheets rather than heavy modals.

## Shapes

Corners follow a calm, nested radius scale so inner elements sit harmoniously inside outer containers:

- **Outer cards (`12px`):** Applied to `AppCard` and the dashed `+ More apps soon` placeholder.
- **Inset icon badges (`10px`):** Applied to the `44px × 44px` `.mark-box` housing each `24px` geometric app icon.
- **Interactive controls (`8px`):** Applied to full-width `Open App` buttons and square social icon buttons.
- **Pills & avatars (`9999px`):** Applied to the `Live` status badge and the `80px × 80px` circular avatar ring (`2px` white inner mat around `PhotoSticker.svg`).

Strokes remain `1px solid` across all live surfaces (`#e2e8f0` at rest, `#cbd5e1` on hover); `1.5px dashed` (`#cbd5e1`) is reserved strictly for the future-expansion placeholder slot.

## Components

Every component prioritizes instant scannability, generous hit targets, and zero decorative clutter.

### Buttons
- **Primary Action (`Open App`):** Full-width, gently rounded (`8px` radius), `min-height: 42px` on desktop (`44px` on mobile), `padding: 10px 16px`, Cobalt Action (`#2563eb`) fill with Crisp Surface (`#ffffff`) bold `14px` text. Transitions (`0.16s ease`) to Cobalt Deep (`#1d4ed8`) on hover and shows a `2px` Cobalt Action focus outline offset by `2px`.
- **Social Icon Button:** Compact square ghost button (`34px × 34px` desktop, `40px × 40px` mobile, `8px` radius) carrying an `18px` monochrome SVG icon in Muted Slate (`#64748b`). Transitions (`0.16s ease`) to Deep Slate Ink (`#0f172a`) over a Slate Mist (`#f1f5f9`) fill on hover.

### Chips
- **Live Status Pill:** Compact full-pill badge (`9999px` radius, `padding: 2px 8px`) with Mint Live Tint (`#ecfdf5`) background and Mint Live Ink (`#047857`) `12px` bold text. Sits inline beside the app title (`gap: 8px`).

### Cards / Containers
- **App Launcher Card (`src/components/AppCard.vue`):** Crisp Surface (`#ffffff`) container with `12px` radius, `1px solid #e2e8f0` border, `24px` internal padding, `20px` vertical flex gap (`justify-content: space-between`), and Card Rest shadow. Contains a top row (`44px` inset mark box on the left, `12px` Muted Slate category label on the right), a middle body (title + `Live` pill + Calm Slate description), and a bottom full-width `Open App` CTA. Hover elevates by `-2px` with Card Hover shadow and `#cbd5e1` border.
- **Expansion Placeholder Card (`.more-card`):** Non-interactive slot matching the `12px` card radius and `24px` padding (`min-height: 196px` desktop, `104px` mobile), styled with a `1.5px dashed #cbd5e1` border, translucent Slate Mist background (`rgba(241, 245, 249, 0.55)`), and centered `14px` semibold Muted Slate text (`+ More apps soon`).

### Navigation
- **Profile Header (`src/components/ProfileHeader.vue`):** Centered identity anchor (`max-width: 560px`) pairing an `80px` circular avatar (`PhotoSticker.svg` framed in a `2px` white ring with `1px #e2e8f0` border and Card Rest shadow) alongside `Yu-Lun Chiang` (`26px` extrabold), the `40ch`-capped bio, and a 4-icon `<nav aria-label="Social links">` row (`gap: 6px`). Stacks vertically and centers below `600px`.

### App Marks
- **Geometric App Marks (`src/components/AppMark.vue`):** Custom `24 × 24` inline SVG marks drawn with consistent `1.75px` stroke geometry (`currentColor`, inheriting `#0f172a`) for `xiangqi`, `stock`, `zone`, and a `default` fallback, framed inside a `44px × 44px` Cool Canvas (`#f8fafc`) square with `10px` radius and `1px solid #e2e8f0` border. Also supplies `18px` monochrome social glyphs (`github`, `linkedin`, `medium`, `gmail`).

## Do's and Don'ts

### Do:
- **Do** keep Cobalt Action (`#2563eb`) focused strictly on primary launch buttons and `:focus-visible` outlines so every card's next action is unmistakable.
- **Do** add new `lets-*` apps through the data array in `src/data/apps.ts` and pair each with a clean `24 × 24` monochrome geometric SVG mark (`1.75px` stroke) in `src/components/AppMark.vue`.
- **Do** preserve `44px` minimum button height and `40px × 40px` social icon targets at `<= 600px` for comfortable mobile tapping.
- **Do** honor `prefers-reduced-motion: reduce` by collapsing hover lifts and color transitions.

### Don't:
- **Don't** introduce heavy pure-black drop shadows, decorative gradients, or saturated card backgrounds that break the cool-slate paper hierarchy.
- **Don't** invent fake app metrics, user counts, or placeholder screenshots inside cards; keep card copy strictly factual and scannable.
- **Don't** use external icon fonts or third-party CDN stylesheets when self-hosted `Manrope` and inline `AppMark.vue` SVGs keep the static GitHub Pages bundle fast and self-contained.
- **Don't** replace the `1px` hairline border and `12px` corner radius on `AppCard` with sharp `0px` retro frames or thick multi-pixel outlines.
