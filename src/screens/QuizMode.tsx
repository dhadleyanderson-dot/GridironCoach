import { useMemo, useState } from 'react';
import { quizzes } from '../data';
import type { QuizQuestion } from '../types';
import BackBar from '../components/BackBar';
import FieldDiagram from '../components/FieldDiagram';
import { recordQuizAnswer } from '../lib/progress';

interface Props {
  onBack: () => void;
  onProgressChanged: () => void;
  weakTopics: string[];
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizMode({
  onBack,
  onProgressChanged,
  weakTopics,
}: Props) {
  const deck = useMemo<QuizQuestion[]>(() => {
    // Surface weak-topic questions first, then the rest.
    const weakQs = quizzes.filter(
      (q) => q.topicId && weakTopics.includes(q.topicId)
    );
    const rest = quizzes.filter(
      (q) => !q.topicId || !weakTopics.includes(q.topicId)
    );
    return [...shuffle(weakQs), ...shuffle(rest)];
  }, [weakTopics]);

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const q = deck[idx];

  if (!q) {
    return (
      <div>
        <BackBar title="Quiz" onBack={onBack} />
        <div className="px-5">
          <div className="card p-6 text-center">
            <div className="text-3xl mb-1">🎉</div>
            <div className="font-semibold text-lg">Deck complete</div>
            <div className="text-ink-500 mt-1">
              {correctCount} correct out of {deck.length}
            </div>
            <button
              onClick={() => {
                setIdx(0);
                setCorrectCount(0);
                setPicked(null);
              }}
              className="btn-primary mt-5"
            >
              Run it again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const answered = picked !== null;
  const correctIndex = q.options.findIndex((o) => o.correct);

  const pick = (i: number) => {
    if (answered) return;
    setPicked(i);
    const correct = q.options[i].correct === true;
    if (correct) setCorrectCount((c) => c + 1);
    recordQuizAnswer(q, correct);
    onProgressChanged();
  };

  const next = () => {
    setIdx((i) => i + 1);
    setPicked(null);
  };

  return (
    <div>
      <BackBar
        title="Quiz"
        onBack={onBack}
        subtitle={`Question ${idx + 1} of ${deck.length}`}
      />
      <div className="px-5 pb-24 space-y-4">
        <div className="card p-5">
          <span className="chip">{q.category}</span>
          <p className="text-[17px] mt-3 leading-relaxed">{q.prompt}</p>
          {q.diagram && (
            <div className="mt-3">
              <FieldDiagram diagram={q.diagram} />
            </div>
          )}
        </div>

        <div className="space-y-2">
          {q.options.map((o, i) => {
            const isCorrect = i === correctIndex;
            const isPicked = i === picked;
            const state = !answered
              ? 'idle'
              : isCorrect
              ? 'correct'
              : isPicked
              ? 'wrong'
              : 'idle';
            return (
              <button
                key={i}
                onClick={() => pick(i)}
                disabled={answered}
                className={`w-full text-left p-4 rounded-2xl border transition ${
                  state === 'correct'
                    ? 'bg-green-50 border-green-500 text-green-900'
                    : state === 'wrong'
                    ? 'bg-red-50 border-red-500 text-red-900'
                    : 'bg-white border-ink-200 hover:border-ink-400'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full grid place-items-center text-xs font-semibold ${
                      state === 'correct'
                        ? 'bg-green-500 text-white'
                        : state === 'wrong'
                        ? 'bg-red-500 text-white'
                        : 'bg-ink-100 text-ink-600'
                    }`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                  <div>{o.text}</div>
                </div>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="card p-5">
            <div className="section-title">
              {picked !== null && q.options[picked].correct
                ? '✓ Correct'
                : 'Not quite'}
            </div>
            <p className="text-ink-700 leading-relaxed">{q.explain}</p>
            <button onClick={next} className="btn-primary mt-4 w-full">
              {idx + 1 === deck.length ? 'Finish' : 'Next question'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
