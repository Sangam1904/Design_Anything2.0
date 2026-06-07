import Layout from '../components/Layout'
import Hero from '../components/Hero'
import FounderStrip from '../components/FounderStrip'
import PricingStrip from '../components/PricingStrip'
import LeadMagnet from '../components/LeadMagnet'
import PortfolioPreview from '../components/PortfolioPreview'
import Testimonials from '../components/Testimonials'
import Stats from '../components/Stats'

export default function Home() {
  return (
    <Layout
      fullTitle="Design Anything Studio — Mechanical Design, ANSYS Simulation & DFM | Pune"
      description="Full-stack mechanical design for Indian hardware startups and MSMEs. SolidWorks CAD, ANSYS simulation, DFM review, and production drawings — from concept sketch to factory-ready deliverables. Based in Pune."
      canonicalPath="/"
      ogImage="/images/og-cover.png"
    >
      <Hero />
      <FounderStrip />
      <Stats />
      <LeadMagnet />
      <PricingStrip />
      <PortfolioPreview />
      <Testimonials />
    </Layout>
  )
}
