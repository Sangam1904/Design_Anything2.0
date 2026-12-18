// Run against the static export with npm run check:portfolio.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const studies = require('../utils/studies.json')
const out = path.resolve(__dirname, '../out')
const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8')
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
