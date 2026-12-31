import enclosure from './ic360.json'
import gallery from './gallery.json'
import machines from './machines.json'
import studies from './studies.json'

function machineStudy(p) {
  const root = '/motion/' + p.machine + '/'
  const thumbnail = root + 'hero.webp'
  return [
    p.id,
    {
      ...p,
      thumbnail,
      heroImage: thumbnail,
      shortDescription: p.description,
      gallery: [
        'hero',
        'detail',
        'cad',
        ...(p.machine === 'lift' ? ['fea'] : []),
        ...(p.analysis || []).map((a) => a.key),
      ].map((v) => root + v + '.webp'),
      models: [{ name: p.title, url: root + 'cycle.glb' }],
      videos: [root + 'film.mp4', ...(p.machine === 'robot' ? ['/motion/sweep/film.mp4'] : [])],
      tags: [
        p.code,
        p.sector,
        ...(p.machine === 'ci5' ? ['C5'] : []),
        ...(p.analysis ? ['CFD', 'heat transfer', 'airflow'] : []),
        'DFM',
        'DFA',
        'mechanism',
        'motion',
        p.brief,
        p.calc,
      ],
      software:
        p.machine === 'lift'
          ? 'SolidWorks, Blender, ANSYS'
          : p.analysis
            ? 'SolidWorks, Blender, Python CFD'
            : 'SolidWorks, Blender',
      status: 'Motion study',
      featured: true,
      technicalDetails: [p.calc, p.dfm, p.dfa],
    },
  ]
}

function prototype(p) {
  const root = '/studies/' + p.code.toLowerCase()
  const thumbnail = '/showcase/' + p.code.toLowerCase() + '/hero.webp'
  return [
    p.id,
    {
      ...p,
      thumbnail,
      heroImage: thumbnail,
      gallery: ['hero','reverse','apart','macro'].map(view => thumbnail.replace('hero.webp',view+'.webp')),
      models: [{ name: p.title, url: root + '/model.glb' }],
      drawingUrl: '/showcase/' + p.code.toLowerCase() + '/' + p.code.toLowerCase() + '-drawings.pdf',
      documentationUrl: root + '/' + p.code.toLowerCase() + '-rev-a.zip',
      tags: [p.code, p.sector, 'DFM', 'DFA', ...p.materials, ...p.bom.flatMap((row) => row.slice(1, 3))],
      status: 'Prototype',
      year: 2026,
      featured: true,
      software: 'CadQuery, SolidWorks, Blender',
      shortDescription: p.description,
      technicalDetails: [p.dfm, p.dfa, p.calc],
      specifications: {
        dimensions: p.envelope,
        parts: p.pieces,
        materials: p.materials,
        manufacturing: p.process,
      },
    },
  ]
}

/**
 * Portfolio Project Data Management System
 *
 * This file contains all project data in an organized, scalable structure.
 * Each project follows a consistent schema with media files, metadata, and technical details.
 *
 * @module utils/projectData
 */

export const PROJECT_CATEGORIES = [
  ...new Set([...machines, ...studies].map((p) => p.category)),
  'Robotics',
  'Injection Moulding',
  'Solar Structure Design',
  'Weldment / Structural Design',
]

export const SOFTWARE_TOOLS = ['CadQuery', 'SOLIDWORKS', 'CATIA', 'Blender', 'ANSYS', 'AutoCAD']

