import Layout from '../components/Layout'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle, Layers, Combine, Cylinder, Printer } from 'lucide-react'
import ScrollFloat from '../components/ScrollFloat'

export default function Services() {
  const services = [
    {
      id: 'sheet-metal-design',
      icon: Layers,
      title: 'Sheet Metal Design',
      description: 'Enclosures, brackets, and chassis in SOLIDWORKS Sheet Metal: flat patterns, bend tables, and drawings your laser/waterjet vendor can quote without rework.',
      backgroundImage: '/images/services/technical-drawing-hero.jpg',
      features: [
        'Base flange, edge flange, and miter corners',
        'K-factor aligned to shop capability',
        'Relief cuts and corner treatments for forming',
        'Punch / PEM hardware planning',
        'Flat pattern DXF/DWG export',
        'Weldment + sheet hybrid assemblies when needed'
      ],
      software: ['SOLIDWORKS Sheet Metal', 'AutoCAD (flat DXF)'],
      color: 'from-slate-600 to-slate-800'
    },
    {
      id: 'weldment-structural',
      icon: Combine,
      title: 'Weldment & Structural Design',
      description: 'Structural frames, machine bases, and guarding built as SOLIDWORKS weldments with cut lists, BOMs, and fabrication drawings.',
      backgroundImage: '/images/services/simulation-hero.jpg',
      features: [
        'Structural member library (tube, angle, channel)',
        'Gussets, end caps, and trim order',
        'Cut list for procurement',
        'Weld symbols and tolerance block',
        'Optional static FEA for load path review',
        'Interface points for leveling and guarding'
      ],
      software: ['SOLIDWORKS Weldments', 'ANSYS (optional)'],
      color: 'from-amber-600 to-orange-700'
    },
    {
      id: 'mold-design-support',
      icon: Cylinder,
      title: 'Mold Design & Tooling Support',
      description: 'Part design for injection molding: draft, thickness, undercuts, and parting-line strategy. Handoff geometry toolmakers can use for cores, cavities, and electrodes.',
      backgroundImage: '/images/services/product-design-hero.jpg',
      features: [
        'Draft analysis and thickness checks',
        'Parting line and shutoff surfaces',
        'Rib and boss design for molding',
        'Undercut review and action plan',
        'STEP/IGES for CAM and electrode planning',
        'Revision control with toolmaker comments'
      ],
      software: ['SOLIDWORKS', 'Mold analysis tools'],
      color: 'from-teal-600 to-cyan-700'
    },
    {
      id: 'additive-dfm',
      icon: Printer,
      title: '3D-Printable Part Design',
      description: 'Parts optimized for FDM/SLS/MJF: build orientation, support strategy, tolerances for press-fit features, and lattice/lightweighting where appropriate.',
      backgroundImage: '/images/services/animation-hero.jpg',
      features: [
        'Wall thickness and overhang rules per process',
        'Clearance for threads, pins, and snap fits',
        'Splitting large parts for printable segments',
        'STL export and naming for production batch',
        'Functional prototyping before hard tooling'
      ],
      software: ['SOLIDWORKS', 'Mesh prep tools'],
      color: 'from-violet-600 to-purple-800'
    }
  ]

  const process = [
    {
      step: 1,
      title: 'Understanding Client Requirements',
      description: 'We align on scope, manufacturing process, timeline, and deliverables with your engineering or sourcing team.',
      image: '/images/services/understanding.jpg'
    },
    {
      step: 2,
      title: 'Research and Streamlining',
      description: 'We review references, standards, and supplier constraints to streamline the design path.',
      image: '/images/services/streamlining.jpg'
    },
    {
      step: 3,
      title: 'Proof of Concept',
      description: 'We develop a proof-of-concept CAD layout to validate envelope, interfaces, and feasibility.',
      image: '/images/services/proof-of-concept.jpg'
    },
    {
      step: 4,
      title: 'Design & Prototyping',
      description: 'I create a design and prototype of the product.',
      image: '/images/services/design-prototyping.jpg'
    },
    {
      step: 5,
      title: 'Final product and Documentation',
      description: 'We deliver native CAD, drawings, flat patterns, and simulation summaries as agreed in the SOW.',
      image: '/images/services/final-product.jpg',
    }
  ]
  return (
    <Layout
      title="Services"
      description="SOLIDWORKS sheet metal, weldment frames, injection mold-ready CAD, 3D-printable part design, and ANSYS simulation for industrial manufacturing clients."
      canonicalPath="/services"
    >
      {/* Hero / Intro */}
      <section className="py-12 container-custom px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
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
              Our Services
            </ScrollFloat>
          </div>
          <p className="text-xl text-tertiary max-w-3xl mx-auto leading-relaxed mb-4">
            Mechanical design for manufacturing: sheet metal, weldments, injection-mold-ready parts, and additive-friendly CAD — built in SOLIDWORKS for industrial clients.
          </p>
          <p className="text-base text-tertiary max-w-2xl mx-auto">
            Typical engagements from <strong className="text-primary">₹25,000</strong> depending on scope —{' '}
            <Link href="/contact" className="text-accent font-medium hover:underline">
              get a custom quote
            </Link>
            .
          </p>
        </motion.div>

        {/* Hero Service Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-5xl mx-auto"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
              className="bg-light rounded-xl p-4 shadow-lg border-2 border-transparent"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mx-auto mb-3 transition-transform duration-300`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-sm font-semibold text-primary text-center transition-colors duration-200">
                {service.title}
              </h3>
            </motion.div>
            )
          })}
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-secondary/15" aria-label="Services detail">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-2xl shadow-xl group bg-light border border-gray-300"
              >
                {/* Content */}
                <div className="relative z-10 p-8">
                  {/* Service Header */}
                  <div className="flex items-start space-x-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-playfair font-semibold mb-2 text-primary">
                        {service.title}
                      </h3>
                      <p className="text-tertiary leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-primary mb-3">What's Included:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span className="text-tertiary">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Software */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-primary mb-3">Software Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.software.map((soft) => (
                        <span 
                          key={soft}
                          className="text-sm font-medium text-tertiary bg-secondary/30 px-3 py-1 rounded-full border border-gray-300"
                        >
                          {soft}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-light" aria-label="My Process">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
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
                My Process
              </ScrollFloat>
            </div>
            <p className="text-xl text-tertiary max-w-3xl mx-auto">
              A streamlined workflow designed to deliver exceptional results efficiently
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden border border-gray-300 bg-light shadow-lg"
              >
                <div className="relative aspect-video bg-secondary/20">
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary to-accent">
                    <span className="text-4xl font-bold text-white">{step.step}</span>
                  </div>
                  <img
                    src={step.image}
                    alt={step.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => { e.target.style.display = 'none' }}
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-3 text-primary">
                    {step.title}
                  </h3>
                  <p className="text-tertiary leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Positioning Table */}
      <section className="py-16 bg-secondary/15" aria-label="Service positioning">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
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
                Service Positioning
              </ScrollFloat>
            </div>
            <p className="text-xl text-tertiary max-w-3xl mx-auto">
              Clear service categories with specific tools and deliverables
            </p>
          </motion.div>

          <div className="responsive-table-wrap">
            <table className="w-full min-w-[640px] bg-light rounded-2xl shadow-xl border border-gray-300">
              <thead className="bg-secondary/20">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Service Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Tools Used</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary">What Client Gets</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300">
                <tr>
                  <td className="px-6 py-4 text-sm text-primary font-medium">Sheet metal</td>
                  <td className="px-6 py-4 text-sm text-tertiary">SOLIDWORKS Sheet Metal</td>
                  <td className="px-6 py-4 text-sm text-tertiary">Flat patterns, bend tables, fab drawings</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-primary font-medium">Weldments / structures</td>
                  <td className="px-6 py-4 text-sm text-tertiary">SOLIDWORKS Weldments, ANSYS</td>
                  <td className="px-6 py-4 text-sm text-tertiary">Cut lists, BOM, weld drawings</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-primary font-medium">Mold-ready plastic parts</td>
                  <td className="px-6 py-4 text-sm text-tertiary">SOLIDWORKS</td>
                  <td className="px-6 py-4 text-sm text-tertiary">Draft, thickness, toolmaker handoff</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-primary font-medium">3D-printable parts</td>
                  <td className="px-6 py-4 text-sm text-tertiary">SOLIDWORKS</td>
                  <td className="px-6 py-4 text-sm text-tertiary">STL-ready geometry, fit tolerances</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Indicative pricing — ballpark for industrial buyers */}
      <section className="py-16 bg-light" aria-label="Indicative pricing">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-playfair font-bold text-primary mb-4">
              Indicative engagement ranges
            </h2>
            <p className="text-tertiary max-w-2xl mx-auto">
              Final quotes depend on complexity, revision rounds, and simulation scope. Use this as a <strong className="text-primary">starting ballpark</strong> before we scope a fixed SOW.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { tier: 'Discovery / small part', from: 'From ₹35,000', note: 'Single part or simple bracket, limited revisions, drawings for one process.' },
              { tier: 'Assembly / sheet metal / weldment', from: 'From ₹1,50,000', note: 'Multi-part CAD, BOM, flat patterns or cut lists, typical industrial package.' },
              { tier: 'Simulation + full documentation', from: 'From ₹3,00,000', note: 'ANSYS-backed checks, drawing sets, revision cycles with vendor feedback.' }
            ].map((p, i) => (
              <motion.div
                key={p.tier}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-gray-300 bg-secondary/5 p-8 text-center shadow-sm"
              >
                <p className="text-sm font-semibold uppercase tracking-wide text-accent mb-2">{p.tier}</p>
                <p className="text-2xl font-playfair font-bold text-primary mb-4">{p.from}</p>
                <p className="text-sm text-tertiary leading-relaxed">{p.note}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-sm text-tertiary mt-10 max-w-xl mx-auto">
            <a href="/contact" className="text-primary font-semibold underline underline-offset-2">Contact us</a> with drawings or a brief — we will confirm timeline and a firm estimate.
          </p>
        </div>
      </section>
    </Layout>
  )
}
