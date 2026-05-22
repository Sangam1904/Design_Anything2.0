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
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="text-[clamp(2rem,8vw,5rem)] font-inter font-medium text-light leading-[1.1] mb-2"
              >
                Designs Built to Last.
              </motion.h1>
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
                className="text-[clamp(2rem,8vw,5rem)] font-inter font-medium text-accent leading-[1.1] mb-6 sm:mb-8"
              >
                Ideas Built to Fly.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                className="text-base sm:text-xl lg:text-2xl text-gray-200 mb-8 sm:mb-12 leading-relaxed max-w-3xl"
              >
                Mechanical design team specializing in sheet metal, weldments, mold-ready geometry, and manufacturable parts — with ANSYS-backed validation when your project needs it.
                <br className="hidden sm:block" />
                <span className="text-lg sm:text-xl text-gray-300 mt-2 block">
                  From concept to production drawings, we bridge engineering and manufacturing.
                </span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 1, delay: 0.45, ease: 'easeOut' }}
                className="flex flex-col sm:flex-row flex-wrap gap-4"
              >
                <Link href="/contact" className="btn-primary group inline-flex items-center justify-center">
                  Get a Quote
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg border-2 border-light/80 text-light hover:bg-light/10 font-medium transition-colors duration-200 group"
                >
                  View Portfolio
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
