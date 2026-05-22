/**
 * Portfolio Project Data Management System
 * 
 * This file contains all project data in an organized, scalable structure.
 * Each project follows a consistent schema with media files, metadata, and technical details.
 * 
 * Project Structure:
 * - Each project has a unique ID (kebab-case)
 * - Media files are organized in /public/projects/{project-id}/
 * - 3D models can be in /public/models/ or project-specific folders
 * - All projects are stored in the PROJECTS_DATA object
 * 
 * @module utils/projectData
 */

/**
 * Available project categories for filtering
 * @constant {string[]}
 */
export const PROJECT_CATEGORIES = [
  'Mechanical Design',
  'Product Design',
  'Automotive Design',
  'Consumer Product Design',
]

/**
 * Software tools used across projects
 * @constant {string[]}
 */
export const SOFTWARE_TOOLS = [
  'SOLIDWORKS',
  'CATIA',
  'Blender',
  'ANSYS',
  'AutoCAD',
]

/**
 * Main project data object
 * 
 * Structure for each project:
 * - id: Unique identifier (kebab-case)
 * - title: Display title
 * - category: One of PROJECT_CATEGORIES
 * - software: Software used (comma-separated if multiple)
 * - description: Full project description
 * - shortDescription: Brief description for cards
 * - thumbnail: Path to thumbnail image
 * - heroImage: Path to hero/featured image
 * - gallery: Array of gallery image paths
 * - models: Array of 3D model objects {name, url, type}
 * - videos: Array of video objects {name, url, type}
 * - drawingUrl: Optional URL to a single PDF (manufacturing drawings), or drawings: [{url, name}]
 * - documentationUrl: Optional PDF (reports, BOMs, design notes), or documentation: [{url, name}]
 * - tags: Array of tag strings
 * - featured: Boolean for featured projects
 * - year: Project year
 * - status: Project status (e.g., 'Completed', 'In Development')
 * - client: Client or engagement name
 * - deliverables: Array of key deliverables shown in project modal
 * - specifications: Object with technical specs
 * - technicalDetails: Array of technical detail strings
 * - timeline: Object with startDate, endDate, duration
 * - skills: Array of skills demonstrated
 * 
 * @constant {Object}
 */
