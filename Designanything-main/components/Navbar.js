import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { getLayoutConfig } from '../config/siteConfig'
import { getPublishedBlogPosts } from '../utils/blogData'

// Hover Animated Navigation Button
function NavButton({ children, href, onClick, baseSize = 40, maxSize = 50, distance = 100, spring = { mass: 0.1, stiffness: 150, damping: 12 } }) {
  const ref = useRef(null);
  const mouseX = useMotionValue(Infinity);

  const mouseDistance = useTransform(mouseX, val => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: baseSize };
    return val - rect.x - baseSize / 2;
  });

  const targetSize = useTransform(mouseDistance, [-distance, 0, distance], [baseSize, maxSize, baseSize]);
  const size = useSpring(targetSize, spring);

  const content = (
    <motion.div
      ref={ref}
      style={{ width: size, height: size }}
      onMouseMove={({ pageX }) => mouseX.set(pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="flex items-center justify-center rounded-lg transition-all duration-200"
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="block w-full h-full">
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className="block">
      {content}
    </button>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Get downloads section visibility from config
  const downloadsConfig = getLayoutConfig('downloadsSection')
  
  const hasPublishedBlogPosts = getPublishedBlogPosts().length > 0

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    // TODO: Unhide Blog nav link once first post is published
    ...(hasPublishedBlogPosts ? [{ name: 'Blog', href: '/blog' }] : []),
    { name: 'Contact', href: '/contact' },
    ...(downloadsConfig.visible ? [{ name: 'Downloads', href: '/downloads' }] : []),
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-light/95 backdrop-blur-md shadow-md border-b border-gray-300 safe-top"
    >
      <div className="container-custom">
        <div className="flex items-center h-14 sm:h-16 gap-3 sm:gap-6 lg:gap-8">
          {/* Logo + name - left-aligned, separate from nav */}
          <Link 
            href="/" 
            className="flex flex-shrink-0 items-center space-x-2 self-center min-w-0 -ml-1 sm:ml-0"
          >
            <img 
              src="/images/icons/logo.svg" 
              alt="Design Anything" 
              className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 shrink-0"
            />
            <span className="font-inter text-base sm:text-lg md:text-[1.375rem] font-medium text-dark truncate sm:whitespace-nowrap">
              Design Anything
            </span>
          </Link>

          {/* Desktop Navigation - centered in remaining space, clearly separate from logo */}
          <div className="hidden md:flex flex-1 justify-center items-center min-w-0">
            <div className="flex items-center space-x-6 lg:space-x-14 xl:space-x-20">
              {navItems.map((item) => (
                <NavButton
                  key={item.name}
                  href={item.href}
                  baseSize={44}
                  maxSize={52}
                  distance={90}
                  spring={{ mass: 0.1, stiffness: 200, damping: 15 }}
                >
                  <span className="text-tertiary hover:text-primary transition-colors duration-200 font-medium text-base lg:text-[1.25rem]">
                    {item.name}
                  </span>
                </NavButton>
              ))}
            </div>
          </div>

          {/* Mobile menu button - right */}
          <div className="flex flex-shrink-0 items-center justify-end ml-auto md:ml-0 md:min-w-[80px]">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg transition-colors duration-200 bg-gray-300 hover:bg-gray-400"
              aria-label="Toggle mobile menu"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-dark" />
              ) : (
                <Menu className="w-6 h-6 text-dark" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 rounded-lg mt-2 shadow-lg bg-light border border-gray-300">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-md transition-colors duration-200 w-full text-[1.25rem] text-dark hover:text-primary hover:bg-secondary/20"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
