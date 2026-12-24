// After the build: one real HTML file per address, so shared project links
// open directly on GitHub Pages or any plain file host and carry their own title and picture.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { projects } from '../src/data/projects.js'
import { home, project, lost } from './head.mjs'

const html = readFileSync('dist/index.html', 'utf8')
if (!html.includes(home())) throw new Error('head tags not found in dist/index.html')
for (const p of projects) {
  if (!existsSync(`dist/img/share/${p.slug}.jpg`)) throw new Error(`no share picture for ${p.slug}, run scripts/share.mjs`)
  mkdirSync(`dist/apps/${p.slug}`, { recursive: true })
  writeFileSync(`dist/apps/${p.slug}/index.html`, html.replace(home(), () => project(p)))
}
writeFileSync('dist/404.html', html.replace(home(), lost))
writeFileSync('dist/.nojekyll', '')
console.log(`wrote ${projects.length} pages`)
