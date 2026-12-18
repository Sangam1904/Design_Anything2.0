import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import Layout from '../../components/Layout'
import { getPublishedBlogPosts, searchBlogPosts } from '../../utils/blogData'
import { Search, ArrowUpRight } from 'lucide-react'

export default function Blog() {
  const { basePath } = useRouter()
  const [term, setTerm] = useState('')
  const [topic, setTopic] = useState('')
  const posts = getPublishedBlogPosts()
  const shown = searchBlogPosts(term.trim()).filter(
    (p) => posts.includes(p) && (!topic || topic === p.category),
  )
  return (
    <Layout
      title="Blog"
      description="Articles on product visualisation, mechanical design and manufacturing drawings."
    >
      <div className="wrap section-space">
        <span className="eyebrow">Engineering notes</span>
        <h1>Blog</h1>
        <div className="filters">
          <label>
            <Search size={18} />
            <input
              type="search"
              aria-label="Search articles"
              value={term}
              placeholder="Search articles"
              onChange={(e) => setTerm(e.target.value)}
            />
          </label>
          <select aria-label="Topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="">All topics</option>
            {[...new Set(posts.map((p) => p.category))].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="stories">
          {shown.map((p) => (
            <Link key={p.slug} href={'/blog/' + p.slug}>
              <img src={basePath + p.image} alt="" />
              <span className="mono">
                {p.category} · {p.readTime}
              </span>
              <div className="card-heading">
                <h3>{p.title}</h3>
                <ArrowUpRight />
              </div>
              <p>{p.excerpt}</p>
            </Link>
          ))}
        </div>
        {!shown.length && <p>No articles found. Try another search or topic.</p>}
      </div>
    </Layout>
  )
}
