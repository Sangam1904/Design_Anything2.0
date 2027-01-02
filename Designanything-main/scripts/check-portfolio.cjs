// Run against the static export with npm run check:portfolio.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const gallery = require('../utils/gallery.json')
const studies = require('../utils/studies.json')
const out = path.resolve(__dirname, '../out')
const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8')
const machines = require('../utils/machines.json')
const routes = fs
  .readdirSync(out, { recursive: true })
  .filter((p) => path.basename(p) === 'index.html' && !p.startsWith('404'))
assert(!fs.existsSync(path.join(out,'downloads')))
assert(!sitemap.includes('/downloads/'))
for (const file of fs.readdirSync(out,{recursive:true})) {
  assert(!/\.(pdf|csv|step|stp|zip|sldprt|sldasm|slddrw|dxf|stl)$/i.test(file),file)
}
for (const route of routes) {
  const html = fs.readFileSync(path.join(out, route), 'utf8')
  assert(!/\sdownload(?:=|\s|>)|\/downloads\/|(?:src|href)="[^"]*\.(?:zip|csv|pdf|step|stp)\b/i.test(html),route+' advertises a download')
  for (const name of ['services','contact']) assert(html.includes('href="/'+name),route)
  const url = '/' + route.split(path.sep).join('/').slice(0, -10)
  assert(
    sitemap.includes('https://design-anything.vercel.app' + url + '</loc>'),
    'Missing from sitemap ' + url,
  )
  for (const [, ref] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const target = decodeURIComponent(ref.split(/[?#]/)[0])
    if (!target.startsWith('//'))
      assert(fs.existsSync(path.join(out, target)), route + ' missing ' + target)
  }
}
for (const p of studies) {
  const id = p.code.toLowerCase()
  const folder = path.join(out, 'studies', id)
  const read = (name) => fs.readFileSync(path.join(folder, name))
  const glb = read('model.glb')
  assert.equal(glb.toString('ascii', 0, 4), 'glTF')
  assert.equal(glb.readUInt32LE(8), glb.length)
  const scene = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)).toString())
  const nodes = scene.nodes.filter((n) => n.mesh !== undefined)
  const offsets = JSON.parse(read('offsets.json'))
  assert.equal(nodes.length, p.pieces)
  assert.equal(Object.keys(offsets).length, nodes.length)
  for (const n of nodes) assert.equal(offsets[n.name].length, 3)
  for (const [code, , , qty] of p.bom)
    assert.equal(nodes.filter((n) => n.name.startsWith(code + '_')).length, qty)
  for (const view of ['hero', 'reverse', 'exploded', 'studio'])
    assert.equal(read(view + '.webp').toString('ascii', 8, 12), 'WEBP')
  const html = fs.readFileSync(path.join(out, 'portfolio', p.id, 'index.html'), 'utf8')
  assert(html.includes(p.title) && html.includes('id="drawings"'))
}
console.log('Checked ' + routes.length + ' routes and ' + studies.length + ' assemblies.')
for (const p of machines) {
  const folder = path.join(out, 'motion', p.machine)
  const read = (name) => fs.readFileSync(path.join(folder, name))
  const glb = read('cycle.glb')
  assert.equal(glb.toString('ascii', 0, 4), 'glTF')
  assert.equal(glb.readUInt32LE(8), glb.length)
  const doc = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)).toString())
  const clip = doc.animations[0]
  assert(clip.channels.length > 0)
  for (const s of clip.samplers) {
    const times = doc.accessors[s.input]
    assert.equal(times.count, doc.accessors[s.output].count)
    assert.equal(times.max[0], 6)
  }
  assert.equal(read('film.mp4').toString('ascii', 4, 8), 'ftyp')
  for (const v of [
    'hero',
    'detail',
    'cad',
    ...(p.machine === 'lift' ? ['fea'] : []),
    ...(p.analysis || []).map((a) => a.key),
  ])
    assert.equal(read(v + '.webp').toString('ascii', 8, 12), 'WEBP')
  const html = fs.readFileSync(path.join(out, 'portfolio', p.id, 'index.html'), 'utf8')
  assert(html.includes(p.title) && html.includes('/motion/' + p.machine + '/film.mp4'))
}
console.log('Checked ' + machines.length + ' animated assemblies and films.')

