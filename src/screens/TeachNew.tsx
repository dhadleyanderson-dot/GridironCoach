import { useMemo, useState } from 'react';
import { allLessons } from '../data';
import type { Lesson, Profile, TimeBudget } from '../types';
import LessonView from '../components/LessonView';
import BackBar from '../components/BackBar';
import { markLessonViewed } from '../lib/progress';
import { loadProgress } from '../lib/storage';
import { depthForTime } from '../lib/depth';

interface Props {
  profile: Profile;
  timeBudget: TimeBudget;
  onBack: () => void;
  onProgressChanged: () => void;
}

export default function TeachNew({
  profile,
  timeBudget,
  onBack,
  onProgressChanged,
}: Props) {
  const pick = useMemo<Lesson | null>(() => {
    const progress = loadProgress();
    const seen = new Set(progress.completedLessons);

    // Filter lessons by level: beginners get beginner, intermediate gets beg+int, advanced all
    const levelPriority: Record<string, number> = {
      Beginner: 0,
      Intermediate: 1,
      Advanced: 2,
    };
    const userLvl = levelPriority[profile.level];

    const candidates = allLessons.filter((l) => {
      const ll = levelPriority[l.level];
      if (profile.level === 'Beginner') return ll === 0;
      if (profile.level === 'Intermediate') return ll <= 1;
      return true;
    });

    // Prefer unseen lessons, then weak topics, then anything
    const unseen = candidates.filter((l) => !seen.has(l.id));
    const weakIds = new Set(progress.weakTopics);
    const weakLessons = candidates.filter((l) => weakIds.has(l.id));

    const pool = unseen.length ? unseen : weakLessons.length ? weakLessons : candidates;
    if (!pool.length) return null;

    // Tie-break with time budget: short time → simpler topics
    const sorted = [...pool].sort((a, b) => {
      if (timeBudget <= 2) return levelPriority[a.level] - levelPriority[b.level];
      return Math.random() - 0.5;
    });
    return sorted[Math.floor(Math.random() * Math.min(3, sorted.length))];

    // Note: userLvl is used via the filter above
    void userLvl;
  }, [profile.level, timeBudget]);

  const [lesson, setLesson] = useState<Lesson | null>(pick);

  if (!lesson) {
    return (
      <div>
        <BackBar title="Teach Me Something New" onBack={onBack} />
        <div className="px-5">
          <div className="card p-6 text-center">
            <div className="text-3xl mb-1">🏆</div>
            <div className="font-semibold">All caught up</div>
            <div className="text-ink-500 mt-1 text-sm">
              You’ve seen every lesson at your level. Level up in settings for more.
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <BackBar
        title="Teach Me Something New"
        onBack={onBack}
        subtitle={`For ${profile.name} · ${timeBudget} min`}
      />
      <LessonView
        lesson={lesson}
        initialDepth={depthForTime(timeBudget)}
        onCompleted={(d) => {
          markLessonViewed(lesson, d === 'Deep' ? 20 : 10);
          onProgressChanged();
        }}
        onOpenLesson={(id) => {
          const next = allLessons.find((l) => l.id === id);
          if (next) setLesson(next);
        }}
      />
    </div>
  );
}
