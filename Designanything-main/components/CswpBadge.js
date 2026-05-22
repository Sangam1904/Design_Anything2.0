import { Award } from 'lucide-react'

/**
 * Prominent CSWP (Certified SOLIDWORKS Professional) credibility strip.
 * Use on home hero and about page.
 */
export default function CswpBadge({ className = '', compact = false }) {
  if (compact) {
    return (
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/10 px-4 py-2 text-sm font-semibold text-primary ${className}`}
      >
        <Award className="h-4 w-4 shrink-0 text-accent" aria-hidden />
        <span>CSWP Certified — SOLIDWORKS Professional</span>
      </div>
    )
  }
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center sm:justify-center gap-3 rounded-xl border-2 border-accent/40 bg-gradient-to-r from-secondary/20 to-accent/10 px-6 py-4 text-center shadow-sm ${className}`}
    >
      <div className="flex items-center justify-center gap-2">
        <Award className="h-8 w-8 shrink-0 text-accent" aria-hidden />
        <div className="text-left">
          <p className="text-sm font-bold uppercase tracking-wide text-accent">Certified</p>
          <p className="text-lg font-playfair font-bold text-primary">SOLIDWORKS Professional (CSWP)</p>
        </div>
      </div>
      <p className="text-sm text-tertiary sm:max-w-md sm:border-l sm:border-gray-300 sm:pl-4 dark:sm:border-gray-600">
        Mechanical design delivered to industry standards — sheet metal, weldments, molds, and DFM-reviewed deliverables.
      </p>
    </div>
  )
}
