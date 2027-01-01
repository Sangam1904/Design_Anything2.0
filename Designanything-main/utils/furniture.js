// Overall model extents, rounded to the nearest mm (width × depth × height).
const pieces = [
  {
    key:'f01', slug:'industrial-workbench', title:'Industrial workbench',
    focus:'Tool wall and drawer banks', spec:'2,000 × 751 × 2,000 mm',
    description:'Two banks of drawers flank an open centre bay. A perforated tool wall and overhead cupboards keep the full width of the worktop clear.',
    inside:'Storage within reach',
    detail:'Small parts sit in bins above the bench. The lower shelf spans the space between the drawers, leaving room for a larger tool case.',
    tags:['pegboard','workshop','tool storage','bench'],
  },
  {
    key:'f02', slug:'tv-wall-unit', title:'TV wall unit',
    focus:'Media console and shelving', spec:'1,800 × 420 × 2,100 mm',
    description:'A slim frame surrounds a wood-grain TV panel. Open shelves above the screen and a low console below give the display its own space.',
    inside:'A clear centreline',
    detail:'The screen, soundbar and open media shelf share a centreline. Two side compartments keep smaller accessories out of sight.',
    tags:['television','media centre','living room','entertainment','shelving'],
  },
  {
    key:'f03', slug:'rolling-tool-cart', title:'Rolling tool cart',
    focus:'Mobile tool storage', spec:'495 × 455 × 943 mm',
    description:'A compact cart carries tools between workstations. Perforated side panels enclose the trays and drawers, with a handle across the top for steering.',
    inside:'Open trays, enclosed drawers',
    detail:'The upper trays keep frequently used tools visible. A shallow drawer sits above a deeper lower drawer, with the caster assemblies tucked beneath the base.',
    tags:['trolley','casters','workshop','drawers','toolbox'],
  },
  {
    key:'f04', slug:'workbench-accessory-cabinet', title:'Workbench accessory cabinet',
    focus:'Sliding-door storage', spec:'580 × 470 × 620 mm',
    description:'A compact wood-grain cabinet fits into the open bay beneath the workbench. Two translucent sliding panels keep the contents visible.',
    inside:'Access in a narrow aisle',
    detail:'The panels slide past each other in separate tracks. Recessed finger pulls leave the front clear, and the doors open without swinging into the workspace.',
    tags:['sliding doors','shelf','organiser','bins','workshop'],
  },
  {
    key:'f05', slug:'mobile-assembly-table', title:'Mobile assembly table',
    focus:'Perforated worktop on casters', spec:'1,500 × 750 × 900 mm',
    description:'A rectangular frame supports a worktop with a regular hole pattern. Four casters let the table move between assembly stations.',
    inside:'Two working levels',
    detail:'The perforated top provides a grid for positioning work. Two open bins sit on the shelf below, so parts stay close to hand without taking up space on the worktop.',
    tags:['workbench','fixture','mobile','casters','workshop','bins'],
  },
  {
    key:'f06', slug:'workbench-with-cabinet', title:'Workbench with cabinet',
    focus:'Integrated centre cabinet', spec:'2,000 × 751 × 2,000 mm',
    description:'This version of the industrial workbench adds a sliding-door cabinet between the drawer banks. The tool wall, overhead storage and work surface stay in place.',
    inside:'A modular centre bay',
    detail:'The accessory cabinet occupies the opening below the worktop. Its translucent panels give a view of the parts bins while the drawers on either side remain accessible.',
    tags:['workshop','pegboard','tool wall','sliding doors','storage','F01','F04'],
  },
]

export const furniture = pieces.map(piece => {
  const root = '/showcase/'+piece.key+'/'
  return {...piece, id:'furniture/'+piece.slug, group:'furniture', family:'Furniture', category:'Furniture',
    software:'SolidWorks', tags:[piece.key,...piece.tags], animated:false, angle:[27,16],
    root, prefix:root, cardImage:root+'card.webp', modelUrl:root+'model.glb', film:8}
})

export function furnitureGallery(root) {
  const shot = (file,ext,label) => ({label,src:root+file+ext,thumb:root+file+'-tn.webp'})
  return {
    studio:['Studio','Front','Left perspective'].map((label,i)=>shot(i+1,'.jpg',label)),
    cad:['Right perspective','Left perspective','Front'].map((label,i)=>shot('cad-'+(i+1),'.png',label)),
  }
}
