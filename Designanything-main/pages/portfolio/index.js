"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import { motion } from 'framer-motion'
import { Search, Filter, ExternalLink } from 'lucide-react'
import ProjectDetailModal from '../../components/ProjectDetailModal'
import ImageVideoDisplay from '../../components/ImageVideoDisplay'
import ScrollFloat from '../../components/ScrollFloat'
import { 
  generateProjectData, 
  getCategories, 
  getSoftware, 
  searchProjects 
} from '../../utils/projectDiscovery'

export default function Portfolio() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedSoftware, setSelectedSoftware] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Handle URL parameters for category filtering
  useEffect(() => {
    if (router.query.category) {
      setSelectedCategory(router.query.category)
    }
  }, [router.query.category])

  const projects = generateProjectData()
  const categories = getCategories()
  const software = getSoftware()

  // Filter projects
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory
    const matchesSoftware = selectedSoftware === 'all' || project.software === selectedSoftware

    return matchesSearch && matchesCategory && matchesSoftware
  })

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
    const currentIndex = filteredProjects.findIndex(p => p.id === selectedProject.id)
    const nextIndex = (currentIndex + 1) % filteredProjects.length
    setSelectedProject(filteredProjects[nextIndex])
  }

  const previousProject = () => {
    const currentIndex = filteredProjects.findIndex(p => p.id === selectedProject.id)
    const prevIndex = currentIndex === 0 ? filteredProjects.length - 1 : currentIndex - 1
    setSelectedProject(filteredProjects[prevIndex])
  }

  const hasNext = selectedProject && filteredProjects.length > 1
  const hasPrevious = selectedProject && filteredProjects.length > 1

  return (
    <Layout 
      title="Portfolio"
      description="Explore  of CAD modeling, 3D design, and product animation projects. From mechanical design to surface modeling, see our expertise in action."
    >
      {/* Hero Section */}
      <section className="pt-20 pb-16 relative overflow-hidden bg-light">
        <div className="container-custom px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="mb-6">
              <ScrollFloat
                containerClassName="text-center"
                textClassName="text-4xl lg:text-6xl font-playfair font-bold text-primary"
                animationDuration={1.5}
                ease="back.out(1.7)"
                scrollStart="top bottom-=30%"
                scrollEnd="center center"
                stagger={0.03}
              >
                My Portfolio
              </ScrollFloat>
            </div>
            <p className="text-xl text-tertiary max-w-3xl mx-auto leading-relaxed">
              Explore my diverse collection of CAD modeling, 3D design, and product animation projects. 
              Each project showcases my expertise in transforming ideas into reality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-secondary/15 border-b border-gray-300">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between w-full">
            {/* Search */}
            <div className="relative w-full md:flex-1 md:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-light text-primary placeholder-tertiary focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full md:w-auto">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full sm:w-auto px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>

              <select
                value={selectedSoftware}
                onChange={(e) => setSelectedSoftware(e.target.value)}
                className="w-full sm:w-auto px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {software.map(sw => (
                  <option key={sw} value={sw}>
                    {sw === 'all' ? 'All Software' : sw}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-light">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-tertiary" />
              </div>
              <h3 className="text-2xl font-semibold text-primary mb-2">
                No projects found
              </h3>
              <p className="text-tertiary">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.05 }}
                  className="bg-light rounded-2xl shadow-lg overflow-hidden group border border-gray-300"
                >
                  {/* Project Image */}
                  <div className="relative">
                    <ImageVideoDisplay
                      project={project}
                      className="w-full"
                      height="h-auto"
                      showOverlay={false}
                      showTitle={true}
                      onImageClick={openProjectModal}
                    />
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
                    <p className="text-tertiary text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-tertiary">
                        {project.software}
                      </span>
                      <span className="text-sm text-tertiary">
                        {project.year}
                      </span>
                    </div>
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
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeProjectModal}
        onNext={nextProject}
        onPrevious={previousProject}
        hasNext={hasNext}
        hasPrevious={hasPrevious}
      />
    </Layout>
  )
}
