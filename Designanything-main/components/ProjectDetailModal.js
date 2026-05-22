import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, Code, ArrowLeft, ArrowRight, Box, FileText, BookOpen, Briefcase, Tag, CheckCircle, Clock, Target } from 'lucide-react'
import dynamic from 'next/dynamic'
import ModelErrorBoundary from './ModelErrorBoundary'

// Dynamically import ModelViewer to avoid SSR issues
const ModelViewer = dynamic(() => import('./ModelViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
        <p className="text-gray-400 text-sm">Loading 3D viewer...</p>
      </div>
    </div>
  )
})

const DrawingViewer = dynamic(() => import('./DrawingViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-800 dark:bg-gray-900 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
        <p className="text-gray-400 text-sm">Loading drawings...</p>
      </div>
    </div>
  )
})

export default function ProjectDetailModal({
  project,
  isOpen,
  onClose,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious
}) {
  // ALL HOOKS MUST BE CALLED UNCONDITIONALLY AT THE TOP LEVEL
  const router = useRouter()
  const basePath = router.basePath || ''
  const [mediaView, setMediaView] = useState('model') // 'model' | 'drawing' | 'documentation'
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  // Resolve asset URLs with basePath so models/videos load when app is under a subpath (e.g. GitHub Pages)
  const resolveAsset = useCallback((url) => (url ? `${basePath}${url.startsWith('/') ? '' : '/'}${url}` : url), [basePath])
  const rawModelUrl = project?.models?.[0]?.url || project?.modelUrl
  const rawVideoUrl = project?.videoUrl || project?.videos?.[0]?.url
  const rawDrawingUrl = project?.drawingUrl || project?.drawings?.[0]?.url
  const rawDocumentationUrl = project?.documentationUrl || project?.documentation?.[0]?.url
  const modelPath = resolveAsset(rawModelUrl)
  const videoUrl = resolveAsset(rawVideoUrl)
  const drawingUrl = resolveAsset(rawDrawingUrl)
  const documentationUrl = resolveAsset(rawDocumentationUrl)

  // Define callbacks unconditionally
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      onClose?.()
    } else if (e.key === 'ArrowRight' && hasNext) {
      onNext?.()
    } else if (e.key === 'ArrowLeft' && hasPrevious) {
      onPrevious?.()
    }
  }, [onClose, onNext, onPrevious, hasNext, hasPrevious])

  const hasModel = !!rawModelUrl
  const hasVideo = !!rawVideoUrl
  const hasDrawing = !!rawDrawingUrl
  const hasDocumentation = !!rawDocumentationUrl

  // Reset state when project changes; default media view to first available
  useEffect(() => {
    if (project?.id) {
      setMediaView(
        hasModel ? 'model' : hasDrawing ? 'drawing' : hasDocumentation ? 'documentation' : 'model'
      )
      setIsLightboxOpen(false)
      setLightboxIndex(0)
    }
  }, [project?.id, hasModel, hasDrawing, hasDocumentation])

  // Add/remove listeners conditionally INSIDE the effect
  useEffect(() => {
    if (!isOpen) return // guard inside the effect, not around the hook

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, handleKeyDown])

  // NOW we can have conditional returns after all hooks are declared
  if (!project || !isOpen) return null

  const professionalDetails = [
    { icon: Tag, label: 'Category', value: project.category },
    { icon: Code, label: 'Software', value: project.software },
    { icon: Briefcase, label: 'Client', value: project.client },
    { icon: CheckCircle, label: 'Status', value: project.status },
    { icon: Clock, label: 'Duration', value: project.timeline?.duration },
  ].filter((item) => item.value)

  const keyDeliverables =
    project.deliverables?.length > 0
      ? project.deliverables
      : (project.technicalDetails || []).slice(0, 4)

  const galleryImages = (() => {
    if (project?.gallery && project.gallery.length) return project.gallery
    if (project?.image) return new Array(6).fill(project.image)
    return []
  })()

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-[90rem] h-[100dvh] sm:h-[95dvh] max-h-[100dvh] sm:max-h-[95dvh] bg-white dark:bg-gray-900 rounded-none sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 shrink-0">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0 pr-2">
              <h2 className="text-lg sm:text-2xl font-playfair font-bold text-gray-900 dark:text-white truncate">
                {project.title}
              </h2>
              {project.featured && (
                <span className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full">
                  Featured
                </span>
              )}
            </div>

            <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
              {/* Navigation arrows */}
              {hasPrevious && (
                <button
                  onClick={onPrevious}
                  className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                  title="Previous project"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}

              {hasNext && (
                <button
                  onClick={onNext}
                  className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                  title="Next project"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}

              <button
                onClick={onClose}
                className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                title="Close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Content — mobile: single scroll; desktop: gallery column scrolls independently */}
          <div className="flex flex-col lg:flex-row flex-1 min-h-0 overflow-y-auto overscroll-y-contain lg:overflow-hidden">
            {/* 3D Model / Drawing / Documentation */}
            <div className="lg:w-[58%] h-[min(42vh,20rem)] sm:h-[28rem] lg:h-full lg:min-h-0 min-h-[220px] bg-gray-50 dark:bg-gray-800 flex flex-col shrink-0 lg:shrink">
              <div className="flex overflow-x-auto border-b border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-700/50">
                <button
                  type="button"
                  onClick={() => setMediaView('model')}
                  className={`flex-1 min-w-[5.5rem] flex items-center justify-center gap-1.5 py-3 px-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    mediaView === 'model'
                      ? 'text-primary border-b-2 border-primary bg-light dark:bg-gray-800'
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                  }`}
                >
                  <Box className="w-4 h-4 shrink-0" />
                  <span>3D Model</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMediaView('drawing')}
                  className={`flex-1 min-w-[7rem] flex items-center justify-center gap-1.5 py-3 px-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    mediaView === 'drawing'
                      ? 'text-primary border-b-2 border-primary bg-light dark:bg-gray-800'
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Drawing</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMediaView('documentation')}
                  className={`flex-1 min-w-[6rem] flex items-center justify-center gap-1.5 py-3 px-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    mediaView === 'documentation'
                      ? 'text-primary border-b-2 border-primary bg-light dark:bg-gray-800'
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                  }`}
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>Documentation</span>
                </button>
              </div>

              <div className="flex-1 min-h-0 relative">
                {mediaView === 'model' && hasModel && (
                  <ModelViewer
                    modelPath={modelPath}
                    className="w-full h-full"
                    height="h-full"
                    showControls={true}
                    enableWheelZoom={false}
                    autoRotate={false}
                    onError={(error) => console.error('Model loading error:', error)}
                  />
                )}
                {mediaView === 'model' && !hasModel && (
                  <div className="w-full h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
                    <p>No 3D model available.</p>
                  </div>
                )}
                {mediaView === 'drawing' && hasDrawing && (
                  <DrawingViewer pdfUrl={drawingUrl} className="w-full h-full" />
                )}
                {mediaView === 'drawing' && !hasDrawing && (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-6 text-center text-gray-500 dark:text-gray-400">
                    <p>No manufacturing drawing PDF is linked for this project yet.</p>
                    <p className="text-xs max-w-md">
                      Add a PDF under <code className="text-gray-600 dark:text-gray-300">public/projects/…/drawings/</code> and set{' '}
                      <code className="text-gray-600 dark:text-gray-300">drawingUrl</code> in project data.
                    </p>
                  </div>
                )}
                {mediaView === 'documentation' && hasDocumentation && (
                  <DrawingViewer pdfUrl={documentationUrl} className="w-full h-full" />
                )}
                {mediaView === 'documentation' && !hasDocumentation && (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-6 text-center text-gray-500 dark:text-gray-400">
                    <p>No documentation PDF is linked for this project yet.</p>
                    <p className="text-xs max-w-md">
                      Set <code className="text-gray-600 dark:text-gray-300">documentationUrl</code> or a{' '}
                      <code className="text-gray-600 dark:text-gray-300">documentation</code> array (url + name) for datasheets, reports, or drawing packages.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Project Information Section */}
            <div className="lg:w-[42%] flex flex-col flex-1 min-h-0 lg:h-full lg:overflow-hidden">
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain scroll-smooth p-4 sm:p-6">
                  <div className="space-y-6">
                    {/* Gallery — video + image grid */}
                    {(hasVideo || galleryImages.length > 0) && (
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Project Gallery</h3>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {[
                              hasVideo && 'video',
                              galleryImages.length > 0 &&
                                `${galleryImages.length} ${galleryImages.length === 1 ? 'image' : 'images'}`,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                        </div>
                        {hasVideo && (
                          <div className="mb-3 rounded-xl overflow-hidden bg-black ring-1 ring-gray-200/90 dark:ring-gray-600 aspect-video">
                            <video
                              key={videoUrl}
                              src={videoUrl}
                              controls
                              playsInline
                              className="w-full h-full object-contain"
                            >
                              Your browser does not support the video tag.
                            </video>
                          </div>
                        )}
                        {galleryImages.length > 0 && (
                          <div
                            className={`grid gap-2.5 ${
                              galleryImages.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                            }`}
                          >
                            {galleryImages.map((img, idx) => {
                              const isFeatured = idx === 0 && galleryImages.length > 2
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => {
                                    setIsLightboxOpen(true)
                                    setLightboxIndex(idx)
                                  }}
                                  className={`group relative overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-700 ring-1 ring-gray-200/90 dark:ring-gray-600 hover:ring-2 hover:ring-primary focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                                    isFeatured ? 'col-span-2 aspect-[2/1] min-h-[7.5rem]' : 'aspect-[4/3] min-h-[5.5rem]'
                                  } ${galleryImages.length === 1 ? 'aspect-[16/10] min-h-[10rem]' : ''}`}
                                  aria-label={`View gallery image ${idx + 1} of ${galleryImages.length}`}
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={img}
                                    alt={`${project.title} — view ${idx + 1}`}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  />
                                  <span className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors" />
                                  <span className="absolute bottom-2 right-2 px-2 py-0.5 text-[10px] font-medium rounded-md bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                    Enlarge
                                  </span>
                                </button>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )}
                    {/* Basic Info */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Project Overview
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Professional details */}
                    {professionalDetails.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                          Professional Details
                        </h4>
                        <div className="space-y-2.5">
                          {professionalDetails.map(({ icon: Icon, label, value }) => (
                            <div
                              key={label}
                              className="flex items-start gap-3 rounded-lg bg-gray-50 dark:bg-gray-800/80 px-3 py-2.5"
                            >
                              <Icon className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{value}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Key deliverables */}
                    {keyDeliverables.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                          <Target className="w-4 h-4 text-primary" />
                          Key Deliverables
                        </h4>
                        <ul className="space-y-2">
                          {keyDeliverables.map((item, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Tags */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                        Technologies & Skills
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
              </div>

              {/* Action Buttons (model download removed — use 3D tab; drawing PDF still downloadable) */}
              <div className="p-4 sm:p-6 border-t border-gray-200 dark:border-gray-700 shrink-0 safe-bottom">
                <div className="flex flex-wrap gap-3">
                  {hasDrawing && drawingUrl && (
                    <a
                      href={drawingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[10rem] flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Drawing</span>
                    </a>
                  )}

                  {hasDocumentation && documentationUrl && (
                    <a
                      href={documentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[10rem] flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Documentation</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
      {/* Lightbox */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90" onClick={() => setIsLightboxOpen(false)}>
          <div className="relative max-w-5xl w-full px-6" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={galleryImages[lightboxIndex]} alt="Project large" className="w-full max-h-[80vh] object-contain rounded-lg" />
            {/* Nav */}
            {galleryImages.length > 1 && (
              <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2">
                <button
                  onClick={() => setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length)}
                  className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white"
                  aria-label="Previous image"
                >
                  ‹
                </button>
                <button
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % galleryImages.length)}
                  className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white"
                  aria-label="Next image"
                >
                  ›
                </button>
              </div>
            )}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-3 right-3 px-3 py-1 bg-white/20 hover:bg-white/30 rounded text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
