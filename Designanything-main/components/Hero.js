import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import FluidCursor from './FluidCursor'
import SplitText from './SplitText'

export default function Hero() {
  const videoRef = useRef(null)
  const [heroRef, isHeroVisible] = useScrollAnimation(0.1)
  
  return (
    <>
      <FluidCursor />
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden cursor-glow"
      >
        {/* Full-screen video background */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/product-animation.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        >
          Your browser does not support the video tag.
        </video>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/75 via-dark/60 to-dark/80" aria-hidden />

        <div className="container-custom relative z-10 w-full">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <div className="text-5xl sm:text-6xl lg:text-8xl font-inter font-medium mb-8 leading-tight">
            <div className="flex flex-col items-center">
              <SplitText
                text="Designs Built to Last."
                tag="span"
                className="text-light"
                delay={50}
                duration={0.8}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 50 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-120px"
                textAlign="center"
              />
              <SplitText
                text="Ideas Built to Fly.  "
                tag="span"
                className="text-accent"
                delay={120}
                duration={0.8}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 100 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-120px"
                textAlign="center"
              />
            </div>
          </div>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-xl sm:text-2xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto"
          >
            Professional CAD modeling, 3D design, and product animation. 
            <br className="hidden sm:block" />
            From concept to completion, I bring your vision to life.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link href="/portfolio" className="btn-primary group">
              Explore Portfolio
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>
      </div>

    </section>
    </>
  )
}