import type { Lesson } from '../types';
import { fourVertsDiagram, meshDiagram, smashDiagram } from './diagrams';

export const passes: Lesson[] = [
  {
    id: 'pass-four-verts',
    diagram: fourVertsDiagram,
    category: 'Pass',
    name: 'Four Verticals',
    shortDesc: 'Four receivers run vertical. Stress every deep zone.',
    level: 'Beginner',
    tags: ['vertical', 'shot'],
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Four receivers run vertical routes.',
          'Two outside go straight up the field (fade or vertical).',
          'Two inside split the safeties at the seams.',
        ],
      },
      {
        heading: 'Why it works',
        bullets: [
          'Stretches the defense vertically AND horizontally.',
          'Forces deep defenders to choose.',
          'Great vs Cover 2, Cover 3, and any single-high.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Route rules',
        bullets: [
          'Outside WRs: fade or 9 route — keep at least 5 yards from sideline.',
          '#2 receivers (slot/TE): vertical, but bend to seam at 12 yards.',
          'Vs single-high: the seam between safety and CB is the answer.',
          'Vs two-high: bend the seams to fork the safeties.',
        ],
      },
      {
        heading: 'QB read',
        bullets: [
          '1. Look at the deep middle safety — where does he go?',
          '2. Vs Cover 3: throw the seam opposite the safety.',
          '3. Vs Cover 2: throw the seam splitting the two safeties (or back-shoulder fade).',
          '4. Vs man: best matchup wins.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Coach the seam read — sit down vs Cover 2, bend vs Cover 4.',
          'Outside WR back-shoulder fade is gold vs Cover 2 corner sinking.',
          'Pairs perfectly with play-action to freeze the LBs.',
        ],
      },
      {
        heading: 'Where it breaks',
        bullets: [
          'Cover 4 with safeties carrying #2 vertical — no easy seam.',
          'Pressure with no time — verts take 3+ seconds.',
        ],
      },
    ],
    bestVs: ['cov-2', 'cov-3', 'cov-6'],
  },

  {
    id: 'pass-mesh',
    diagram: meshDiagram,
    category: 'Pass',
    name: 'Mesh',
    shortDesc: 'Two crossing routes that "mesh" in the middle. Man killer.',
    level: 'Beginner',
    tags: ['rub', 'cross'],
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Two receivers run shallow crosses, passing within a yard of each other.',
          'A third route goes deep over the top (often a corner or post).',
          'A 4th and 5th may sit, swing, or go vertical for clear-out.',
        ],
      },
      {
        heading: 'Why it works',
        bullets: [
          'Vs man: defenders run into each other (legal pick).',
          'Vs zone: receivers find soft spots in the underneath.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Route rules',
        bullets: [
          'Mesh runners: 5–6 yards depth, look at QB once they pass each other.',
          'Vs zone: SIT in the open window.',
          'Vs man: KEEP RUNNING — outrun your defender.',
          'Backside corner/post: clears the safety so the cross can run free.',
        ],
      },
      {
        heading: 'QB read',
        bullets: [
          'Pre-snap: identify man or zone (single-high vs two-high, leverage).',
          'If man: throw the cross on the move.',
          'If zone: hit the receiver who sits down in the soft spot.',
          'If MOFC + safety drives: take the corner over the top.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Mesh point must be tight — under a yard apart.',
          'Receivers communicate top/bottom each play.',
          'Air Raid staple — Mike Leach made it the entire offense.',
        ],
      },
    ],
    bestVs: ['cov-0', 'cov-1'],
  },

  {
    id: 'pass-smash',
    diagram: smashDiagram,
    category: 'Pass',
    name: 'Smash',
    shortDesc: 'Hitch underneath, corner over the top. High-low on the corner.',
    level: 'Beginner',
    tags: ['high-low'],
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Outside receiver runs a 5-6 yard hitch.',
          'Inside receiver runs a corner route at 10-12 yards.',
          'Forces the corner to choose.',
        ],
      },
      {
        heading: 'Why it works',
        bullets: [
          'Cover 2 corner: if he sinks to the corner, throw the hitch.',
          'Cover 3 corner: if he stays deep, throw the hitch; if he comes up, throw the corner over him.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Route rules',
        bullets: [
          'Hitch: 5-6 yards, snap head around immediately.',
          'Corner: stem to 10, break at 45° to the sideline at 12-14.',
          'Backside: clear or comeback to give a checkdown.',
        ],
      },
      {
        heading: 'QB read',
        bullets: [
          '1. Read the CB on the snap.',
          '2. CB sinks → throw hitch.',
          '3. CB squats → throw corner.',
          '4. Vs Cover 3: hitch is the easy completion.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Hitch by a route at depth, not just a stop — separation matters.',
          'Corner route timing: ball thrown when WR is at 10, lands at 18.',
          'Pairs well with play-action — corner becomes a deep shot.',
        ],
      },
    ],
    bestVs: ['cov-2', 'cov-3', 'cov-4'],
  },

  {
    id: 'pass-stick',
    category: 'Pass',
    name: 'Stick',
    shortDesc: 'Quick triangle: stick, flat, vertical. Easy completions.',
    level: 'Beginner',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Outside WR runs vertical (clear out).',
          'Slot runs a 5-yard "stick" — break inside or out based on coverage.',
          'RB or TE runs a flat route.',
        ],
      },
      {
        heading: 'Why it works',
        bullets: [
          'Triangle stretch — vertical, in, and flat.',
          'Quick game — ball out in 1.5 seconds.',
          'Easy answer vs Cover 2 and Cover 3.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Route rules',
        bullets: [
          'Stick: 5 yards, settle vs zone, break out vs man.',
          'Flat: get to 3 yards quick, get vertical only on YAC.',
          'Vertical: clear the corner, take the top off.',
        ],
      },
      {
        heading: 'QB read',
        bullets: [
          'Read the flat defender (CB in C2, or OLB in C3).',
          'If he widens to the flat, throw the stick.',
          'If he sinks to the stick, throw the flat.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Tempo and footwork: 3-step drop, ball out.',
          'Slot must show pressure release vs man (sell vertical first).',
        ],
      },
    ],
    bestVs: ['cov-2', 'cov-3'],
  },

  {
    id: 'pass-flood',
    category: 'Pass',
    name: 'Flood (Sail)',
    shortDesc: 'Three routes at three different depths to one side. Beats zone.',
    level: 'Intermediate',
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Vertical from the outside.',
          'Sail (deep out / corner) at 12-15.',
          'Flat route at 3-5 yards.',
          'All three to the same side.',
        ],
      },
      {
        heading: 'Why it works',
        bullets: [
          'Three vertical-stretch routes — defense can’t cover all three with two zone defenders.',
          'Often paired with bootleg, putting the QB on the run.',
        ],
      },
    ],
    medium: [
      {
        heading: 'QB read (high-low)',
        bullets: [
          'Read the flat defender first.',
          'If he sits, throw the sail over him.',
          'If he gets depth, throw the flat under him.',
          'Vertical is a shot if the corner bites or matches the sail late.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Coaching points',
        bullets: [
          'Bootleg flood is a Shanahan/Packers staple.',
          'Sail must be at the right depth — 12-14 yards, no deeper.',
        ],
      },
    ],
    bestVs: ['cov-3', 'cov-4'],
  },
];
