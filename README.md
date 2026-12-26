# Jinesh Maniyanthottil, portfolio

Live address: https://jineshmotp.github.io/portfolio/

React + Vite in TypeScript (strict), GSAP (ScrollTrigger) and React Bits. The site is a mobile app: on a phone it fills the screen, on a wide screen it runs inside a phone that follows the page.

- `npm run dev` runs it at http://localhost:5205/portfolio/
- `npm run build` checks the types first, then writes `dist/`, with a real HTML file for every project address
- `src/data/projects.ts` and `src/data/profile.ts` hold the text, taken from the resume
- `scripts/images.sh <img folder of the old site>` cuts and compresses pictures from the old site (read only) and hides private details in them

React Bits parts in `src/components/reactbits/`: RotatingText, ScrollReveal, CountUp, SpotlightCard. Their licence is in the same folder.

## Address and publishing

The address is set once, in `src/data/site.ts`. Pictures, fonts, links, the router and the share tags all follow it. For a bare domain write `https://example.com` there and build again.

1. `npm ci` and `npm run build`, with Node 22.18 or newer: the scripts read the `.ts` data files directly. `dist/` then holds the whole site: a page for each project, `404.html` for wrong addresses, and `.nojekyll`.
2. Put the contents of `dist/` on GitHub Pages: push them to a `gh-pages` branch and choose that branch, folder `/ (root)`, under Settings, Pages.
3. With a domain, also enter it under Settings, Pages, so that GitHub adds a `CNAME` file. Keep that file when publishing again.

`dist/` is not kept in the main branch.

Push a snapshot, not the local history: never push the local `main` or `design-1-home-screen` as they are. The local branch `public` follows `origin/main` and holds only snapshots.

## Changing things

- Hide a project everywhere: add `hidden: true` to it in `src/data/projects.ts`. Lists, counts and pages follow.
- Add screenshots: put `name-1.webp`, `name-2.webp` in `public/img/screens/` and write `shots: s('name', [w, h], [w, h])`.
- After changing a name, icon or first screen, remake the share pictures: `node scripts/share.mjs <path to playwright-core/index.mjs>` with the dev server running.

## Where the facts come from

The resume comes first (`public/Jinesh-M-Resume.pdf`), then the old HTML site for what the resume does not say. Jinesh confirmed this on 24 December 2026, with one exception: the app is called Fitzpa, not "Fitzap" as in one heading of the resume. All of it is in `src/data/`.

## Still missing

- The real Hrty logo (`public/img/icons/hrty.svg`)
- Screenshots of Fitzpa and Hrty (`shots` in `projects.js`)
- Store links
