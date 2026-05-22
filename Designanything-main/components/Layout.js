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
import Navbar from './Navbar'
import Footer from './Footer'
import { useEffect } from 'react'
import { generateCSSVariables } from '../config/siteConfig'

export default function Layout({ children, title = 'Design Anything', description = 'Professional CAD modeling, 3D design, and product animation. Transform your ideas into reality with my expertise in engineering design.', fullTitle = null }) {
  useEffect(() => {
    const cssVars = generateCSSVariables()
    Object.entries(cssVars).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value)
    })
  }, [])

  return (
    <div className="page-shell">
      <Head>
        {(() => {
          const computedTitle = fullTitle ?? `${title} | Design Anything`;
          return <title>{computedTitle}</title>;
        })()}
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,700;0,800;1,700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <meta name="keywords" content="CAD modeling, 3D design, SOLIDWORKS, CATIA, product animation, engineering design, freelance CAD" />
        <meta name="author" content="Design Anything" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://designanything.com/" />
        <meta property="og:title" content={fullTitle ?? `${title} | Design Anything`} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="/og-image.jpg" />


        {/* Model Viewer Script */}
        <script type="module" src="https://unpkg.com/@google/model-viewer@3.4.0/dist/model-viewer.min.js"></script>
        
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />
      </Head>

      <Navbar />
      
      <main className="pt-14 sm:pt-16 w-full max-w-[100vw] safe-bottom">
        {children}
      </main>
      
      <Footer />
    </div>
  )
}
