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
      description="Design Anything is a mechanical design team: SOLIDWORKS-focused industrial CAD, sheet metal, weldments, molds, and ANSYS-backed analysis when you need it."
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
              Mechanical designers focused on industrial CAD, simulation, and production-ready documentation for manufacturers and product teams.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 max-w-7xl mx-auto">
            {[
              {
                name: 'Sangmeshwar Kanade',
                title: 'Mechanical Design Engineer · CSWP',
                education: 'B.E. Mechanical Engineering · DBATU University · 2024',
                bio: 'Leads mechanical product design end-to-end — 3D CAD modeling, prototyping, assemblies, and engineering drawings delivered to client-ready standards. Certified SolidWorks Professional (CSWP) with hands-on experience in robotic systems design and solar energy optimization. Holds 3 patents in IoT, mechanical instruments, and product innovation. Winner of AAKRUTI 2022. Proficient in SolidWorks and CATIA.',
                image: '/images/team/sangam.jpg',
                imageAlt: 'Sangmeshwar Kanade — Mechanical Design Engineer',
                skills: ['SOLIDWORKS (CSWP)', 'CATIA', 'ANSYS', 'Blender'],
                email: 'sangmeshwarkanade1904@gmail.com',
                linkedin: 'https://www.linkedin.com/in/sangmeshwarkanade/',
              },
              {
                name: 'Abhishek Raut (Abhi)',
                title: 'Mechanical Design Engineer',
                bio: 'Technical Sales & Design Engineer focused on delivering optimized engineering solutions through design, coordination, and client communication. Experienced with CAD modeling, design revisions, and workflow collaboration across projects.',
                image: '/images/team/abhi.jpg',
                imageAlt: 'Abhishek Raut — Mechanical Design Engineer',
                skills: ['SOLIDWORKS', 'CAD detailing', 'Assembly design', 'Design support'], 
                email: 'rautabhishek008@gmail.com',
                linkedin: 'https://www.linkedin.com/in/abhishek-raut-5a4ba322b/',
              },
              {
                name: 'Shubham Kore',
                title: 'Mechanical Engineer · Solar Projects & MMS Design · CSWA',
                education: 'Emerging Design Engineer · SOLIDWORKS CSWA',
                bio: 'Owns end-to-end solar delivery — site analysis, MMS structure design, procurement, and on-site installation with labour coordination. Strong in AutoCAD, BOM preparation, progress tracking, and quality on renewable-energy projects.',
                image: '/images/team/shubham.jpg',
                imageAlt: 'Shubham Kore — Solar project & MMS structure engineer',
                skills: ['MMS structure design', 'AutoCAD', 'SOLIDWORKS (CSWA)', 'Site execution'],
                email: 'koreshubham024@gmail.com',
                linkedin: 'https://www.linkedin.com/in/shubhamkoreprofile/',
              },
            ].map((member, index) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center bg-light rounded-2xl p-6 lg:p-8 shadow-lg border border-secondary/10 h-full"
              >
                <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden shadow-xl border-4 border-gray-300 mb-6 flex-shrink-0">
                  <img
                    src={member.image}
                    alt={member.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-primary mb-2">{member.name}</h3>
                <p className="text-base text-secondary font-medium mb-3">{member.title}</p>
                {member.education && (
                  <p className="text-xs text-tertiary mb-3">{member.education}</p>
                )}
                <p className="text-sm text-tertiary leading-relaxed mb-5 flex-grow">{member.bio}</p>
                <div className="flex flex-wrap justify-center gap-2 mb-5">
                  {member.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-secondary/10 text-secondary rounded-full text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full mt-auto">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${member.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-lg"
                  >
                    <Mail className="w-4 h-4" /> Email
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-lg"
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>


    </Layout>
  )
}
