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
import Script from 'next/script'
import { useRouter } from 'next/router'
import Navbar from './Navbar'
import Footer from './Footer'
import { useEffect } from 'react'
import { generateCSSVariables } from '../config/siteConfig'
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
  useEffect(() => {
    const cssVars = generateCSSVariables()
    Object.entries(cssVars).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value)
    })
  }, [])

  return (
    <div className="page-shell">
      <Head>
        <title>{computedTitle}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {pageUrl.startsWith('http') && <link rel="canonical" href={pageUrl} />}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <meta name="keywords" content="SOLIDWORKS mechanical design, sheet metal CAD, weldment design, GD&T drawings, injection mold design, ANSYS simulation, industrial CAD India" />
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

      <Script
        type="module"
        src="https://unpkg.com/@google/model-viewer@3.4.0/dist/model-viewer.min.js"
        strategy="lazyOnload"
      />
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'GA_MEASUREMENT_ID');
        `}
      </Script>

      <Navbar />
      
      <main className="pt-14 sm:pt-16 w-full max-w-[100vw] safe-bottom">
        {children}
      </main>
      
      <Footer />
    </div>
  )
}
