"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'

const bullets = [
  '25 checkpoints across 6 manufacturing domains',
  'Severity ratings: Critical / Moderate / Advisory',
  'Used internally on every project we deliver',
]

export default function LeadMagnet() {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      // TODO: Connect to Formspree, Resend, or your email capture endpoint
      const subject = 'DFM Checklist download request'
      const body = `Please send the DFM Checklist PDF to: ${email}`
      const mailto = `mailto:designanything26@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      window.location.href = mailto
      await new Promise((resolve) => setTimeout(resolve, 800))
    } catch {
      // no-op — mailto fallback
    }
    setIsSubmitting(false)
  }

  return (
    <section className="py-14 sm:py-20 bg-dark text-light" aria-label="Free DFM checklist download">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-accent mb-4">
            FREE RESOURCE
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-playfair font-bold mb-4">
            Download the DFM Checklist for SolidWorks
          </h2>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8">
            25 checkpoints covering wall thickness, tolerances, CNC machining, sheet metal, weldment, and drawing quality. Catch manufacturing errors at CAD stage — before your tool maker does.
          </p>

          <ul className="text-left max-w-xl mx-auto space-y-3 mb-10">
            {bullets.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-200 text-sm sm:text-base">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <form
            method="POST"
            action="#"
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-4"
          >
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-lg bg-light/10 border border-light/20 text-light placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent text-dark font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {isSubmitting ? 'Sending…' : 'Get the Free Checklist →'}
              {!isSubmitting && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
          <p className="text-xs sm:text-sm text-gray-400">
            No spam. One email with the PDF download link.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
