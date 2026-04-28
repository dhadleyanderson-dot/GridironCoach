import type { QuizQuestion } from '../types';
import {
  cover0Diagram,
  cover1Diagram,
  cover2Diagram,
  cover3Diagram,
  cover4Diagram,
  cover6Diagram,
  emptyDiagram,
  trips,
} from './diagrams';

export const quizzes: QuizQuestion[] = [
  {
    id: 'q-cov-1',
    topicId: 'cov-1',
    category: 'Coverage',
    prompt:
      'The defense shows ONE safety deep in the middle, corners squared up on receivers, and a LB walked out over the slot. Most likely coverage?',
    options: [
      { text: 'Cover 2' },
      { text: 'Cover 1', correct: true },
      { text: 'Cover 4 (Quarters)' },
      { text: 'Cover 0' },
    ],
    explain:
      'One high safety + man leverage on every receiver = Cover 1. If both safeties were deep, it would be Cover 2 or 4; if there was NO deep safety, it would be Cover 0.',
  },
  {
    id: 'q-cov-2',
    topicId: 'cov-2',
    category: 'Coverage',
    prompt:
      'Two safeties are each aligned 12+ yards deep, splitting the hashes. Corners are in press but look to jam and sink. What coverage?',
    options: [
      { text: 'Cover 3 Buzz' },
      { text: 'Cover 1 Robber' },
      { text: 'Cover 2', correct: true },
      { text: 'Cover 6' },
    ],
    explain:
      'Two deep safeties splitting the field + corners jamming and dropping to the flat = Cover 2. Each safety takes a deep half; CBs are flat defenders.',
  },
  {
    id: 'q-cov-3',
    topicId: 'cov-3',
    category: 'Coverage',
    prompt:
      'One deep safety in the middle. One corner bails immediately. The strong safety rotates down toward the flat. What are you seeing?',
    options: [
      { text: 'Cover 3 (Sky)', correct: true },
      { text: 'Cover 4' },
      { text: 'Cover 2 Man' },
      { text: 'Cover 0' },
    ],
    explain:
      'Single-high safety with an SS rotating down = classic Cover 3 Sky. CBs take the deep outside thirds, the rolled safety plays curl-flat, FS takes the deep middle.',
  },
  {
    id: 'q-counter-c3',
    category: 'Coverage',
    prompt:
      'The defense is playing Cover 3. Which pass concept is a classic answer to stress the deep thirds?',
    options: [
      { text: 'Four Verticals', correct: true },
      { text: 'Stick' },
      { text: 'Flat-Curl combo' },
      { text: 'Screen' },
    ],
    explain:
      'Four Verts forks the seams. Cover 3 has 3 deep defenders, but 4 verticals means one seam is always 1-on-1 with the safety. Smash also works because the outside third defender is conflicted.',
  },
  {
    id: 'q-formation-empty',
    topicId: 'form-empty',
    category: 'Formation',
    prompt: 'Biggest strength of Empty formation?',
    options: [
      { text: 'Downhill power running game' },
      { text: 'Forces the defense to show pressure and coverage', correct: true },
      { text: 'Extra pass protection from the RB' },
      { text: 'Easy to run play-action' },
    ],
    explain:
      'Empty forces every defender into a role. If the defense brings a 6th rusher, somebody is uncovered — that’s your hot throw. It is NOT good for running or protection.',
  },
  {
    id: 'q-run-zone',
    topicId: 'run-inside-zone',
    category: 'Run',
    prompt:
      'In Inside Zone, the RB has three potential reads. Which are they?',
    options: [
      { text: 'Dive, fake, pitch' },
      { text: 'Bang, bend, bounce', correct: true },
      { text: 'Read, pull, give' },
      { text: 'Kick, lead, seal' },
    ],
    explain:
      'The RB presses the playside A-gap and reads: BANG (hit playside), BEND (cutback to backside A), or BOUNCE (take it outside). One cut, get north.',
  },
  {
    id: 'q-run-power',
    topicId: 'run-power',
    category: 'Run',
    prompt: 'In Power, who is the key blocker leading through the hole?',
    options: [
      { text: 'The center' },
      { text: 'The playside tackle' },
      { text: 'The backside (pulling) guard', correct: true },
      { text: 'The quarterback' },
    ],
    explain:
      'Power is a gap scheme: down blocks + kick out + pulling guard from the backside. The pulling guard wraps around and leads the RB through the hole.',
  },
  {
    id: 'q-pass-mesh',
    topicId: 'pass-mesh',
    category: 'Pass',
    prompt:
      'Mesh is most devastating against which coverage family?',
    options: [
      { text: 'Cover 2' },
      { text: 'Cover 3' },
      { text: 'Cover 4 (Quarters)' },
      { text: 'Man coverage (Cover 0 / Cover 1)', correct: true },
    ],
    explain:
      'The two shallow crossers pass each other at 5-6 yards — defenders in man coverage collide. Vs zone it still works but receivers have to SIT in windows instead of running to daylight.',
  },
  {
    id: 'q-pass-smash',
    topicId: 'pass-smash',
    category: 'Pass',
    prompt:
      'In Smash, who is the QB reading?',
    options: [
      { text: 'The free safety' },
      { text: 'The middle linebacker' },
      { text: 'The cornerback', correct: true },
      { text: 'The defensive end' },
    ],
    explain:
      'Smash is a high-low on the CORNER. If he sinks to the corner route, throw the hitch. If he squats on the hitch, throw the corner route over him.',
  },
  {
    id: 'q-team-packers',
    topicId: 'gb-packers',
    category: 'Team',
    prompt:
      'The Packers’ offense under Matt LaFleur lives in which scheme family?',
    options: [
      { text: 'Air Raid' },
      { text: 'Shanahan-tree wide zone / play-action', correct: true },
      { text: 'Power-gap Pro Style' },
      { text: 'Triple-option' },
    ],
    explain:
      'LaFleur is a Sean McVay/Shanahan disciple. Outside zone is the base, with booted play-action, motion, and crossers off the run action.',
  },
  {
    id: 'q-counter-c1',
    category: 'Coverage',
    prompt: 'Best general answer to Cover 1 (man + single high)?',
    options: [
      { text: 'Four verticals' },
      { text: 'Mesh / pick concepts', correct: true },
      { text: 'Stick' },
      { text: 'Screen to the backside' },
    ],
    explain:
      'Man-to-man means defenders can be rubbed off. Mesh, drive, and stack/bunch releases create natural picks. Verts can work but each matchup is 1-on-1.',
  },

  // ── Picture quizzes ──────────────────────────────────────────
  {
    id: 'qpic-cov-3',
    topicId: 'cov-3',
    category: 'Coverage',
    prompt: 'Identify the coverage shown.',
    diagram: { ...cover3Diagram, caption: undefined },
    options: [
      { text: 'Cover 2' },
      { text: 'Cover 3', correct: true },
      { text: 'Cover 4 (Quarters)' },
      { text: 'Cover 0' },
    ],
    explain:
      'Three deep defenders splitting the field into thirds and a strong-safety rolled down to the flat = Cover 3. The single-high look + rolled SS is the giveaway.',
  },
  {
    id: 'qpic-cov-2',
    topicId: 'cov-2',
    category: 'Coverage',
    prompt: 'Identify the coverage shown.',
    diagram: { ...cover2Diagram, caption: undefined },
    options: [
      { text: 'Cover 1' },
      { text: 'Cover 2', correct: true },
      { text: 'Cover 3' },
      { text: 'Cover 6' },
    ],
    explain:
      'Two safeties evenly splitting the deep halves with corners in the flat = Cover 2. Five underneath defenders sit in hook/curl/flat zones.',
  },
  {
    id: 'qpic-cov-1',
    topicId: 'cov-1',
    category: 'Coverage',
    prompt: 'Identify the coverage shown.',
    diagram: { ...cover1Diagram, caption: undefined },
    options: [
      { text: 'Cover 0' },
      { text: 'Cover 1', correct: true },
      { text: 'Cover 2' },
      { text: 'Cover 4 (Quarters)' },
    ],
    explain:
      'One free safety in the deep middle and every receiver matched up man = Cover 1. If the FS were missing too, it would be Cover 0.',
  },
  {
    id: 'qpic-cov-4',
    topicId: 'cov-4',
    category: 'Coverage',
    prompt: 'Identify the coverage shown.',
    diagram: { ...cover4Diagram, caption: undefined },
    options: [
      { text: 'Cover 2' },
      { text: 'Cover 3' },
      { text: 'Cover 4 (Quarters)', correct: true },
      { text: 'Cover 6' },
    ],
    explain:
      'Four defenders splitting the deep field into quarters (CB / SS / FS / CB) = Quarters. Safeties read #2 and play vertical-or-rob.',
  },
  {
    id: 'qpic-cov-0',
    topicId: 'cov-0',
    category: 'Coverage',
    prompt: 'Identify the coverage shown.',
    diagram: { ...cover0Diagram, caption: undefined },
    options: [
      { text: 'Cover 1' },
      { text: 'Cover 0', correct: true },
      { text: 'Cover 2 Man' },
      { text: 'Cover 3 Buzz' },
    ],
    explain:
      'No deep safety anywhere — pure man across the board with extra rushers = Cover 0. Every blitzer is unblocked unless the offense has a hot answer.',
  },
  {
    id: 'qpic-cov-6',
    topicId: 'cov-6',
    category: 'Coverage',
    prompt: 'Identify the coverage shown.',
    diagram: { ...cover6Diagram, caption: undefined },
    options: [
      { text: 'Cover 4 (Quarters)' },
      { text: 'Cover 2' },
      { text: 'Cover 6', correct: true },
      { text: 'Cover 3 Cloud' },
    ],
    explain:
      'Quarters to one side, Cover 2 to the other = Cover 6 (Quarter-Quarter-Half). Usually played with C2 to the boundary and Quarters to the field.',
  },
  {
    id: 'qpic-form-empty',
    topicId: 'form-empty',
    category: 'Formation',
    prompt: 'What offensive formation is shown?',
    diagram: { ...emptyDiagram, caption: undefined },
    options: [
      { text: 'Singleback', },
      { text: 'Empty', correct: true },
      { text: 'Trips', },
      { text: 'Pistol', },
    ],
    explain:
      'No back in the backfield, all five eligibles split out = Empty. Forces the defense to declare coverage and removes a blocker.',
  },
  {
    id: 'qpic-form-trips',
    topicId: 'form-trips',
    category: 'Formation',
    prompt: 'What offensive formation is shown?',
    diagram: { ...trips, caption: undefined },
    options: [
      { text: 'Empty', },
      { text: 'Singleback', },
      { text: 'Trips', correct: true },
      { text: 'I-formation', },
    ],
    explain:
      'Three receivers stacked to one side with an X iso to the other = Trips. Creates leverage problems — defenses must check coverage to handle the 3x1.',
  },
];
