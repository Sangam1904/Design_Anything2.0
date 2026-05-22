"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { getFeaturedProjects } from '../utils/projectDiscovery'
import { useState, useEffect } from 'react'
import ProjectDetailModal from './ProjectDetailModal'
import ImageVideoDisplay from './ImageVideoDisplay'

export default function Preview() {
  const featuredProjects = getFeaturedProjects()
  const [selectedProject, setSelectedProject] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Modal handlers
  const openProjectModal = (project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const closeProjectModal = () => {
    setIsModalOpen(false)
    setSelectedProject(null)
  }

  const nextProject = () => {
    const currentIndex = featuredProjects.findIndex(p => p.id === selectedProject.id)
    const nextIndex = (currentIndex + 1) % featuredProjects.length
    setSelectedProject(featuredProjects[nextIndex])
  }

  const previousProject = () => {
    const currentIndex = featuredProjects.findIndex(p => p.id === selectedProject.id)
    const prevIndex = currentIndex === 0 ? featuredProjects.length - 1 : currentIndex - 1
    setSelectedProject(featuredProjects[prevIndex])
  }

  const hasNext = selectedProject && featuredProjects.length > 1
  const hasPrevious = selectedProject && featuredProjects.length > 1

  return (
                    <section className="section-padding bg-light" aria-label="Featured Projects">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-bold mb-4 sm:mb-6 text-primary">
            Featured <span className="gradient-text">Projects</span>
          </h2>
                                <p className="text-base sm:text-xl text-tertiary max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
            Explore my latest work showcasing expertise in CAD modeling, 3D design, and product animation.
          </p>
        </motion.div>

        {/* Projects Grid - 3 columns, 2 rows, 6 projects only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {featuredProjects.slice(0, 6).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-light rounded-2xl shadow-lg overflow-hidden group border border-gray-300"
            >
              {/* Project Image Display with 4:3 aspect ratio */}
              <div className="relative">
                <ImageVideoDisplay
                  project={project}
                  className="w-full"
                  height="h-auto"
                  showOverlay={false}
                  showTitle={true}
                  onImageClick={openProjectModal}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button 
                    onClick={() => openProjectModal(project)}
                    className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                    title="View Details"
                  >
                    <ExternalLink className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-accent bg-accent/20 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-xs font-medium text-primary bg-primary/20 px-2 py-1 rounded-full">
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-playfair font-semibold mb-3 text-primary">
                  {project.title}
                </h3>
                
                <p className="text-tertiary mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Software & Year */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-tertiary">
                    {project.software}
                  </span>
                  <span className="text-sm text-tertiary">
                    {project.year}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span 
                      key={tag}
                      className="text-xs font-medium text-tertiary bg-secondary/30 px-2 py-1 rounded border border-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-xs font-medium text-tertiary bg-secondary/30 px-2 py-1 rounded border border-gray-300">
                      +{project.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-center">
                  <button 
                    onClick={() => openProjectModal(project)}
                    className="inline-flex items-center text-accent hover:text-primary font-medium transition-colors duration-200 group"
                  >
                    View Details
                    <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link 
            href="/portfolio"
            className="inline-flex items-center btn-primary group"
          >
            View All Projects
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
      
      <ProjectDetailModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeProjectModal}
        onNext={nextProject}
        onPrevious={previousProject}
        hasNext={hasNext}
        hasPrevious={hasPrevious}
      />
    </section>
  )
}
