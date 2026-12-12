---
version: alpha
name: Nancy Drill
description: Visual system for the three-digit add/sub drill trainer.
colors:
  primary: "#0d7377"
  on-primary: "#ffffff"
  background: "#eef2ef"
  surface: "#fbfcfb"
  foreground: "#15201c"
  muted: "#5f6b66"
  border: "#c5d0cb"
  success: "#146c34"
  success-container: "#e7f3ea"
  error: "#b91c1c"
  error-container: "#f8e4e4"
  warning: "#a16207"
typography:
  sans:
    fontFamily: "Segoe UI, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  display:
    fontFamily: "Segoe UI, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: 2.25rem
    fontWeight: 600
    lineHeight: 1.15
  body:
    fontFamily: "Segoe UI, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: "ui-monospace, Consolas, monospace"
    fontSize: 1.375rem
    fontWeight: 500
    lineHeight: 1.35
  label:
    fontFamily: "Segoe UI, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: 4px
  md: 10px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
motion:
  control:
    duration: 120ms
    timingFunction: ease
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 48px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 48px
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 48px
  text-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 48px
  badge-success:
    backgroundColor: "{colors.success-container}"
    textColor: "{colors.success}"
    rounded: "{rounded.md}"
    padding: 8px
  badge-error:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.error}"
    rounded: "{rounded.md}"
    padding: 8px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: 16px
  card-meta:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.md}"
    padding: 8px
  hairline:
    backgroundColor: "{colors.border}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.sm}"
    padding: 1px
  warning-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.warning}"
    rounded: "{rounded.md}"
    padding: 8px
  radio:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    size: 20px
---

## Overview

Quiet study desk: cool sage paper, deep ink, one teal accent for primary actions. Built for short math drills — high contrast, large tap targets, clear hierarchy, no decorative chrome.

## Colors

- **primary / on-primary:** Teal CTA fill and its label.
- **background:** Page canvas (`#eef2ef`).
- **surface:** Cards, inputs, sticky bars (`#fbfcfb`).
- **foreground / muted / border:** Body text, secondary copy, hairlines.
- **success* / error* / warning:** Results feedback only; never use for primary actions.

## Typography

System CJK-capable sans for UI; `mono` for operands and elapsed time so digits align. Display titles sit larger than body so setup and results read as distinct screens.

## Layout

Single column, max content width about `48rem`. Prefer `spacing.md`/`lg` between sections. Controls are at least `48px` tall. Group related setup fields; keep practice chrome compact and sticky.

## Shapes

Default corners are `rounded.md` (`10px`). Radio dots use `rounded.full`.

## Motion & Micro-interaction

Keep transitions short (`motion.control`). Prefer brightness or background shifts on hover; do not animate layout. Progress fill may move with the value.

## Components

- **Buttons** — `button-primary`, `button-secondary`, `button-ghost` in `src/components/ui/Button.tsx`
- **Text input** — `text-input` in `src/components/ui/TextInput.tsx`
- **Badges** — `badge-success`, `badge-error` in `src/components/ui/Badge.tsx`
- **Cards / radios** — `card`, `radio` for list rows and setup options
- **Progress** — practice fill meter in `src/components/ui/ProgressBar.tsx`

## Do's and Don'ts

- **Do** change colors, radii, type, and spacing only in this file, then run `npm run design:export`.
- **Do** keep primary actions on `{colors.primary}`.
- **Don't** hard-code hex/rgb in React classNames; use theme utilities from the exported CSS.
- **Don't** introduce a second accent for CTAs.
