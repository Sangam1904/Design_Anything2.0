/**
 * Layout Component
 *
 * Main layout wrapper for all pages. Handles:
 * - SEO meta tags and Open Graph data
 * - Global navigation and footer
 * - CSS variable generation for theming
 *
 * @param {ReactNode} children - Page content to render
 * @param {string} title - Page title (defaults to 'Design Anything')
 * @param {string} description - Meta description for SEO
 * @param {string} fullTitle - Optional full title override
 */
import Head from 'next/head'
import { useRouter } from 'next/router'
import Navbar from './Navbar'
import Footer from './Footer'
import { absoluteUrl, defaultDescription, defaultOgImage, siteName } from '../config/siteMeta'

export default function Layout({
  children,
  title = 'Design Anything',
  description = defaultDescription,
  fullTitle = null,
  canonicalPath,
  ogImage = defaultOgImage,
}) {
  const router = useRouter()
  const path = canonicalPath ?? router.asPath?.split('?')[0] ?? '/'
  const pageUrl = absoluteUrl(path.endsWith('/') ? path : `${path}/`)
  const ogImageUrl = absoluteUrl(ogImage)
  const computedTitle = fullTitle ?? `${title} | ${siteName}`

  return (
    <div className="page-shell" id="top">
      <Head>
        <title>{computedTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {pageUrl.startsWith('http') && <link rel="canonical" href={pageUrl} />}
        <link rel="icon" href={router.basePath + '/mark.svg'} />
        <meta
          name="keywords"
          content="SOLIDWORKS mechanical design, sheet metal CAD, weldment design, GD&T drawings, injection mold design, ANSYS simulation, industrial CAD India"
        />
        <meta name="author" content={siteName} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />
        {pageUrl.startsWith('http') && <meta property="og:url" content={pageUrl} />}
        <meta property="og:title" content={computedTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImageUrl.startsWith('http') ? ogImageUrl : ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={computedTitle} />
        <meta name="twitter:description" content={description} />
      </Head>

      <Navbar />

      <main id="main">{children}</main>

      <Footer />
    </div>
  )
}
