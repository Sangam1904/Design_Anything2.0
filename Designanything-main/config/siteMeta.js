/** Site URL and SEO defaults — Vercel sets NEXT_PUBLIC_SITE_URL at build when configured. */
export const siteName = 'Design Anything'

export const defaultDescription =
  'Mechanical design studio in Pune, India. Explore 3D assemblies, engineering drawings, prototype CAD files and design for manufacture by Sangmeshwar Kanade.'

export const defaultOgImage = '/studies/g2/hero.webp'

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }
  return ''
}

export function absoluteUrl(path = '/') {
  const base = getSiteUrl()
  const normalized = path.startsWith('/') ? path : `/${path}`
  return base ? `${base}${normalized}` : normalized
}
