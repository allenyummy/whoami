---
name: whoami Productized AI Portfolio
description: Editorial light-mode portfolio and subscription-AI entry portal inspired by anbon.tw/cases, pairing live app screenshots with clear problem-solving narratives.
colors:
  azure-action: "#1a8fe3"
  azure-deep: "#0b6fc4"
  cyan-ambient: "#22c3e6"
  azure-tint: "#eef7fe"
  emerald-live-ink: "#047857"
  emerald-live-tint: "#ecfdf5"
  emerald-live-dot: "#10b981"
  pure-canvas: "#ffffff"
  cool-band: "#f5f7fa"
  muted-pill: "#f2f5f9"
  hairline-border: "#e3e8ef"
  border-hover: "#c5d1e0"
  deep-ink: "#0e1726"
  slate-body: "#2e3a4d"
  muted-ink: "#5b6b82"
typography:
  display:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"PingFang TC\", \"Noto Sans TC\", \"Microsoft JhengHei\", \"Segoe UI\", sans-serif"
    fontSize: "clamp(32px, 4.4vw, 50px)"
    fontWeight: 800
    lineHeight: 1.18
    letterSpacing: "-0.03em"
  section:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"PingFang TC\", \"Noto Sans TC\", \"Microsoft JhengHei\", \"Segoe UI\", sans-serif"
    fontSize: "clamp(24px, 3vw, 34px)"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  card-title:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"PingFang TC\", \"Noto Sans TC\", \"Microsoft JhengHei\", \"Segoe UI\", sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  body:
    fontFamily: "\"Manrope\", -apple-system, BlinkMacSystemFont, \"PingFang TC\", \"Noto Sans TC\", \"Microsoft JhengHei\", \"Segoe UI\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
rounded:
  sm: "10px"
  md: "16px"
  lg: "20px"
  full: "9999px"
---

# Design System: whoami Productized AI Portfolio

## Overview

**Creative North Star: "Editorial Proof-First Showcase" (inspired by `anbon.tw/cases/`)**

This system positions Yulun's `whoami` portal as a persuasive Traditional Chinese entry point for subscription-based AI product development. Rather than abstract promises or bare utility tiles, the page opens with a crisp 2-column hero pairing a clear thesis with a live deployed-app directory panel, then moves directly into a filterable 2-column showcase of real 16:10 live application screenshots (`public/previews/*.png`), a calm 3-step subscription workflow band, and a high-contrast dark slate closing contact card.

## Colors

- **Primary Action:** Azure Action (`#1a8fe3`) with deep hover (`#0b6fc4`), soft tint (`#eef7fe`), and subtle cyan ambient glow (`#22c3e6`) reserved exclusively for the hero directory panel backdrop.
- **Live Status:** Emerald Live (`#ecfdf5` tint, `#047857` ink, `#10b981` dot).
- **Neutral Ramp:** Pure white primary canvas (`#ffffff`), cool-tinted workflow band (`#f5f7fa`), hairline strokes (`#e3e8ef` / `#c5d1e0`), deep navy-slate ink (`#0e1726`), secondary copy (`#2e3a4d`), muted metadata (`#5b6b82`).
- **Closing Anchor:** Deep Ink (`#0e1726`) card with white display text, sky accent role text (`#7dd3fc`), and azure primary CTA.

## Typography

- **Stack:** Self-hosted variable `Manrope` (400–800) paired with `"PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif` for Traditional Chinese clarity, plus system monospace (`tabular-nums`) for editorial indexes (`01`–`04`) and counts.
- **Rules:** Headings stand on their own without eyebrow/kicker labels; tight negative tracking (`-0.03em` to `-0.02em`) on display and card titles; relaxed `1.68`–`1.75` line-height for Traditional Chinese body copy.

## Layout & Components

- **Sticky Header (`src/components/SiteHeader.vue`):** `68px` translucent white bar (`backdrop-filter: blur(12px)`) with circular `PhotoSticker.svg` brand mark, section links (`實作案例`, `訂閱合作`, `關於我`), and pill CTA (`預約聊聊`).
- **Hero (`src/App.vue`):** `1.25fr / 0.9fr` desktop grid over a subtle `#f6faff → #ffffff` wash, pairing the main thesis and primary/ghost pill buttons with the elevated `.pv` live-app directory panel.
- **Filterable Case Showcase (`src/components/AppCard.vue`):** Category filter chips with live `aria-live` count above a 2-column (`1fr` below `780px`) grid of full-card clickable showcase articles featuring 16:10 real screenshots, index/category/status row, problem-value narrative, 2-column highlight strip, capability tags, and animated `前往體驗` affordance.
- **Subscription Workflow (`#workflow`):** `#f5f7fa` band with 3 top-ruled typographic columns (`01`–`03`) explaining the subscription AI execution flow.
- **About & Contact Anchor (`src/components/ProfileHeader.vue`):** High-contrast `#0e1726` closing card combining `PhotoSticker.svg`, Traditional Chinese + English bio, direct Gmail inquiry button, and monochrome social icon buttons.