export const PROJECTS_DATA = {
  // Arc Reactor Project
  'arc-reactor': {
    id: 'arc-reactor',
    title: 'Arc Reactor Design',
    category: 'Mechanical Design',
    software: 'Solidworks',
    description: 'Advanced arc reactor design with detailed mechanical components and energy distribution systems.',
    shortDescription: 'Advanced energy reactor with precision engineering',
    
    // Media files - organized by type
    thumbnail: '/projects/arc-reactor/thumbnails/arc-reactor-thumbnail.png',
    heroImage: '/projects/arc-reactor/images/arc-reactor-hero.png',
    gallery: [
      '/projects/arc-reactor/images/arc-reactor-1.png',
      '/projects/arc-reactor/images/arc-reactor-2.png',
      '/projects/arc-reactor/images/arc-reactor-3.png',
      '/projects/arc-reactor/images/arc-reactor-4.png'
    ],
    models: [
      {
        name: 'Arc Reactor Model',
        url: '/models/arc-reactor-im.glb',
        type: 'glb'
      }
    ],
    videos: [
      {
        name: 'Assembly Animation',
        url: '/projects/arc-reactor/videos/arc-reactor-assembly.mp4',
        type: 'mp4'
      },
      {
        name: 'Exploded View',
        url: '/projects/arc-reactor/videos/arc-reactor-exploded.mp4',
        type: 'mp4'
      }
    ],
    // Manufacturing drawings PDF (place your PDF in public/projects/arc-reactor/drawings/)
    drawingUrl: '/projects/arc-reactor/drawings/arc-reactor-drawings.pdf',

    // Project metadata
    tags: ['Energy Systems', 'Precision Engineering', 'Assembly Design', 'Mechanical'],
    featured: true,
    year: 2024,
    status: 'Completed',
    client: 'Concept / Portfolio Project',
    deliverables: [
      'Full assembly model with 200+ precision components',
      'Structural and thermal analysis package',
      'Manufacturing drawings and exploded documentation',
      'Modular design documentation for maintenance access',
    ],
    
    // Technical specifications
    specifications: {
      complexity: 'High',
      parts: '200+ components',
      analysis: 'Structural & Thermal',
      manufacturing: 'Production Ready',
      materials: ['Titanium Alloy', 'Stainless Steel', 'Ceramic Insulators'],
      dimensions: '300mm x 300mm x 150mm'
    },
    
    // Detailed information
    technicalDetails: [
      'Complete assembly modeling with 200+ precision components',
      'Advanced structural analysis for high-stress applications',
      'Thermal analysis for optimal heat distribution',
      'Manufacturing-ready design with detailed technical drawings',
      'Modular design for easy maintenance and upgrades'
    ],
    
    // Project timeline
    timeline: {
      startDate: '2024-01-15',
      endDate: '2024-06-30',
      duration: '5.5 months'
    },
    
    // Skills demonstrated
    skills: ['3D Modeling', 'Assembly Design', 'FEA Analysis', 'Technical Drawing', 'Manufacturing Design']
  },

// Headphone Stand Project
'headphone-stand': {
  id: 'headphone-stand',
  title: 'Ergonomic Headphone Stand',
  category: 'Product Design',
  software: 'SolidWorks, Ansys',
  description: 'A sleek and ergonomic headphone stand designed using SolidWorks with structural optimization performed in Ansys to ensure durability, stability, and material efficiency.',
  shortDescription: 'Ergonomic headphone stand with design optimization in Ansys',
  
  thumbnail: '/projects/headphone-stand/thumbnails/headphone-stand-thumbnail.jpg',
  heroImage: '/projects/headphone-stand/images/headphone-stand-hero.jpg',
  gallery: [
    '/projects/headphone-stand/images/headphone-stand-1.jpg',
    '/projects/headphone-stand/images/headphone-stand-2.jpg',
    '/projects/headphone-stand/images/headphone-stand-3.jpg',
    '/projects/headphone-stand/images/headphone-stand-4.jpg'
    

  ],
  models: [],
  videos: [
    {
      name: 'Design & Optimization Process',
      url: '/projects/headphone-stand/videos/headphone-stand-process.mp4',
      type: 'mp4'
    }
  ],
  
  tags: ['Product Design', 'Ergonomics', 'Structural Optimization', 'Consumer Electronics'],
  featured: true,
  year: 2025,
  status: 'Completed',
  client: 'In-house Concept',
  deliverables: [
    'SolidWorks CAD model with ergonomic form study',
    'ANSYS structural optimization and load validation',
    'Prototype-ready geometry for desktop manufacturing',
    'Visual design package for client presentation',
  ],
  
  specifications: {
    complexity: 'Medium',
    parts: 'Single main body with base support',
    analysis: 'Structural & Load Optimization',
    manufacturing: 'Prototype Ready',
    materials: ['ABS Plastic', 'Aluminum Alloy'],
    dimensions: '220mm x 120mm x 280mm'
  },
  
  technicalDetails: [
    'Designed for stable support of over-ear and on-ear headphones',
    'Structural optimization in Ansys for material reduction while maintaining strength',
    'Curved ergonomic profile for cable management',
    'Lightweight yet durable design for desktop use',
    'Minimalist form factor enhancing workspace aesthetics'
  ],
  
  timeline: {
    startDate: '2025-07-01',
    endDate: '2025-07-25',
    duration: '3.5 weeks'
  },
  
  skills: ['CAD Modeling', 'Structural Optimization', 'Product Ergonomics', 'Finite Element Analysis (FEA)', 'Design for Manufacturing']
},


  // Belt support assembly project
  'belt-support-assembly': {
    id: 'belt-support-assembly',
    title: 'Belt Support Assembly',
    category: 'Product Design',
    software: 'SolidWorks',
    description: 'Compact belt support assembly modeled in SolidWorks. Simple, robust design intended for easy fabrication and maintenance with fewer than 10 components.',
    shortDescription: 'Simple SolidWorks belt support (≤10 parts)',
    
    thumbnail: '/projects/belt-support-assembly/thumbnails/belt-support.png',
    heroImage: '/projects/belt-support-assembly/images/belt-support12.png',
    gallery: [
      '/projects/belt-support-assembly/images/belt1.png',
      '/projects/belt-support-assembly/images/belt2.jpg',
      '/projects/belt-support-assembly/images/belt3.png',
      '/projects/belt-support-assembly/images/belt4.png',
      '/projects/belt-support-assembly/images/belt5.png'

    ],
    models: [
      {
        name: 'Belt Support Assembly Model',
        url: '/projects/belt-support-assembly/models/belt-support.glb',
        type: 'glb'
      },
    ],
    videos: [
      {
        name: 'Design Overview',
        url: '/projects/belt-support-assembly/videos/belt-support-assembly-overview.mp4',
        type: 'mp4'
      }
    ],
    
    tags: ['Belt Support', 'SolidWorks', 'Assembly Design', 'Sheet Metal', 'Fixtures', 'Manufacturing Design'],
    featured: true,
    year: 2024,
    status: 'Completed',
    client: 'Industrial OEM (representative)',
    deliverables: [
      'Fully constrained SolidWorks assembly (≤10 components)',
      'Fabrication-ready drawings with BOM and exploded views',
      'Sheet-metal friendly geometry and standard fastener stack',
      'Static load review for bracket and roller mounting',
    ],

    specifications: {
      complexity: 'Low',
      parts: '≤10 components',
      analysis: 'Static load & deflection',
      manufacturing: 'Fabrication-ready',
      materials: ['Mild Steel', 'Aluminum', 'Standard Fasteners'],
      dimensions: 'Customizable to belt width'
    },

    technicalDetails: [
      'Parametric SolidWorks design driven by belt width and load requirements',
      'Simple bracket, roller, and base layout with standard M6/M8 fasteners',
      'Sheet-metal friendly thicknesses and bend radii for easy fabrication',
      'Basic static stress check for mounting bracket and roller shaft',
      'Clearances and tolerances set for smooth belt tracking and assembly',
      'Exploded view and BOM generated for quick manufacturing handoff'
    ],
    
    timeline: {
      startDate: '2024-03-01',
      endDate: '2024-08-31',
      duration: '6 months'
    },
    
    skills: ['Product Design', 'Fuel Cell Technology', 'Carbon Fiber Design', 'Ergonomics', 'Thermal Management']
  }, 
  
  // Car Surfacing Project
  'drone-design': {
    id: 'drone-design',
    title: 'Drone Design',
    category: 'Automotive Design',
    software: 'SolidWorks',
    description: 'Premium drone design with advanced aerodynamics and aesthetic optimization.',
    shortDescription: 'Luxury car body with advanced aerodynamics',
    
    thumbnail: '/projects/drone-design/thumbnails/drone-design-thumbnail.png',
    heroImage: '/projects/drone-design/images/drone-design-hero.png',
    gallery: [
      '/projects/drone-design/images/drone-design-1.png',
      '/projects/drone-design/images/drone-design-2.png',
      '/projects/drone-design/images/drone-design-3.png'
    ],
    models: [
      {
        name: 'Drone Model',
        url: '/models/drone.glb',
        type: 'glb'
      }
    ],
    videos: [
      {
        name: 'Design Process',
        url: '/projects/drone-design/videos/drone-design-process.mp4',
        type: 'mp4'
      }
    ],
    
    tags: ['Drone', 'Aerodynamics', 'Design'],
    featured: false,
    year: 2024,
    status: 'Completed',
    client: 'Drone Company',
    
    specifications: {
      complexity: 'Very High',
      parts: '25+ surface panels',
      analysis: 'Aerodynamic & Static',
      manufacturing: 'Production Ready',
      materials: ['Aluminum Body', 'Carbon Fiber Accents'],
      dimensions: '4800mm x 1900mm x 1400mm'
    },
    
    technicalDetails: [
      'Advanced surface modeling for luxury aesthetics',
      'Computational fluid dynamics for aerodynamics',
      'Manufacturing feasibility analysis',
      'Class-A surface quality standards',
      'Integration with existing vehicle platform'
    ],
    
    timeline: {
      startDate: '2023-06-01',
      endDate: '2023-12-15',
      duration: '6.5 months'
    },
    
    skills: ['Surface Modeling', 'Automotive Design', 'Aerodynamics', 'Static Analysis', 'CFD Analysis']
  },

  // Car Surfacing Project
  'car-surfacing': {
    id: 'car-surfacing',
    title: 'Luxury Car Body Design',
    category: 'Automotive Design',
    software: 'CATIA',
    description: 'Premium automotive body surfacing design with advanced aerodynamics and aesthetic optimization.',
    shortDescription: 'Luxury car body with advanced aerodynamics',
    
    thumbnail: '/projects/car-surfacing/thumbnails/car-surfacing-thumbnail.jpg',
    heroImage: '/projects/car-surfacing/images/car-surfacing-hero.jpg',
    gallery: [
      '/projects/car-surfacing/images/car-surfacing-1.jpg',
      '/projects/car-surfacing/images/car-surfacing-2.jpg',
      '/projects/car-surfacing/images/car-surfacing-3.jpg'
    ],
    models: [
      {
        name: 'Car Surfacing Model',
        url: '/models/car-surfacing.glb',
        type: 'glb'
      }
    ],
    videos: [
      {
        name: 'Design Process',
        url: '/projects/car-surfacing/videos/car-surfacing-process.mp4',
        type: 'mp4'
      }
    ],
    
    tags: ['Automotive', 'Surface Design', 'Aerodynamics', 'Luxury Design'],
    featured: false,
    year: 2023,
    status: 'Completed',
    specifications: {
      complexity: 'Very High',
      parts: '25+ surface panels',
      analysis: 'Aerodynamic & Aesthetic',
      manufacturing: 'Production Ready',
      materials: ['Aluminum Body', 'Carbon Fiber Accents'],
      dimensions: '4800mm x 1900mm x 1400mm'
    },
    technicalDetails: [
      'Advanced surface modeling for luxury aesthetics',
      'Computational fluid dynamics for aerodynamics',
      'Manufacturing feasibility analysis',
      'Class-A surface quality standards',
      'Integration with existing vehicle platform'
    ],
    timeline: {
      startDate: '2023-06-01',
      endDate: '2023-12-15',
      duration: '1 week'
    },
    skills: ['Surface Modeling', 'Automotive Design', 'Aerodynamics', 'Class-A Surfaces', 'CFD Analysis']
  },
  // Mini Evaporative Cooler Project
   'mini-evap-cooler': {
    id: 'mini-evap-cooler',
    title: 'Mini Evaporative Cooler',
    category: 'Consumer Product Design',
    software: 'SolidWorks, Blender',
    description: 'Compact evaporative cooler designed for efficient personal cooling with ergonomic controls and modular housing.',
    shortDescription: 'Portable cooling device with modern design and efficient airflow.',
    
    // Media files - organized by type
    thumbnail: '/projects/mini-evap-cooler/thumbnails/cooler-thumbnail.png',
    heroImage: '/projects/mini-evap-cooler/images/cooler-hero.png',
    gallery: [
      '/projects/mini-evap-cooler/images/Cooler-1.png',
      '/projects/mini-evap-cooler/images/Cooler-2.png',
      '/projects/mini-evap-cooler/images/Cooler-3.png',
      '/projects/mini-evap-cooler/images/Cooler-4.png',
      '/projects/mini-evap-cooler/images/Cooler-5.png',
      '/projects/mini-evap-cooler/images/Cooler-6.png',
      ],
      models: [
      {
        name: 'Mini Cooler Model',
        url: '/projects/mini-evap-cooler/models/mini-evap-cooler.glb',
        type: 'glb'
      }
    ],
    videos: [
      {
        name: 'Product Visualization',
        url: '/projects/mini-evap-cooler/videos/mini-cooler-showcase.mp4',
        type: 'mp4'
      }
    ],
    
    // Project metadata
    tags: ['Consumer Electronics', 'Cooling System', 'Product Design', 'Portable Device'],
    featured: false,
    year: 2025,
    status: 'Concept Completed',
    client: 'Internal Project',
    
    // Technical specifications
    specifications: {
      complexity: 'Medium',
      parts: '15+ components',
      analysis: 'Airflow Optimization',
      manufacturing: 'Prototype Ready',
      materials: ['ABS Plastic', 'Aluminum Fan Blades (Concept)'],
      dimensions: '280mm x 120mm x 150mm'
    },
    
    // Detailed information
    technicalDetails: [
      'Compact housing with integrated water storage base',
      'Axial fan designed for balanced airflow and efficiency',
      'Front louvered grill for optimized air distribution',
      'Ergonomic angled control panel with rotary knobs',
      'Designed for portability and desktop/bedside use'
    ],
    
    // Project timeline
    timeline: {
      startDate: '2025-08-01',
      endDate: '2025-08-04',
      duration: '3 days'
    },
    
    // Skills demonstrated
    skills: ['3D CAD Modeling', 'Product Visualization', 'Design for Assembly', 'Rendering', 'Concept Development']
  },

  // Electric Concept Moped Project
  'ev-concept-moped': {
    id: 'ev-concept-moped',
    title: 'EV Concept Moped',
    category: 'Product Design',
    software: 'SolidWorks + SolidWorks Visualize',
    description: 'Concept EV moped designed with a balanced mix of welded frame structure, sheet-metal body panels, and detailed component assemblies. The project focuses on ergonomic riding posture, compact power-train placement, and urban commute usability.',
    shortDescription: 'Concept electric moped with welded chassis + sheet metal body',
    
    thumbnail: '/projects/ev-concept-moped/thumbnails/moped-thumb.png',
    heroImage: '/projects/ev-concept-moped/images/moped-hero.png',
    gallery: [
      '/projects/ev-concept-moped/images/moped1.png',
      '/projects/ev-concept-moped/images/moped2.png',
      '/projects/ev-concept-moped/images/moped3.png',
      '/projects/ev-concept-moped/images/moped4.png',
      '/projects/ev-concept-moped/images/moped5.png'
    ],
    models: [
      {
        name: 'EV Concept Moped Assembly',
        url: '/projects/ev-concept-moped/models/ev-moped.glb',
        type: 'glb'
      }
    ],
    videos: [
      {
        name: 'Design Showcase',
        url: '/projects/ev-concept-moped/videos/moped-showcase.mp4',
        type: 'mp4'
      }
    ],
    
    tags: ['Electric Vehicle', 'Urban Mobility', 'SolidWorks', 'Weldment', 'Sheet Metal', 'Product Design', 'Assembly', 'Visualization'],
    featured: false,
    year: 2025,
    status: 'Concept Prototype',
    client: 'Internal Concept Study',
    
    specifications: {
      complexity: 'Moderate',
      parts: '50+ components',
      analysis: 'Preliminary structural load considerations for chassis',
      manufacturing: 'Prototype fabrication feasibility considered',
      materials: ['Mild Steel Weldment Frame', 'Sheet Metal Body Panels', 'Standard Fasteners', 'Rubber Tyres & Bushings'],
      dimensions: 'Optimized for city commute ergonomics'
    },
    
    technicalDetails: [
      'Parametric chassis designed using SolidWorks Weldment tools for easy frame modification',
      'Sheet metal body panels designed with correct bend radii and thickness for manufacturing feasibility',
      'Solid model components include steering head, fork assembly, seat base, rear swing arm, wheels, and handlebar mount',
      'Assembly consists of subassemblies grouped to simplify model management and motion testing',
      'Rendered in SolidWorks Visualize with custom environment HDRI lighting for realistic product presentation',
      'Designed to explore urban EV form-factor with focus on lightweight structure and material optimization'
    ],
    
    timeline: {
      startDate: '2025-01-10',
      endDate: '2025-02-04',
      duration: '3–4 Weeks'
    },
    
    skills: [
      '3D CAD Modeling',
      'Weldment Design',
      'Sheet Metal Design',
      'Assembly Modeling (50+ parts)',
      'Product Visualization',
      'Concept Development'
    ]
  },

  // Template: Blender product visualization
  'product-viz-blender': {
    id: 'product-viz-blender',
    title: 'Product Visualization',
    category: 'Product Design',
    software: 'Blender',
    description: 'Photorealistic product rendering and animation created in Blender for marketing and presentation.',
    shortDescription: 'Blender rendering and animation for product launch.',
    thumbnail: '/projects/headphone-stand/thumbnails/headphone-stand-thumbnail.jpg',
    heroImage: '/projects/headphone-stand/images/headphone-stand-hero.jpg',
    gallery: ['/projects/headphone-stand/images/headphone-stand-1.jpg'],
    models: [],
    videos: [],
    tags: ['Blender', 'Rendering', 'Animation', 'Product Design'],
    featured: false,
    year: 2024,
    status: 'Completed',
    specifications: { complexity: 'Medium', parts: 'N/A', analysis: 'N/A', manufacturing: 'N/A', materials: [], dimensions: 'N/A' },
    technicalDetails: ['Cycles rendering', 'Product animation', 'HDRI lighting'],
    timeline: { startDate: '2024-01-01', endDate: '2024-02-01', duration: '1 month' },
    skills: ['Blender', 'Rendering', 'Animation']
  },

  // Template: ANSYS simulation
  'structural-analysis-ansys': {
    id: 'structural-analysis-ansys',
    title: 'Structural FEA Analysis',
    category: 'Mechanical Design',
    software: 'ANSYS',
    description: 'Finite element analysis for structural integrity and optimization of mechanical components.',
    shortDescription: 'ANSYS structural and thermal simulation.',
    thumbnail: '/projects/belt-support-assembly/thumbnails/belt-support.png',
    heroImage: '/projects/belt-support-assembly/images/belt1.png',
    gallery: ['/projects/belt-support-assembly/images/belt2.jpg'],
    models: [],
    videos: [],
    tags: ['ANSYS', 'FEA', 'Structural Analysis', 'Mechanical Design'],
    featured: false,
    year: 2024,
    status: 'Completed',
    specifications: { complexity: 'High', parts: 'Multi-body', analysis: 'Structural FEA', manufacturing: 'N/A', materials: [], dimensions: 'N/A' },
    technicalDetails: ['Static structural analysis', 'Mesh refinement', 'Stress and deformation results'],
    timeline: { startDate: '2024-05-01', endDate: '2024-06-01', duration: '1 month' },
    skills: ['ANSYS', 'FEA', 'Structural Analysis']
  },

  // Industrial case study: sheet-metal style enclosure (assets reuse belt support until dedicated shoot)
  'industrial-sheet-metal-enclosure': {
    id: 'industrial-sheet-metal-enclosure',
    title: 'Industrial Sheet Metal Enclosure',
    category: 'Mechanical Design',
    software: 'SOLIDWORKS',
    description: 'NEMA-style sheet metal housing with bend tables, punch patterns, and flat patterns for laser cutting. Designed for manufacturability: consistent bend radii, relief cuts, and hardware access panels.',
    shortDescription: 'Sheet metal enclosure — flat patterns & DFM for fabrication',
    thumbnail: '/projects/belt-support-assembly/thumbnails/belt-support.png',
    heroImage: '/projects/belt-support-assembly/images/belt1.png',
    gallery: [
      '/projects/belt-support-assembly/images/belt2.jpg',
      '/projects/belt-support-assembly/images/belt3.png'
    ],
    models: [
      { name: 'Enclosure concept', url: '/projects/belt-support-assembly/models/belt-support.glb', type: 'glb' }
    ],
    videos: [],
    tags: ['Sheet Metal', 'DFM', 'Fabrication', 'Enclosure', 'SOLIDWORKS'],
    featured: false,
    year: 2024,
    status: 'Completed',
    client: 'Industrial OEM (representative)',
    specifications: {
      complexity: 'Medium',
      parts: 'Housing + door + brackets',
      analysis: 'Fit & tolerance stack',
      manufacturing: 'Laser cut & formed',
      materials: ['Mild steel', 'Zinc plated hardware'],
      dimensions: 'Per customer envelope'
    },
    technicalDetails: [
      'K-factor and bend allowance aligned to shop capability',
      'Weld nuts / PEM-style inserts specified where needed',
      'Flat pattern DXF/DWG export for nesting',
      'Revision-controlled drawing package for vendor quote'
    ],
    timeline: { startDate: '2024-04-01', endDate: '2024-05-15', duration: '6 weeks' },
    skills: ['Sheet Metal', 'SOLIDWORKS', 'DFM', 'Technical Drawing']
  },

  'injection-mold-tooling-case': {
    id: 'injection-mold-tooling-case',
    title: 'Injection Mold — Core & Cavity Layout',
    category: 'Mechanical Design',
    software: 'SOLIDWORKS',
    description: 'Parting-line strategy, draft analysis, and core/cavity split for a production-minded plastic part. Includes shutoff surfaces, ejector clearance zones, and design-for-molding notes for toolmakers.',
    shortDescription: 'Mold-ready part geometry & split surfaces for tooling',
    thumbnail: '/projects/headphone-stand/thumbnails/headphone-stand-thumbnail.jpg',
    heroImage: '/projects/headphone-stand/images/headphone-stand-hero.jpg',
    gallery: ['/projects/headphone-stand/images/headphone-stand-1.jpg'],
    models: [],
    videos: [],
    tags: ['Injection Molding', 'DFM', 'Tooling', 'Draft Analysis', 'SOLIDWORKS'],
    featured: false,
    year: 2024,
    status: 'Completed',
    client: 'Product company (representative)',
    specifications: {
      complexity: 'High',
      parts: 'Single cavity concept',
      analysis: 'Draft & thickness',
      manufacturing: 'Injection mold',
      materials: ['ABS / PC blend (typical)'],
      dimensions: 'Part-specific'
    },
    technicalDetails: [
      'Draft angles and radii checked against resin shrink assumptions',
      'Parting line and undercut review with toolmaker feedback loop',
      'STEP/IGES handoff for CAM and electrode planning'
    ],
    timeline: { startDate: '2024-06-01', endDate: '2024-07-20', duration: '7 weeks' },
    skills: ['Mold Design', 'SOLIDWORKS', 'Plastic Part Design', 'DFM']
  },

  'structural-weldment-frame': {
    id: 'structural-weldment-frame',
    title: 'Structural Weldment Machine Base',
    category: 'Mechanical Design',
    software: 'SOLIDWORKS',
    description: 'Weldment profile framework with cut lists, end-cap treatments, and gusset placement for static load. Prepared for fab drawing release: weld symbols, tolerance block, and paint/prep notes.',
    shortDescription: 'Weldment frame — cut list & fabrication drawings',
    thumbnail: '/projects/ev-concept-moped/thumbnails/moped-thumb.png',
    heroImage: '/projects/ev-concept-moped/images/moped-hero.png',
    gallery: [
      '/projects/ev-concept-moped/images/moped1.png',
      '/projects/ev-concept-moped/images/moped2.png'
    ],
    models: [{ name: 'Frame reference', url: '/projects/ev-concept-moped/models/ev-moped.glb', type: 'glb' }],
    videos: [],
    tags: ['Weldment', 'Structural', 'Fabrication', 'Cut List', 'SOLIDWORKS'],
    featured: false,
    year: 2024,
    status: 'Completed',
    client: 'Machine builder (representative)',
    specifications: {
      complexity: 'High',
      parts: 'Weldment + hardware',
      analysis: 'Static load (hand calc / FEA support)',
      manufacturing: 'Welded & machined',
      materials: ['Structural steel tube & plate'],
      dimensions: 'Equipment-specific'
    },
    technicalDetails: [
      'Weldment feature tree with structural profiles',
      'BOM and cut list for procurement',
      'Interface points for leveling feet and guarding',
      'Optional ANSYS static check for critical load path'
    ],
    timeline: { startDate: '2024-08-01', endDate: '2024-10-01', duration: '8 weeks' },
    skills: ['Weldments', 'SOLIDWORKS', 'Structural Design', 'Fabrication Drawings']
  }
}


