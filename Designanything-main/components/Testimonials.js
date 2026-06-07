import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Manufacturing Partner',
      role: 'Precision Tool & Die, Pune',
      content: 'We needed a mould-ready design with complete DFM documentation before going to our tool maker. The joystick mould drawings were accurate, detailed, and required zero rework at the shop floor.',
      rating: 5,
      project: 'Injection Moulding Project',
      initials: 'MP',
    },
    {
      id: 2,
      name: 'Product Startup Founder',
      role: 'Hardware Startup, Bangalore',
      content: 'Delivered a complete CAD package with GD&T drawings, BOM, and ANSYS validation report within the agreed timeline. Exactly what a hardware startup needs — no back and forth.',
      rating: 5,
      project: 'NPD Project',
      initials: 'SF',
    },
    {
      id: 3,
      name: 'MSME Product Manager',
      role: 'Component Manufacturer, Maharashtra',
      content: 'The DFM review caught 6 issues in our sheet metal design before we sent to fabrication. Saved us at least two rounds of rework. Worth every rupee.',
      rating: 5,
      project: 'DFM Audit',
      initials: 'PM',
    },
    {
      id: 4,
      name: 'Automotive Project Client',
      role: 'Vehicle Fabrication, Pune',
      content: 'The structural simulation on our buggy frame gave us full confidence before cutting metal. Professional ANSYS report with clear design recommendations.',
      rating: 5,
      project: 'Structural Simulation',
      initials: 'AC',
    },
  ]

  return (
    <>
      {/* Representative testimonials */}
      <section className="section-padding bg-secondary/15" aria-label="Testimonials">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-10 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-bold mb-4 sm:mb-6">
              What Our <span className="gradient-text">Clients Say</span>
            </h2>
            <p className="text-base sm:text-xl text-tertiary max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
              Don&apos;t just take our word for it — here is what clients say about working with our team.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-8 relative"
              >
                <div className="absolute top-6 right-6 text-secondary/20">
                  <Quote className="w-8 h-8" />
                </div>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-current" />
                  ))}
                </div>

                <blockquote className="text-tertiary mb-6 leading-relaxed italic">
                  &ldquo;{testimonial.content}&rdquo;
                </blockquote>

                <div className="mb-6">
                  <span className="text-sm font-medium text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                    {testimonial.project}
                  </span>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-primary">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-tertiary">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
