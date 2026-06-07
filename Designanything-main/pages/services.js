import Layout from '../components/Layout'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ScrollFloat from '../components/ScrollFloat'

const servicePackages = [
  {
    id: 'basic-cad',
    title: 'Basic CAD Package',
    scope: 'Up to 5 parts, 2D drawings, BOM',
    price: 'from ₹8,000',
    tags: ['SolidWorks', 'Drawings', 'BOM'],
  },
  {
    id: 'standard-cad-dfm',
    title: 'Standard CAD + DFM',
    scope: '6–20 parts, GD&T callouts, DFM review notes',
    price: 'from ₹18,000',
    tags: ['SolidWorks', 'GD&T', 'DFM'],
  },
  {
    id: 'cad-ansys',
    title: 'CAD + ANSYS Simulation',
    scope: 'Full CAD package + static FEA or CFD validation report',
    price: 'from ₹30,000',
    tags: ['SolidWorks', 'ANSYS', 'Simulation Report'],
  },
  {
    id: 'npd-basic',
    title: 'NPD Basic',
    scope: 'Concept to validated CAD + DFM documentation',
    price: 'from ₹50,000',
    tags: ['NPD', 'CAD', 'DFM', 'Validation'],
  },
  {
    id: 'npd-full',
    title: 'NPD Full',
    scope: 'Concept to prototype-ready package including drawings, BOM, simulation, and DFM sign-off',
    price: 'from ₹1,00,000',
    tags: ['Full NPD', 'Prototype Package'],
  },
  {
    id: 'dfm-audit',
    title: 'DFM Audit (Productised)',
    scope: '25-point written DFM report on your existing SolidWorks file. Fixed scope, fixed price, 5-day turnaround.',
    price: '₹12,000 fixed',
    tags: ['DFM', 'Audit Report', '5-Day Delivery'],
  },
]

export default function Services() {
  return (
    <Layout
      title="Services — Design Anything Studio"
      description="Productised mechanical design packages for Indian hardware startups and MSMEs — SolidWorks CAD, GD&T drawings, DFM review, ANSYS simulation, and full NPD from Pune."
      canonicalPath="/services"
    >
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
              Services
            </ScrollFloat>
          </div>
          <p className="text-xl text-tertiary max-w-3xl mx-auto leading-relaxed">
            Productised mechanical design packages — clear scope, clear pricing, factory-ready deliverables.
          </p>
        </motion.div>
      </section>

      <section className="py-16 bg-secondary/15" aria-label="Service packages">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicePackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="bg-light rounded-2xl shadow-lg border border-gray-300 p-8 flex flex-col h-full"
              >
                <h3 className="text-xl font-playfair font-semibold text-primary mb-3">
                  {pkg.title}
                </h3>
                <p className="text-tertiary text-sm leading-relaxed mb-4 flex-grow">
                  <span className="font-semibold text-primary">Scope:</span> {pkg.scope}
                </p>
                <p className="text-2xl font-playfair font-bold text-accent mb-4">
                  {pkg.price}
                </p>
                <div className="flex flex-wrap gap-2">
                  {pkg.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-tertiary bg-secondary/30 px-2 py-1 rounded border border-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center text-tertiary mt-12 max-w-2xl mx-auto leading-relaxed"
          >
            Final quotes depend on part count, assembly complexity, revision rounds, and simulation scope. All projects start with a free scoping call.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Link href="/contact" className="inline-flex items-center btn-primary group">
              Book a free scoping call
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-light" aria-label="Hourly revision rate">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center rounded-2xl border border-gray-300 bg-secondary/5 p-8 shadow-sm"
          >
            <h2 className="text-2xl font-playfair font-bold text-primary mb-4">
              Hourly rate (revisions only)
            </h2>
            <p className="text-tertiary leading-relaxed">
              Additional revision rounds beyond scope are billed at <strong className="text-primary">₹1,200/hr</strong>. This applies only to work outside the agreed SOW.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}
