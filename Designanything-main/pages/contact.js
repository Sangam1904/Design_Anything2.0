"use client"

import { useState } from 'react'
import Layout from '../components/Layout'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    expectedTimeline: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      // Send via mailto as a zero-backend fallback
      const subject = `New Project Inquiry from ${formData.name}`
      const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0ACompany: ${formData.company}%0D%0AProject Type: ${formData.projectType}%0D%0ABudget: ${formData.budget}%0D%0AExpected Timeline: ${formData.expectedTimeline}%0D%0A%0D%0ADetails:%0D%0A${encodeURIComponent(formData.message)}`
      const mailto = `mailto:anythingcandesign@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`
      window.location.href = mailto
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch {}

    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '',
        budget: '',
        expectedTimeline: '',
        message: ''
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: 'anythingcandesign@gmail.com',
      description: 'Get a detailed quote and project discussion',
      action: 'mailto:anythingcandesign@gmail.com'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: '+91 7498441756',
      description: 'Speak directly with our team',
      action: 'tel:+917498441756'
    },
    {
      icon: MapPin,
      title: 'Location',
      details: 'India',
      description: 'Serving clients worldwide',
      action: null
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: 'Mon - Sat: 9AM - 6PM UTC',
      description: 'Weekend consultations available',
      action: null
    }
  ]

  const projectTypes = [
    'Sheet metal design',
    'Weldment / structural frame',
    'Injection mold / tooling support',
    '3D-printable part design',
    'FEA / simulation',
    '2D drawings & GD&T',
    'Full product CAD / assembly',
    'Other'
  ]

  const budgetRanges = [
    'Under ₹50,000',
    '₹50,000 – ₹1,50,000',
    '₹1,50,000 – ₹3,00,000',
    '₹3,00,000 – ₹6,00,000',
    '₹6,00,000 – ₹12,00,000',
    '₹12,00,000+ / retainer',
    'Prefer to discuss on call'
  ]

  const timelineOptions = [
    'ASAP / urgent',
    'Within 2 weeks',
    '2–4 weeks',
    '1–2 months',
    '2–3 months',
    '3+ months / ongoing',
    'Not sure yet'
  ]

  return (
    <Layout 
      title="Contact Me"
      description="Get in touch with Design Anything for your CAD modeling, 3D design, and product animation needs. Free consultation available."
    >
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-light">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-6xl font-playfair font-bold mb-6">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl text-tertiary max-w-3xl mx-auto leading-relaxed">
              Ready to transform your ideas into reality? Let's discuss your project requirements 
              and create something amazing together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-secondary/15" aria-label="Contact information and form">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const InfoIcon = info.icon
              return (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <InfoIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-primary">
                  {info.title}
                </h3>
                <p className="text-tertiary mb-2">
                  {info.description}
                </p>
                {info.action ? (
                  <a 
                    href={info.action}
                    className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
                  >
                    {info.details}
                  </a>
                ) : (
                  <p className="text-primary font-medium">
                    {info.details}
                  </p>
                )}
              </motion.div>
            )
          })}
          </div>

          {/* Contact Form & Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-playfair font-bold mb-8 text-primary">
                Start Your Project
              </h2>
              
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-accent/10 border border-accent/30 rounded-lg p-6 text-center"
                >
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-tertiary">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-tertiary mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-neutral rounded-lg focus:outline-none focus:ring-2 focus:ring-accentBright focus:border-transparent bg-light text-primary placeholder-neutral"
                        placeholder="Your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-tertiary mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-neutral rounded-lg focus:outline-none focus:ring-2 focus:ring-accentBright focus:border-transparent bg-light text-primary placeholder-neutral"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-tertiary mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral rounded-lg focus:outline-none focus:ring-2 focus:ring-accentBright focus:border-transparent bg-light text-primary placeholder-neutral"
                      placeholder="Your company name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-tertiary mb-2">
                        Project Type *
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-accent rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent bg-light text-primary"
                      >
                        <option value="">Select project type</option>
                        {projectTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-tertiary mb-2">
                        Budget range (indicative)
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-accent rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent bg-light text-primary"
                      >
                        <option value="">Select budget range</option>
                        {budgetRanges.map(budget => (
                          <option key={budget} value={budget}>{budget}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-tertiary mb-2">
                      Expected timeline *
                    </label>
                    <select
                      name="expectedTimeline"
                      value={formData.expectedTimeline}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-accent rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent bg-light text-primary"
                    >
                      <option value="">When do you need delivery?</option>
                      {timelineOptions.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-tertiary mb-2">
                      Project details *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-accent rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent bg-light text-primary resize-none placeholder-tertiary"
                      placeholder="Tell us about your project requirements, timeline, and any specific details..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary flex items-center justify-center group"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map/Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-playfair font-bold mb-6 text-primary">
                  Why work with us
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">CSWP certified (SOLIDWORKS Professional)</h4>
                      <p className="text-tertiary">Mechanical CAD to industry-recognized standards — not hobby-level modeling.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">ANSYS simulation when it matters</h4>
                      <p className="text-tertiary">Structural and thermal checks to support design decisions before you cut steel or mold.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">DFM reviewed before delivery</h4>
                      <p className="text-tertiary">Sheet metal, weldments, and tooling-friendly geometry with manufacturing in mind.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">2+ years industrial design experience</h4>
                      <p className="text-tertiary">Two-person team: focused execution, clear communication, vendor-ready packages.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
