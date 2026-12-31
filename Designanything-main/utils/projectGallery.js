import {showcase} from './showcase'
import {temptechViews} from './temptechViews'

const labels = ['Assembly','Operator panel','Internal layout','Exploded view','Service deck','Rear panel']
const defaults = ['studio','profile','reverse','elevated','detail']

// Only add entries for actual SOLIDWORKS sessions with matching CAD.
const workspace = {
  c1: ['C1 assembly','Shoulder and elbow','Wrist flange'],
  c2: ['C2 assembly','Link covers','Tool connection'],
  ci3: ['CI3 final redesign','Offset joint layout','Wrist and base'],
  ci5: ['CI5 assembly','Shoulder housing','Wrist stack'],
  moped: ['Green frame variant','Fork and rear wheel','Deck layout'],
  holder: ['Swept body','Twisted profile','Triangular seat'],
  solar: ['Panel array','Mast and branches','Panel spacing'],
  stick: ['Gimbal housing','Internal ribs','Closed injection mould'],
  g2: ['Vice assembly','Guide rails','Handwheel and jaws'],
  h8: ['Vented case','Lid fasteners','Rear ports and fins'],
  r10: ['Roller assembly','Roller spacing','Slotted side rail'],
  t6: ['Tray assembly','Cup layout','Rotary base'],
  m4: ['Casting tool','Four cavity positions','Plate joint'],
  v2: ['Shaft on rollers','Base cutouts','Roller supports'],
}

// Resolve only this project's media when generating its static page.
export function projectGallery(p) {
  const {key,root,concept} = showcase(p)
  if (p.exploded) {
    const group = (type,count) => labels.slice(0,count).map((label,i) => {
      const path = '/ic360/'+type+(i+1)
      return {label,src:path+'.webp',thumb:path+'-tn.webp'}
    })
    return {studio:group('studio',6),cad:group('cad',5)}
  }
  const shot = (id,label) => ({src:root+id+'.webp',label})
  let studio
  if (p.code) {
    studio = [shot('hero','Assembly'),shot('reverse','Rear view'),shot('apart','Exploded view'),
      shot('macro','Detail'),shot('film','Motion study')]
  } else if (concept) {
    studio = [shot('hero','Concept frame'),shot('side','Side elevation'),shot('rear','Rear view'),
      shot('plan','Plan view'),shot('apart','Frame sections')]
  } else {
    const location = p.asset ? '/gallery/'+p.asset+'/' : root
    studio = (p.shots || defaults).map((file,i)=>({label:p.views[i],src:location+file+'.webp'}))
  }
  studio.push(shot('map',key==='holder' ? 'Labelled sections' : key==='temptech' ? 'Inside the RH194' : 'Labelled assembly'))

  const cad = key==='temptech'
    ? temptechViews.map(([id,,label])=>shot(id,label))
    : (workspace[key] || []).map((label,i)=>shot('workspace-'+(i+1),label))
  return {studio,cad}
}
