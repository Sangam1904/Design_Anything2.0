"use client"

import Layout from '../components/Layout'
import { motion } from 'framer-motion'
import { Box, FileText, Settings, Video, CheckCircle, ArrowRight } from 'lucide-react'
import ScrollFloat from '../components/ScrollFloat'

export default function Services() {
  const services = [
    {
      id: 'product-design-modeling',
      icon: Box,
      title: 'Product Design & 3D Modeling',
      description: 'Concept to final parametric 3D model using SOLIDWORKS, CATIA, and Blender for industrial & mechanical product design.',
      backgroundImage: '/images/services/product-design-hero.jpg',
      features: [
        'Concept to final parametric 3D model',
        'Industrial & Mechanical product design',
        'Surface + Solid modeling',
        'Model optimization for manufacturability',
        'Part models (.sldprt / .step / .igs)',
        'Assemblies (.sldasm)',
        'Exploded views & animation (optional)',
        'Manufacturing-ready drawings'
      ],
      software: ['SOLIDWORKS', 'CATIA', 'Blender'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'technical-drawing-gdt',
      icon: FileText,
      title: 'Technical Drawing + GD&T + Manufacturing Documentation',
      description: 'Engineering drawings, tolerancing, and Model-Based Definition (MBD) for production-ready documentation.',
      backgroundImage: '/images/services/technical-drawing-hero.jpg',
      features: [
        'Engineering drawings & tolerancing',
        'GD&T application based on fit/function',
        'BOM creation & assembly sheets',
        'Model-Based Definition (PMI on 3D model)',
        '2D drawings in PDF/AutoCAD',
        'GD&T-marked 3D models',
        'BOM tables, revision sheets'
      ],
      software: ['SOLIDWORKS', 'AutoCAD', 'MBD Tools'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'simulation-analysis',
      icon: Settings,
      title: 'Simulation & Analysis',
      description: 'Structural analysis, thermal simulation, and design optimization using ANSYS and SOLIDWORKS Simulation.',
      backgroundImage: '/images/services/simulation-hero.jpg',
      features: [
        'Structural analysis (FEA)',
        'Static & dynamic load evaluation',
        'Flow & thermal simulation',
        'Design optimization & iteration',
        'Simulation reports',
        'Material, load & safety factor evaluation',
        'Final optimized model for manufacturing'
      ],
      software: ['ANSYS', 'SOLIDWORKS Simulation', 'Flow Simulation'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'animation-rendering',
      icon: Video,
      title: 'Product Animation, Rendering & Presentation',
      description: 'Photorealistic renders, animations, and promotional videos using Blender, KeyShot, and SolidWorks Visualize.',
      backgroundImage: '/images/services/animation-hero.jpg',
      features: [
        'Photorealistic product renders',
        'Exploded animations',
        'Promo videos for social media / investors',
        'Branding visuals for product launch',
        '4K renders',
        'GIF animations',
        'Video presentation (10–60 sec)'
      ],
      software: ['Blender', 'KeyShot', 'SolidWorks Visualize'],
      color: 'from-orange-500 to-red-500'
    }
  ]

  const process = [
    {
      step: 1,
      title: 'Consultation',
      description: 'We discuss your project requirements, timeline, and goals to understand your vision.',
      image: '/images/services/process-consultation.jpg'
    },
    {
      step: 2,
      title: 'Planning',
      description: 'We create a detailed project plan with milestones, deliverables, and timeline.',
      image: '/images/services/process-planning.jpg'
    },
    {
      step: 3,
      title: 'Design',
      description: 'I develop the initial concepts and 3D models based on your specifications.',
      image: '/images/services/process-design.jpg'
    },
    {
      step: 4,
      title: 'Review',
      description: 'I share progress updates and gather your feedback for refinements.',
      image: '/images/services/process-review.jpg'
    },
    {
      step: 5,
      title: 'Refinement',
      description: 'I incorporate your feedback and make necessary adjustments to perfect the design.',
      image: '/images/services/process-refinement.jpg'
    },
    {
      step: 6,
      title: 'Delivery',
      description: 'I deliver the final files, documentation, and any additional assets you need.',
      image: '/images/services/process-delivery.jpg'
    }
  ]

  return (
    <Layout 
      title="Services"
      description="Professional product design, 3D modeling, technical documentation, simulation analysis, and product animation services. Transform your ideas into reality."
    >
      {/* Hero Section */}
      <section className="pt-20 pb-16 relative overflow-hidden bg-light">
        <div className="container-custom px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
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
                My Services
              </ScrollFloat>
            </div>
            <p className="text-xl text-tertiary max-w-3xl mx-auto leading-relaxed mb-8">
              Comprehensive design and engineering services to bring your ideas to life. 
              From concept to completion, we handle every aspect of your project.
            </p>
          </motion.div>

          {/* Hero Service Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                className="bg-light rounded-xl p-4 shadow-lg border-2 border-transparent"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mx-auto mb-3 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-primary text-center transition-colors duration-200">
                  {service.title}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-secondary/15" aria-label="Services detail">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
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
                      <service.icon className="w-8 h-8 text-white" />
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
            ))}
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

          <div className="overflow-x-auto">
            <table className="w-full bg-light rounded-2xl shadow-xl border border-gray-300">
              <thead className="bg-secondary/20">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Service Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary">Tools Used</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-primary">What Client Gets</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300">
                <tr>
                  <td className="px-6 py-4 text-sm text-primary font-medium">Product Design & 3D Modeling</td>
                  <td className="px-6 py-4 text-sm text-tertiary">SOLIDWORKS, CATIA, Blender</td>
                  <td className="px-6 py-4 text-sm text-tertiary">Optimized 3D CAD Models</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-primary font-medium">GD&T + Documentation</td>
                  <td className="px-6 py-4 text-sm text-tertiary">MBD, Drafting Tools</td>
                  <td className="px-6 py-4 text-sm text-tertiary">Production-Ready Drawings</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-primary font-medium">Simulation & Analysis</td>
                  <td className="px-6 py-4 text-sm text-tertiary">ANSYS, Flow Sim</td>
                  <td className="px-6 py-4 text-sm text-tertiary">Reliable & Tested Design</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-primary font-medium">Renders & Animation</td>
                  <td className="px-6 py-4 text-sm text-tertiary">Blender, KeyShot</td>
                  <td className="px-6 py-4 text-sm text-tertiary">Attractive Visual Presentations</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </Layout>
  )
}
