import type { Depth, TimeBudget } from '../types';

export function depthForTime(time: TimeBudget): Depth {
  if (time <= 2) return 'Simple';
  if (time <= 10) return 'Medium';
  return 'Deep';
}
