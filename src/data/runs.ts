import type { Lesson } from '../types';
import { insideZoneDiagram, powerDiagram } from './diagrams';

export const runs: Lesson[] = [
  {
    id: 'run-inside-zone',
    diagram: insideZoneDiagram,
    category: 'Run',
    name: 'Inside Zone',
    shortDesc: 'OL blocks an area, RB picks the crease. Foundation run in football.',
    level: 'Beginner',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Every offensive lineman blocks the area in front of him.',
          'The running back aims at the inside leg of the playside guard.',
          'RB reads the defense and picks one of three lanes: bang, bend, or bounce.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'Works against any front.',
          'Pairs perfectly with play-action and RPOs.',
          'OL doesn’t have to identify defenders — just block the zone.',
        ],
      },
    ],
    medium: [
      {
        heading: 'OL rules',
        bullets: [
          'Covered lineman: drive block your defender playside.',
          'Uncovered lineman: combo block with the man next to you, then climb to the LB.',
          'Backside tackle: cut off, never let the backside DE chase.',
        ],
      },
      {
        heading: 'RB read',
        bullets: [
          'Press the playside A-gap.',
          'BANG: lane is there → hit it.',
          'BEND: cutback to backside A → if the playside is jammed.',
          'BOUNCE: get outside if both lanes close.',
        ],
      },
      {
        heading: 'Pairs well with',
        bullets: [
          'Play-action — looks identical for the first 2 yards.',
          'RPO bubble or slant on the backside.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Combo blocks must "stay tight" — no daylight between guard and tackle.',
          'RB has to be patient one count then decisive — no dancing.',
          'Backside cutoff is the difference between 4 and 14.',
        ],
      },
      {
        heading: 'Where it breaks',
        bullets: [
          'Penetrating 1-tech that splits the combo.',
          'Free safety unblocked when the box is loaded.',
          'RB late on his read.',
        ],
      },
    ],
    bestVs: ['cov-3'],
  },

  {
    id: 'run-outside-zone',
    category: 'Run',
    name: 'Outside Zone (Wide Zone)',
    shortDesc: 'OL flows playside, RB stretches the edge then cuts.',
    level: 'Intermediate',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Every OL takes a flat, lateral first step playside.',
          'RB aims for the tight end’s outside hip.',
          'RB reads the playside DE / EMOL: cut up if he stays inside, bounce if he widens.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'Forces the defense to flow — creates cutback lanes.',
          'Attacks the edge with athletic linemen.',
          'Identity run for Shanahan-tree offenses (49ers, Packers).',
        ],
      },
    ],
    medium: [
      {
        heading: 'RB rules',
        bullets: [
          'Aiming point: outside hip of the EMOL.',
          'Press the line of scrimmage flat.',
          'Read the first down lineman from outside-in.',
          'One cut, get north — no dancing.',
        ],
      },
      {
        heading: 'OL technique',
        bullets: [
          'First step: flat, gain ground laterally.',
          'Reach the outside shoulder of the defender.',
          'If you can’t reach, work to the playside ear.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'OL footwork is everything — no false steps.',
          'Backside cut block (legal NFL technique) walls off pursuit.',
          'Pairs perfectly with bootleg play-action — Shanahan staple.',
        ],
      },
      {
        heading: 'Where it breaks',
        bullets: [
          'Penetration on the playside — kills the stretch.',
          'Backside DE pursuing flat down the line.',
          'RB who bounces too early.',
        ],
      },
    ],
    bestVs: ['cov-1', 'cov-3'],
  },

  {
    id: 'run-power',
    diagram: powerDiagram,
    category: 'Run',
    name: 'Power (Gap)',
    shortDesc: 'Down blocks, kick out, and a pulling guard leading through the hole.',
    level: 'Beginner',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Playside OL down blocks (block away from the play).',
          'TE or FB kicks out the EMOL (end man on line).',
          'Backside guard pulls and leads through the hole.',
          'RB takes a small jab step then runs downhill behind the guard.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'Physical, gets a hat on every defender.',
          'Great in short yardage and goal line.',
          'Predictable hole — RB knows exactly where to go.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Blocking scheme',
        bullets: [
          'Playside tackle and TE/end: down block on the inside defender.',
          'Playside guard: down block.',
          'Center: down or scoop backside.',
          'Backside guard: pull around and lead through the B-gap.',
          'FB / extra TE: kick out the C-gap defender.',
        ],
      },
      {
        heading: 'RB rules',
        bullets: [
          'Open step away to set up the pull.',
          'Press the line, follow the puller.',
          'Cut off the puller’s block — usually inside if the kick out is good.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Kick out block sets the depth — too far and the hole closes.',
          'Pulling guard must read the LB on the move.',
          'Power Read variant: QB reads the EMOL, no kick out — gives an option look.',
        ],
      },
      {
        heading: 'Where it breaks',
        bullets: [
          'Defender squeezes the down block — closes the hole.',
          'Backside scoop fails — DE chases from behind.',
          'Pull is too slow — LB scrapes over the top.',
        ],
      },
    ],
    bestVs: ['cov-2', 'cov-3'],
  },

  {
    id: 'run-counter',
    category: 'Run',
    name: 'Counter (GT / GH)',
    shortDesc: 'Two pullers from the backside. Misdirection at the snap.',
    level: 'Intermediate',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Two backside players pull (typically Guard + Tackle, or Guard + H-back).',
          'Playside down blocks.',
          'RB takes a jab step backside (counter step) then follows the pullers.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'Misdirection — the back fakes one way, the play hits the other.',
          'Two pullers = two extra hats at the point of attack.',
          'Hard for fast-flowing LBs.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Pullers',
        bullets: [
          'First puller (usually G): kick out the EMOL.',
          'Second puller (T or H): turn up and lead through the hole on the LB.',
        ],
      },
      {
        heading: 'RB rules',
        bullets: [
          'Open step backside to sell the counter.',
          'Plant and follow the second puller.',
          'Get vertical fast — defense is recovering.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Counter is a great answer to fast-flow defenses (vs zone-flow LBs).',
          'GT counter is heavier; GH counter is faster and more common in spread.',
          'Pairs with bootleg play-action — same look, opposite direction.',
        ],
      },
    ],
    bestVs: ['cov-3', 'cov-4'],
  },
];
