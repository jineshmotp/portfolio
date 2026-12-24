// Title, description and share tags for every address, built from the data files.
import { profile, delivered } from '../src/data/profile.js'

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function head({ path = '/', title, text, image = 'home' }) {
  const t = esc(title), d = esc(text), url = profile.site + path
  return `<title>${t}</title>
    <meta name="description" content="${d}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:image" content="${profile.site}/img/share/${image}.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />`
}

export const home = () => head({
  title: `${profile.name}, ${profile.role}`,
  text: `${profile.name} builds mobile apps in React Native and holds a master’s in Artificial Intelligence. ${delivered} commercial mobile and web apps delivered. See the projects, get the resume, or call.`
})
export const project = p => head({ path: `/apps/${p.slug}/`, title: `${p.name}, built by ${profile.name}`, text: `${p.line} ${p.about}`, image: p.slug })
export const lost = () => `<title>Page not found, ${esc(profile.name)}</title>\n    <meta name="robots" content="noindex" />`
export const noscript = () => `${esc(profile.name)}, ${profile.role}. This site needs JavaScript. Email <a href="mailto:${profile.email}">${profile.email}</a> or call <a href="${profile.tel}">${profile.phone}</a>.`
