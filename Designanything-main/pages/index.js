import Layout from '../components/Layout'
import Hero from '../components/Hero'
import PortfolioPreview from '../components/PortfolioPreview'
import Testimonials from '../components/Testimonials'
import Stats from '../components/Stats'

export default function Home() {
  return (
    <Layout 
      title="Home"
      description="CSWP-certified mechanical design team: SOLIDWORKS sheet metal, weldments, mold-ready parts, ANSYS simulation, and production drawings for industrial clients."
    >
      <Hero />
      <Stats />
      <PortfolioPreview />
      <Testimonials />
    </Layout>
  )
}
