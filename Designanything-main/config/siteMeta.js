/** Site URL and SEO defaults — Vercel sets NEXT_PUBLIC_SITE_URL at build when configured. */
export const siteName = 'Design Anything'

export const defaultDescription =
  'Full-stack mechanical design for Indian hardware startups and MSMEs. SolidWorks CAD, ANSYS simulation, DFM review, and production drawings — from concept sketch to factory-ready deliverables. Based in Pune.'

export const defaultOgImage = '/images/og-cover.png'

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
