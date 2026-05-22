/** Site URL and SEO defaults — Vercel sets NEXT_PUBLIC_SITE_URL at build when configured. */
export const siteName = 'Design Anything'

export const defaultDescription =
  'CSWP-certified SOLIDWORKS mechanical design: sheet metal, weldments, mold-ready parts, GD&T drawings, and ANSYS simulation for industrial clients in India.'

export const defaultOgImage = '/projects/arc-reactor/thumbnails/arc-reactor-thumbnail.png'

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
