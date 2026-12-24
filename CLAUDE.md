# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A React component library / design system, developed and documented in Storybook (Vite) and styled with Panda CSS. It was scaffolded with Create Next App, but the Next.js app has been removed (`src/app` and `next.config.ts` are gone). Treat it as a Storybook-only project. `README.md` covers setup, scripts, structure and theming. The package is `purple-planet-ui` (private).

The library is early, with four components: `Badge`, `Button`, `Card` and `Accordion`, all exported from `src/index.ts`. Templates for new ones:

- `Button` and `Badge`: a single recipe on a presentational element.
- `Card`: a slot recipe on presentational elements.
- `Accordion`: a slot recipe on real Ark UI parts, for components with behaviour (see "Using a recipe").

## Commands

Package manager is **bun** (`bun.lock`, `packageManager: bun@1.4.4`).

```bash
bun run dev           # Storybook dev server on :6006
bun run story         # static build -> storybook-static/
bun run gen           # panda codegen -> regenerates ./styled-system
bun run lint          # biome check (lint + import ordering)
bun run format        # biome format --write
bun run test          # vitest run (all stories as tests)
bun run test:watch    # vitest watch
bun run test:cover    # vitest coverage
bun run comp <Name>   # scaffold a new component (see below)
```

- **Tests** are Storybook stories run through Vitest in headless Chromium (Playwright), configured in `vitest.config.ts` via `storybookTest` from `@storybook/addon-vitest`. Run `bun run test` (all) or `bunx vitest run --project storybook -t "<story name>"` (single story). `postinstall` installs the Playwright Chromium browser (`bunx playwright install chromium`).
- No typecheck script; use `bunx tsc --noEmit`. It should currently pass with no errors, so treat any output as a real problem. Run `bun run gen` first if `panda.config.ts` or a recipe changed. Stale generated types in `styled-system/` produce false errors.
- **Scaffolding:** `bun run comp <Name> [-e <element>]` runs `scripts/create-component/index.ts`, which writes `<name>.tsx`, `<name>.recipe.ts` and `<name>.stories.tsx` from the templates in `scripts/create-component/partials/*.txt` (default element `div`). It generates a single-recipe component in the `Badge` style. It doesn't register the recipe or add the export, so do both by hand. The story template hardcodes `import ... from "./badge"`, so fix that import in the generated stories.
- `package.json` `build` is an empty string, so it does nothing.
- Biome ignores `styled-system`, `.claude` and `.storybook`, so `bun run lint` doesn't cover them.
- `cspell.json` holds the project dictionary; add new technical terms there.
- `vite.config.ts` also holds a library build config (entry `src/index.ts`, ES format, with `react`, `react-dom` and `@ark-ui/react` external) that outputs `dist/purple-planet.js`. No package script runs it (`bunx vite build` would), and `dist/` is committed.

## Styling architecture (Panda CSS)

- `panda.config.ts` uses only the `@pandacss/preset-base` preset, with `preflight: true`. `@pandacss/preset-panda` is installed but not listed in `presets`, so Panda's default colour palette is **not** available. It scans `theme/**/*.ts`, `src/**/*.{ts,tsx}` and `.storybook/**/*.{ts,tsx}`, and writes to `styled-system/`. The JSX framework is `react`. The `optimize` options are on, so unused tokens and keyframes are removed from the output.
- Design tokens live in `theme/`, one file per category (colours, fonts, sizes, spacing, radii, text styles), re-exported from `theme/index.ts` and wired into `theme.extend` in `panda.config.ts`. Add new tokens there, not inline in the config.
  - Primitive colours are `indigo`, `violet`, `olive` and `neutral` (50–950), plus `white` and `black`.
  - Semantic colours are in `theme/semantic.ts`: `outline`, `primary`, `secondary`, `background` and `surface`. Everything except `outline` has a `DEFAULT` and a `text` variant, and values that differ by theme use `{ base, _dark }`. Components consume them by name, for example `bg: "primary"` and `color: "primary.text"`.
  - Radii run up to `2xl` (`xl` is 0.75rem, `2xl` 0.825rem, plus `full`). Text styles include `display` (very large text) and `body`.
  - The Inter variable font is `src/fonts/Inter.ttf`, declared through `globalFontface` and exposed as the `inter` font token (`--font-inter`).
