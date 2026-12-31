import {useRouter} from 'next/router'
import {Download} from 'lucide-react'
import reviews from '../utils/production.json'

export function ReviewFiles({id,compact=false}) {
  const {basePath} = useRouter()
  const prefix = basePath+'/showcase/'+id+'/'+id
  return <div className={'review-files'+(compact?' mini':'')}>
    {id==='temptech' && <>
      {['HM170','RH194'].map(name=><a key={name} href={basePath+'/showcase/temptech/'+name+'-STEP.zip'} download>
        <Download size={15}/>{name} STEP · ZIP
      </a>)}
      <a href={prefix+'-tools.zip'} download><Download size={15}/>Six moulds · ZIP</a>
    </>}
    {reviews[id] && <>
      <a href={prefix+'-BOM.csv'} download><Download size={15}/>{id==='stick'?'Body inventory':'BOM'} · CSV</a>
      <a href={prefix+'-dfm.pdf'} download><Download size={15}/>{id==='temptech'?'Tooling report · 19 pages':'DFM review · PDF'}</a>
    </>}
    <a href={prefix+'-manufacturing.zip'} download><Download size={15}/>SOLIDWORKS · ZIP</a>
  </div>
}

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
    <ReviewFiles id={id}/>
  </section>
}
