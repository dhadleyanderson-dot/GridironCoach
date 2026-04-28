import type { Diagram, DiagramPlayer } from '../types';

// Standard 11 personnel offense, gun, used as "the look" the defense reacts to.
const offense11: DiagramPlayer[] = [
  { side: 'O', label: 'X', x: 30, y: 140 },
  { side: 'O', label: 'Z', x: 290, y: 140 },
  { side: 'O', label: 'SL', x: 100, y: 140 },
  { side: 'O', label: 'TE', x: 220, y: 145 },
  { side: 'O', label: 'OL', x: 130, y: 145 },
  { side: 'O', label: 'OL', x: 145, y: 145 },
  { side: 'O', label: 'C', x: 160, y: 145 },
  { side: 'O', label: 'OL', x: 175, y: 145 },
  { side: 'O', label: 'OL', x: 190, y: 145 },
  { side: 'O', label: 'QB', x: 160, y: 175 },
  { side: 'O', label: 'RB', x: 160, y: 200 },
];

// Standard DL 4-man front
const dl4: DiagramPlayer[] = [
  { side: 'D', label: 'DE', x: 122, y: 110 },
  { side: 'D', label: 'DT', x: 148, y: 110 },
  { side: 'D', label: 'DT', x: 175, y: 110 },
  { side: 'D', label: 'DE', x: 200, y: 110 },
];

export const cover1Diagram: Diagram = {
  caption: 'Cover 1 — single-high man, blitz nickel walked up.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'CB', x: 30, y: 115 },
    { side: 'D', label: 'CB', x: 290, y: 115 },
    { side: 'D', label: 'NB', x: 100, y: 115 },
    { side: 'D', label: 'M', x: 145, y: 95 },
    { side: 'D', label: 'W', x: 230, y: 100 },
    { side: 'D', label: 'FS', x: 160, y: 35 },
  ],
  zones: [{ x: 110, y: 15, w: 100, h: 35, label: 'FS deep middle' }],
};

export const cover2Diagram: Diagram = {
  caption: 'Cover 2 — two deep halves, 5 underneath.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'CB', x: 30, y: 110 },
    { side: 'D', label: 'CB', x: 290, y: 110 },
    { side: 'D', label: 'W', x: 105, y: 95 },
    { side: 'D', label: 'M', x: 160, y: 95 },
    { side: 'D', label: 'S', x: 215, y: 95 },
    { side: 'D', label: 'FS', x: 90, y: 35 },
    { side: 'D', label: 'SS', x: 230, y: 35 },
  ],
  zones: [
    { x: 4, y: 12, w: 156, h: 40, label: 'FS half' },
    { x: 160, y: 12, w: 156, h: 40, label: 'SS half' },
  ],
};

export const cover3Diagram: Diagram = {
  caption: 'Cover 3 — three deep thirds, SS rolled to flat.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'CB', x: 35, y: 70 },
    { side: 'D', label: 'CB', x: 285, y: 70 },
    { side: 'D', label: 'FS', x: 160, y: 35 },
    { side: 'D', label: 'SS', x: 240, y: 100 },
    { side: 'D', label: 'W', x: 100, y: 95 },
    { side: 'D', label: 'M', x: 160, y: 95 },
  ],
  zones: [
    { x: 4, y: 12, w: 104, h: 40, label: 'CB' },
    { x: 108, y: 12, w: 104, h: 40, label: 'FS' },
    { x: 212, y: 12, w: 104, h: 40, label: 'CB' },
  ],
};

export const cover4Diagram: Diagram = {
  caption: 'Cover 4 (Quarters) — four deep, three under, pattern-matched.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'CB', x: 35, y: 60 },
    { side: 'D', label: 'CB', x: 285, y: 60 },
    { side: 'D', label: 'SS', x: 105, y: 60 },
    { side: 'D', label: 'FS', x: 215, y: 60 },
    { side: 'D', label: 'W', x: 130, y: 100 },
    { side: 'D', label: 'M', x: 160, y: 100 },
    { side: 'D', label: 'S', x: 195, y: 100 },
  ],
  zones: [
    { x: 4, y: 12, w: 78, h: 38, label: 'CB' },
    { x: 82, y: 12, w: 78, h: 38, label: 'SS' },
    { x: 160, y: 12, w: 78, h: 38, label: 'FS' },
    { x: 238, y: 12, w: 78, h: 38, label: 'CB' },
  ],
};

