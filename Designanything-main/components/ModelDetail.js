import {StoryLinks} from './ProjectStory'
import ProjectGallery from './ProjectGallery'

export default function ModelDetail({p}) {
  return <div className="detail-grid">
    <ProjectGallery p={p}/>
    <div className="project-copy">
      <span className="eyebrow">{p.family}</span>
      <h1>{p.title}</h1>
      <p className="lead">{p.description}</p>
      <dl>
        <div><dt>Design</dt><dd>{p.focus}</dd></div>
        <div><dt>View</dt><dd>{p.variants?'Exploded assemblies and mould cycles':p.animated?'Joint animation · 3D orbit':'Interactive 3D orbit'}</dd></div>
        {p.year && <div><dt>Project year</dt><dd>{p.year}</dd></div>}
      </dl>
      <StoryLinks p={p}/>
      <div className="model-note">
        <h3>In the model</h3>
        <p>{p.note}</p>
        {p.technicalDetails && <><h3>Scope of work</h3><ul>{p.technicalDetails.map(t=><li key={t}>{t}</li>)}</ul></>}
      </div>
    </div>
  </div>
}
