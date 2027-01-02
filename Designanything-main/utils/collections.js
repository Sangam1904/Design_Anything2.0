import {solarFamily, solarRoofs, solarDetail} from './solarRoofs'
import {furniture, furnitureGallery} from './furniture'
import media from './collectionMedia.json'
import galleySheets from './galleySheets.json'
import {temptechViews} from './temptechViews'

const injection = 'Injection Moulding'
const spm = 'SPM – Special Purpose Machines'
const product = 'Product Design'
const instrument = 'Temptech'
const machines = 'Industrial machinery'
const systems = 'Product engineering'
const views = ['Assembly','Front face','Rear shell','Exploded assembly','Keypad profile','Labelled components']
const items = [
  {
    key:'hm170', slug:'hm170', family:instrument, category:injection, title:'Temptech HM170',
    focus:'Type K thermometer', spec:'47 components', views, angle:[-25,53],
    description:'A Type K connector sits at the head of this handheld thermometer. Six screws close the two shells around the display, circuit board and four keys.',
    inside:'Inside the HM170',
    detail:'The clear lens sits over the OLED module. Behind the circuit board, the battery carrier shares space with the shell fasteners. A separate rear door gives access to the cells without disturbing the display.',
    tags:['thermocouple','housing','PC+ABS','meter','keypad'],
  },
  {
    key:'rh194', slug:'rh194', family:instrument, category:injection, title:'Temptech RH194',
    focus:'Temperature & humidity meter', spec:'54 components', views, angle:[25,53],
    description:'The vented head exposes the humidity sensor to ambient air. A longer enclosure accommodates the sensor above the display while retaining the HM170 keypad and battery door.',
    inside:'The vented sensor housing',
    detail:'The sensor board sits directly behind the slots at the top of the housing. Eight screws draw the rear shell against the front inserts. The four keys and two AAA cells fit below the display.',
    tags:['hygrometer','sensor','housing','PC+ABS','keypad'],
  },
  {
    key:'moulds', slug:'injection-moulds', family:instrument, category:injection, title:'Injection moulds',
    focus:'Six single-cavity tools', spec:'Four shells · door · key',
    views:['Closed mould','Locating ring','Clamp side','Tool opening','Separated plates','Labelled tool'],
    description:'Four tools form the HM170 and RH194 shells. Two shared tools make the battery door and the blank for all four engraved keys.',
    inside:'How the plates separate',
    detail:'The HM170 front tool shows the cavity, core, guide system and ejector pack. The animation shows 80 mm of opening and 25 mm of ejector travel. The press interface and the complete stroke still need validation.',
    tags:['HM170','RH194','tooling','injection molding','die','core','cavity','ejection'],
  },
  {
    key:'p03', slug:'assembly-fixture', family:instrument, category:spm, title:'Assembly fixture',
    focus:'HM170 rear shell · J03-A', spec:'49 instances · Rev B', views:['Clamped housing','Unloaded fixture'],
    description:'The J03-A fixture holds an HM170 rear shell open side up for assembly. Three pads establish its height, while side stops and a head stop locate the housing.',
    inside:'Support beneath the screw bosses',
    detail:'The rotating clamps swing clear for loading. Four adjustable brass supports sit beneath the shell to limit movement under the driver. The deformation study compares the load cases for this layout.',
    tags:['J03-A','jig','clamps','injection moulding','fixture','workholding','assembly'],
  },
  {
    key:'p04', slug:'belt-conveyor', family:machines, category:spm,title:'Belt conveyor',
    focus:'End drive · 300 mm belt', spec:'1,500 mm active length', views:['Drive end','Frame'],
    description:'A compact end drive keeps the return path simple on this 1.5 m conveyor. The design study uses a 300 mm belt and a 15 kg payload.',
    inside:'From the drive to the deck',
    detail:'The drive drum sits between two side rails. Removing the belt reveals the deck, cross members and bearing carriers. The drive plate and coupling cover sit outside the frame for service access.',
    tags:['material handling','belt change','roller','automation'],
  },
  {
    key:'p05',slug:'self-centring-vise',family:machines,category:spm,title:'Self-centring vise',
    focus:'Opposed spindle · workholding',spec:'20–80 mm opening',views:['Jaw carriers','Reverse view'],
    description:'One spindle drives two replaceable jaws towards the centre. Its left- and right-hand threads move each jaw 4 mm per turn, changing the opening by 8 mm.',
    inside:'Two jaws, one centreline',
    detail:'The carriers run on parallel ways, each driven by its own nut. The model shows a 50 mm gap. The 20 and 80 mm positions define the limits of travel.',
    tags:['vice','fixture','jaws','machining','self centering'],
  },
  {
    key:'p07',slug:'helical-gearbox',family:machines,category:spm,title:'Helical gearbox',
    focus:'Two-stage speed reducer',spec:'12:1 reduction',views:['Open case','Gear train'],
    description:'Two helical gear pairs reduce the design speed from 1,440 to 120 rpm. The first stage provides 3:1 reduction and the second adds another 4:1.',
    inside:'A three-shaft arrangement',
    detail:'The input pinion turns the larger gear on the intermediate shaft. The second pinion shares that shaft and drives the output wheel. Removing the lid reveals both gear pairs and their bearing positions.',
    tags:['reducer','gears','transmission','power transmission'],
  },
  {
    key:'p10',slug:'water-pump',family:machines,category:spm,title:'Water pump',
    focus:'Centrifugal pump · six vanes',spec:'2,850 rpm design study',views:['Reverse angle','Open scroll'],
    description:'A centrifugal pump study compares two impellers in the same scroll. Each rotor has six backward-swept vanes and a 126 mm outside diameter.',
    inside:'The impeller and scroll',
    detail:'The inlet cover lifts away to expose the rotor, shaft and seal. The main assembly uses a 23° outlet angle. A second rotor uses a 33° outlet angle.',
    tags:['hydraulic','impeller','rotor','fluid'],
  },
  {
    key:'p11',slug:'gt-950-galley-trolley',family:systems,category:product,title:'GT-950 galley trolley',
    focus:'Aircraft galley · ground prototype',spec:'810 × 301 × 1,030 mm closed',
    views:['Closed trolley','Service position','Cabin aisle study','Tray access','Exploded modules','Parking linkage'],
    description:'Two doors give cabin crew access to 13 tray positions at each end. Four twin-wheel swivel casters carry the trolley, with a shared foot-operated parking mechanism beneath the chassis.',
    inside:'From tray rails to twin wheels',
    detail:'The side panels carry tray guides at 60 mm intervals. The exploded view separates the doors, panels and top from the tray stacks, then shows how the four wheel modules sit beneath the chassis.',
    tags:['aircraft','flightcart','aviation','catering','airline','GT950','P11','P11-C','Rev C','galley cart','brake','caster','trolley','BOM'],
    angle:[54,16],
  },
  {
    key:'p06',slug:'liquid-cold-plate',family:systems,category:product,title:'Liquid cold plate',
    focus:'200 W cooling study',spec:'188 × 116 mm envelope',views:['Serpentine plate','Parallel channels'],
    description:'Two water paths fit the same cold plate. A single winding channel carries the full flow, while the second layout splits the water across five branches.',
    inside:'Sealing the flow path',
    detail:'The cover compresses a perimeter seal against the channel plate. The ports, heater reference and fastener pattern show how the cooling assembly fits together. The study compares predicted temperature and pressure loss.',
    tags:['thermal','electronics','cooling','heat exchanger'],
  },
  {
    key:'p08',slug:'side-action-mould',family:systems,category:injection,title:'Side-action mould',
    focus:'Cam-driven slide core',spec:'88 × 62 × 22 mm cover',views:['Tool assembly','Slide release'],
    description:'A side core forms a rectangular connector window while keeping the plastic bridge below it intact. A cam draws the core clear before ejection.',
    inside:'Releasing the undercut',
    detail:'The slide moves across the main opening direction. An alternative cover carries the opening to the edge. Resin shrinkage, shutoff fit and draft need review before machining.',
    tags:['tooling','injection molding','slide','cavity','core','cover'],
  },
  {
    key:'p09',slug:'rear-signal-module',family:systems,category:product,title:'Rear signal module',
    focus:'Automotive lighting enclosure',spec:'Three-point mounting',views:['Light signature','Light guides'],
    description:'Two red bars and four amber blades share a bezel behind a 306 × 94 mm lens. The module fits a reference panel with a nominal 3 mm gap on each side.',
    inside:'Behind the lens',
    detail:'The exploded view separates the lens and light guides from the board, gasket and rear housing. The illuminated image illustrates the intended appearance. Optical output and environmental durability remain unverified.',
    tags:['signal lamp','LED','tail light','packaging','electronics'],
  },
]

