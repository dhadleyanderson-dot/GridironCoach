import type { Team } from '../../types';

export const independentTeams: Team[] = [
  {
    id: 'ind-notre-dame',
    name: 'Notre Dame Fighting Irish',
    league: 'D1',
    conference: 'Independent',
    offense: {
      scheme: 'Mike Denbrock pro-style spread (Joe Moorhead tree)',
      keyConcepts: ['11/12 personnel mix', 'Inside zone + power', 'Play-action shots', 'Designed QB run packages'],
      famousPlayers: ['Riley Leonard', 'Jeremiyah Love', 'Jadarian Price'],
      coach: 'Marcus Freeman / Mike Denbrock (OC)',
    },
    defense: {
      scheme: 'Al Golden 3-4 multiple, NFL-style',
      keyConcepts: ['Pattern match coverage', 'Multiple front looks', 'Disguised pressure'],
      famousPlayers: ['Howard Cross III (alum)', 'Xavier Watts (alum)'],
      coordinator: 'Al Golden',
    },
    strengths: ['NFL-level scheme on both sides', 'OL/DL development', 'Recruiting reach as Independent'],
    weaknesses: ['Strength of schedule debates as Independent'],
    wrinkles: ['Designed QB run packages built around mobile QB', 'NFL-style zone-coverage rotations'],
  },
  {
    id: 'ind-uconn',
    name: 'UConn Huskies',
    league: 'D1',
    conference: 'Independent',
    offense: {
      scheme: 'Pro-style spread',
      keyConcepts: ['11 personnel base', 'Inside zone + RPO', 'Quick game'],
      famousPlayers: [],
      coach: 'Jim Mora Jr.',
    },
    defense: {
      scheme: '4-2-5 multiple',
      keyConcepts: ['Cover 3 base', 'Aggressive pressure'],
      famousPlayers: [],
    },
    strengths: ['Coaching reset under Mora'],
    weaknesses: ['Roster building'],
    wrinkles: ['Independent scheduling lets them play unique opponents'],
  },
];
