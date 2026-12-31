import {useRouter} from 'next/router'
import {Download} from 'lucide-react'
import {EnclosureFiles} from './EnclosureCard'
import ProjectGallery from './ProjectGallery'
import ProjectStory, {StoryLinks} from './ProjectStory'

export default function EnclosureDetail({p}) {
  const {basePath}=useRouter()
  const root=basePath+'/ic360/'
  return <article className="ic-case">
    <div className="detail-grid">
      <ProjectGallery p={p}/>
      <div className="project-copy">
        <span className="eyebrow">Electronic enclosures · P03</span>
        <h1>IC360 industrial controller</h1>
        <p className="lead">{p.description}</p>
        <dl>
          <div><dt>Body</dt><dd>360 × 260 × 150 mm</dd></div>
          <div><dt>Sheet metal</dt><dd>3 mm 5052-H32 aluminium</dd></div>
          <div><dt>Machined lid</dt><dd>6 mm 6061-T6 aluminium</dd></div>
          <div><dt>Design stage</dt><dd>Unpowered prototype</dd></div>
        </dl>
        <EnclosureFiles/>
        <StoryLinks p={p}/>
      </div>
    </div>
    <ProjectStory key={p.id} p={p}/>
    <section className="ic-block ic-review" id="engineering">
      <div>
        <span className="eyebrow">Engineering review · P03</span>
        <h2>Prototype checks</h2>
        <p>The supplied STEP check reports 274 valid solids and no positive overlap across 2,701 component group pairs. Including the feet, ports and fins, the assembly measures 360 × 318.7 × 179.15 mm.</p>
      </div>
      <div>
        <h3>Before fabrication</h3>
        <p>Keep the prototype unpowered. Front and rear cutouts remain on hold pending supplier drawings and samples. The bend map is for reference only. IP65 remains a design target. Ingress, thermal and electrical safety tests are pending.</p>
        <div className="ic-jumps">
          <a href={root+'IC360-P03-BOM.csv'} download><Download size={15}/> Bill of materials · CSV</a>
          <a href={root+'IC360-P03-Review.zip'} download><Download size={15}/> DXFs &amp; checks · ZIP</a>
        </div>
      </div>
    </section>
  </article>
}
