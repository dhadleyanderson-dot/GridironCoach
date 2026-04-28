import type { Team } from '../../types';
import { nflTeams } from './nfl';
import { secTeams } from './fbs-sec';
import { bigTenTeams } from './fbs-bigten';
import { big12Teams } from './fbs-big12';
import { accTeams } from './fbs-acc';
import { aacTeams } from './fbs-aac';
import { mwcTeams } from './fbs-mwc';
import { cusaTeams } from './fbs-cusa';
import { macTeams } from './fbs-mac';
import { sunBeltTeams } from './fbs-sunbelt';
import { pacTeams } from './fbs-pac';
import { independentTeams } from './fbs-independents';

export const teams: Team[] = [
  ...nflTeams,
  ...secTeams,
  ...bigTenTeams,
  ...big12Teams,
  ...accTeams,
  ...aacTeams,
  ...mwcTeams,
  ...cusaTeams,
  ...macTeams,
  ...sunBeltTeams,
  ...pacTeams,
  ...independentTeams,
];

export {
  nflTeams,
  secTeams,
  bigTenTeams,
  big12Teams,
  accTeams,
  aacTeams,
  mwcTeams,
  cusaTeams,
  macTeams,
  sunBeltTeams,
  pacTeams,
  independentTeams,
};