- `panda.config.ts` also extends `conditions` with a custom `hover` condition, `&:hover:not(:disabled, [aria-disabled=true])`, so `_hover` doesn't fire on disabled elements.
- `src/utils/color-mix.ts` has `colorMix`, `lighter` and `darker`, which build `color-mix(in oklch, {token} ..., white|black)` strings from a token path, for example `darker("colors.primary", 15)`. Use them in recipes for hover/tint shades instead of hardcoding palette steps. They are plain strings with no `styled-system/` import, so recipes can use them.
- `styled-system/` is **generated** output and git-ignored. It must exist before components import from it (`../../styled-system/css`, `../../styled-system/types`, `../../styled-system/jsx`). Re-run `bun run gen` after changing `panda.config.ts` or a recipe, and on a fresh checkout. The `@pandacss/vite` plugin in `vite.config.ts` keeps it current while Storybook runs. Read the codegen output, because Panda reports config mistakes there as warnings.
- `src/global.css` only declares the cascade layers: `@layer reset, base, tokens, recipes, utilities;`. Panda's generated CSS is injected through the PostCSS plugin (`postcss.config.cjs`, which uses `@pandacss/dev/postcss`) and the Vite plugin.
- Dark mode is class-based. The Storybook theme switcher (`withThemeByClassName` from `@storybook/addon-themes`, in `.storybook/preview.tsx`) adds a `dark` class to the root for dark mode. The light theme adds no class. Panda's `_dark` condition must match the `dark` class.
- `.storybook/preview.tsx` also applies the `background` and `background.text` tokens to `document.body` through a decorator, so every story gets the canvas colours.

## Components and recipes

Each component lives in `src/components/<name>/` as `<name>.recipe.ts` (styles), `<name>.tsx` (component) and `<name>.stories.tsx`. Ark UI (`@ark-ui/react`) supplies the elements and any headless behaviour, styled by the recipe. Export new components from `src/index.ts`.

### Writing a recipe

Define recipes with `defineRecipe` (single recipe) or `defineSlotRecipe` (multi-part), both from `src/utils/define-recipe.ts`. Give every recipe a `className`; `description` is optional.

```ts
export const button = defineRecipe({
  className: "button",
  base: {
    /* ... */
  },
  variants: {
    variant: {
      solid: {
        /* ... */
      },
    },
  },
  defaultVariants: { variant: "solid" },
});
```

- The helpers are identity functions that type-check the recipe against the generated, token-aware types in `styled-system/types`, plus Panda's config metadata (`className`, `description`, `jsx`, `staticCss`). The combined types, `RecipeConfig` and `SlotRecipeConfig`, are in `src/utils/recipe-types.d.ts`.
- Typos are caught in the recipe itself: a variant value in `defaultVariants` or `compoundVariants` that doesn't exist, a slot key that isn't in `slots`, an unknown top-level key, and a missing `className`.
- Don't import `RecipeConfig`, `defineRecipe` or `defineSlotRecipe` from `@pandacss/dev` for component recipes. Panda's own types use its generic style types, not the token-aware ones.
- Don't wrap the result in `satisfies` or annotate it as `RecipeConfig<T>`. The helpers return the literal config type on purpose. The generated `SystemStyleObject` is an interface, so an annotated `RecipeConfig<T>` isn't assignable to Panda's `defineConfig` types. Plain `satisfies RecipeConfig` can't infer the variants, so it doesn't check `defaultVariants`.
- `panda.config.ts` imports the recipe files, so `define-recipe.ts` and the recipe files must not import anything at runtime from `styled-system/`, which may not exist yet on a fresh checkout. Type-only imports are fine.

### Registering a recipe

Register recipes in `theme` in `panda.config.ts`, and use the right bucket:

- Single recipes go in `theme.recipes`, for example `recipes: { button }`.
- Slot recipes go in `theme.slotRecipes`, for example `slotRecipes: { card, accordion }`.

