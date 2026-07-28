import Layout from '../components/Layout'
import { motion } from 'framer-motion'
import { Award, Target, Zap, CheckCircle2, Mail, Linkedin } from 'lucide-react'
import ScrollFloat from '../components/ScrollFloat'
import { getTeamMember } from '../utils/teamData'

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'I deliver production-minded CAD, clear drawings, and models you can take straight to tooling or the shop floor.'
  },
  {
    icon: Target,
    title: 'Collaboration',
    description: 'I work closely with your engineers and vendors so requirements, tolerances, and revisions stay aligned.'
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'I combine proven mechanical methods with modern simulation and visualization where it adds value.'
  },
  {
    icon: CheckCircle2,
    title: 'Efficiency',
    description: 'I structure workflows for fast iteration without skipping DFM checks or documentation quality.'
  }
]

export default function About() {
  const me = getTeamMember('sangmeshwar-kanade')

  return (
    <Layout
      title="About Me"
      description="Sangmeshwar Kanade — mechanical design engineer. SOLIDWORKS-focused industrial CAD, sheet metal, weldments, molds, and ANSYS-backed analysis when you need it."
    >
      {/* Hero Section */}
      <section className="pt-20 pb-16 relative overflow-hidden bg-light">
        <div className="container-custom px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="mb-6">
              <ScrollFloat
                containerClassName="text-center"
                textClassName="text-4xl lg:text-6xl font-playfair font-bold text-primary"
                animationDuration={1.5}
                ease="back.out(1.7)"
                scrollStart="top bottom-=30%"
                scrollEnd="center center"
                stagger={0.03}
              >
                About Me
              </ScrollFloat>
            </div>
            <p className="text-xl text-tertiary max-w-3xl mx-auto leading-relaxed">
              I&apos;m a focused mechanical design engineer serving manufacturers and product companies — not a generic creative studio. Industrial CAD, DFM-minded deliverables, and simulation-backed decisions when your project needs them are at the core of what I deliver.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Personal intro */}
      <section className="py-16 bg-secondary/15" aria-label="About Sangmeshwar">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-1 flex flex-col items-center text-center"
            >
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden shadow-xl border-4 border-accent/30 mb-6">
                <img
                  src={me?.image || '/images/team/sangam.jpg'}
                  alt="Sangmeshwar Kanade — Mechanical Design Engineer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-2xl font-playfair font-bold text-primary mb-1">Sangmeshwar Kanade</h2>
              <p className="text-secondary font-medium mb-1">Mechanical Design Engineer · CSWP</p>
              <p className="text-xs text-tertiary mb-4">B.E. Mechanical Engineering · DBATU University · 2024</p>
              <div className="flex gap-3">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=sangmeshwarkanade1904@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg"
                >
                  <Mail className="w-4 h-4" /> Email
                </a>
                <a
                  href="https://www.linkedin.com/in/sangmeshwarkanade/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-4"
            >
              <p className="text-lg text-tertiary leading-relaxed">
                Leads mechanical product design end-to-end — 3D CAD modeling, prototyping, assemblies, and engineering drawings delivered to client-ready standards. Certified SolidWorks Professional (CSWP) with hands-on experience in robotic systems design and solar energy optimization. Holds 3 patents in IoT, mechanical instruments, and product innovation. Winner of AAKRUTI 2022.
              </p>
              <p className="text-lg text-tertiary leading-relaxed">
                My passion lies in creating innovative solutions that bridge the gap between concept and reality. From initial sketches to final production-ready models, I ensure every project meets the highest standards of quality and precision.
              </p>
              <p className="text-lg text-tertiary leading-relaxed">
                I believe in the power of design to solve real-world problems and am committed to delivering exceptional results that exceed client expectations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section id="skills" className="py-16 bg-light" aria-label="Skills and expertise">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold text-primary mb-4">
              Skills & <span className="gradient-text">Tools</span>
            </h2>
            <p className="text-xl text-tertiary max-w-3xl mx-auto">
              Where I spend most of my time, tool by tool.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {(me?.expertise || []).map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-primary">{skill.name}</span>
                  <span className="text-tertiary text-sm">{skill.level}%</span>
                </div>
                <div className="w-full h-2 bg-secondary/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-secondary/15" aria-label="How I work">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold text-primary mb-4">
              How I <span className="gradient-text">Work</span>
            </h2>
            <p className="text-xl text-tertiary max-w-3xl mx-auto">
              The principles that guide my work with every client
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const ValueIcon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center bg-light rounded-lg p-6 shadow-lg"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
                    <ValueIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-primary">
                    {value.title}
                  </h3>
                  <p className="text-tertiary leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

    </Layout>
  )
}
