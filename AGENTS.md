# AGENTS.md

Target clients load this root file for the repo. Nested `AGENTS.md` is not used (loader merge/precedence not verified for all consumers).

## Boundaries

- Local SPA only: no backend, login, history persistence, 错题重练, PWA, or second UI kit (no shadcn).
- UI copy stays Chinese; page title `三位数加减法练习`.
- Before adding screens, flows, generator/grading rules, or “nice to have” product features, read `docs/SPEC.md` (especially 「明确不做」) and match existing behavior there.

## Design tokens

`DESIGN.md` is the visual source of truth. `src/styles/theme.css` is **generated**.

When changing colors, type, radii, or spacing:

1. Edit `DESIGN.md` only (not hand-edit `src/styles/theme.css`, not hard-code hex/rgb in components).
2. Run `npm run design:export`.
3. Done when `src/styles/theme.css` reflects the change and UI uses theme utilities (`bg-primary`, `text-foreground`, …). Optionally `npm run design:lint`.

## ui-sdk

When building or changing ui-sdk UI:

1. If `.agents/skills/ui-sdk` exists, follow that skill first.
2. Read installed `node_modules/@ui-sdk/react/docs/llms.txt`, then only the needed `docs/components/<name>.md`.
3. Building a behavior ui-sdk does not ship: search `node_modules/@ui-sdk/react/docs/core.md` by heading and read sibling `rendering.md`.
4. Import from per-component entries (`@ui-sdk/react/button`, …), never package roots or `@ui-sdk/core/internal/*`.
5. Keep `@import "@ui-sdk/core/layer.css";` above Tailwind in the global stylesheet.

## Commands

- App check after code changes: `npm run build` (`tsc -b && vite build`).
- Dev server: `npm run dev`.
