import type { Lesson, Progress, QuizQuestion, TopicCategory } from '../types';
import { loadProgress, saveProgress } from './storage';

// --- Leveling ---
export interface LevelInfo {
  level: number;
  title: string;
  currentXp: number;
  xpIntoLevel: number;
  xpForNext: number;
}

const LEVEL_TITLES = [
  'Rookie',
  'Backup',
  'Starter',
  'Veteran',
  'All-Pro',
  'Coordinator',
  'Head Coach',
  'Hall of Fame',
];

export function levelInfo(xp: number): LevelInfo {
  // Each level takes progressively more XP: 100, 200, 300, ...
  let level = 1;
  let remaining = xp;
  let need = 100;
  while (remaining >= need) {
    remaining -= need;
    level += 1;
    need += 100;
  }
  return {
    level,
    title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
    currentXp: xp,
    xpIntoLevel: remaining,
    xpForNext: need,
  };
}

// --- Mutations ---
export function markLessonViewed(lesson: Lesson, depthEarnedXp = 10): Progress {
  const p = loadProgress();
  if (!p.completedLessons.includes(lesson.id)) {
    p.completedLessons.push(lesson.id);
    p.byCategory[lesson.category].viewed += 1;
    p.xp += depthEarnedXp;
  } else {
    // Re-review grants a small amount
    p.xp += 2;
  }
  updateBadges(p);
  saveProgress(p);
  return p;
}

export function recordQuizAnswer(q: QuizQuestion, correct: boolean): Progress {
  const p = loadProgress();
  p.quizAnswered += 1;
  if (correct) {
    p.quizCorrect += 1;
    p.xp += 15;
    if (q.topicId) {
      p.weakTopics = p.weakTopics.filter((t) => t !== q.topicId);
    }
  } else if (q.topicId && !p.weakTopics.includes(q.topicId)) {
    p.weakTopics.push(q.topicId);
  }
  updateBadges(p);
  saveProgress(p);
  return p;
}

function updateBadges(p: Progress) {
  const has = (id: string) => p.badges.includes(id);
  const add = (id: string) => {
    if (!has(id)) p.badges.push(id);
  };

  if (p.completedLessons.length >= 1) add('first-lesson');
  if (p.completedLessons.length >= 5) add('five-lessons');
  if (p.completedLessons.length >= 10) add('ten-lessons');
  if (p.quizCorrect >= 1) add('first-correct');
  if (p.quizCorrect >= 10) add('quiz-ten');
  if (p.quizAnswered >= 20) add('quiz-volume');
  if (
    p.byCategory.Coverage.total > 0 &&
    p.byCategory.Coverage.viewed >= p.byCategory.Coverage.total
  )
    add('coverage-master');
  if (p.xp >= 500) add('xp-500');
}

export interface BadgeDef {
  id: string;
  name: string;
  desc: string;
}

export const BADGES: BadgeDef[] = [
  { id: 'first-lesson', name: 'First Snap', desc: 'Completed your first lesson' },
  { id: 'five-lessons', name: 'Film Room', desc: 'Completed 5 lessons' },
  { id: 'ten-lessons', name: 'Playbook Pro', desc: 'Completed 10 lessons' },
  { id: 'first-correct', name: 'On the Board', desc: 'Got your first quiz question right' },
  { id: 'quiz-ten', name: 'Sharp', desc: '10 correct quiz answers' },
  { id: 'quiz-volume', name: 'Grinder', desc: 'Answered 20 quiz questions' },
  { id: 'coverage-master', name: 'Coverage Master', desc: 'Completed every coverage lesson' },
  { id: 'xp-500', name: '500 XP Club', desc: 'Earned 500 XP' },
];

export function categoryPct(p: Progress, cat: TopicCategory): number {
  const { viewed, total } = p.byCategory[cat];
  if (total === 0) return 0;
  return Math.round((viewed / total) * 100);
}
