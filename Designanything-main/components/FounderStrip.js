import { motion } from 'framer-motion'
import Link from 'next/link'
import { Award, ArrowRight } from 'lucide-react'
import { getTeamMembers } from '../utils/teamData'

export default function FounderStrip() {
  const founder = getTeamMembers()[0]
  if (!founder) return null

  return (
    <section className="py-10 sm:py-14 bg-light border-b border-gray-200" aria-label="Founder">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-8 max-w-5xl mx-auto"
        >
          <div className="shrink-0 w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-accent/30 shadow-lg">
            <img
              src={founder.image}
              alt={`${founder.name} — ${founder.role}`}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center md:text-left flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">Who you work with</p>
            <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-primary mb-2">{founder.name}</h2>
            <p className="text-secondary font-medium mb-3 flex items-center justify-center md:justify-start gap-2">
              <Award className="w-4 h-4 text-accent shrink-0" aria-hidden />
              {founder.role} · CSWP · SOLIDWORKS Professional
            </p>
            <p className="text-tertiary leading-relaxed mb-4 max-w-2xl">
              {founder.description}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center text-primary hover:text-accent font-medium transition-colors group"
            >
              Full team & story
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