export const cover0Diagram: Diagram = {
  caption: 'Cover 0 — pure man, no deep safety, all-out blitz.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'CB', x: 30, y: 110 },
    { side: 'D', label: 'CB', x: 290, y: 110 },
    { side: 'D', label: 'NB', x: 100, y: 110 },
    { side: 'D', label: 'M', x: 145, y: 100 },
    { side: 'D', label: 'W', x: 220, y: 105 },
    { side: 'D', label: '$', x: 215, y: 75 },
    { side: 'D', label: 'B', x: 100, y: 75 },
  ],
};

export const cover6Diagram: Diagram = {
  caption: 'Cover 6 — Quarters to the field, Cover 2 to the boundary.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'CB', x: 35, y: 75 },
    { side: 'D', label: 'CB', x: 285, y: 105 },
    { side: 'D', label: 'SS', x: 105, y: 60 },
    { side: 'D', label: 'FS', x: 220, y: 35 },
    { side: 'D', label: 'W', x: 130, y: 100 },
    { side: 'D', label: 'M', x: 175, y: 100 },
  ],
  zones: [
    { x: 4, y: 12, w: 78, h: 38, label: 'CB ¼' },
    { x: 82, y: 12, w: 78, h: 38, label: 'SS ¼' },
    { x: 160, y: 12, w: 156, h: 38, label: 'FS half (C2)' },
  ],
};

// Formations
export const singlebackDiagram: Diagram = {
  caption: 'Singleback — 11 personnel, 1 RB, 1 TE, 3 WR.',
  players: offense11,
};

export const shotgunDiagram: Diagram = {
  caption: 'Shotgun spread — QB 5 yards back, RB beside him.',
  players: [
    { side: 'O', label: 'X', x: 25, y: 140 },
    { side: 'O', label: 'Z', x: 295, y: 140 },
    { side: 'O', label: 'H', x: 70, y: 140 },
    { side: 'O', label: 'Y', x: 250, y: 140 },
    { side: 'O', label: 'OL', x: 130, y: 145 },
    { side: 'O', label: 'OL', x: 145, y: 145 },
    { side: 'O', label: 'C', x: 160, y: 145 },
    { side: 'O', label: 'OL', x: 175, y: 145 },
    { side: 'O', label: 'OL', x: 190, y: 145 },
    { side: 'O', label: 'QB', x: 160, y: 195 },
    { side: 'O', label: 'RB', x: 195, y: 195 },
  ],
};

export const emptyDiagram: Diagram = {
  caption: 'Empty — 5 wide, no back in the backfield.',
  players: [
    { side: 'O', label: 'X', x: 20, y: 140 },
    { side: 'O', label: 'H', x: 65, y: 140 },
    { side: 'O', label: 'Y', x: 105, y: 140 },
    { side: 'O', label: 'F', x: 245, y: 140 },
    { side: 'O', label: 'Z', x: 295, y: 140 },
    { side: 'O', label: 'OL', x: 130, y: 145 },
    { side: 'O', label: 'OL', x: 145, y: 145 },
    { side: 'O', label: 'C', x: 160, y: 145 },
    { side: 'O', label: 'OL', x: 175, y: 145 },
    { side: 'O', label: 'OL', x: 190, y: 145 },
    { side: 'O', label: 'QB', x: 160, y: 195 },
  ],
};

export const iFormDiagram: Diagram = {
  caption: 'I-formation — QB under center, FB and RB stacked.',
  players: [
    { side: 'O', label: 'X', x: 30, y: 140 },
    { side: 'O', label: 'Z', x: 290, y: 140 },
    { side: 'O', label: 'TE', x: 220, y: 145 },
    { side: 'O', label: 'OL', x: 130, y: 145 },
    { side: 'O', label: 'OL', x: 145, y: 145 },
    { side: 'O', label: 'C', x: 160, y: 145 },
    { side: 'O', label: 'OL', x: 175, y: 145 },
    { side: 'O', label: 'OL', x: 190, y: 145 },
    { side: 'O', label: 'QB', x: 160, y: 165 },
    { side: 'O', label: 'FB', x: 160, y: 190 },
    { side: 'O', label: 'RB', x: 160, y: 215 },
  ],
};

