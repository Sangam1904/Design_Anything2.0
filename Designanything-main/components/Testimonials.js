import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Dr. Anandrao Kashid',
      role: 'Dean',
      company: 'NKOCET, Solapur',
      content: 'The design and development work was entirely executed by the team, and the results far exceeded our expectations. The professionalism and quality delivered were truly commendable.',
      rating: 5,
      project: 'Institutional Collaboration'
    },
    {
      id: 2,
      name: 'Prof. Bavaraj Birajdar',
      role: 'Professor',
      company: 'NKOCET, Solapur',
      content: 'The entire design and execution process was handled by the team alone. Their dedication, precision, and delivery were outstanding and impactful for our institution.',
      rating: 5,
      project: 'Academic Engagement'
    },
    {
      id: 3,
      name: 'Aditya Shinde',
      role: 'Student',
      company: 'WIT, Solapur',
      content: 'From start to finish, all work was independently completed by the team. Their innovative approach and technical skills left a strong impression.',
      rating: 5,
      project: 'Student Project Support'
    },
    {
      id: 4,
      name: 'Shivam Patil',
      role: 'Student',
      company: 'Sinhgad Institute of Technology, Solapur',
      content: 'The team delivered clear CAD deliverables and walkthroughs on time. Communication was straightforward, and the final assembly model matched what we needed for our college project review.',
      rating: 5,
      project: 'Student Project Support'
    }
  ]

  return (
    <section className="section-padding bg-secondary/15" aria-label="Testimonials">
      <div className="container-custom">
        {/* Section Header */}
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

        {/* Testimonials Grid */}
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
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-secondary/20">
                <Quote className="w-8 h-8" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-accent fill-current" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-tertiary mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </blockquote>

              {/* Project */}
              <div className="mb-6">
                <span className="text-sm font-medium text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                  {testimonial.project}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-lg">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-primary">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-tertiary">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
 