// Run after next build. No network or SOLIDWORKS installation required.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const sheets = require('../utils/sheets.json')
const studies = require('../utils/studies.json')
const reviews = require('../utils/production.json')
const out = path.resolve(__dirname, '../out')
const read = (...components) => fs.readFileSync(path.join(out, ...components))
const portfolio = read('portfolio','index.html').toString()
const downloads = read('downloads','index.html').toString()
assert(!portfolio.includes('>Product models<'))
assert(!portfolio.includes('>Mechanical Design<'))
for(const filter of ['SPM – Special Purpose Machines','Solar Structure Design','Injection Moulding']) {
  assert(portfolio.includes('>'+filter+'</option>'),filter)
}
for(const key of Object.keys(sheets)) {
  if(key==='ic360') continue // Original P03 drawing set is provided as a PDF.
  const file = name => read('showcase',key,name)
  const zip = key+'-manufacturing.zip'
  assert(downloads.includes('/showcase/'+key+'/'+zip),zip)
  const drv = file(zip)
  assert.equal(drv.toString('ascii',0,2),'PK')
  assert(drv.length < 25*1024*1024)
  assert(drv.includes('.SLDDRW'))
  const pdf = read(sheets[key].pdf)
  assert.equal(pdf.toString('ascii',0,5),'%PDF-')
  if(reviews[key]) {
    for(const suffix of ['-dfm.pdf','-BOM.csv']){
      assert(downloads.includes('/showcase/'+key+'/'+key+suffix))
      assert(file(key+suffix).length>100)
    }
  }
}
for(const p of studies) {
  const id=p.code.toLowerCase()
  const page=read('portfolio',p.id,'index.html').toString()
  assert(page.includes('id="production"'))
  assert(page.includes('/showcase/'+id+'/'+id+'-manufacturing.zip'))
  for(const name of ['hero','apart','reverse','macro','cad'])
    assert(read('showcase',id,name+'.webp').length>1000)
}
for(const [key,slug,model,count] of [['stick','joystick-redesign-injection-mould','joystick',16],['solar','solar-tree','solar',21]]){
  const page=read('portfolio',slug,'index.html').toString()
  assert(page.includes('/showcase/'+key+'/hero.webp'))
  assert(page.includes('/showcase/'+key+'/'+key+'-manufacturing.zip'))
  assert(!page.includes('Concept schematic'))
  const glb=read('showcase',key,model+'.glb')
  assert.equal(glb.toString('ascii',0,4),'glTF')
  const doc=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)).toString())
  assert.equal(doc.meshes.length,count)
}
console.log('Checked the discipline menu, native CAD downloads, part drawings, DFM links and model geometry.')
