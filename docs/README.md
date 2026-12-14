# jek.sn — site docs

Handoff notes for this repository. Read this first if you are picking the site
up in a new session.

- Live domain: **jek.sn**
- Repo: `jeksn` (Astro, static build)
- Package manager: pnpm
- Node: 22 (see `statichost.yml`)
- Email shown on the site: **johan@jek.sn**

## Commands

```bash
pnpm install
pnpm dev        # local dev server
pnpm build      # static output in dist/
pnpm preview    # preview the build
```

`astro preview` can start a daemon and pick a different port (often 4323). Use
`pnpm astro preview stop` when finished.

## Structure

```
src/
  pages/            routes (index, projects, cv, contact, blog, now, reading-list)
  pages/projects/   dynamic project detail page ([slug].astro)
  components/       Header, Footer, ProjectRow, ProjectLogo, EmailCopy, ...
  layouts/          LayoutLight.astro
  data/             projects.json, now.json, reading-list.json (build-time only)
  lib/projects.ts   project data + visibility filtering
  lib/nav.ts        shared header/footer navigation and social links
  lib/schema.ts     shared JSON-LD schema (Person, WebSite)
  content/blog/     markdown posts
  styles/           global.css, markdown.css
scripts/cv/         printable CV source and regeneration notes
public/
  cv/               application CV PDF
  logos/            project logos
  videos/hero.mp4   landing hero background clip
  og.png            social preview image
docs/               this folder
```

## Design conventions

- Dark only, warm palette. Tokens live in `tailwind.config.mjs`:
  `ink` (background), `cream` (text), `line` (hairlines).
- **No cards or boxes.** Use hairline dividers (`border-line`) and section rules.
- Headings use Space Grotesk, labels use Departure Mono, body copy uses Supreme.
- Container is `max-w-6xl px-6`.
- **No em dashes** in copy. Use commas, periods or colons.
- **No `mailto:` links.** Email is copy-only: use `EmailCopy.astro`, which
  writes the address to the clipboard and shows a copied state.
- Avoid the word "freelance" in availability copy. Johan is open to new
  opportunities and will also do hourly work for his previous employer.
  Current wording: "open to new opportunities" and "Available from Feb 2027".
- Work lives in the header (Projects, CV, Contact). Personal pages
  (Blog, Now, Reading List) are linked from the footer and the mobile menu.
- The CV still describes the WTMG role as ending in Jan 2027 and independent
  work starting in 2027.

## Projects

Project data lives in `src/data/projects.json`. It is build-time only, so hidden entries are never published. Each project has:

```json
{
  "name": "Chum",
  "slug": "chum",
  "kind": "macOS app",
  "summary": "One line for listings and page leads.",
  "tags": ["macOS", "Productivity"],
  "logo": "/logos/chum.png",
  "body": ["Paragraph one.", "Paragraph two."],
  "url": "https://github.com/jeksn/chum",
  "hidden": true
}
```

- `hidden` is optional. Hidden projects stay in the file but produce no page and
  are filtered out of listings, counts and next-project navigation.
- Filtering lives in `src/lib/projects.ts`. Use `apps` / `smallProjects` for
  listings and `getVisibleProjects()` inside `getStaticPaths`.
- Logos are in `public/logos/`. Projects without a logo fall back to a
  monogram tile (`ProjectLogo.astro`).
- The source app icons come from the project repos, e.g.
  `~/Dev/projects/chum/Resources/AppIconSource.png`,
  `~/Dev/projects/feedwire/app-icon.png`, and Laroo's `public/favicon.svg` in
  `~/Sites/laroo`.

See [projects.md](projects.md) for the current catalogue and the Laroo status.

## Gotchas

- Keep data lookups inside `getStaticPaths` (or in an imported function). A
  module-scope `const` used directly by `getStaticPaths` broke the prerender
  chunk before.
- `src/data/projects.json` is formatted with tabs. Scripted JSON edits can
  expand inline arrays; check the diff before committing.
- Tailwind 4 runs through `@tailwindcss/postcss`. Theme tokens still live in
  `tailwind.config.mjs` and are pulled in with `@config` in
  `src/styles/global.css`.
- Alpinist and Hat Stack were removed from the catalogue as unmaintained.
  `https://week.jeksn.me` is still used by the Weeek entry.
- Fonts are self-hosted from `src/assets/fonts/` (Departure Mono, Inter,
  Space Grotesk, JetBrains Mono and Supreme) and wired through Astro's Fonts
  API. Do not add runtime font CDN links.
- `public/og.png` is still from the old design and may show the old domain.
- The hero video comes from the paused `jeksn-co` site
  (`uploads/*.mp4`), compressed to 1280px and looped forward/reverse for a
  seamless cycle. It is hidden on mobile and for reduced motion.

## Deployment

See [deployment.md](deployment.md). Fonts are self-hosted because the Laravel
Cloud builder cannot reach the font CDN.

## Roadmap

See [roadmap.md](roadmap.md).
