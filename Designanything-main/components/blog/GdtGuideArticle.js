export default function GdtGuideArticle({ html }) {
  if (!html) return null

  return (
    <div
      className="gdt-guide-article -mx-4 sm:mx-0"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
