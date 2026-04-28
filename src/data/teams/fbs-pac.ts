import type { Team } from '../../types';

export const pacTeams: Team[] = [
  {
    id: 'pac-oregon-state',
    name: 'Oregon State Beavers',
    league: 'D1',
    conference: 'Pac-12',
    offense: {
      scheme: 'Pro-style — run heavy',
      keyConcepts: ['12 personnel emphasis', 'Gap-scheme runs', 'Play-action shots'],
      famousPlayers: [],
      coach: 'Trent Bray',
    },
    defense: {
      scheme: '4-3 multiple',
      keyConcepts: ['Cover 3 base', 'Physical run D'],
      famousPlayers: [],
    },
    strengths: ['Run-game tradition', 'Physical identity'],
    weaknesses: ['Roster after Pac-12 fallout'],
    wrinkles: ['Heavy 12/13 personnel sets'],
  },
  {
    id: 'pac-washington-state',
    name: 'Washington State Cougars',
    league: 'D1',
    conference: 'Pac-12',
    offense: {
      scheme: 'Air Raid spread (Mike Leach legacy modernized)',
      keyConcepts: ['Spread shotgun base', 'Mesh + verticals', '4-wide / empty looks', 'Quick game'],
      famousPlayers: [],
      coach: 'Jake Dickert',
    },
    defense: {
      scheme: '3-3-5 multiple',
      keyConcepts: ['Cover 3 base', 'Aggressive blitz'],
      famousPlayers: [],
    },
    strengths: ['Air Raid identity remains potent', 'Coaching consistency'],
    weaknesses: ['Roster depth post-Pac-12 fallout'],
    wrinkles: ['Mesh + verticals + tempo — pure Air Raid menu'],
  },
];
