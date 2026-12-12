# AGENTS.md

## Boundaries

- Local SPA only. Out of scope: backend, login, history persistence, 错题重练, PWA, a second UI kit (no shadcn). Full list: `docs/SPEC.md` §12「明确不做」.
- UI copy stays Chinese; page title stays `三位数加减法练习`.
- Before adding screens, flows, or generator/grading rules, read `docs/SPEC.md` and match it.

## Technical changes

- Before changing tooling, dependencies, UI integration or design tokens, use [CONTROL_PLANE.md](CONTROL_PLANE.md) to locate the owning file. Do not duplicate its settings.
- For visual tokens, edit `DESIGN.md` and run `npm run design:export`. Never hand-edit `src/styles/theme.css` or hard-code hex/rgb in components.
- After code or configuration changes, run `npm run check`.

## ui-sdk

When building or changing ui-sdk UI:

1. If `.agents/skills/ui-sdk` exists, follow that skill first.
2. Read `node_modules/@ui-sdk/react/docs/llms.txt`, then only the needed `docs/components/<name>.md`.
3. For a behavior ui-sdk does not ship, search `node_modules/@ui-sdk/react/docs/core.md` by heading and read the sibling `rendering.md`.
