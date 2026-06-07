import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useRef, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import FluidCursor from './FluidCursor'

export default function Hero() {
  const videoRef = useRef(null)
  const [heroRef, isHeroVisible] = useScrollAnimation(0.1)
  const router = useRouter()
  const basePath = router.basePath || ''
  const [videoSrc, setVideoSrc] = useState('/videos/product-animation-1.mp4')
  useEffect(() => {
    if (basePath) setVideoSrc(`${basePath}/videos/product-animation-1.mp4`)
  }, [basePath])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const play = () => {
      const p = video.play()
      if (p && typeof p.catch === 'function') p.catch(() => {})
    }
    video.addEventListener('canplay', play)
    video.addEventListener('loadeddata', play)
    video.addEventListener('canplaythrough', play)
    if (video.readyState >= 2) play()
    const t = setTimeout(play, 300)
    const t2 = setTimeout(play, 1500)
    return () => {
      video.removeEventListener('canplay', play)
      video.removeEventListener('loadeddata', play)
      video.removeEventListener('canplaythrough', play)
      clearTimeout(t)
      clearTimeout(t2)
    }
  }, [])

  return (
    <>
      <FluidCursor />
      <section
        ref={heroRef}
        className="relative min-h-[100dvh] min-h-screen overflow-hidden cursor-glow bg-dark"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover z-[1]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          onCanPlayThrough={() => videoRef.current?.play().catch(() => {})}
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="relative z-10 min-h-[100dvh] min-h-screen flex items-center py-20 sm:py-24 lg:py-0">
          <div className="container-custom w-full">
            <div className="hero-copy w-full max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="inline-block mb-5 sm:mb-6"
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-dark text-light text-xs sm:text-sm font-medium uppercase tracking-widest border border-light/20">
                  SOLIDWORKS · ANSYS · DFM
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.8, delay: 0.08, ease: 'easeOut' }}
                className="text-[clamp(2rem,6vw,4rem)] font-inter font-medium text-light leading-[1.15] mb-6 sm:mb-8"
              >
                From concept sketch to factory-ready drawings.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 1, delay: 0.25, ease: 'easeOut' }}
                className="text-base sm:text-xl lg:text-2xl text-gray-200 mb-4 sm:mb-6 leading-relaxed max-w-3xl"
              >
                Full-stack mechanical design for Indian hardware startups and MSMEs — CAD, simulation, DFM, and manufacturing support under one studio. No handoffs, no gaps, no rework surprises.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
                className="text-sm sm:text-base text-gray-400 mb-8 sm:mb-12 max-w-3xl"
              >
                Based in Pune. Serving hardware startups, MSME manufacturers, and product companies across India and internationally via Upwork.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 1, delay: 0.45, ease: 'easeOut' }}
                className="flex flex-col sm:flex-row flex-wrap gap-4"
              >
                <Link href="/contact" className="btn-primary group inline-flex items-center justify-center">
                  Get a free project scoping call
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border-2 border-light/80 text-light hover:bg-light/10 font-medium transition-colors duration-200 group"
                >
                  See our industrial work →
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
