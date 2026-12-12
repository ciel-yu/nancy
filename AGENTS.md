# Agent notes

## Spec

Product and technical behavior: `docs/SPEC.md`. Do not invent features listed there under 「明确不做」.

## Design

Visual tokens live in root `DESIGN.md`. After editing it, run `npm run design:export` (regenerates `src/styles/theme.css`). Do not hard-code colors/radii in components; use Tailwind theme utilities from that export. Lint with `npm run design:lint`.

## ui-sdk

Before using ui-sdk, follow the ui-sdk skill if it is installed, and read `node_modules/@ui-sdk/react/docs/llms.txt`.

To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to it.
