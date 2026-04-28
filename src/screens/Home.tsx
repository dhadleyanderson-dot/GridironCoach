import { useState } from 'react';
import type { Profile, TimeBudget } from '../types';

export type ModeId =
  | 'learn'
  | 'quiz'
  | 'counter'
  | 'teach-new'
  | 'teams'
  | 'film'
  | 'playbook';

interface Props {
  profile: Profile;
  onOpenMode: (mode: ModeId, timeBudget: TimeBudget) => void;
}

const TIME_OPTIONS: { mins: TimeBudget; label: string; hint: string }[] = [
  { mins: 2, label: '2 min', hint: 'Quick concept' },
  { mins: 10, label: '10 min', hint: 'Focused lesson' },
  { mins: 30, label: '30 min', hint: 'Full topic + quiz' },
  { mins: 60, label: '1 hour', hint: 'Deep-dive session' },
];

interface ModeCard {
  id: ModeId;
  name: string;
  desc: string;
  available: boolean;
  emoji?: string;
}

const MODES: ModeCard[] = [
  {
    id: 'learn',
    name: 'Learn',
    desc: 'Pick a topic — I teach it.',
    available: true,
    emoji: '📘',
  },
  {
    id: 'quiz',
    name: 'Quiz',
    desc: 'Test what you know.',
    available: true,
    emoji: '🎯',
  },
  {
    id: 'counter',
    name: 'Counter This Coverage',
    desc: 'Pick a coverage — learn how to beat it.',
    available: true,
    emoji: '🧠',
  },
  {
    id: 'teach-new',
    name: 'Teach Me Something New',
    desc: 'I pick based on your level and progress.',
    available: true,
    emoji: '✨',
  },
  {
    id: 'teams',
    name: 'Team Systems',
    desc: 'NFL & D1 scheme breakdowns.',
    available: true,
    emoji: '🏈',
  },
  {
    id: 'film',
    name: 'Film Breakdown',
    desc: 'Coming soon.',
    available: false,
    emoji: '🎞️',
  },
  {
    id: 'playbook',
    name: 'My Playbook Uploads',
    desc: 'Coming soon.',
    available: false,
    emoji: '📒',
  },
];

export default function Home({ profile, onOpenMode }: Props) {
  const [time, setTime] = useState<TimeBudget>(10);

  return (
    <div className="px-5 pb-24">
      <div className="pt-4 pb-2">
        <div className="text-xs text-ink-500">{greeting()} ,</div>
        <h1 className="text-3xl font-bold">{profile.name}</h1>
        <p className="text-ink-600 mt-1 text-sm">
          What do you want to work on?
        </p>
      </div>

      <div className="mt-6">
        <div className="section-title">How much time do you have?</div>
        <div className="grid grid-cols-4 gap-2">
          {TIME_OPTIONS.map((t) => (
            <button
              key={t.mins}
              onClick={() => setTime(t.mins)}
              className={`px-2 py-3 rounded-2xl text-sm font-medium transition ${
                time === t.mins
                  ? 'bg-ink-900 text-white'
                  : 'bg-white border border-ink-200 text-ink-700 hover:border-ink-400'
              }`}
            >
              <div>{t.label}</div>
              <div
                className={`text-[10px] mt-0.5 ${
                  time === t.mins ? 'text-white/60' : 'text-ink-400'
                }`}
              >
                {t.hint}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="section-title">Modes</div>
        <div className="grid grid-cols-1 gap-3">
          {MODES.map((m) => (
            <button
              key={m.id}
              disabled={!m.available}
              onClick={() => m.available && onOpenMode(m.id, time)}
              className={`card text-left p-4 flex items-center gap-4 active:scale-[0.99] transition ${
                !m.available ? 'opacity-40' : 'hover:border-ink-300'
              }`}
            >
              <div className="w-11 h-11 rounded-2xl bg-ink-100 grid place-items-center text-xl">
                {m.emoji}
              </div>
              <div className="flex-1">
                <div className="font-semibold">{m.name}</div>
                <div className="text-sm text-ink-500">{m.desc}</div>
              </div>
              <div className="text-ink-300">›</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return 'Late night';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}
