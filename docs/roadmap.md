# Roadmap and todo

Last updated: December 2026.

## Next up

- [ ] **Laroo:** finish the product, then remove `"hidden": true` from its entry
      in `src/data/projects.json`, add the public `url`, and rebuild. Check
      the home page count and `/projects/laroo/` after unhiding.
- [ ] **Email domain:** decide whether the address stays `johan@jeksn.me` or
      moves to `johan@jek.sn`. If it moves, update `EmailCopy.astro`, the
      header, footer, contact page, CV schema and all `mailto:` links.
- [ ] **Domain cutover:** confirm DNS and hosting for `jek.sn`, set up a
      redirect from `jeksn.me`, and verify canonical URLs and the sitemap.
      `astro.config.mjs` already points at `https://jek.sn`.
- [ ] **Social preview:** regenerate `public/og.png` with the current design and
      the jek.sn name.
- [ ] **Weeek link:** `week.jeksn.me` is still the live URL. Decide whether it
      moves under jek.sn and update the entry.
- [ ] **Old subdomains:** Alpinist is no longer listed; retire or redirect
      `alpinist.jeksn.me`.

## Availability and work

- [ ] In February 2027, update the availability copy from "Available from Feb
      2027" to "Available now" or similar. Places to update: hero, facts row,
      footer, contact page, CV, meta descriptions.
- [ ] Once independent work starts, replace the placeholder "2027 – Independent
      developer · Self-employed" CV entry with real engagements.
- [ ] Add client work or case studies only where it is shareable and approved.
- [ ] Keep the WTMG end date in the CV accurate if it shifts.

## Site polish

- [ ] Add screenshots or short demos to project detail pages. Source material
      lives in the project repos under `~/Dev/projects/*` and `~/Sites/laroo`.
- [ ] Give project pages their own social preview images.
- [ ] Refresh `public/data/now.json` and its "Updated" date.
- [ ] Keep the reading list current.
- [ ] Accessibility pass: focus states, contrast, reduced motion, keyboard
      navigation in the mobile menu.
- [ ] Check the 404 page for links that still make sense after the domain move.

## Done recently

- [x] Redesigned the site with a lighter warm palette, hairline sections and a
      new type scale.
- [x] Split work and personal navigation; personal links live in the footer.
- [x] Rebuilt projects as compact rows with logos and individual detail pages.
- [x] Rebuilt the CV and added a dedicated contact page.
- [x] Added Laroo content, currently hidden.
- [x] Switched the canonical domain to jek.sn.
- [x] Removed the now and reading list counts and the footer disclaimer.
- [x] Removed Alpinist and Hat Stack from the catalogue.
