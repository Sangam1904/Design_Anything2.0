import { useState } from 'react'
import { useRouter } from 'next/router'
import { ArrowUpRight, Copy } from 'lucide-react'
import Layout from '../components/Layout'
import { email, linkedin } from '../components/Navbar'
import { services } from '../utils/services'

export default function Contact() {
  const { query, basePath } = useRouter()
  const initial = services.find(item=>item.slug===query.service)?.name || ''
  const [service, setService] = useState(null)
  const [status, setStatus] = useState('')
  const [brief, setBrief] = useState('')
  const chosen = service ?? initial
  const message = 'Hello Sangmeshwar,\n\n'+(chosen?'I’m interested in '+chosen+'.\n\n':'')+brief.trim()
  async function copy(value,label) {
    try {
      await navigator.clipboard.writeText(value)
      setStatus(label+' copied')
    } catch {
      setStatus('Please select the text and copy it manually.')
    }
  }
  function draft(e) {
    e.preventDefault()
    const subject = chosen || 'Design project enquiry'
    window.location.href = 'mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message)
  }
  return <Layout title="Contact" canonicalPath="/contact/" description="Contact Sangmeshwar Kanade in Pune about a design, tooling or engineering project.">
    <div className="wrap section-space enquiry">
      <section>
        <span className="eyebrow">Pune, India</span>
        <h1>Contact</h1>
        <div className="engineer">
          <img src={basePath+'/images/team/sangam.jpg'} alt="" width="76" height="76"/>
          <div><h2>Sangmeshwar Kanade</h2><p>Mechanical design engineer</p></div>
        </div>
        <a className="studio-email" href={'mailto:'+email}>{email}</a>
        <div className="actions">
          <button className="plain-link" onClick={()=>copy(email,'Email address')}>Copy email <Copy size={15}/></button>
          <a href={linkedin} className="plain-link" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a>
        </div>
        <p role="status">{status}</p>
      </section>
      <form onSubmit={draft}>
        <h2>Start a project</h2>
        <label>Service
          <select value={chosen} onChange={e=>setService(e.target.value)}>
            <option value="">General enquiry</option>
            {services.map(({name,label})=><option key={name} value={name}>{label || name}</option>)}
          </select>
        </label>
        <label>Project brief
          <textarea rows={5} maxLength={1200} value={brief} onChange={e=>setBrief(e.target.value)}
            placeholder="What should the product do? Include any size limits, quantities or deadlines."/>
        </label>
        <p>Review the draft in your email app and attach any sketches before sending.</p>
        <div className="actions">
          <button className="action dark" type="submit">Open email draft <ArrowUpRight size={17}/></button>
          <button className="plain-link" type="button" onClick={()=>copy(message,'Brief')}>Copy brief <Copy size={15}/></button>
        </div>
      </form>
    </div>
  </Layout>
}
