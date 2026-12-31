import dynamic from 'next/dynamic'
import {useRouter} from 'next/router'
import {useCallback, useState} from 'react'
import {Download, Play} from 'lucide-react'

const Viewer = dynamic(() => import('./ModelViewer'), {ssr:false})
const root = '/showcase/temptech/'
const tools = [
  ['HM170-Front', 'HM170 front', 72],
  ['HM170-Rear', 'HM170 rear', 72],
  ['RH194-Front', 'RH194 front', 72],
  ['RH194-Rear', 'RH194 rear', 72],
  ['BAT-Door', 'Battery door', 60],
  ['Key', 'Key blank', 58],
].map(([key,title,parts])=>({
  key,title,parts,angle:[38,28],animated:true,loop:true,
  modelUrl:root+'TB-'+key+'-Cycle.glb',
}))

export default function TemptechTools() {
  const {basePath}=useRouter()
  const [index,select]=useState(0)
  const [live,play]=useState(false)
  const [error,setError]=useState(false)
  const failed=useCallback(()=>{play(false);setError(true)},[])
  const tool=tools[index]
  return <section className="ic-block ic-map tt-tools" id="tooling">
    <div>
      <span className="eyebrow">Injection moulding</span>
      <h2>Six moulds for two meters</h2>
      <p>Each meter needs its own front and rear tool. Both use the same battery door and key blank. Engraving the symbols after moulding turns one blank into four different controls.</p>
      <label className="tt-select">Select a single-cavity tool
        <select value={index} onChange={e=>{select(Number(e.target.value));setError(false)}}>
          {tools.map((item,i)=><option key={item.key} value={i}>{item.title}</option>)}
        </select>
      </label>
      <div className="ic-jumps">
        <button className="plain-link" onClick={()=>{play(!live);setError(false)}}>
          {!live && <Play size={15}/>} {live?'Show open plates':'Play mould cycle in 3D'}
        </button>
        <a href={basePath+root+'temptech-tools.zip'} download><Download size={16}/> Tool STEPs &amp; BOMs</a>
      </div>
    </div>
    <figure>
      <div className="stage">
        {live ? <Viewer key={tool.key} p={tool} basePath={basePath} onFailure={failed}/> :
          <img className="workshop-photo" loading="lazy" src={basePath+root+tool.key+'.webp'} alt={tool.title+' cavity and core plates'}/>}
      </div>
      <figcaption aria-live="polite"><span className="mono">{tool.title} · {tool.parts} parts</span>
        <p>{live?'The mould opens 80 mm and the ejector pack travels 25 mm before returning. Drag the slider to inspect each step.':'Open plates show the cavity and core side by side.'}</p>
      </figcaption>
      {error && <p role="alert">The 3D view could not load. The open plate view and STEP files are available.</p>}
    </figure>
  </section>
}