export const families = [instrument,machines,systems,'Furniture',solarFamily]
export const collections = items.map(item=>{
  const {key,family,slug}=item
  const group=family===instrument?'temptech':'engineering'
  const animated=!media[key]
  const root='/showcase/'+(animated?'temptech':key)+'/'
  const prefix=root+(animated?key+'-':'')
  return {...item,id:group+'/'+slug,group,root,prefix,animated,loop:animated,
    software:'SolidWorks, Blender'+(['p03','p04','p05','p07','p09'].includes(key)?', ANSYS':''),
    cardImage:prefix+'card.webp',
    ...media[key],
  }
}).concat(furniture,solarRoofs)

export function collectionDetail(p) {
  if(p.group==='solar') return solarDetail(p)
  if(p.group==='furniture') return {...p,galleryViews:furnitureGallery(p.root)}
  const {key,root,prefix,animated}=p
  if(key==='p11'){
    const studio=p.views.map((label,i)=>({label,src:root+(i+1)+'.jpg'}))
    const cad=[
      [8,'Final assembly'],[1,'Service access'],[2,'Rolling configuration'],[3,'Parking configuration'],
      [4,'Swivel fork'],[5,'Brake linkage'],[9,'Open end inspection'],[10,'Assembly linework'],
    ].map(([n,label])=>({label,src:root+'cad-'+n+'.jpg'}))
    const variants=[['Closed','model'],['Service','service'],['Exploded','exploded']].map(([title,file])=>({
      title, modelUrl:root+file+'.glb',angle:p.angle,
    }))
    const pages=type=>galleySheets[type].map((label,i)=>({label,page:i+1,preview:root+type+'-'+(i+1)+'.webp'}))
    const drafting=['Carrier drawing','Assembly drawing'].map((label,i)=>({label,page:i+1,preview:root+'cad-'+(i+6)+'.jpg'}))
    return {...p,modelUrl:variants[0].modelUrl,variants,variantLabel:'Trolley configuration',
      galleryViews:{studio,cad},sheets:pages('sheet'),sop:pages('sop'),drafting,explodedIndex:4}
  }
  const tool=key==='moulds'
  const meter=key.toUpperCase()
  const stills=animated?p.views:['Assembly',...p.views,'Exploded assembly','Exploded reverse']
  const studio=stills.map((label,i)=>({label,src:prefix+(i===5?'diagram':i+1)+'.webp'}))
  const cad=tool?temptechViews.slice(2).map(([file,,label])=>({label,src:root+file+'.webp'})):
    ['Assembly','Detail','Technical view'].map((label,i)=>({label,src:prefix+'cad-'+(i+1)+'.jpg'}))
  if(animated&&!tool) cad.unshift({label:meter+' isometric',src:root+key+'.webp'})
  const pages=tool?[14,15,16,17,18,19]:animated?[...(key==='hm170'?[1,2]:[3,4]),5,6,7,8,9]:
    Array.from({length:p.sheets},(_,i)=>i+1)
  const sheets=pages.map((page,i)=>({
    preview:root+(tool?'mould-sheet-'+(i+1):'sheet-'+page)+'.webp',page,
  }))
  return {...p,angle:p.angle||[36,28],galleryViews:{studio,cad},sheets,
    film:p.film||(tool?8:30),explosion:p.explosion||8,
    modelUrl:root+(tool?'TB-HM170-Front-Cycle':animated?meter+'-Exploded':'model')+'.glb'}
}