if (machines.some((p) => p.machine === 'robot')) {
  const second = path.join(out, 'motion/sweep')
  for (const file of ['hero.webp', 'detail.webp', 'cycle.glb', 'film.mp4']) {
    assert(fs.statSync(path.join(second, file)).size > 1000)
  }
}
if (!machines.length) {
  assert(!fs.existsSync(path.join(out, 'motion')), 'Unpublished media found in the static export')
  for (const route of routes) {
    const html = fs.readFileSync(path.join(out, route), 'utf8')
    assert(!/Machines in motion|Watch reel|Motion films|\/motion\//i.test(html), route)
  }
}
for (const [, url] of sitemap.matchAll(/<loc>https:\/\/design-anything\.vercel\.app(\/[^<]*)<\/loc>/g)) {
  assert(fs.existsSync(path.join(out, url, 'index.html')), 'Unpublished route in sitemap ' + url)
}
assert.equal(new Set(machines.map((p) => p.id)).size, machines.length)

// New assembly sequence and portfolio book
for(const study of studies) {
  const frames=study.code==='G2'?Array.from({length:21},(_,i)=>i):[0,20]
  for(const frame of frames){
    const data=fs.readFileSync(path.join(out,'studies',study.code.toLowerCase(),'stage'+frame+'.webp'))
    assert.equal(data.toString('ascii',8,12),'WEBP')
    assert.equal(data.readUInt32LE(4)+8,data.length)
  }
}
console.log('Checked rendered assembly sequences and portfolio book.')

assert.equal(new Set(gallery.map(p => p.id)).size, gallery.length)
assert.equal(new Set(gallery.map(p => p.asset)).size, gallery.length)
for (const p of gallery) {
  const folder = path.join(out, 'gallery', p.asset)
  const glb = fs.readFileSync(path.join(folder, 'model.glb'))
  assert.equal(glb.toString('ascii',0,4),'glTF')
  assert.equal(glb.readUInt32LE(8),glb.length)
  const json = JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)).toString())
  assert(json.meshes.length > 0)
  assert.equal(json.animations?.length || 0, p.animated ? 1 : 0)
  if (p.animated) assert(json.animations[0].channels.length > 0)
  if (p.asset === 'ci3') {
    const clip = json.animations[0]
    const targets = clip.channels.map(c => json.nodes[c.target.node].name)
    assert.deepEqual(new Set(targets), new Set(['Base swivel','Shoulder','Elbow','Wrist pitch','Wrist swivel','Tool roll']))
    for (const c of clip.channels) {
      assert.equal(c.target.path,'rotation')
      assert.equal(json.accessors[clip.samplers[c.sampler].input].max[0],14)
    }
  }
  assert.equal(p.views.length,5)
  const shots = ['studio','profile','reverse','elevated','detail']
  const unique = new Set()
  for (const name of shots) {
    const image = fs.readFileSync(path.join(folder, name+'.webp'))
    assert.equal(image.toString('ascii',8,12),'WEBP')
    assert.equal(image.readUInt32LE(4)+8,image.length)
    unique.add(image.toString('base64'))
  }
  assert.equal(unique.size,shots.length,p.id+' duplicate gallery view')
  const html = fs.readFileSync(path.join(out,'portfolio',p.id,'index.html'),'utf8')
  for (const shot of shots) assert(html.includes('/gallery/' + p.asset + '/' + shot + '.webp'))
}
for (const file of ['draco_decoder.js','draco_wasm_wrapper.js','draco_decoder.wasm'])
  assert(fs.statSync(path.join(out,'gallery','draco',file)).size > 1000)
console.log('Checked ' + gallery.length + ' gallery models including ' + gallery.filter(p => p.animated).length + ' joint animations.')

