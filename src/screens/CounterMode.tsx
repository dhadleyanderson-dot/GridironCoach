import { useState } from 'react';
import { coverages, lessonById } from '../data';
import type { Lesson } from '../types';
import BackBar from '../components/BackBar';

interface Props {
  onBack: () => void;
  onOpenLesson: (lesson: Lesson) => void;
}

export default function CounterMode({ onBack, onOpenLesson }: Props) {
  const [cov, setCov] = useState<Lesson | null>(null);

  if (!cov) {
    return (
      <div>
        <BackBar
          title="Counter This Coverage"
          onBack={onBack}
          subtitle="Pick a coverage to attack"
        />
        <div className="px-5 pb-24 space-y-3">
          {coverages.map((c) => (
            <button
              key={c.id}
              onClick={() => setCov(c)}
              className="w-full text-left card p-4 hover:border-ink-300 transition active:scale-[0.99]"
            >
              <div className="flex items-center gap-2">
                <span className="chip">{c.level}</span>
                {c.tags?.slice(0, 2).map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              <div className="font-semibold mt-2">{c.name}</div>
              <div className="text-sm text-ink-500 mt-0.5">{c.shortDesc}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const beatenByIds = cov.beatenBy ?? [];
  const counters = beatenByIds
    .map((id) => lessonById(id))
    .filter((x): x is Lesson => !!x);

  const passCounters = counters.filter((l) => l.category === 'Pass');
  const runCounters = counters.filter((l) => l.category === 'Run');
  const formationCounters = counters.filter((l) => l.category === 'Formation');

  return (
    <div>
      <BackBar
        title={`Beat ${cov.name}`}
        onBack={() => setCov(null)}
        subtitle="Concepts, reads, and answers"
      />
      <div className="px-5 pb-24 space-y-4">
        <div className="card p-5">
          <div className="section-title">The problem</div>
          <p className="text-ink-700 leading-relaxed">{cov.shortDesc}</p>
          <div className="mt-3">
            <div className="section-title">Where it breaks</div>
            {(() => {
              const deepBreak = cov.deep.find((s) => /breaks|weakness/i.test(s.heading));
              if (deepBreak?.bullets) {
                return (
                  <ul className="space-y-1.5 mt-1">
                    {deepBreak.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2 text-ink-700">
                        <span className="text-ink-400 mt-1">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return null;
            })()}
          </div>
        </div>

        {passCounters.length > 0 && (
          <Section
            title="Best pass concepts"
            items={passCounters}
            onOpen={onOpenLesson}
          />
        )}
        {runCounters.length > 0 && (
          <Section
            title="Best run concepts"
            items={runCounters}
            onOpen={onOpenLesson}
          />
        )}
        {formationCounters.length > 0 && (
          <Section
            title="Formations that stress it"
            items={formationCounters}
            onOpen={onOpenLesson}
          />
        )}

        <div className="card p-5">
          <div className="section-title">Teacher note</div>
          <p className="text-ink-700 leading-relaxed">
            Coverages aren’t beaten by one play — they’re beaten by reads. Tap a
            concept above to learn the exact QB read against {cov.name}.
          </p>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  items,
  onOpen,
}: {
  title: string;
  items: Lesson[];
  onOpen: (l: Lesson) => void;
}) {
  return (
    <div>
      <div className="section-title">{title}</div>
      <div className="space-y-2">
        {items.map((l) => (
          <button
            key={l.id}
            onClick={() => onOpen(l)}
            className="w-full text-left card p-4 hover:border-ink-300 transition active:scale-[0.99]"
          >
            <div className="font-semibold">{l.name}</div>
            <div className="text-sm text-ink-500 mt-0.5">{l.shortDesc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
