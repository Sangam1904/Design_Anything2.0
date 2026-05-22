import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useRef, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import FluidCursor from './FluidCursor'
import SplitText from './SplitText'

export default function Hero() {
  const videoRef = useRef(null)
  const [heroRef, isHeroVisible] = useScrollAnimation(0.1)
  const router = useRouter()
  const basePath = router.basePath || ''
  // Start with default path so video is in DOM and loads immediately
  const [videoSrc, setVideoSrc] = useState('/videos/product-animation-1.mp4')
  useEffect(() => {
    if (basePath) setVideoSrc(`${basePath}/videos/product-animation-1.mp4`)
  }, [basePath])

  // Ensure video plays once it's loaded (browsers often ignore autoPlay)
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
        className="relative min-h-screen flex items-center justify-center overflow-hidden cursor-glow bg-dark"
      >
        {/* Full-screen video background */}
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
            Mechanical design team specializing in sheet metal, weldments, mold-ready geometry, and manufacturable parts — with ANSYS-backed validation when your project needs it.
            <br className="hidden sm:block" />
            <span className="text-lg sm:text-xl text-gray-300 mt-2 block">From concept to production drawings, we bridge engineering and manufacturing.</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 1, delay: 0.45, ease: "easeOut" }}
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