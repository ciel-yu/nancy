# AGENTS.md

## Boundaries

- Local SPA only. Out of scope: backend, login, history persistence, 错题重练, PWA, a second UI kit (no shadcn). Full list: `docs/SPEC.md` §12「明确不做」.
- UI copy stays Chinese; page title stays `三位数加减法练习`.
- Before adding screens, flows, or generator/grading rules, read `docs/SPEC.md` and match it.

## Design tokens

`DESIGN.md` is the visual source of truth; `src/styles/theme.css` is **generated**.

To change colors, type, radii, or spacing:

1. Edit `DESIGN.md` only. Do not hand-edit `theme.css` or hard-code hex/rgb in components; use theme utilities (`bg-primary`, `text-foreground`, …).
2. Run `npm run design:export`.
3. Done when `theme.css` reflects the change and `npm run design:lint` passes.

## ui-sdk

When building or changing ui-sdk UI:

1. If `.agents/skills/ui-sdk` exists, follow that skill first.
2. Read `node_modules/@ui-sdk/react/docs/llms.txt`, then only the needed `docs/components/<name>.md`.
3. For a behavior ui-sdk does not ship, search `node_modules/@ui-sdk/react/docs/core.md` by heading and read the sibling `rendering.md`.
4. Import from per-component entries (`@ui-sdk/react/button`, …), never package roots or `@ui-sdk/core/internal/*`.
5. Keep `@import "@ui-sdk/core/layer.css";` above `@import "tailwindcss";` in `src/index.css`.

## Commands

- After code changes: `npm run build` (`tsc -b && vite build`) and `npm run lint` (oxlint).
- Dev server: `npm run dev`.
