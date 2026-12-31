import '@fontsource-variable/inter'
import '@fontsource-variable/inter-tight'
/**
 * Next.js App Component
 * 
 * This is the root component that wraps all pages in the application.
 * It imports global styles and renders the current page component.
 * 
 * @param {Object} Component - The page component to render
 * @param {Object} pageProps - Props passed to the page component
 */
import '../styles/globals.css'
import '../styles/studio.css'
import '../styles/workshop.css'
import '../styles/gallery.css'
import '../styles/enclosure.css'
import '../styles/production.css'
import '../styles/temptech.css'
import '../styles/services.css'


export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />
}
