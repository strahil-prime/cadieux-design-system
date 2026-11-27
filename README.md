# CADIEUX design system

The published Storybook for the CADIEUX platform design system: colours (Dark
and Light), core palette, typography, radii, spacing, and the platform
components, with toolbar switches for theme and brand (CADIEUX, Generali).

`storybook/` is a static build. Do not edit it here. The source lives in
[wanio/halo-health](https://github.com/wanio/halo-health) (`apps/product/.storybook`
and `*.stories.tsx`, tokens in `packages/tokens`).

Built from wanio/halo-health `cf85b22` (pull request #2).

## Updating

```sh
# in wanio/halo-health
pnpm build:storybook
# then replace this repo's storybook/ with apps/product/dist/storybook
```

Vercel serves `storybook/` as a static site (no build step).
