import Layout from '../components/Layout'
import Hero from '../components/Hero'
import FounderStrip from '../components/FounderStrip'
import PricingStrip from '../components/PricingStrip'
import PortfolioPreview from '../components/PortfolioPreview'
import Testimonials from '../components/Testimonials'
import Stats from '../components/Stats'

export default function Home() {
  return (
    <Layout
      fullTitle="SOLIDWORKS Mechanical Design, GD&T Drawings & Sheet Metal | Design Anything"
      description="CSWP-certified mechanical design studio: SOLIDWORKS sheet metal, weldments, mold-ready parts, GD&T production drawings, and ANSYS simulation for manufacturers in India."
      canonicalPath="/"
    >
      <Hero />
      <FounderStrip />
      <Stats />
      <PricingStrip />
      <PortfolioPreview />
      <Testimonials />
    </Layout>
  )
}
