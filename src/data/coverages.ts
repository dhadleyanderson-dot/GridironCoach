import type { Lesson } from '../types';
import {
  cover0Diagram,
  cover1Diagram,
  cover2Diagram,
  cover3Diagram,
  cover4Diagram,
  cover6Diagram,
} from './diagrams';

export const coverages: Lesson[] = [
  {
    id: 'cov-1',
    diagram: cover1Diagram,
    category: 'Coverage',
    name: 'Cover 1',
    shortDesc: 'Man-to-man across the board with one deep safety.',
    level: 'Beginner',
    tags: ['man', 'single-high'],
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Every receiver has one defender locked on him.',
          'One free safety stays deep in the middle of the field.',
          'Often a "robber" or extra rusher is added.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'Lets the defense bring extra rushers (5 or 6).',
          'Tight, sticky coverage on every receiver.',
          'Great if your corners can win one-on-one.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Coverage assignments',
        bullets: [
          'CBs: man on outside WRs, usually with outside leverage.',
          'NB/Safety: man on slot, often with inside leverage and the deep safety as help.',
          'LBs: man on RB and TE based on the call (banjo, lock, or peel rules).',
          'FS: deep middle of the field, eyes on the QB, rob the post.',
        ],
      },
      {
        heading: 'Common variations',
        bullets: [
          'Cover 1 Robber — extra defender lurks at 8–10 yards reading the QB.',
          'Cover 1 Hole — usually a LB sits in the middle to take crossers.',
          'Cover 1 Lurk — DE drops out as the robber to disguise.',
        ],
      },
      {
        heading: 'Tells before the snap',
        bullets: [
          'Single high safety in the middle of the field.',
          'Corners pressed or off but squared up on a WR.',
          'LBs walked out over slot/TE.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Why it works',
        body: 'Cover 1 puts a defender on every receiver and frees the box for an extra rusher or run defender. The single-high safety is a backstop on deep balls and the post.',
      },
      {
        heading: 'Where it breaks',
        bullets: [
          'Pick concepts (mesh, rub routes, switch releases) — defenders run into each other.',
          'Crossers vs man — hard to chase a fast receiver across the field.',
          'Vertical from the slot vs the FS — the post becomes a 1-on-1 with the safety.',
          'Mobile QBs — once the rush is beat, no eyes on him in coverage.',
        ],
      },
      {
        heading: 'Coaching points',
        bullets: [
          'Corners need to play technique, not freelance — outside leverage is sacred.',
          'Banjo (in-out) calls between LBs and slots are how you survive picks.',
          'FS must keep depth — the worst rep is getting beat over the top.',
        ],
      },
    ],
    beatenBy: ['pass-mesh', 'pass-smash'],
    beats: ['form-empty'],
  },

  {
    id: 'cov-2',
    diagram: cover2Diagram,
    category: 'Coverage',
    name: 'Cover 2',
    shortDesc: 'Two deep safeties split the field, five underneath defenders.',
    level: 'Beginner',
    tags: ['zone', 'two-high'],
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Two safeties split the deep field in half.',
          'Five defenders cover underneath zones.',
          'Corners play the flat, not deep.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'Strong vs short and intermediate routes.',
          'Helps stop quick game and bubble screens with corners flat.',
          'Two safeties protect against deep shots.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Coverage assignments',
        bullets: [
          'CBs: jam the WR, then sink to the flat — eyes on #2 to the flat.',
          'OLBs: hook/curl zones, drop 10–12 yards inside the numbers.',
          'MLB: hook to middle, carries vertical of #3.',
          'Safeties: split the field in half, deep half each, top down.',
        ],
      },
      {
        heading: 'Common variations',
        bullets: [
          'Tampa 2 — MLB runs to deep middle as a 3rd "deep" defender.',
          'Cover 2 Man (2-Man) — corners play man with safety help over the top.',
          'Palms / 2-Read — corners read #2; if #2 goes flat, jump #1.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Why it works',
        body: 'Two-high removes deep shots, corners crashing the flat take away quick game, and the 5 underneath zones constrict the intermediate windows.',
      },
      {
        heading: 'Where it breaks',
        bullets: [
          'Four verts — one safety, two seam threats. Pick your poison.',
          'Smash concepts — corner has to choose flat or hitch-corner.',
          'Strong inside run game — only 6 in the box.',
          'Deep middle in basic Cover 2 (not Tampa) is open about 18+ yards.',
        ],
      },
      {
        heading: 'Coaching points',
        bullets: [
          'Corner technique: jam, then re-route #1 and gain depth into the flat.',
          'Safeties: top-down on #2 going vertical — never get out-leveraged.',
          'MLB in Tampa: he is the 3rd deep defender, must read pass and turn run.',
        ],
      },
    ],
    beatenBy: ['pass-four-verts', 'pass-smash', 'run-power'],
  },

  {
    id: 'cov-3',
    diagram: cover3Diagram,
    category: 'Coverage',
    name: 'Cover 3',
    shortDesc: 'Three deep, four underneath. Single-high zone.',
    level: 'Beginner',
    tags: ['zone', 'single-high'],
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'The deep field is split into thirds — covered by 3 defenders.',
          'Four defenders cover underneath zones.',
          'One safety is in the middle deep.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'Great vs deep shots — three deep defenders.',
          'Lets you keep 8 in the box vs the run.',
          'Easy rules for young defenses.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Coverage assignments',
        bullets: [
          'CBs: deep outside thirds, bail at the snap.',
          'FS: deep middle third.',
          'SS: rolls down to the flat or curl-flat (often the strong side).',
          'LBs: hook/curl and curl-flat zones underneath.',
        ],
      },
      {
        heading: 'Common variations',
        bullets: [
          'Cover 3 Cloud — corner sinks to flat, safety rolls to deep third.',
          'Cover 3 Buzz — safety drops to hook, the flat is a CB or NB.',
          'Pattern Match (Rip/Liz, Sky/Buzz) — defenders match routes within their zones (Seattle / Pete Carroll style).',
        ],
      },
    ],
    deep: [
      {
        heading: 'Why it works',
        body: 'Three deep defenders make it very hard to win a vertical 1-on-1. With pattern match, the underneath zones tighten as routes declare.',
      },
      {
        heading: 'Where it breaks',
        bullets: [
          'Four verts — the seams between deep thirds are stress points.',
          'Smash, double slants — outside CB has to commit deep, the flat is open.',
          'Deep crossers from #2 — beat the safety in the middle.',
          'Power and counter runs at the rolled-down safety.',
        ],
      },
      {
        heading: 'Coaching points',
        bullets: [
          'CBs: deep third belongs to you — never get beat over the top.',
          'Hook defenders: get under the dig, wall #2 vertical.',
          'Rolled safety: must be a run-first player.',
        ],
      },
    ],
    beatenBy: ['pass-four-verts', 'pass-smash', 'run-power'],
  },

  {
    id: 'cov-4',
    diagram: cover4Diagram,
    category: 'Coverage',
    name: 'Cover 4 (Quarters)',
    shortDesc: 'Four deep defenders, three underneath. Pattern-matched.',
    level: 'Intermediate',
    tags: ['zone', 'pattern-match', 'two-high'],
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Four defenders split the deep field into quarters.',
          'Three defenders cover underneath.',
          'Looks like zone, plays like man on vertical routes.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'Great vs the run — safeties become extra defenders if WRs run short routes.',
          'Strong vs deep shots — 4 defenders deep.',
          'Pattern matching makes it stingy vs verticals.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Coverage assignments',
        bullets: [
          'CBs: read #1 — vertical past 8 yards = man, otherwise sink/help.',
          'Safeties: read #2 — vertical past 8 yards = man on #2, otherwise rob #1 or come down on the run.',
          'LBs: cover hook/curl underneath, wall any crossers, fit the run.',
        ],
      },
      {
        heading: 'Common variations',
        bullets: [
          'MOD (Man Only on Deep) — safeties only carry #2 if vertical.',
          'Cover 4 Solo — single-side bracket on the X receiver.',
          'Saban / Belichick style "Rip/Liz" tags adjust to formations.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Why it works',
        body: 'Quarters lets safeties play as extra force defenders vs the run, and as deep cap on verticals. It’s why college defenses live in it.',
      },
      {
        heading: 'Where it breaks',
        bullets: [
          'Smash and high-low concepts — CB has man rules with no underneath help.',
          'Mesh and shallow crossers — LBs have a lot of grass to defend.',
          'RPOs that read the safety — if he triggers down, throw the slant behind him.',
        ],
      },
      {
        heading: 'Coaching points',
        bullets: [
          'Safety triggers are everything — wrong read = 6.',
          'CB outside leverage on #1 to push him into the safety.',
          'LBs must fit downhill on run, then flip on play-action.',
        ],
      },
    ],
    beatenBy: ['pass-mesh', 'pass-smash', 'run-zone'],
  },

  {
    id: 'cov-0',
    diagram: cover0Diagram,
    category: 'Coverage',
    name: 'Cover 0',
    shortDesc: 'Pure man, no deep safety. All-out blitz.',
    level: 'Intermediate',
    tags: ['man', 'blitz'],
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'Every eligible receiver is in man coverage.',
          'No safety help anywhere.',
          'Defense rushes more than the offense can block.',
        ],
      },
      {
        heading: 'Why teams run it',
        bullets: [
          'To force a quick throw or a sack.',
          'Best on 3rd-and-medium or in the red zone.',
        ],
      },
    ],
    medium: [
      {
        heading: 'Coverage assignments',
        bullets: [
          'CBs: man on #1 each side, often pressed.',
          'NB/Safety: man on slot.',
          'LBs/extra DBs: man on RB, TE — anyone who could release.',
          'Everyone else rushes the QB.',
        ],
      },
      {
        heading: 'Common tells',
        bullets: [
          'No safeties on the back end pre-snap.',
          'LBs and DBs walked up over every receiver.',
          '6 or 7 defenders showing rush.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Why it works',
        body: 'You bring more pass rushers than the offense can block. The QB has to throw quick, and tight man coverage takes away the easy answers.',
      },
      {
        heading: 'Where it breaks',
        bullets: [
          'Hot routes — slants, quick outs, sight adjustments.',
          'Pick concepts and rubs — any contact wins.',
          'Mobile QB — once he escapes, no help.',
          'Empty sets that force a defender to cover a back vertical.',
        ],
      },
      {
        heading: 'Coaching points',
        bullets: [
          'Pressure must be timed — too slow and any vertical wins.',
          'Defenders must squeeze inside leverage on slants.',
        ],
      },
    ],
    beatenBy: ['pass-mesh', 'form-empty'],
  },

  {
    id: 'cov-6',
    diagram: cover6Diagram,
    category: 'Coverage',
    name: 'Cover 6 (Quarter-Quarter-Half)',
    shortDesc: 'Quarters to one side, Cover 2 to the other.',
    level: 'Advanced',
    tags: ['split-field', 'two-high'],
    simple: [
      {
        heading: 'The basics',
        bullets: [
          'One side of the field plays Quarters (Cover 4).',
          'The other side plays Cover 2 (corner flat, safety deep half).',
          'Used to attack specific formations or boundary/field looks.',
        ],
      },
    ],
    medium: [
      {
        heading: 'How it’s called',
        bullets: [
          'Usually Cover 2 to the boundary (short side), Quarters to the field.',
          'Lets the defense "shrink" the boundary while playing run support to the field.',
          'Often paired with formation checks based on TE/Trips alignment.',
        ],
      },
    ],
    deep: [
      {
        heading: 'Why it works',
        body: 'Cover 6 marries the strengths of two-high zones. The boundary corner can squat (Cover 2) and the field side can pattern-match (Quarters), giving the defense flexible answers vs trips and 3x1.',
      },
      {
        heading: 'Where it breaks',
        bullets: [
          'Concepts that attack the seam between the two structures.',
          'Trips checks that misalign the defense pre-snap.',
        ],
      },
    ],
    beatenBy: ['pass-four-verts'],
  },
];
