import { useState } from 'react';
import type { Depth, Lesson } from '../types';
import { lessonById } from '../data';
import FieldDiagram from './FieldDiagram';

interface Props {
  lesson: Lesson;
  initialDepth?: Depth;
  onCompleted?: (depth: Depth) => void;
  onOpenLesson?: (id: string) => void;
}

const depths: Depth[] = ['Simple', 'Medium', 'Deep'];

export default function LessonView({
  lesson,
  initialDepth = 'Simple',
  onCompleted,
  onOpenLesson,
}: Props) {
  const [depth, setDepth] = useState<Depth>(initialDepth);

  const sections =
    depth === 'Simple' ? lesson.simple : depth === 'Medium' ? lesson.medium : lesson.deep;

  const handleChange = (d: Depth) => {
    setDepth(d);
    if (d !== 'Simple') onCompleted?.(d);
  };

  return (
    <div className="px-5 pb-24 space-y-4">
      <div className="card p-5">
        <div className="flex items-center gap-2">
          <span className="chip">{lesson.category}</span>
          {lesson.tags?.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        <h2 className="text-[26px] font-bold mt-3 leading-tight">{lesson.name}</h2>
        <p className="text-ink-600 mt-1">{lesson.shortDesc}</p>
      </div>

      {lesson.diagram && (
        <div className="card p-3">
          <FieldDiagram diagram={lesson.diagram} />
        </div>
      )}

      <div className="flex gap-2">
        {depths.map((d) => (
          <button
            key={d}
            onClick={() => handleChange(d)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
              depth === d
                ? 'bg-ink-900 text-white'
                : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {sections.map((s, i) => (
        <div key={i} className="card p-5">
          <h3 className="text-lg font-semibold">{s.heading}</h3>
          {s.body && <p className="text-ink-700 mt-2 leading-relaxed">{s.body}</p>}
          {s.bullets && (
            <ul className="mt-2 space-y-1.5">
              {s.bullets.map((b, j) => (
                <li key={j} className="flex gap-2 text-ink-700 leading-relaxed">
                  <span className="text-ink-400 mt-1">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {(lesson.beats?.length || lesson.beatenBy?.length || lesson.bestVs?.length) && (
        <div className="card p-5 space-y-3">
          <div className="section-title">Related</div>
          {lesson.beats?.length ? (
            <RelatedRow
              label="Beats"
              ids={lesson.beats}
              onOpen={onOpenLesson}
            />
          ) : null}
          {lesson.bestVs?.length ? (
            <RelatedRow
              label="Best vs"
              ids={lesson.bestVs}
              onOpen={onOpenLesson}
            />
          ) : null}
          {lesson.beatenBy?.length ? (
            <RelatedRow
              label="Beaten by"
              ids={lesson.beatenBy}
              onOpen={onOpenLesson}
            />
          ) : null}
        </div>
      )}
    </div>
  );
}

function RelatedRow({
  label,
  ids,
  onOpen,
}: {
  label: string;
  ids: string[];
  onOpen?: (id: string) => void;
}) {
  return (
    <div>
      <div className="text-xs text-ink-500 mb-1">{label}</div>
      <div className="flex flex-wrap gap-2">
        {ids.map((id) => {
          const l = lessonById(id);
          if (!l) return null;
          return (
            <button
              key={id}
              onClick={() => onOpen?.(id)}
              className="chip hover:bg-ink-200"
            >
              {l.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
