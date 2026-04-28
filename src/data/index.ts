import { coverages } from './coverages';
import { formations } from './formations';
import { runs } from './runs';
import { passes } from './passes';
import { teams } from './teams';
import { quizzes } from './quizzes';
import type { Lesson, TopicCategory } from '../types';

export const allLessons: Lesson[] = [
  ...coverages,
  ...formations,
  ...runs,
  ...passes,
];

export function lessonById(id: string): Lesson | undefined {
  return allLessons.find((l) => l.id === id);
}

export function lessonsByCategory(cat: TopicCategory): Lesson[] {
  return allLessons.filter((l) => l.category === cat);
}

export function categoryTotals(): Record<TopicCategory, number> {
  return {
    Coverage: coverages.length,
    Formation: formations.length,
    Run: runs.length,
    Pass: passes.length,
    Team: teams.length,
  };
}

export { coverages, formations, runs, passes, teams, quizzes };
