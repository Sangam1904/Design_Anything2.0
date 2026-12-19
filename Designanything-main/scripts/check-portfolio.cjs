// Run against the static export with npm run check:portfolio.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const studies = require('../utils/studies.json')
const out = path.resolve(__dirname, '../out')
const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8')
const machines = require('../utils/machines.json')
const routes = fs
  .readdirSync(out, { recursive: true })
  .filter((p) => path.basename(p) === 'index.html' && !p.startsWith('404'))
for (const route of routes) {
  const html = fs.readFileSync(path.join(out, route), 'utf8')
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
  assert.equal(read('guide.pdf').toString('ascii', 0, 5), '%PDF-')
  assert.equal(read(id + '-rev-a.zip').toString('ascii', 0, 2), 'PK')
  for (const view of ['hero', 'reverse', 'exploded', 'studio'])
    assert.equal(read(view + '.webp').toString('ascii', 8, 12), 'WEBP')
  const html = fs.readFileSync(path.join(out, 'portfolio', p.id, 'index.html'), 'utf8')
  assert(html.includes(p.title) && html.includes(id + '-rev-a.zip') && html.includes('guide.pdf'))
}
console.log('Checked ' + routes.length + ' routes and ' + studies.length + ' CAD packs.')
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
  if (p.machine !== 'headset') assert.equal(read('arrangement.pdf').toString('ascii', 0, 5), '%PDF-')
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