const previousProjects = {
  ...Object.fromEntries(machines.map(machineStudy)),
  ...Object.fromEntries(studies.map(prototype)),
  'kikobot-c1-industrial-robot': {
    id: 'kikobot-c1-industrial-robot',
    title: 'KikoBot C1 — Industrial Robot',
    category: 'Robotics',
    software: 'SolidWorks, ANSYS',
    description:
      'Full mechanical design and CFD simulation of the KikoBot C1 industrial robot. Complete parametric CAD, assembly structure, and aerodynamic validation.',
    shortDescription: 'Industrial robot — parametric CAD & CFD validation',
    thumbnail: null,
    placeholderColor: '#1a4a5a',
    heroImage: null,
    gallery: [],
    models: [],
    videos: [],
    tags: ['SolidWorks', 'ANSYS CFD', 'Assembly', 'DFM'],
    featured: false,
    year: 2024,
    status: 'Completed',
    client: 'Robotics OEM (representative)',
    specifications: {
      complexity: 'High',
      parts: 'Full assembly',
      analysis: 'CFD',
      manufacturing: 'Production-minded',
      materials: [],
      dimensions: 'N/A',
    },
    technicalDetails: [
      'Parametric SOLIDWORKS assembly',
      'ANSYS CFD aerodynamic validation',
      'DFM-ready structure documentation',
    ],
    timeline: { startDate: '2024-01-01', endDate: '2024-06-30', duration: '6 months' },
    skills: ['Robotics', 'CFD', 'Assembly Design', 'DFM'],
  },

  'temptech-hm170-rh194': {
    id: 'temptech-hm170-rh194', showcaseKey: 'temptech',
    title: 'Temptech HM170 & RH194', category: 'Injection Moulding', family: 'Injection Moulding',
    software: 'SolidWorks, Blender', status: 'Rev E · Tooling review',
    description: 'Two handheld meters share a keypad and battery door. The HM170 uses a Type K input, while the RH194 has a vented head for its temperature and humidity sensor.',
    focus: 'Enclosures and six single-cavity moulds',
    note: 'Select either meter to separate the shell halves, display, keys and batteries. The HM170 has 47 parts and the RH194 has 54. Electronic components show the space needed for assembly.',
    shots: ['hero','detail','TB-Closed','TB-Exploded','TB-Press-interface'],
    views: ['HM170 and RH194', 'Engraved housings and controls', 'Closed mould', 'Mould plate stack', 'Illustrative press interface'],
    heroImage: '/showcase/temptech/hero.webp', thumbnail: '/showcase/temptech/hero.webp',
    coverImage: '/showcase/temptech/detail.webp',
    tags: ['Temptech','Mechanical design','Injection moulding','Type K','Thermometer','Hygrometer','PC+ABS','Keypad','Tooling','Mould','DFM','Assembly','Enclosure','3D'],
    animated: true, loop: true, angle: [45,33],
    variants: ['HM170','RH194'].map(title=>({
      title, modelUrl: '/showcase/temptech/'+title+'-Exploded.glb',
      angle:[45,33],animated:true,loop:true,
    })),
    sheetNote: 'Nine A3 sheets cover four shell halves, the shared battery door and four engraved keys. These SOLIDWORKS drawings use the supplied Rev E STEP solids. Dimensions are for design review.',
  },
  'joystick-redesign-injection-mould': {
    id: 'joystick-redesign-injection-mould', showcaseKey: 'stick',
    title: 'Joystick redesign', category: 'Injection Moulding', family: 'Injection Moulding',
    software: 'SolidWorks, Blender', status: 'Tooling review',
    description: 'A compact joystick with two nested gimbals. Explore the mechanism, then see how the housing and inner gimbal sit in their mould blocks.',
    focus: 'Reverse engineering and mould tooling',
    note: 'The 3D view isolates 16 mechanism bodies from the combined SOLIDWORKS export. The tooling views show the other geometry separately. Colours help distinguish parts.',
    shots: ['hero','apart','body','tool','gimbal'],
    views: ['Joystick mechanism','Separated pivots and links','Housing and mounting bosses','Housing mould blocks','Inner gimbal tooling'],
    modelUrl: '/showcase/stick/joystick.glb', angle: [32,29],
    heroImage: '/showcase/stick/hero.webp', thumbnail: '/showcase/stick/hero.webp',
    tags: ['Gimbal','Tooling','Injection mould','Reverse engineering','Lever','Bearing','DFM'],
    stepUrl: '/showcase/stick/joystick-tooling-step.zip',
    sheetNote: 'These component views come from the original SOLIDWORKS parts. The STEP includes both mechanism and tooling. Confirm the active configuration before using it for a fit check.',
  },
  'solar-tree': {
    id: 'solar-tree', showcaseKey: 'solar',
    title: 'Solar tree', category: 'Solar Structure Design', family: 'Solar Structure Design',
    software: 'SolidWorks, Blender', status: 'Layout study',
    description: 'Twenty leaf panels sit at different heights on a branching support. Compare the canopy in plan with the frame beneath it.',
    focus: 'Canopy layout and panel supports',
    note: 'The 3D model shows one continuous support and 20 individual leaves. The drawings include a separate prototype cut list. Structural loads, anchorage and electrical output remain outside this review.',
    shots: ['hero','plan','reverse','apart','macro'],
    views: ['Canopy and support','Leaf spacing in plan','Reverse elevation','Leaves lifted off the frame','Branch detail'],
    modelUrl: '/showcase/solar/solar.glb', angle: [-57,27],
    heroImage: '/showcase/solar/hero.webp', thumbnail: '/showcase/solar/hero.webp',
    tags: ['Photovoltaic','Support','Structure','Panels','Layout','Weldment'],
    stepUrl: '/showcase/solar/solar-tree-step.zip',
    sheetNote: 'SOLIDWORKS views show the canopy assembly and an individual leaf. The separate prototype cut list in the download describes an earlier design stage. These documents do not establish a full-scale installation specification.',
  },

  'dev-buggy-structural-frame': {
    id: 'dev-buggy-structural-frame',
    modelUrl: '/showcase/buggy/concept.glb', angle: [-33,18],
    title: 'Dev Buggy — Structural Frame',
    category: 'Weldment / Structural Design',
    software: 'SolidWorks, ANSYS',
    description:
      'Concept reconstruction of an off-road buggy frame. The original weldment and ANSYS results are unavailable. The views illustrate the frame layout only.',
    shortDescription: 'Off-road buggy frame — impact & crash simulation',
    thumbnail: null,
    placeholderColor: '#2a3a2a',
    heroImage: null,
    gallery: [],
    models: [],
    videos: [],
    tags: ['SolidWorks Weldment', 'ANSYS Impact Testing', 'Crash Analysis'],
    featured: false,
    year: 2024,
    status: 'Completed',
    client: 'Automotive project (representative)',
    specifications: {
      complexity: 'High',
      parts: 'Weldment frame',
      analysis: 'Impact & crash',
      manufacturing: 'Fabrication-ready',
      materials: ['Structural steel'],
      dimensions: 'Buggy chassis',
    },
    technicalDetails: [
      'SOLIDWORKS weldment frame design',
      'ANSYS impact and crash simulation',
      'Structural optimisation recommendations',
    ],
    timeline: { startDate: '2024-05-01', endDate: '2024-09-30', duration: '5 months' },
    skills: ['Weldments', 'Crash Analysis', 'Structural Simulation', 'ANSYS'],
  },
}

