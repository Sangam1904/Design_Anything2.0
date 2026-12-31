import { useState } from 'react'
import { RotateCcw } from 'lucide-react'

// These are geometric relationships from each prototype, not measured performance.
const studies = {
  G2: {
    question: 'How far does the jaw move?',
    label: 'Handwheel turns', min: -24, max: 17, step: 1, start: 0,
    result: 'Jaw opening', value: n => 44 + 1.75*n,
    summary: 'The screw moves the jaw 1.75 mm per turn. Positive turns open the gap from its 44 mm centre position.',
  },
  H8: {
    question: 'How much space is left for the cutter?',
    label: 'Fin thickness', min: 3, max: 8, step: 0.5, start: 5,
    result: 'Clear channel', value: n => 11-n,
    summary: 'At a fixed fin pitch of 11 mm, thicker fins leave less room for a milling cutter. This calculation only covers geometry.',
  },
  R10: {
    question: 'What sets the gap between rollers?',
    label: 'Roller diameter', min: 26,max:36,step:1,start:32,
    result: 'Surface gap', value: n => 38-n,
    summary: 'The axle centres stay 38 mm apart. Each extra millimetre of roller diameter closes the gap by one millimetre.',
  },
  T6: {
    question: 'Will the deck turn freely?',
    label: 'Combined stack height', min:20.87,max:21.13,step:0.01,start:21,
    result: 'Axial clearance', value: n => 21.5-n,
    summary: 'A 21.50 mm journal holds the cap above the plate and ring. Explore the equivalent stack heights at the clearance limits.',
  },
  M4: {
    question: 'How does taper affect release?',
    label: 'Radius change', min:0.25,max:2,step:0.05,start:1,
    result: 'Draft per side', unit:'°', value: n => Math.atan(n/14)*180/Math.PI,
    summary: 'The cavity is 14 mm deep. Increasing the change in radius increases the draft angle and changes the shape of the casting.',
  },
  V2: {
    question: 'Where does the shaft centre sit?',
    label: 'Shaft diameter', min:20,max:40,step:1,start:30,
    result: 'Axis above base', value: n => 50+Math.sqrt(((n+22)/2)**2-17**2),
    summary: 'Each roller has an 11 mm radius and sits 17 mm from the centre line. The result assumes contact with both rollers and ignores other clearances.',
  },
}
export default function DesignCheck({code}) {
  const study = studies[code]
  const [n,setN] = useState(study?.start)
  if(!study) return null
  const {min,max,step,start} = study
  return <section className="design-check">
    <div>
      <span className="chapter mono">Design calculation</span>
      <h3>{study.question}</h3>
      <p>{study.summary}</p>
    </div>
    <div>
      <label htmlFor="dimension">{study.label} <strong>{n}{code==='G2'?'':' mm'}</strong></label>
      <input id="dimension" type="range" min={min} max={max} step={step} value={n} onChange={e=>setN(Number(e.target.value))}/>
      <div>{study.result}<output htmlFor="dimension">{study.value(n).toFixed(2)}{study.unit || ' mm'}</output></div>
      <button onClick={()=>setN(start)}><RotateCcw size={14}/> Reset to CAD dimensions</button>
    </div>
  </section>
}
