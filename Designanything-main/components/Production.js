import reviews from '../utils/production.json'

export default function Production({id}) {
  const data=reviews[id]
  if(!data) return null
  return <section id="production" className="ic-block production">
    <span className="eyebrow">DFM review · Release on hold</span>
    <h2>What needs testing</h2>
    <p>{data.summary}</p>
    <div className="review-steps">
      {[['Fit and process risks',data.risk],['Proposed production tooling',data.fixtures],['First-article checks',data.trial]].map(([name,copy],i)=>
        <article key={name}><span className="mono">0{i+1}</span><h3>{name}</h3><p>{copy}</p></article>
      )}
    </div>
  </section>
}
