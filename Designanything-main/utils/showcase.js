import sheets from './sheets.json'

// Each entry describes the two films and the parts visible in the labelled view.
const projects = {
  c1: {
    name: 'C1', seconds: 15,
    film: 'The arm extends, folds and turns through a condensed joint cycle.',
    split: 'The outer covers move aside to expose the links and wrist housings.',
    title: 'From the base to the wrist',
    body: ['The flared base supports the shoulder. Follow the upper arm to the elbow, where the second link folds back towards the base.',
      'The pale covers follow the bends in the darker arm bodies. Separating them reveals where each cover ends and the next joint begins.'],
  },
  c2: {
    name: 'C2', seconds: 12,
    film: 'Follow the folding links and the offset wrist through a reach cycle.',
    split: 'The covers separate from the arm bodies as the wrist lifts clear.',
    title: 'An offset at the wrist',
    body: ['The shoulder sits above a circular base plate. The upper arm and forearm pass on opposite sides of the elbow as the arm closes.',
      'At the tip, the wrist housing turns the tool connection away from the forearm. The separated view shows how the two covers wrap around the long links.'],
  },
  ci3: {
    name: 'CI3', seconds: 14,
    film: 'A low reach, lift and turn followed by a return to the upright pose.',
    split: 'The link shells, joint rings and wrist separate around the shoulder.',
    title: 'How the links fold together',
    body: ['In the upright pose the two long links sit side by side. The elbow connects them across the gap, allowing the forearm to fold back alongside the upper arm.',
      'Follow the pale caps down each side. The thin rings sit at the joint interfaces, while the tool flange faces out from the final wrist housing.'],
  },
  ci5: {
    name: 'CI5', seconds: 6,
    film: 'Watch the long links change angle as the wrist moves over the base.',
    split: 'The caps, arm housings and wrist stack separate as the view turns.',
    title: 'Two links and a compact wrist',
    body: ['The first link rises from the shoulder to the capped elbow. The second carries the wrist out beyond the base.',
      'The separated view shows the change in scale from the wide shoulder housing to the smaller wrist joints and the connection at the tool end.'],
  },
  moped: {
    name: 'Electric moped',
    film: 'A camera sweep shows the low deck, steering column and rear fork.',
    split: 'The wheels, fork and handlebar move away from the central chassis.',
    title: 'Around the open frame',
    body: ['The orange chassis rises at the front to meet the steering column. At the rear, two arms straddle the wide tyre and leave the centre of the wheel accessible.',
      'Follow the front wheel out from the fork to see the brake disc on one side. The separated view keeps the wheel hardware close to each axle.'],
  },
  drone: {
    name: 'Quadcopter',
    film: 'An orbit around the airframe with illustrative rotor motion.',
    split: 'The rotors lift from the four arms and the lower module drops away.',
    title: 'Four arms around a central shell',
    body: ['Each arm tapers towards a rotor mount. The central shell and arms stay together in the model while the four blades lift clear.',
      'From the side, the lower module projects beneath the shell. Separating it makes the height of the central body easier to see.'],
  },
  holder: {
    name: 'Cube holder',
    film: 'A full turn follows the spiral from the broad foot to the triangular seat.',
    split: 'Three virtual sections show the change in profile along the column.',
    title: 'One continuous body',
    body: ['The triangular seat supports a corner of the cube. Below it, the narrow column twists outward into a wider footprint.',
      'The view separates three regions of a single solid. The two horizontal cuts are illustrative and do not represent joints or manufacturing seams.'],
  },
  g2: {
    name: 'Positioning vice',
    film: 'The handwheel turns the lead screw to close and reopen the jaw.',
    split: 'The jaws, guide rods and screw move away from the mounting deck.',
    title: 'How the jaw stays parallel',
    intro: 'The travelling jaw slides on two rods. A central screw sets the opening, while the two soft liners keep the workpiece clear of the metal faces.',
  },
  h8: {
    name: 'Instrument case',
    film: 'A camera sweep reveals the cooling fins, port openings and base.',
    split: 'The finned lid lifts off to reveal the interface strip and tray.',
    title: 'Under the finned lid',
    intro: 'The electronics sit in a machined tray. Lifting the cover reveals an uninterrupted perimeter around the recessed cavity.',
  },
  r10: {
    name: 'Roller bed',
    film: 'A changing viewpoint shows the roller spacing and slotted rails.',
    split: 'The roller shells lift from the fixed axles as the side rails separate.',
    title: 'A fixed axle in each roller',
    intro: 'Each shell turns on two flanged bushes around a stationary axle. Ten of these units span the gap between the side rails.',
  },
  t6: {
    name: 'Kitting tray',
    film: 'The six cups turn with the plate around the centre journal.',
    split: 'The cups lift out above the plate, thrust ring and pedestal.',
    title: 'A replaceable sliding surface',
    intro: 'Six pockets locate the cups around the plate. At the centre, the retainer holds the plate down while leaving it free to rotate.',
  },
  m4: {
    name: 'Casting tool',
    film: 'A camera sweep shows the pour face and split line of the closed tool.',
    split: 'The plates separate to reveal the four cores and cast rings.',
    title: 'How the rings release',
    intro: 'The cavity plate forms the outside of each bumper. Four tapered cores on the lower plate form the centre holes.',
  },
  v2: {
    name: 'Inspection stand',
    film: 'An orbit shows the shaft resting on two pairs of bearings.',
    split: 'The shaft lifts clear as the bearing stacks move off their carriers.',
    title: 'Two supports for one shaft',
    intro: 'The reference shaft rests between two bearings at each station. The gap between stations keeps the middle of the shaft visible during inspection.',
  },
  temptech: {
    name: 'Temptech', seconds: 16, mapSeconds: 16,
    film: 'A closer look at both meters, followed by the HM170 front mould opening, ejecting and closing.',
    split: 'The HM170 separates first. The RH194 follows at eight seconds, showing the sensor above its main board.',
    title: 'Inside the RH194',
    body: ['The vented head puts the humidity sensor above the display. Below it, four separate key caps sit over switches on the board. Two AAA cells fit behind the carrier.',
      'Eight M2 screws join the RH194 shells through inserts in the front housing. The shorter HM170 uses six. Both close with the same battery door.'],
  },
  stick: {
    name: 'Joystick',
    film: 'Close views of the gimbals, lever ends and mounting points.',
    split: 'The housing, pivots and spring links separate around the nested gimbals.',
    title: 'Two axes in one housing',
    body: ['The outer gimbal surrounds the smaller pivot. Moving the bearings and end covers aside reveals the two crossing axes and the links below them.',
      'The mould blocks share the assembly file with the moving parts. The film isolates the mechanism so the blocks do not obscure the pivots.'],
  },
  solar: {
    name: 'Solar tree',
    film: 'A moving view of the stepped canopy, branch tips and central support.',
    split: 'Twenty leaves lift and move outward to expose the branches.',
    title: 'How the canopy fits together',
    body: ['The leaves sit at several elevations. From above, the outer leaves define the footprint. From below, the branches reveal how each leaf reaches the central support.',
      'The frame is a single solid in this export. The exploded view separates the leaves and keeps all the branch connections intact.'],
  },
  buggy: {
    name: 'Buggy frame', concept: true,
    film: 'An illustrative orbit around a tubular frame and its upper structure.',
    split: 'The diagram separates the floor, cabin, end bays and side braces.',
    title: 'Reading a welded frame',
    body: ['The example groups the frame by region. The floor rails run between the end bays, and the diagonals connect the sides of the cabin to the lower structure.',
      'The gaps distinguish groups of welded members. The geometry is illustrative. The original weldment, cut list and simulation results are unavailable.'],
  },
  ic360: {
    name: 'IC360', seconds: 30,
    film: 'Exterior, assembly sequence, controls and internal fan cutaway.',
    split: 'Lid, seal, control panel and equipment deck, with a labelled pause.',
    title: 'Inside the enclosure',
    body: ['A continuous EPDM seal sits inside the line of 20 flush M4 lid screws. The two external fin banks leave the enclosure walls free of fan vents.',
      'Inside, the fan recirculates air over the electronics. The service deck carries the controller PCB and power supply together.'],
  },
}

export function showcase(p) {
  const key = p.exploded ? 'ic360' : p.showcaseKey || p.asset || p.code?.toLowerCase() || ({
    'dev-buggy-structural-frame': 'buggy',
    'joystick-redesign-injection-mould': 'stick',
  })[p.id]
  if (!projects[key]) return null
  return {key, ...projects[key], ...sheets[key], root: '/showcase/' + key + '/', reference: !p.code && !p.exploded}
}
