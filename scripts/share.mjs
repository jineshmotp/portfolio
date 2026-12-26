// Makes public/img/share/*.jpg (1200 x 630) and the favicon PNGs.
// Needs the dev server running and playwright-core with Chrome:
//   node scripts/share.mjs /path/to/node_modules/playwright-core/index.mjs
import { mkdirSync } from 'node:fs'
import { projects } from '../src/data/projects.ts'
import { base, at } from '../src/data/site.ts'
import { profile, delivered } from '../src/data/profile.ts'

const { chromium } = await import(process.argv[2] || 'playwright-core')
const here = 'http://localhost:5205' + base
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage({ viewport: { width: 1200, height: 630 } })
mkdirSync('public/img/share', { recursive: true })
await p.goto(here + 'nope')
await p.addStyleTag({ content: `
  body { background: linear-gradient(#090814, #1a1244 50%, #3a2290) !important; height: 630px; overflow: hidden; }
  .c { position: absolute; inset: 0; padding: 0 0 0 80px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; width: 720px; }
  .c h1 { font-size: 76px; letter-spacing: -.03em; line-height: 1.02; } .c p { font-size: 32px; line-height: 1.35; margin-top: 20px; color: #dcd8f0; } .c small { font-size: 25px; margin-top: 30px; color: #a48cff; font-weight: 600; }
  .ic { position: absolute; right: 90px; top: 175px; width: 280px; height: 280px; border-radius: 24%; background: #fff; box-shadow: 0 30px 70px #0009; }
  .ph { position: absolute; right: 70px; top: 60px; width: 330px; border: 10px solid #07070c; outline: 3px solid #6f6796; border-radius: 46px; background: #fff; }
  .me { position: absolute; right: 30px; bottom: 0; height: 590px; width: auto; }` })
const shot = async (name, html) => {
  await p.evaluate(async h => {
    document.body.innerHTML = h
    await Promise.all([...document.images].map(i => i.decode()))
    await document.fonts.ready
  }, html)
  await p.screenshot({ path: `public/img/share/${name}.jpg`, type: 'jpeg', quality: 82 })
}
await shot('home', `<img class="me" src="${at('img/me/cutout.webp')}"><div class="c"><h1>${profile.first}<br>${profile.last}</h1><p>${profile.role}</p><small>${delivered} mobile and web apps delivered</small></div>`)
for (const x of projects) await shot(x.slug, `${x.phone && x.shots[0] ? `<img class="ph" src="${x.shots[0].src}">` : `<img class="ic" src="${x.icon}">`}<div class="c"><h1>${x.name}</h1><p>${x.line}</p><small>Built by ${profile.name}</small></div>`)
await p.setViewportSize({ width: 180, height: 180 })
await p.setContent('<style>*{margin:0}</style>')
for (const [file, size] of [['touch-icon', 180], ['favicon', 96]]) {
  await p.setViewportSize({ width: size, height: size })
  await p.goto(here + 'favicon.svg')
  await p.screenshot({ path: `public/${file}.png`, omitBackground: true })
}
await b.close()
