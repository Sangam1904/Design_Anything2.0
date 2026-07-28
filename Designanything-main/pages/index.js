import Layout from '../components/Layout'
import Hero from '../components/Hero'
import PortfolioPreview from '../components/PortfolioPreview'

export default function Home() {
  return (
    <Layout
      fullTitle="Design Anything Studio — Mechanical Design, ANSYS Simulation & DFM | Pune"
      description="Full-stack mechanical design for Indian hardware startups and MSMEs. SolidWorks CAD, ANSYS simulation, DFM review, and production drawings — from concept sketch to factory-ready deliverables. Based in Pune."
      canonicalPath="/"
      ogImage="/images/og-cover.png"
    >
      <Hero />
      <PortfolioPreview />
    </Layout>
  )
}
