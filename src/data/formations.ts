import type { Lesson } from '../types';
import {
  emptyDiagram,
  iFormDiagram,
  shotgunDiagram,
  singlebackDiagram,
  trips,
} from './diagrams';

export const formations: Lesson[] = [
  {
    id: 'form-singleback',
    diagram: singlebackDiagram,
    category: 'Formation',
    name: 'Singleback',
    shortDesc: 'One running back, no fullback. Most balanced look in football.',
    level: 'Beginner',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Quarterback under center.',
          'One running back behind him.',
          'Usually two receivers, a tight end, and a slot or extra TE.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'Balanced — defense can’t tell run vs pass from the look.',
          'Easy to motion into many different sets.',
          'Great for play-action.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Common variations',
        bullets: [
          'Ace (2 WR, 2 TE, 1 RB) — heavy run flavor.',
          '11 personnel (3 WR, 1 TE, 1 RB) — modern NFL standard.',
          '12 personnel (2 WR, 2 TE, 1 RB) — flexibility to run or pass.',
        ],
      },
      {
        heading: 'Strengths',
        bullets: [
          'Versatile — can run inside zone, outside zone, or any pass concept.',
          'Defense has to defend the whole field.',
          'Hides the play — same look, many concepts.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Pre-snap motion is the secret weapon — moves a TE/WR to declare coverage.',
          'Use TE alignment to dictate the run side.',
          'Play-action looks identical to a run — the formation sells the lie.',
        ],
      },
    ],
  },

  {
    id: 'form-shotgun',
    diagram: shotgunDiagram,
    category: 'Formation',
    name: 'Shotgun',
    shortDesc: 'QB 5–7 yards behind center. Modern passing base.',
    level: 'Beginner',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'QB stands deep — 5 to 7 yards back.',
          'RB usually next to the QB.',
          'Lots of receivers spread wide.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'QB sees the whole field at the snap.',
          'Easier to throw quick passes and screens.',
          'Lets the offense use 4 or 5 receivers.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Common variations',
        bullets: [
          'Spread 2x2 — balanced look, slot to each side.',
          'Trips — three receivers to one side.',
          'Empty — no back, 5 receivers spread out.',
          'Pistol — RB behind QB instead of next to him.',
        ],
      },
      {
        heading: 'Strengths',
        bullets: [
          'Spreads the defense thin.',
          'Great for RPOs and tempo.',
          'Read-option and zone-read live here.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Defense often tells you the coverage by how they align to trips.',
          'In Pistol, you keep the threat of downhill run.',
          'Empty forces the defense to cover horizontally — find the mismatch.',
        ],
      },
    ],
  },

  {
    id: 'form-trips',
    diagram: trips,
    category: 'Formation',
    name: 'Trips (3x1)',
    shortDesc: 'Three receivers to one side, one to the other.',
    level: 'Intermediate',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          '3 eligibles to one side of the formation.',
          '1 receiver isolated on the other side (the "X").',
          'Used to stress the defense numerically.',
        ],
      },
    ],
    medium: [
      {
        heading: 'How it stresses the defense',
        bullets: [
          'Defense has to declare strength — slot can become a mismatch.',
          'Backside X often gets one-on-one if the defense rotates.',
          'Forces the defense into checks like Solo, Special, or Mable to cover trips.',
        ],
      },
      {
        heading: 'Common usages',
        bullets: [
          'Trips Open — backside is open (X alone).',
          'Trips Closed — TE backside.',
          'Bunch — 3 receivers tight together.',
        ],
      },
    ],
    deep: [
      {
        heading: 'How to attack from trips',
        bullets: [
          'Backside fade or slant when the safety rotates over to trips.',
          'Stick or snag concepts on the trips side flood the underneath.',
          'Verticals out of trips bend the safety, opening the dig.',
        ],
      },
    ],
  },

  {
    id: 'form-empty',
    diagram: emptyDiagram,
    category: 'Formation',
    name: 'Empty (5 wide)',
    shortDesc: 'No back — 5 eligible receivers split across the field.',
    level: 'Intermediate',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'No running back — usually 5 wide.',
          'Forces every defender into a coverage role.',
          'QB must be ready to read fast.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Strengths',
        bullets: [
          'Forces the defense to "show its hand" — who is covering the RB?',
          'Great vs man — find the LB on the back and exploit.',
          'Easy to identify pressure: if a 6th rusher comes, someone is uncovered.',
        ],
      },
      {
        heading: 'Weaknesses',
        bullets: [
          'No protection help from a back.',
          'Cannot run downhill — defense knows it’s pass.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Use empty on 3rd-and-long, in the red zone, and to attack a specific matchup.',
          'Hot routes are critical — QB must know answers vs Cover 0.',
          'Bunch / stack alignments inside empty create natural picks vs man.',
        ],
      },
    ],
    beats: ['cov-0', 'cov-1'],
  },

  {
    id: 'form-iform',
    diagram: iFormDiagram,
    category: 'Formation',
    name: 'I-Formation',
    shortDesc: 'Fullback in front of tailback. Old-school power.',
    level: 'Beginner',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'QB under center.',
          'Fullback 4 yards back.',
          'Tailback behind the FB at 7 yards.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'Best for downhill, physical run game.',
          'Sets up power, lead iso, and play-action shots.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Common variations',
        bullets: [
          'I Pro — TE on one side, split end backside.',
          'Strong I — FB shaded to TE side.',
          'Weak I — FB shaded to weak side.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'FB lead path determines the run — read his shoulder, not the back.',
          'Defenses often go single-high to fit the box — perfect for play-action shots.',
        ],
      },
    ],
  },
];
