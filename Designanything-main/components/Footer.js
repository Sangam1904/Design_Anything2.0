import Link from 'next/link'
import { Pin, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    workWithMe: [
      { name: 'What I Do', href: '/about' },
      { name: 'Skills & Tools', href: '/about#skills' },
    ],
    portfolio: [
      { name: 'Mechanical Design', href: '/portfolio?category=Mechanical Design' },
      { name: 'Industrial Design', href: '/portfolio?category=Industrial Design' },
      { name: 'Product Design', href: '/portfolio?category=Product Design' },
      { name: 'Automotive Design', href: '/portfolio?category=Automotive Design' },
    ],
    company: [
      { name: 'About', href: '/about' },
      { name: 'Blog', href: '/blog' },
      { name: 'Downloads', href: '/downloads' },
    ],
  }

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/sangmeshwarkanade/' },
    { name: 'YouTube', icon: Youtube, href: 'https://www.youtube.com/@design_anything' },
    { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/_designanything_/' },
    { name: 'Pinterest', icon: Pin, href: 'https://in.pinterest.com/Designanything1904/' },
  ]

  return (
                    <footer className="bg-dark text-light">
      <div className="container-custom py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="/images/icons/logo.svg" 
                alt="Design Anything Logo" 
                className="w-12 h-12 sm:w-14 sm:h-14"
              />
              <span className="font-playfair text-xl font-bold text-light">Design Anything</span>
            </div>
            <p className="text-secondary mb-6 leading-relaxed text-lg text-left">
              I&apos;m Sangmeshwar Kanade — mechanical design engineer specializing in
              CAD modeling, simulation, and production-ready documentation.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-secondary">
                <Mail className="w-5 h-5 text-accent" />
                <span className="break-all sm:break-normal">sangmeshwarkanade1904@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-secondary">
                <Phone className="w-5 h-5 text-accent" />
                <span>+91 7498441756 </span>
              </div>
              <div className="flex items-center space-x-3 text-secondary">
                <MapPin className="w-5 h-5 text-accent" />
                <span>India</span>
              </div>
            </div>
          </div>

          {/* Work With Me */}
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-4 text-light">Work With Me</h3>
            <ul className="space-y-2">
              {footerLinks.workWithMe.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-secondary hover:text-accent transition-colors duration-200 text-base"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Portfolio */}
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-4 text-light">Portfolio</h3>
            <ul className="space-y-2">
              {footerLinks.portfolio.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-secondary hover:text-accent transition-colors duration-200 text-base"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-playfair text-lg font-semibold mb-4 text-light">About</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-secondary hover:text-accent transition-colors duration-200 text-base"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links & Newsletter */}
                              <div className="border-t border-tertiary mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-tertiary rounded-lg flex items-center justify-center hover:bg-accent hover:text-light transition-all duration-200 text-secondary"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>           
          </div>
        </div>

        {/* Bottom Bar */}
                              <div className="border-t border-tertiary mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                                    <p className="text-secondary text-base">
              © {currentYear} Sangmeshwar Kanade — designAnything. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
