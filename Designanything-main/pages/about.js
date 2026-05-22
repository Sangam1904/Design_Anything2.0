import Layout from '../components/Layout'
import { motion } from 'framer-motion'
import { Award, Users, Target, Zap, ExternalLink, Linkedin, Mail, Download } from 'lucide-react'
import ScrollFloat from '../components/ScrollFloat'
import { getLayoutConfig, getSectionConfig, getThemeConfig } from '../config/siteConfig'
import Link from 'next/link'

export default function About() {
  // Get configuration data
  const aboutConfig = getLayoutConfig('aboutPage')
  const missionVisionConfig = getSectionConfig('missionAndVision')
  const valuesConfig = getSectionConfig('values')
  
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We deliver production-minded CAD, clear drawings, and models our clients can take straight to tooling or the shop floor.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work closely with your engineers and vendors so requirements, tolerances, and revisions stay aligned.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We combine proven mechanical methods with modern simulation and visualization where it adds value.'
    },
    {
      icon: Zap,
      title: 'Efficiency',
      description: 'We structure workflows for fast iteration without skipping DFM checks or documentation quality.'
    }
  ]

  return (
    <Layout 
      title="About Us"
      description="Design Anything is a two-person mechanical design team: SOLIDWORKS-focused industrial CAD, sheet metal, weldments, molds, and ANSYS-backed analysis when you need it."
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
                About Us
              </ScrollFloat>
            </div>
            <p className="text-xl text-tertiary max-w-3xl mx-auto leading-relaxed">
              We are a focused mechanical design team serving manufacturers and product companies — not a generic creative studio. Industrial CAD, DFM-minded deliverables, and simulation-backed decisions when your project needs them are at the core of what we deliver.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-secondary/15" aria-label="Mission and Vision">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className={`grid grid-cols-1 ${missionVisionConfig.alignment === 'side_by_side' ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-12 items-center`}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <ScrollFloat
                  containerClassName="text-left"
                  textClassName="text-3xl lg:text-4xl font-playfair font-bold text-primary"
                  animationDuration={1.2}
                  ease="back.out(1.7)"
                  scrollStart="top bottom-=40%"
                  scrollEnd="center center"
                  stagger={0.02}
                >
                  Our Mission
                </ScrollFloat>
              </div>
              <p className="text-lg text-tertiary mb-6 leading-relaxed">
                To help manufacturers and hardware teams ship reliable parts faster — with CAD, drawings, and analysis that vendors can actually build from. Every engagement is grounded in fit, function, and manufacturability.
              </p>
              <p className="text-lg text-tertiary leading-relaxed">
                We pair SOLIDWORKS-heavy mechanical design with ANSYS simulation when loads, safety factors, or thermal behavior matter — so design choices are defensible, not just good-looking.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`${missionVisionConfig.background === 'transparent' ? 'bg-transparent' : 'bg-gradient-to-br from-primary to-accent'} rounded-2xl p-8 ${missionVisionConfig.background === 'transparent' ? 'text-primary' : 'text-white'}`}
            >
              <div className="mb-6">
                <ScrollFloat
                  containerClassName="text-left"
                  textClassName={`text-3xl lg:text-4xl font-playfair font-bold ${missionVisionConfig.background === 'transparent' ? 'text-primary' : 'text-white'}`}
                  animationDuration={1.2}
                  ease="back.out(1.7)"
                  scrollStart="top bottom-=40%"
                  scrollEnd="center center"
                  stagger={0.02}
                >
                  Our Vision
                </ScrollFloat>
              </div>
              <p className="text-lg mb-6 leading-relaxed opacity-95">
                To become the leading force in digital design innovation, setting new standards for 
                CAD modeling, 3D visualization, and product development across industries.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                  <span className="text-lg leading-relaxed">Global design excellence</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                  <span className="text-lg leading-relaxed">Innovation leadership</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                  <span className="text-lg leading-relaxed">Sustainable design solutions</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-light" aria-label="Our Values">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`${valuesConfig.alignment === 'center' ? 'text-center' : 'text-left'} mb-16`}
          >
            <div className="mb-6">
                <ScrollFloat
                  containerClassName="text-center"
                  textClassName="text-3xl lg:text-4xl font-playfair font-bold text-primary"
                  animationDuration={1.2}
                  ease="back.out(1.7)"
                  scrollStart="top bottom-=40%"
                  scrollEnd="center center"
                  stagger={0.02}
                >
                  Our Values
                </ScrollFloat>
              </div>
              <p className="text-xl text-tertiary max-w-3xl mx-auto">
                The principles that guide our work with every client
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
                className={`${valuesConfig.alignment === 'center' ? 'text-center' : 'text-left'} ${valuesConfig.background === 'card' ? 'bg-light rounded-lg p-6 shadow-lg' : ''}`}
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

      {/* Our team */}
      <section className="py-16 bg-secondary/15" aria-label="Our team">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold mb-6 text-primary">
              Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-xl text-tertiary max-w-3xl mx-auto">
              Two mechanical designers focused on industrial CAD, simulation, and production-ready documentation for manufacturers and product teams.
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto space-y-20">
            {/* Sangmeshwar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className="flex justify-center lg:justify-end order-2 lg:order-1">
                <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-gray-300">
                  <img
                    src="/images/team/sangam.jpg"
                    alt="Sangmeshwar Kanade — Mechanical Design Engineer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                viewport={{ once: true }}
                className="p-4 lg:p-8 order-1 lg:order-2"
              >
                <h3 className="text-3xl font-bold text-primary mb-2">Sangmeshwar Kanade</h3>
                <p className="text-xl text-secondary font-medium mb-4">Mechanical Design Engineer · CSWP</p>
                <p className="text-sm text-tertiary mb-6">B.E. Mechanical Engineering · DBATU University · 2024</p>
                <p className="text-tertiary leading-relaxed mb-6">
                  Leads SOLIDWORKS-heavy mechanical design: sheet metal, assemblies, drawings, and vendor-ready packages. Over two years of hands-on product development and industrial projects.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  {['SOLIDWORKS (CSWP)', 'CATIA', 'ANSYS', 'Blender'].map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium">{skill}</span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sangmeshwarkanade1904@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-lg font-medium shadow-lg">
                    <Mail className="w-5 h-5" /> Email
                  </a>
                  <a href="https://www.linkedin.com/in/sangmeshwarkanade/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg">
                    <Linkedin className="w-5 h-5" /> LinkedIn
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* Abhishek (Abhi) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className="flex justify-center lg:justify-start order-2">
                <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-gray-300 bg-gradient-to-br from-secondary/30 to-primary/10 flex items-center justify-center">
                  <img
                    src="/images/team/abhi.jpg"
                    alt="Abhishek Raut — Mechanical Design Engineer"
                    className="w-full h-full object-cover min-h-full min-w-full"
                  />
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                viewport={{ once: true }}
                className="p-4 lg:p-8 order-1"
              >
                <h3 className="text-3xl font-bold text-primary mb-2">Abhishek Raut (Abhi)</h3>
                <p className="text-xl text-secondary font-medium mb-4">Mechanical Design Engineer</p>
                <p className="text-tertiary leading-relaxed mb-6">
                  Partner on assembly design, detailing, and design execution. Works with Sangmeshwar on client deliverables — from concept layouts through revision cycles and documentation.
                </p>
                <p className="text-sm text-tertiary mb-6">
                  <strong className="text-primary">Note:</strong> Place a professional headshot at <code className="text-xs bg-secondary/20 px-1 rounded">public/images/team/abhi.jpg</code> to replace the placeholder initials.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['SOLIDWORKS', 'CAD detailing', 'Assembly design', 'Design support'].map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>


    </Layout>
  )
}
