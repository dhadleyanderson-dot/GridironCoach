import { useState } from 'react';
import type { Depth, Lesson, Profile, TimeBudget, TopicCategory } from '../types';
import { allLessons, lessonById } from '../data';
import LessonView from '../components/LessonView';
import BackBar from '../components/BackBar';
import { markLessonViewed } from '../lib/progress';
import { depthForTime } from '../lib/depth';

interface Props {
  profile: Profile;
  timeBudget: TimeBudget;
  onBack: () => void;
  onProgressChanged: () => void;
}

const CATS: { id: TopicCategory; label: string; emoji: string }[] = [
  { id: 'Coverage', label: 'Coverages', emoji: '🛡️' },
  { id: 'Formation', label: 'Formations', emoji: '📐' },
  { id: 'Run', label: 'Run Schemes', emoji: '🏃' },
  { id: 'Pass', label: 'Pass Concepts', emoji: '🎯' },
];

export default function LearnMode({ timeBudget, onBack, onProgressChanged }: Props) {
  const [cat, setCat] = useState<TopicCategory | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);

  const completed = (l: Lesson, depth: Depth) => {
    const xp = depth === 'Deep' ? 20 : 10;
    markLessonViewed(l, xp);
    onProgressChanged();
  };

  if (lesson) {
    return (
      <div>
        <BackBar
          title={lesson.name}
          onBack={() => setLesson(null)}
          subtitle={lesson.category}
        />
        <LessonView
          lesson={lesson}
          initialDepth={depthForTime(timeBudget)}
          onCompleted={(d) => completed(lesson, d)}
          onOpenLesson={(id) => {
            const next = lessonById(id);
            if (next) setLesson(next);
          }}
        />
      </div>
    );
  }

  if (cat) {
    const lessons = allLessons.filter((l) => l.category === cat);
    return (
      <div>
        <BackBar
          title={CATS.find((c) => c.id === cat)!.label}
          onBack={() => setCat(null)}
          subtitle={`${lessons.length} topics`}
        />
        <div className="px-5 pb-24 space-y-3">
          {lessons.map((l) => (
            <button
              key={l.id}
              onClick={() => setLesson(l)}
              className="w-full text-left card p-4 hover:border-ink-300 transition active:scale-[0.99]"
            >
              <div className="flex items-center gap-2">
                <span className="chip">{l.level}</span>
                {l.tags?.slice(0, 2).map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              <div className="font-semibold mt-2">{l.name}</div>
              <div className="text-sm text-ink-500 mt-0.5">{l.shortDesc}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <BackBar title="Learn" onBack={onBack} subtitle="Pick a category" />
      <div className="px-5 pb-24 space-y-3">
        {CATS.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className="w-full text-left card p-4 flex items-center gap-4 hover:border-ink-300 transition active:scale-[0.99]"
          >
            <div className="w-11 h-11 rounded-2xl bg-ink-100 grid place-items-center text-xl">
              {c.emoji}
            </div>
            <div className="flex-1">
              <div className="font-semibold">{c.label}</div>
              <div className="text-sm text-ink-500">
                {allLessons.filter((l) => l.category === c.id).length} topics
              </div>
            </div>
            <div className="text-ink-300">›</div>
          </button>
        ))}
      </div>
    </div>
  );
}