const ic = require('../utils/ic360.json')
const detail = fs.readFileSync(path.join(out,'portfolio',ic.id,'index.html'),'utf8')
const icFolder = path.join(out,'ic360')
const assembly = fs.readFileSync(path.join(out,ic.modelUrl))
const spec = JSON.parse(assembly.subarray(20,20+assembly.readUInt32LE(12)).toString())
assert.equal(spec.meshes.length,96)
assert(spec.animations[0].channels.length > 0)
for(const group of ['cad','studio']) {
  for(let i=1;i<=(group==='cad'?5:6);i++) {
    for (const suffix of ['.webp','-tn.webp']) assert(fs.statSync(path.join(icFolder,group+i+suffix)).size > 0)
  }
}
for(const media of ['product.mp4','assembly.mp4','exploded-map.jpg']) {
  assert(detail.includes('/ic360/'+media))
  assert(fs.statSync(path.join(icFolder,media)).size <= 25*1024*1024)
}
console.log('Checked IC360 gallery, model, films and previews.')

const sheets = require('../utils/sheets.json')
const collectionPages = routes.filter(r=>r.startsWith('portfolio'+path.sep) && r.split(path.sep).length===4)
assert.equal(collectionPages.length,20)
assert.equal(collectionPages.filter(r=>r.split(path.sep)[1]==='solar').length,2)
assert.equal(collectionPages.filter(r=>r.split(path.sep)[1]==='furniture').length,6)
assert.equal(collectionPages.filter(r=>r.split(path.sep)[1]==='temptech').length,4)
const indexPage=fs.readFileSync(path.join(out,'portfolio','index.html'),'utf8')
for(const route of collectionPages){
  const html=fs.readFileSync(path.join(out,route),'utf8')
  const {p}=JSON.parse(html.match(/<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)[1]).props.pageProps
  assert(indexPage.includes('/portfolio/'+p.id+'/'),p.id)
  assert(p.cardImage.endsWith('card.webp') && indexPage.includes(p.cardImage),p.id)
  const furniture=p.group==='furniture'
  const solar=p.group==='solar'
  assert(!p.files && !p.drawings,p.id)
  if(solar){
    assert.equal((indexPage.match(/id="solar-structure-design"/g)||[]).length,1)
    assert(indexPage.includes('/portfolio/solar-tree/'))
    assert.equal(p.galleryViews.studio.length,5)
    assert.equal(p.sheets.length,2)
    assert(html.includes('id="films"') && html.includes('id="drawings"') && !html.includes('id="exploded"'))
    assert.equal(p.galleryViews.cad.length,p.key==='rcc'?5:0)
    assert.equal(fs.readFileSync(path.join(out,p.root,'film.mp4')).toString('ascii',4,8),'ftyp')
  } else if(furniture){
    assert(indexPage.includes('id="furniture"') && indexPage.includes('>Furniture</option>'))
    assert.equal(p.galleryViews.studio.length,3)
    assert.equal(p.galleryViews.cad.length,3)
    assert(html.includes('id="films"') && html.includes(p.root+'film.mp4'))
    assert(!html.includes('id="drawings"') && !html.includes('id="exploded"'))
    assert.equal(fs.readFileSync(path.join(out,p.root,'film.mp4')).toString('ascii',4,8),'ftyp')
  } else {
  assert(html.includes('Enlarge preview'),p.id)
  assert(p.galleryViews.studio.length>=5 && p.galleryViews.cad.length>=3,p.id)
  assert(html.includes('id="drawings"') && html.includes('id="films"') && html.includes('id="exploded"'),p.id)
  }
  const shots=Object.values(p.galleryViews).flat()
  const files=[p.cardImage,p.modelUrl,p.prefix+'film.mp4',...shots.map(a=>a.src),
    ...(furniture || solar ? shots.map(a=>a.thumb) : [p.prefix+'explosion.mp4']),
    ...(p.sheets || []).map(s=>s.preview)]
  if(p.key==='p11'){
    assert.deepEqual([p.galleryViews.studio.length,p.galleryViews.cad.length,p.variants.length,p.sheets.length,p.drafting.length,p.sop.length],[6,8,3,38,2,9])
    assert.equal((html.match(/<video\b/g)||[]).length,3)
    assert(html.includes('Engineering review only') && html.includes('functions.mp4'))
    assert.equal(p.galleryViews.studio[p.explodedIndex].src,p.root+'5.jpg')
    files.push(p.root+'functions.mp4',...p.variants.map(v=>v.modelUrl),...p.sop.concat(p.drafting).map(s=>s.preview))
  }
  for(const filename of files){
    const bytes=fs.statSync(path.join(out,filename)).size
    assert(bytes>0 && bytes<25*1024*1024,filename)
  }
  assert(!p.galleryViews.cad.some(s=>s.src.includes('sheet-')),p.id)
  const model=fs.readFileSync(path.join(out,p.modelUrl))
  assert.equal(model.toString('ascii',0,4),'glTF')
  const gltf=JSON.parse(model.subarray(20,20+model.readUInt32LE(12)).toString())
  assert.equal(Boolean(gltf.animations?.length),p.animated,p.id)
}
console.log('Verified 4 Temptech projects, 8 engineering studies, 6 furniture projects and 2 solar roofs.')
const projectRoutes = routes.filter(r => r.startsWith('portfolio' + path.sep) && r.split(path.sep).length === 3)
const covered = new Set()
let previews = 0
for (const route of projectRoutes) {
  const html = fs.readFileSync(path.join(out, route), 'utf8')
  const data = html.match(/<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)
  const project = JSON.parse(data[1]).props.pageProps.project
  const key = html.match(/\/showcase\/([a-z0-9]+)\/sheet-1\.webp/)?.[1]
  if (!project.machine) {
    const {studio,cad} = project.galleryViews
    const pending = ['quadcopter-drone','dev-buggy-structural-frame'].includes(project.id)
    assert(html.includes('aria-label="Gallery view"') && html.includes('3D model'),route)
    assert.equal(html.includes('SolidWorks</button>'),!pending,route)
    assert.equal(studio.length,6,route)
    assert.equal(cad.length,pending?0:key==='ic360'?5:key==='temptech'?6:3,route)
    for (const [i,shot] of cad.entries()) {
      if (key==='ic360') assert.equal(shot.src,'/ic360/cad'+(i+1)+'.webp',route)
      else if (key==='temptech') assert(/^\/showcase\/temptech\/(hm170|rh194|cavity|core|pins|stack)\.webp$/.test(shot.src),route)
      else assert.equal(shot.src,'/showcase/'+key+'/workspace-'+(i+1)+'.webp',route)
    }
    for (const set of [studio,cad]) {
      assert.equal(new Set(set.map(item=>item.src)).size,set.length,route)
      for (const {label,src,thumb} of set) {
        assert(label && src,route)
        assert(!/\/(sheet-\d+|view\d+)\./.test(src),route+' drawing in gallery')
        for (const file of [src,thumb].filter(Boolean)) assert(fs.statSync(path.join(out,file)).size>0,file)
      }
    }
    const models = project.variants || [project]
    for (const model of models) {
      const file = model.modelUrl || (model.asset ? '/gallery/'+model.asset : '/studies/'+model.code.toLowerCase())+'/model.glb'
      assert.equal(fs.readFileSync(path.join(out,file)).toString('ascii',0,4),'glTF',file)
    }
  }
  let last = -1
  for (const section of ['films','exploded','drawings']) {
    const position = html.indexOf('id="' + section + '"')
    assert(position > last && html.includes('href="#' + section + '"'), route + ' missing section ' + section)
    last = position
  }
  assert(key && sheets[key] && !covered.has(key), route + ' missing or duplicate drawings')
  covered.add(key)
  const names = sheets[key].sheets
  assert(html.includes('/showcase/'+key+'/sheet-1.webp'),route)
  for(let i=1;i<=names.length;i++) {
    assert(fs.statSync(path.join(out,'showcase',key,'sheet-'+i+'.webp')).size>1000)
    previews++
  }
  const videos = [...html.matchAll(/<video[^>]*src="([^"]+\.mp4)"/g)]
  assert.equal(videos.length,2,route)
  for(const [,src] of videos) {
    const data = fs.readFileSync(path.join(out,src))
    assert.equal(data.toString('ascii',4,8),'ftyp')
    assert(data.length < 25*1024*1024)
  }
}
assert.equal(covered.size, Object.keys(sheets).length)
console.log('Verified ' + covered.size + ' project stories, ' + 2*covered.size + ' videos and ' + previews + ' drawing previews.')
