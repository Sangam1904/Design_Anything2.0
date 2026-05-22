'use client'

import { useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

// pdfjs v5+ ships .mjs workers; .min.js on CDNs breaks with "Failed to fetch dynamically imported module"
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

/**
 * Portrait sliding PDF viewer: shows all drawing pages in a vertical scroll.
 * Each page is shown in portrait orientation; user scrolls/slides to see more.
 */
export default function DrawingViewer({ pdfUrl, className = '' }) {
  const [numPages, setNumPages] = useState(null)
  const [error, setError] = useState(null)

  const onLoadSuccess = ({ numPages: n }) => {
    setNumPages(n)
    setError(null)
  }

  const onLoadError = (e) => {
    setError(e?.message || 'Failed to load PDF')
    setNumPages(null)
  }

  if (error) {
    return (
      <div className={`w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg ${className}`}>
        <p className="text-gray-600 dark:text-gray-400 text-sm">{error}</p>
      </div>
    )
  }

  return (
    <div className={`w-full h-full flex flex-col bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden ${className}`}>
      {/* Portrait sliding container: vertical scroll, snap per page */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth snap-y snap-mandatory">
        <Document
          file={pdfUrl}
          onLoadSuccess={onLoadSuccess}
          onLoadError={onLoadError}
          loading={
            <div className="flex items-center justify-center min-h-[200px]">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
              <span className="ml-2 text-gray-500 dark:text-gray-400 text-sm">Loading drawings…</span>
            </div>
          }
          className="flex flex-col items-center gap-6 py-6"
        >
          {numPages != null &&
            Array.from(new Array(numPages), (_, i) => i + 1).map((pageNum) => (
              <div
                key={pageNum}
                className="snap-center shrink-0 flex flex-col items-center"
              >
                <div className="bg-white dark:bg-gray-900 shadow-lg rounded-lg overflow-hidden">
                  <Page
                    pageNumber={pageNum}
                    width={Math.min(420, typeof window !== 'undefined' ? window.innerWidth * 0.45 : 420)}
                    renderTextLayer={true}
                    renderAnnotationLayer={true}
                  />
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Sheet {pageNum} of {numPages}
                </span>
              </div>
            ))}
        </Document>
      </div>
    </div>
  )
}