const modelProjects = gallery.map((p) => {
  const existing = previousProjects[p.id]
  const heroImage = '/gallery/' + p.asset + '/studio.webp'
  return [p.id, {
    ...existing, ...p,
    category: p.family === 'KikoBot Robotics' ? 'Robotics' : 'Product Design',
    software: existing ? existing.software + ', Blender' : 'Blender',
    tags: [...(existing?.tags || []), p.family, p.focus, '3D', ...(p.animated ? ['Animation'] : [])],
    heroImage, thumbnail: heroImage,
    models: ['/gallery/' + p.asset + '/model.glb'],
  }]
})

export const PROJECTS_DATA = {
  ...Object.fromEntries(modelProjects),
  [enclosure.id]: enclosure,
  ...Object.fromEntries(Object.entries(previousProjects).filter(([id]) => !gallery.some(p => p.id === id))),
}

export const getProjectById = (id) => {
  return PROJECTS_DATA[id] || null
}

export const getFeaturedProjects = () => {
  return Object.values(PROJECTS_DATA)
    .filter((project) => project.featured)
    .slice(0, 6)
}

export const getProjectsByCategory = (category) => {
  return Object.values(PROJECTS_DATA).filter((project) => project.category === category)
}

export const getProjectsBySoftware = (software) => {
  return Object.values(PROJECTS_DATA).filter((project) => project.software === software)
}

export const getAllProjects = () => {
  return Object.values(PROJECTS_DATA)
}

export const searchProjects = (query) => {
  const searchTerm = query.toLowerCase()
  return Object.values(PROJECTS_DATA).filter(
    (project) =>
      project.title.toLowerCase().includes(searchTerm) ||
      project.description.toLowerCase().includes(searchTerm) ||
      project.tags.some((tag) => tag.toLowerCase().includes(searchTerm)) ||
      project.category.toLowerCase().includes(searchTerm),
  )
}

export const getAllCategories = () => {
  const categories = [...new Set(Object.values(PROJECTS_DATA).map((project) => project.category))]
  return ['all', ...categories]
}

export const getAllSoftware = () => {
  const software = [...new Set(Object.values(PROJECTS_DATA).map((project) => project.software))]
  return ['all', ...software]
}

export const getProjectStats = () => {
  const projects = Object.values(PROJECTS_DATA)
  return {
    total: projects.length,
    featured: projects.filter((p) => p.featured).length,
    completed: projects.filter((p) => p.status === 'Completed').length,
    inDevelopment: projects.filter((p) => p.status === 'In Development').length,
    categories: getAllCategories().length,
    software: getAllSoftware().length,
  }
}