The types don't catch the wrong bucket. A slot recipe in `recipes` compiles, but codegen warns that a slot name (such as `root`) "is not a condition or selector", and its styles never apply.

### Using a recipe

- `Button` and `Badge` pass the recipe to the generated factory: `styled(ark.button, button)` from `styled-system/jsx`.
- `Card` uses `createSlotRecipeContext(card)` from `styled-system/jsx`, then builds `Card.Root`, `Card.Header` and so on with `withProvider` (root) and `withContext` (the other slots), on `ark.article`, `ark.header` and similar.
- **Pick the Ark element by whether Ark has the component.** `ark.*` from `@ark-ui/react/factory` is only a polymorphic element (`asChild` support, no state or ARIA). Use it for presentational components with no Ark equivalent, like Card (Ark has no Card). If Ark ships a headless component for it, wrap its real parts instead. `Accordion` does `withProvider(ArkAccordion.Root, "root")` and `withContext(ArkAccordion.ItemTrigger, "trigger")` and so on, with `ArkAccordion` imported from `@ark-ui/react/accordion`. Those parts share state through context (open/closed, ARIA, ids, keyboard handling, `data-state`). Swapping them for `ark.details`, `ark.summary` or `ark.div` silently breaks the component. Style state with Panda conditions such as `_open`.

## Storybook

- `.storybook/main.ts` uses the `@storybook/react-vite` framework. It picks up `../src/components/**/*.stories.@(ts|tsx)` and enables these addons: `@chromatic-com/storybook`, `@storybook/addon-vitest`, `@storybook/addon-mcp`, `@storybook/addon-themes`, `@storybook/addon-docs` and `@storybook/addon-a11y`.
- `.storybook/preview.tsx` sets `a11y: { test: "error" }`, so accessibility violations fail the Vitest story tests. Stories use `layout: "centered"`, which shrink-wraps the story container. A component that fills its container (like Accordion, `inlineSize: 100%`) changes width as its content changes, so give it a fixed-width wrapper with a story `decorators` entry. Don't fix that with `minInlineSize` in the recipe.
- Stories use CSF3 with `satisfies Meta<typeof X>`, the `autodocs` tag, the title `Components/<Name>`, and `fn()` from `storybook/test` for event-handler args. (CSF 4 is the newer format; moving to it means `definePreview` in `.storybook/preview.tsx` and `preview.meta()` / `meta.story()` in every file. Not done yet.)
- Story conventions:
  - Name stories in PascalCase. Name the first one `Default`, then one per notable variant or state (`Outline`, `Disabled`).
  - Put the default `args` (including `fn()` handlers such as `onClick`, `onCheckedChange`, `onValueChange`) and any shared `render` on `meta`, so a story only lists what differs. Don't repeat a `render` per story.
  - Use `argTypes` plus `parameters.controls.include` to show only the props worth editing. Add a showcase story (`Sizes`, `Purposes`) for side-by-side comparison.
  - Write interaction tests as stories with a `play` function. Take `canvas`, `userEvent` and `step` from the play context (not `within(canvasElement)`), and tag them `!autodocs` so the docs page shows only showcase stories. They stay in the sidebar and run in Vitest.
  - Recipes with variants need `staticCss: [{ variant: ["*"] }]` (list every variant key). Panda only generates a variant's CSS when it finds it written literally in JSX, which args-only stories never do, so without `staticCss` the Controls panel can select a variant that has no styles. Inside a shorthand string, tokens need their category: `"1px solid {colors.border}"`, not `{border}`.
- `.claude/launch.json` holds the dev-server configuration for the preview tools.

## Dependencies worth knowing

- React 19 (`react` and `react-dom` 19.3.1), TypeScript 6, Vite 8, Storybook 11, Vitest 5, Panda CSS 2 (2.7), Ark UI 5 (5.40).
- `package.json` sets `ignoreScripts` and `trustedDependencies` for `sharp` and `unrs-resolver`. Don't remove these without checking why they're there.
- `package.json` `exports` maps `./css`, `./recipes`, `./patterns`, `./jsx`, `./tokens`, `./helpers` and `./types` to `styled-system/`, so consumers import the generated Panda output through this package.
