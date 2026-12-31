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
import '../styles/motion.css'
import { useEffect } from 'react'


export default function App({ Component, pageProps, router }) {
  const path=router.asPath
  useEffect(()=>{
    if(!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if(!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        entry.target.classList.add('in-frame')
      }
    },{threshold:.06})
    document.querySelectorAll('#main :is(.model-card,.study-card,.service-examples article,.service-list,.founder-intro,.exhibit .pitch,.collection h2)').forEach(node=>observer.observe(node))
    return ()=>observer.disconnect()
  },[path])
  return <Component {...pageProps} />
}
