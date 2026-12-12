# Deployment

The site is a static Astro build hosted on Laravel Cloud.

## Build

- Node 22.
- Install with pnpm and the committed lockfile:
  `pnpm install --frozen-lockfile`
- Build with `pnpm build`.
- Publish directory: `dist`.

`statichost.yml` contains the equivalent build in case the site moves back to
Statichost.

## Fonts are self-hosted

The build must not depend on external font CDNs. Astro's Fonts API previously
fetched Inter, Space Grotesk and JetBrains Mono from `cdn.jsdelivr.net` while
building, which fails in the Laravel Cloud builder (`CannotFetchFontFile`).

All build-time fonts now live in `src/assets/fonts/` and are wired through
`fontProviders.local()` in `astro.config.mjs`:

- `inter-400.woff2`
- `space-grotesk-400.woff2`
- `jetbrains-mono-400.woff2`
- `DepartureMono-Regular.woff2`

Do not switch these back to `fontProviders.fontsource()` unless the build
environment can reach the CDN.

Supreme is still loaded at runtime from Fontshare via the `<link>` in
`src/components/Head.astro`. That only affects visitors, not the build.

## pnpm build scripts

pnpm 10 ignores dependency install scripts unless allow-listed. `esbuild` is
allow-listed in `package.json` under `pnpm.onlyBuiltDependencies`, which keeps
the build from warning about `ERR_PNPM_IGNORED_BUILDS`.

## Assets

- Hero video: `public/videos/hero.mp4`, 1280px, forward/reverse loop.
- Project logos: `public/logos/`.
- Project data is build-time only in `src/data/projects.json`.
