import studies from './studies.json'

function prototype(p) {
  const root = '/studies/' + p.code.toLowerCase()
  const thumbnail = root + '/hero.webp'
  return [
    p.id,
    {
      ...p,
      thumbnail,
      heroImage: thumbnail,
      gallery: [thumbnail, root + '/reverse.webp', root + '/exploded.webp'],
      models: [{ name: p.title, url: root + '/model.glb' }],
      drawingUrl: root + '/guide.pdf',
      documentationUrl: root + '/' + p.code.toLowerCase() + '-rev-a.zip',
      tags: [p.code, p.sector, 'DFM', 'DFA', ...p.materials, ...p.bom.flatMap((row) => row.slice(1, 3))],
      status: 'Prototype',
      year: 2026,
      featured: true,
      software: 'CadQuery, Blender',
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
  ...new Set(studies.map((p) => p.category)),
  'Robotics / Mechanical Design',
  'Mechanical Design / Injection Moulding',
  'Weldment / Structural Design',
  'Industrial Design / CFD',
]

export const SOFTWARE_TOOLS = ['CadQuery', 'SOLIDWORKS', 'CATIA', 'Blender', 'ANSYS', 'AutoCAD']

export const PROJECTS_DATA = {
  ...Object.fromEntries(studies.map(prototype)),
  'kikobot-c1-industrial-robot': {
    id: 'kikobot-c1-industrial-robot',
    title: 'KikoBot C1 — Industrial Robot',
    category: 'Robotics / Mechanical Design',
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

  'joystick-redesign-injection-mould': {
    id: 'joystick-redesign-injection-mould',
    title: 'Joystick Redesign — Reverse Engineering to Production Mould',
    category: 'Mechanical Design / Injection Moulding',
    software: 'SolidWorks, ANSYS',
    description:
      'Complete NPD cycle: reverse engineering an existing joystick, redesigning the mechanism, producing injection mould die drawings, and validating with 3-path tension and CFD analysis.',
    shortDescription: 'Joystick NPD — reverse engineering to mould-ready CAD',
    thumbnail: null,
    placeholderColor: '#1e2a4a',
    heroImage: null,
    gallery: [],
    models: [],
    videos: [],
    tags: ['SolidWorks', 'ANSYS', 'Injection Mould Die', 'Reverse Engineering'],
    featured: false,
    year: 2024,
    status: 'Completed',
    client: 'Consumer electronics (representative)',
    specifications: {
      complexity: 'High',
      parts: 'Mechanism + housing',
      analysis: 'Tension & CFD',
      manufacturing: 'Injection mould',
      materials: ['Engineering plastic'],
      dimensions: 'Handheld form factor',
    },
    technicalDetails: [
      'Reverse-engineered legacy joystick geometry',
      'Injection mould die drawing package',
      '3-path tension and CFD validation',
    ],
    timeline: { startDate: '2024-03-01', endDate: '2024-08-31', duration: '6 months' },
    skills: ['Reverse Engineering', 'Injection Moulding', 'NPD', 'ANSYS'],
  },

  'dev-buggy-structural-frame': {
    id: 'dev-buggy-structural-frame',
    title: 'Dev Buggy — Structural Frame',
    category: 'Weldment / Structural Design',
    software: 'SolidWorks, ANSYS',
    description:
      'Off-road buggy structural frame designed and validated with ANSYS impact testing, crash simulation, and structural optimisation.',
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

  'vertical-axis-wind-turbine': {
    id: 'vertical-axis-wind-turbine',
    title: 'Vertical Axis Wind Turbine',
    category: 'Industrial Design / CFD',
    software: 'SolidWorks, ANSYS',
    description:
      'VAWT designed and validated through dynamic stress analysis, CFD simulation, and motion study. Full parametric CAD with performance optimisation.',
    shortDescription: 'VAWT — CFD, dynamic stress & motion study',
    thumbnail: null,
    placeholderColor: '#1a3a4a',
    heroImage: null,
    gallery: [],
    models: [],
    videos: [],
    tags: ['SolidWorks', 'ANSYS CFD', 'Dynamic Stress', 'Motion Study'],
    featured: false,
    year: 2023,
    status: 'Completed',
    client: 'Renewable energy concept (representative)',
    specifications: {
      complexity: 'High',
      parts: 'Rotor & structure',
      analysis: 'CFD & dynamic stress',
      manufacturing: 'Prototype-ready',
      materials: ['Aluminum & composite'],
      dimensions: 'Vertical-axis rotor',
    },
    technicalDetails: [
      'Parametric VAWT CAD model',
      'ANSYS CFD performance simulation',
      'Dynamic stress analysis and motion study',
    ],
    timeline: { startDate: '2023-06-01', endDate: '2023-12-31', duration: '7 months' },
    skills: ['CFD', 'Motion Study', 'Renewable Energy', 'Structural Analysis'],
  },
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