export const trips: Diagram = {
  caption: 'Trips — three receivers stacked to one side.',
  players: [
    { side: 'O', label: 'X', x: 30, y: 140 },
    { side: 'O', label: 'H', x: 230, y: 140 },
    { side: 'O', label: 'Y', x: 260, y: 140 },
    { side: 'O', label: 'Z', x: 295, y: 140 },
    { side: 'O', label: 'OL', x: 130, y: 145 },
    { side: 'O', label: 'OL', x: 145, y: 145 },
    { side: 'O', label: 'C', x: 160, y: 145 },
    { side: 'O', label: 'OL', x: 175, y: 145 },
    { side: 'O', label: 'OL', x: 190, y: 145 },
    { side: 'O', label: 'QB', x: 160, y: 175 },
    { side: 'O', label: 'RB', x: 160, y: 200 },
  ],
};

export const pistolDiagram: Diagram = {
  caption: 'Pistol — QB ~4 yards back, RB directly behind him.',
  players: [
    { side: 'O', label: 'X', x: 30, y: 140 },
    { side: 'O', label: 'Z', x: 290, y: 140 },
    { side: 'O', label: 'SL', x: 100, y: 140 },
    { side: 'O', label: 'TE', x: 220, y: 145 },
    { side: 'O', label: 'OL', x: 130, y: 145 },
    { side: 'O', label: 'OL', x: 145, y: 145 },
    { side: 'O', label: 'C', x: 160, y: 145 },
    { side: 'O', label: 'OL', x: 175, y: 145 },
    { side: 'O', label: 'OL', x: 190, y: 145 },
    { side: 'O', label: 'QB', x: 160, y: 180 },
    { side: 'O', label: 'RB', x: 160, y: 210 },
  ],
};

// Run schemes
export const insideZoneDiagram: Diagram = {
  caption: 'Inside Zone — OL steps playside, RB reads the first DL covered backside.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'M', x: 160, y: 90 },
    { side: 'D', label: 'W', x: 110, y: 95 },
    { side: 'D', label: 'S', x: 215, y: 95 },
  ],
  routes: [
    { d: 'M 160 195 Q 200 175, 215 145' },
    { d: 'M 130 145 Q 140 130, 150 115', dashed: true },
    { d: 'M 175 145 Q 185 130, 200 115', dashed: true },
  ],
};

export const powerDiagram: Diagram = {
  caption: 'Power — playside down blocks, backside guard pulls and kicks the EMOL.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'M', x: 160, y: 90 },
    { side: 'D', label: 'W', x: 110, y: 95 },
    { side: 'D', label: 'S', x: 215, y: 95 },
  ],
  routes: [
    { d: 'M 160 200 Q 190 165, 220 130' },
    { d: 'M 145 145 Q 175 135, 205 118', dashed: true },
  ],
};

// Pass concepts
export const meshDiagram: Diagram = {
  caption: 'Mesh — two crossing routes meeting at 6 yards under the linebackers.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'CB', x: 30, y: 115 },
    { side: 'D', label: 'CB', x: 290, y: 115 },
    { side: 'D', label: 'M', x: 160, y: 90 },
    { side: 'D', label: 'W', x: 110, y: 95 },
    { side: 'D', label: 'S', x: 215, y: 95 },
    { side: 'D', label: 'FS', x: 160, y: 30 },
  ],
  routes: [
    { d: 'M 30 140 Q 100 115, 290 90' },
    { d: 'M 290 140 Q 220 115, 30 90' },
  ],
};

export const fourVertsDiagram: Diagram = {
  caption: 'Four Verticals — all four eligible WRs run vertical, attacking the seams.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'CB', x: 35, y: 70 },
    { side: 'D', label: 'CB', x: 285, y: 70 },
    { side: 'D', label: 'FS', x: 160, y: 30 },
    { side: 'D', label: 'SS', x: 240, y: 100 },
    { side: 'D', label: 'M', x: 160, y: 95 },
  ],
  routes: [
    { d: 'M 30 140 L 30 30' },
    { d: 'M 100 140 L 100 30' },
    { d: 'M 220 145 L 220 30' },
    { d: 'M 290 140 L 290 30' },
  ],
};

export const smashDiagram: Diagram = {
  caption: 'Smash — outside hitch with corner route over the top. Stresses C2 / C3.',
  players: [
    ...offense11,
    ...dl4,
    { side: 'D', label: 'CB', x: 35, y: 70 },
    { side: 'D', label: 'CB', x: 285, y: 70 },
    { side: 'D', label: 'FS', x: 160, y: 30 },
    { side: 'D', label: 'SS', x: 240, y: 100 },
  ],
  routes: [
    { d: 'M 290 140 L 290 115' },
    { d: 'M 220 145 Q 260 100, 295 50' },
  ],
};
