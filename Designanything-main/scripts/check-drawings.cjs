// Run after next build. No network or SOLIDWORKS installation required.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const sheets = require('../utils/sheets.json')
const studies = require('../utils/studies.json')
const out = path.resolve(__dirname, '../out')
const read = (...components) => fs.readFileSync(path.join(out, ...components))
const portfolio = read('portfolio','index.html').toString()
assert(!portfolio.includes('>Product models<'))
assert(!portfolio.includes('>Mechanical Design<'))
for(const filter of ['SPM – Special Purpose Machines','Solar Structure Design','Injection Moulding']) {
  assert(portfolio.includes('>'+filter+'</option>'),filter)
}
for(const key of Object.keys(sheets)) {
  for (let i=1;i<=sheets[key].sheets.length;i++) {
    assert.equal(read('showcase',key,'sheet-'+i+'.webp').toString('ascii',8,12),'WEBP')
  }
}
for(const p of studies) {
  const id=p.code.toLowerCase()
  const page=read('portfolio',p.id,'index.html').toString()
  assert(page.includes('id="production"'))
  for(const name of ['hero','apart','reverse','macro','cad'])
    assert(read('showcase',id,name+'.webp').length>1000)
}
for(const [key,slug,model,count] of [['stick','joystick-redesign-injection-mould','joystick',16],['solar','solar-tree','solar',21]]){
  const page=read('portfolio',slug,'index.html').toString()
  assert(page.includes('/showcase/'+key+'/hero.webp'))
  assert(!page.includes('Concept schematic'))
  const glb=read('showcase',key,model+'.glb')
  assert.equal(glb.toString('ascii',0,4),'glTF')
  const doc=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)).toString())
  assert.equal(doc.meshes.length,count)
}
console.log('Checked the discipline menu, drawing previews, DFM sections and model geometry.')
