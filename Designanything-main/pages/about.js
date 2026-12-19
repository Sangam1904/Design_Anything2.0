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
              My work spans robotic systems, solar energy optimisation and mechanical tooling. I’ve also
              worked on patents involving connected devices and mechanical instruments.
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
            <span className="eyebrow">Background</span>
            <h2>Skills & tools</h2>
            <dl className="credentials">
              <div>
                <dt className="mono">CSWP</dt>
                <dd>Certified SOLIDWORKS Professional</dd>
              </div>
              <div>
                <dt className="mono">2024</dt>
                <dd>B.E. Mechanical Engineering, DBATU</dd>
              </div>
              <div>
                <dt className="mono">2022</dt>
                <dd>AAKRUTI design competition winner</dd>
              </div>
            </dl>
          </div>
          <div>
            <div>
              <h3>Mechanical design</h3>
              <p>
                SOLIDWORKS, CATIA and 3DEXPERIENCE for assemblies, sheet metal, weldments and injection
                mould tooling.
              </p>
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
        <section className="service-list section-space" aria-label="Design process">
          <div>
            <span className="eyebrow">Design process</span>
            <h2>How I work</h2>
          </div>
          <div>
            <div>
              <h3>Define the fit</h3>
              <p>
                I start with the parts a design has to fit, the loads it will carry and the processes
                available to the supplier.
              </p>
            </div>
            <div>
              <h3>Review the design together</h3>
              <p>
                I walk through the assembly with engineers and vendors to check clearances, tool access and
                tolerances. When a decision depends on load or airflow, I use simulation to compare options.
              </p>
            </div>
            <div>
              <h3>Prepare for the first build</h3>
              <p>
                I document the agreed changes in the CAD files, drawings and bill of materials, then
                identify the dimensions to check on the first part.
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
