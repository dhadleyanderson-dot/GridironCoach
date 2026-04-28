import type { Profile, Progress, TopicCategory } from '../types';
import { categoryTotals } from '../data';

const PROFILE_KEY = 'gc:profile';
const PROGRESS_KEY = 'gc:progress';

export function loadProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Profile;
  } catch {
    return null;
  }
}

export function saveProfile(profile: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function clearAll() {
  localStorage.removeItem(PROFILE_KEY);
  localStorage.removeItem(PROGRESS_KEY);
}

function emptyProgress(): Progress {
  const totals = categoryTotals();
  const byCategory: Progress['byCategory'] = {
    Coverage: { viewed: 0, total: totals.Coverage },
    Formation: { viewed: 0, total: totals.Formation },
    Run: { viewed: 0, total: totals.Run },
    Pass: { viewed: 0, total: totals.Pass },
    Team: { viewed: 0, total: totals.Team },
  };
  return {
    xp: 0,
    completedLessons: [],
    quizAnswered: 0,
    quizCorrect: 0,
    weakTopics: [],
    badges: [],
    byCategory,
  };
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Progress;
    // refresh totals in case content grew
    const totals = categoryTotals();
    for (const cat of Object.keys(parsed.byCategory) as TopicCategory[]) {
      parsed.byCategory[cat].total = totals[cat];
    }
    return parsed;
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(p: Progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
}

export function resetProgress(): Progress {
  const p = emptyProgress();
  saveProgress(p);
  return p;
}