/**
 * Helper Functions for Project Management
 * 
 * These functions provide easy access to project data with filtering,
 * searching, and statistical capabilities.
 */

/**
 * Get a project by its unique ID
 * @param {string} id - Project ID (kebab-case)
 * @returns {Object|null} Project object or null if not found
 */
export const getProjectById = (id) => {
  return PROJECTS_DATA[id] || null
}

/**
 * Get all featured projects
 * @returns {Array} Array of featured project objects
 */
/** Get featured projects (max 6 for home Featured section) */
export const getFeaturedProjects = () => {
  return Object.values(PROJECTS_DATA)
    .filter(project => project.featured)
    .slice(0, 6)
}

/**
 * Get projects filtered by category
 * @param {string} category - Category name
 * @returns {Array} Array of projects in the specified category
 */
export const getProjectsByCategory = (category) => {
  return Object.values(PROJECTS_DATA).filter(project => project.category === category)
}

/**
 * Get projects filtered by software
 * @param {string} software - Software name
 * @returns {Array} Array of projects using the specified software
 */
export const getProjectsBySoftware = (software) => {
  return Object.values(PROJECTS_DATA).filter(project => project.software === software)
}

/**
 * Get all projects
 * @returns {Array} Array of all project objects
 */
export const getAllProjects = () => {
  return Object.values(PROJECTS_DATA)
}

