import { useRouter } from 'next/router'
import { ArrowUpRight } from 'lucide-react'
import Layout from '../components/Layout'
import { email, linkedin } from '../components/Navbar'

export default function About() {
  const { basePath } = useRouter()
  return (
    <Layout
      title="About Sangmeshwar Kanade"
      description="Pune-based mechanical design engineer working in SOLIDWORKS, CATIA, Blender and ANSYS."
    >
      <div className="wrap section-space">
        <section className="profile">
          <div>
            <span className="eyebrow">About the studio</span>
            <h1>
              Sangmeshwar
              <br />
              Kanade
            </h1>
            <p className="lead">
              I’m a mechanical design engineer based in Pune, India. I started Design Anything to help
              hardware teams turn sketches and shop-floor problems into parts they can make and assemble.
            </p>
            <p>
              I work with founders, engineers and suppliers on product development, mechanical assemblies,
              tooling and manufacturing drawings.
            </p>
            <div className="actions">
              <a href={'mailto:' + email} className="action dark">
                Email me <ArrowUpRight size={18} />
              </a>
              <a href={linkedin} className="plain-link">
                LinkedIn <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <img alt="Sangmeshwar Kanade" src={basePath + '/images/team/sangam.jpg'} />
        </section>
        <section id="skills" className="service-list section-space">
          <div>
            <span className="eyebrow">Qualifications</span>
            <h2>Skills & tools</h2>
            <p>
              Certified SOLIDWORKS Professional (CSWP)
              <br />
              B.E. Mechanical Engineering, DBATU · 2024
            </p>
          </div>
          <div>
            <div>
              <h3>Mechanical design</h3>
              <p>SOLIDWORKS, CATIA and 3DEXPERIENCE for parts, assemblies, sheet metal and weldments.</p>
            </div>
            <div>
              <h3>Analysis and visualisation</h3>
              <p>
                ANSYS for structural and flow studies. Blender for product renders, exploded views and
                animations.
              </p>
            </div>
            <div>
              <h3>Engineering documentation</h3>
              <p>
                GD&T, dimensioned drawings, design reviews, bills of materials and assembly instructions.
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
