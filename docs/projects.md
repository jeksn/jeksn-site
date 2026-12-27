# Projects

The catalogue is `src/data/projects.json`, split into `apps` and
`smallProjects`. Visibility filtering is in `src/lib/projects.ts`.

## Current catalogue

Apps & tools:

| Project | Kind | Link |
| --- | --- | --- |
| Chum | macOS app | GitHub |
| Feedwire | macOS app | [feedwire.jek.sn](https://feedwire.jek.sn/) |
| Billy | macOS app | GitHub |
| Splash | macOS app | none |
| Runningback | Developer tool | GitHub |
| Pho | macOS app | GitHub |

Small projects:

| Project | Kind | Link |
| --- | --- | --- |
| Gridstone | Game | none |
| Blockera | Browser extension | GitHub |
| Eklipse | Browser extension | [eklipse.jek.sn](https://eklipse.jek.sn/) |
| Weeek | Micro site | week.jeksn.me |

Laroo is in the data with `"hidden": true` and is not built or listed.

## Laroo (hidden)

Laroo is a hosted, multi-tenant learning platform. It is still under
development and should stay hidden until it is ready to show publicly.

- Content: first entry in `apps` in `src/data/projects.json`. This file is imported at build time and is not served publicly.
- Logo: `public/logos/laroo.svg`
- Source repo: `~/Sites/laroo` (Laravel 13, Inertia v3, React 19, Tailwind v4,
  PostgreSQL, Filament admin, Polar billing)
- Live URL: not set yet. Add `url` when the public site is ready.

To unhide:

1. Remove the `"hidden": true` line from the Laroo entry.
2. Add the public `url` when it exists.
3. Run `pnpm build` and confirm `/projects/laroo/` is generated.
4. Check the home page count and next-project navigation update automatically.

Keep the copy accurate: the product collects a waitlist and invites
organizations by code. Do not imply open signup until that changes.

## Adding a project

1. Add an entry to `apps` or `smallProjects` with a unique `slug`, a one-line
   `summary` and a `body` array of paragraphs.
2. Drop a square icon in `public/logos/` and point `logo` at it. Leave `logo`
   out to use the monogram fallback.
3. Add `url` if there is somewhere to send people, otherwise omit it.
4. Run `pnpm build`.

## Hidden projects

Use `"hidden": true` for work that should stay in the repo but not on the site.
The page, sitemap entry, listing row and navigation link are all skipped.
