/* Generate a Cloudflare Pages upload without the unreferenced legacy media library.
 * Set the Pages build root to Designanything-main and the output directory to pages-dist.
 */
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const app = path.resolve(__dirname, '..')
const dist = path.join(app, 'pages-dist')
const out = path.join(app, 'out')
const oldOrigin = 'https://design-anything.vercel.app'
let url = process.env.NEXT_PUBLIC_SITE_URL || process.env.CF_PAGES_URL || oldOrigin
const parsed = new URL(url)
if (!process.env.NEXT_PUBLIC_SITE_URL && parsed.hostname.endsWith('.pages.dev')) {
  parsed.hostname = parsed.hostname.split('.').slice(-3).join('.')
}
const origin = parsed.origin
if (!process.argv.includes('--export-only')) {
  execFileSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build'], {
    cwd: app, stdio: 'inherit', env: {...process.env, NEXT_PUBLIC_SITE_URL:origin},
  })
  require('./check-portfolio.cjs')
}
if (fs.existsSync(dist)) {
  if (fs.lstatSync(dist).isSymbolicLink()) throw Error('Output folder cannot be a symlink')
  fs.rmSync(dist, {recursive:true})
}
const omit = new Set(['models', 'projects', 'videos', path.join('downloads', 'Sangmeshwar_Kanade_Resume.pdf')])
fs.cpSync(out, dist, {
  recursive: true,
  filter: file => !omit.has(path.relative(out,file)),
})
const files = fs.readdirSync(dist, {recursive:true}).filter(file => fs.statSync(path.join(dist,file)).isFile())
for (const file of files) {
  const target = path.join(dist,file)
  if (fs.statSync(target).size > 25 * 1024 * 1024) throw Error('Oversized asset '+file)
  if (origin !== oldOrigin && /\.(html|xml|txt|json|js)$/.test(file)) {
    const content = fs.readFileSync(target,'utf8')
    if (content.includes(oldOrigin)) fs.writeFileSync(target,content.replaceAll(oldOrigin, origin))
  }
}
console.log('Pages export', files.length, 'files for', origin)
