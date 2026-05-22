import { motion } from 'framer-motion'
import Link from 'next/link'
import { IndianRupee, ArrowRight } from 'lucide-react'

const tiers = [
  {
    label: 'Part / assembly CAD',
    from: '₹25,000',
    note: 'Single part or small assembly, drawings included',
  },
  {
    label: 'Sheet metal or weldment package',
    from: '₹45,000',
    note: 'Flat patterns, BOM, fabrication-ready DWG',
  },
  {
    label: 'Simulation + design',
    from: '₹60,000',
    note: 'ANSYS review with CAD deliverables',
  },
]

export default function PricingStrip() {
  return (
    <section className="py-12 sm:py-16 bg-secondary/10" aria-label="Typical project pricing">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-primary mb-3">
            Typical project starting points
          </h2>
          <p className="text-tertiary max-w-2xl mx-auto">
            Final quotes depend on complexity, revision rounds, and simulation scope. These anchors help you budget before we scope your SOW.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="bg-light rounded-xl p-6 shadow-md border border-gray-200 text-center"
            >
              <p className="text-sm font-medium text-tertiary mb-2">{tier.label}</p>
              <p className="text-2xl font-playfair font-bold text-primary flex items-center justify-center gap-1">
                <IndianRupee className="w-5 h-5 text-accent shrink-0" aria-hidden />
                <span>from {tier.from}</span>
              </p>
              <p className="text-xs text-tertiary mt-3 leading-relaxed">{tier.note}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/contact" className="btn-primary inline-flex items-center group">
            Get a custom quote
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
