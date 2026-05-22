import { motion } from 'framer-motion'
import { Users, Award, Clock, Star } from 'lucide-react'

export default function Stats() {
  const stats = [
    {
      icon: Users,
      number: '10+',
      label: 'Happy Clients',
      description: 'Satisfied customers worldwide'
    },
    {
      icon: Award,
      number: '10+',
      label: 'Projects Completed',
      description: 'Successfully delivered designs'
    },
    {
      icon: Clock,
      number: '2+',
      label: 'Years Experience',
      description: 'Professional CAD expertise'
    },
    {
      icon: Star,
      number: '4.9',
      label: 'Client Rating',
      description: 'Average satisfaction score'
    }
  ]

  return (
    <section className="py-10 sm:py-16 bg-gradient-to-r from-primary to-accent text-light">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {stats.map((stat, index) => {
            const StatIcon = stat.icon
            return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center text-white"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <StatIcon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-playfair font-bold mb-1 sm:mb-2">
                {stat.number}
              </div>
              <div className="text-sm sm:text-lg font-semibold mb-1">
                {stat.label}
              </div>
              <div className="text-xs sm:text-sm text-white/80 px-1">
                {stat.description}
              </div>
            </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
