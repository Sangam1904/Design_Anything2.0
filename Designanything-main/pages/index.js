import Layout from '../components/Layout'
import Hero from '../components/Hero'
import PortfolioPreview from '../components/PortfolioPreview'

export default function Home() {
  return (
    <Layout
      fullTitle="Design Anything Studio — Mechanical Design, ANSYS Simulation & DFM | Pune"
      description="Mechanical design studio in Pune, India. Explore 3D assemblies, engineering drawings, prototype CAD files and design for manufacture by Sangmeshwar Kanade."
      canonicalPath="/"
      ogImage="/showcase/g2/hero.webp"
    >
      <Hero />
      <PortfolioPreview />
    </Layout>
  )
}
