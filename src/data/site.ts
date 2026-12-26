// The one place for the web address. A subfolder works, and so does a bare
// domain such as 'https://example.com'. Then run `npm run build`.
export const site = 'https://jineshmotp.github.io/portfolio'

// '/portfolio/' here, '/' for a bare domain. Vite, the router and every
// picture and link follow it.
export const base = new URL(site).pathname.replace(/\/*$/, '/')
export const at = (path: string) => base + path.replace(/^\/+/, '')
