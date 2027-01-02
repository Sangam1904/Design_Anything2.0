export const solarFamily = 'Solar Structure Design'

const roofs = [
  {
    key:'rcc', slug:'rcc-roof', title:'RCC rooftop solar', status:'Commercial roof · 01',
    focus:'1,627.48 kWp DC · RCC roof',
    description:'The concrete roof wraps around several open courtyards. Short rows of modules follow the changes in roof width, with gaps around the openings and rooftop equipment.',
    facts:[['Drawing schedule','2,668 × 610 Wp'],['Scheduled capacity','1,627.48 kWp DC'],['Module tilt','8°']],
    inside:'Working around the courtyards',
    detail:'The roof plan shows where the array breaks for cleaning access. In the orbit view, follow the narrow strips of panels that connect the larger roof areas.',
    sheetNote:'The layout sheet schedules 2,668 modules. The SketchUp model shows 2,660 panel faces. The capacity above follows the drawing schedule. The eight-panel difference remains open for review.',
    views:['Roof overview','Roof plan','Opposite elevation','Central openings','Edge and parapet'],
    drawingLabels:['PV-01 · Array layout','PV-02 · Roof views'],
    tags:['RCC','concrete','commercial','flat roof','courtyard','PV','photovoltaic','1.63 MWp','rooftop'],
    angle:[-24,41],
  },
  {
    key:'shed', slug:'tin-shed', title:'Tin shed rooftop solar', status:'Industrial roof · 02',
    focus:'300 kWp DC · Metal roof',
    description:'Eight blocks of 60 modules span the two slopes of a 62 × 38 m metal roof. Each side of the east–west ridge carries 240 modules, with clear routes between the blocks.',
    facts:[['Drawing schedule','480 × 625 Wp'],['Scheduled capacity','300 kWp DC'],['Roof pitch','6° per slope']],
    inside:'Access across both slopes',
    detail:'The ridge and eaves connect to five runs of 900 mm wide grating. Between the arrays, the rooflights, extract fans and exhaust hoods occupy three strips on each slope.',
    sheetNote:'The first sheet maps the array and access routes. The second locates 18 roof obstructions and records their heights and offsets for a shading review. This is a concept study for a fictional site.',
    views:['Industrial shed','Array plan','Opposite elevation','Ridge and rooflights','Eave and guardrail'],
    drawingLabels:['PV-01 · Array and roof access','PV-02 · Heights and offsets'],
    tags:['metal','tin','shed','warehouse','ridge','access','rooftop','PV','photovoltaic','shading','300 kWp'],
    angle:[-25,37],
  },
]

export const solarRoofs = roofs.map(roof=>{
  const root='/showcase/'+roof.key+'/'
  return {...roof,group:'solar',id:'solar/'+roof.slug,category:solarFamily,family:solarFamily,
    software:'AutoCAD, SketchUp, Blender',root,prefix:root,animated:false,film:10,
    cardImage:root+'card.webp',modelUrl:root+'model.glb'}
})

export function solarDetail(p) {
  const studio=p.views.map((label,i)=>({label,src:p.root+(i+1)+'.webp',thumb:p.root+(i+1)+'-tn.webp'}))
  const cad=p.key==='rcc' ? ['Overall view','Opposite view','Left roof','Central roof','Right roof']
    .map((label,i)=>({label,src:p.root+'sketchup-'+(i+1)+'.png',thumb:p.root+'sketchup-'+(i+1)+'-tn.webp'})) : []
  const sheets=p.drawingLabels.map((label,i)=>({label,page:i+1,preview:p.root+'sheet-'+(i+1)+'.png'}))
  return {...p,cadLabel:'SketchUp',galleryViews:{studio,cad},sheets}
}