/**
 * Search projects by query string
 * Searches in title, description, tags, and category
 * @param {string} query - Search query
 * @returns {Array} Array of matching project objects
 */
export const searchProjects = (query) => {
  const searchTerm = query.toLowerCase()
  return Object.values(PROJECTS_DATA).filter(project => 
    project.title.toLowerCase().includes(searchTerm) ||
    project.description.toLowerCase().includes(searchTerm) ||
    project.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
    project.category.toLowerCase().includes(searchTerm)
  )
}

/**
 * Get all unique categories from projects
 * @returns {Array} Array of category strings, with 'all' as first item
 */
export const getAllCategories = () => {
  const categories = [...new Set(Object.values(PROJECTS_DATA).map(project => project.category))]
  return ['all', ...categories]
}

/**
 * Get all unique software tools from projects
 * @returns {Array} Array of software strings, with 'all' as first item
 */
export const getAllSoftware = () => {
  const software = [...new Set(Object.values(PROJECTS_DATA).map(project => project.software))]
  return ['all', ...software]
}

/**
 * Get project statistics
 * @returns {Object} Statistics object with counts and totals
 */
export const getProjectStats = () => {
  const projects = Object.values(PROJECTS_DATA)
  return {
    total: projects.length,
    featured: projects.filter(p => p.featured).length,
    completed: projects.filter(p => p.status === 'Completed').length,
    inDevelopment: projects.filter(p => p.status === 'In Development').length,
    categories: getAllCategories().length,
    software: getAllSoftware().length
  }
}
