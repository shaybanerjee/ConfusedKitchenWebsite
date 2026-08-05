# Confused Kitchen — Website
 
The Confused Kitchen restaurant site (Scarborough, ON), built with
[Astro](https://astro.build) as a fast, fully static site. It is a hand-written
conversion of the original single-file HTML design into a maintainable,
component-based project.

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:4321
npm run build    # build the static site into dist/
npm run preview  # preview the production build locally
```

Requires Node 22.12+ (see `engines` in `package.json`).

## How the project is organised

```
src/
  data/
    site.ts     — single source of truth for business facts (address, phone,
                  hours, socials, nav links). Used by the header, footer,
                  Visit section and JSON-LD so nothing can drift out of sync.
    menu.ts     — the full, typed take-out + catering menu.

  styles/
    global.css  — design tokens (colours, fonts, spacing), the base reset,
                  the scroll-reveal keyframes, and a few shared utility
                  classes (.container, .eyebrow, .section-title).

  layouts/
    BaseLayout.astro — the HTML shell: <head>/SEO, self-hosted fonts,
                       Header + Footer, and the global scroll-reveal script.

  components/
    Header.astro, Footer.astro   — shared chrome
    Button.astro                 — the one CTA component (variants + sizes)
    SectionHeading.astro         — the shared "eyebrow + title" block
    home/                        — homepage sections (Hero, Promise, …)
    menu/                        — MenuBoard (the toggle) + MenuCategory

  pages/
    index.astro      — home
    menu.astro       — menu (take-out / catering toggle)
    our-story.astro  — brand story
```

## Conventions

- **No inline styles.** The original design used inline `style="…"` everywhere;
  here styling lives in each component's scoped `<style>` block or in the shared
  tokens/utilities in `global.css`. Change a colour once in `:root` and it
  updates site-wide.
- **Content lives in `src/data`.** Business facts and the menu are data, not
  markup — edit those files to update the site without touching layout.
- **Progressive enhancement.** The menu toggle and mobile nav are plain
  vanilla-JS enhancements over static HTML; the page is fully readable without
  JavaScript.

## Images

All photography is self-hosted in `public/img/` (menu items, gallery, social
grid, hero/story backgrounds and the logo). To swap a photo, drop the new file
in `public/img/` and point the reference at it: menu photos live in
`src/data/menu.ts`, the logo in `src/data/site.ts`, and the rest in the
relevant home / story components.

## Deployment

The site is 100% static (Astro's default output), so it deploys to any static
host. `dist/` is the build output. `astro.config.mjs` sets the canonical
`site` URL and generates a sitemap at build time.
