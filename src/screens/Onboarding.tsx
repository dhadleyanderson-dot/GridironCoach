import { useState } from 'react';
import type { Level, Profile } from '../types';

interface Props {
  onDone: (profile: Profile) => void;
}

const LEVELS: { id: Level; blurb: string }[] = [
  { id: 'Beginner', blurb: 'New to schemes, learning the basics' },
  { id: 'Intermediate', blurb: 'Know formations & coverages, going deeper' },
  { id: 'Advanced', blurb: 'Pro-level detail, concept-heavy' },
];

export default function Onboarding({ onDone }: Props) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [level, setLevel] = useState<Level>('Beginner');
  const [adaptive, setAdaptive] = useState(true);
  const [teams, setTeams] = useState<string[]>([]);

  const toggleTeam = (id: string) => {
    setTeams((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const finish = () => {
    const profile: Profile = {
      name: name.trim() || 'Coach',
      level,
      adaptive,
      favoriteTeams: teams,
      createdAt: Date.now(),
    };
    onDone(profile);
  };

  return (
    <div className="min-h-full flex flex-col safe-top safe-bottom">
      <div className="px-6 pt-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-ink-900 text-white grid place-items-center font-bold">
            GC
          </div>
          <div>
            <div className="text-xs text-ink-500 uppercase tracking-wider">
              Welcome
            </div>
            <h1 className="text-2xl font-bold">Gridiron Coach</h1>
          </div>
        </div>
        <p className="text-ink-600 mt-3">
          A clean, teacher-style app for learning football schemes.
        </p>
      </div>

      <div className="flex-1 px-6 pt-8 pb-6 flex flex-col">
        {step === 0 && (
          <>
            <label className="section-title">What’s your name?</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your first name"
              className="w-full px-4 py-3 rounded-2xl bg-white border border-ink-200 text-lg outline-none focus:border-ink-900"
            />
            <button
              disabled={!name.trim()}
              onClick={() => setStep(1)}
              className="btn-primary mt-auto disabled:opacity-40"
            >
              Continue
            </button>
          </>
        )}

        {step === 1 && (
          <>
            <label className="section-title">Pick your level</label>
            <div className="space-y-2">
              {LEVELS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLevel(l.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition ${
                    level === l.id
                      ? 'bg-ink-900 text-white border-ink-900'
                      : 'bg-white border-ink-200 hover:border-ink-400'
                  }`}
                >
                  <div className="font-semibold">{l.id}</div>
                  <div
                    className={`text-sm mt-0.5 ${
                      level === l.id ? 'text-white/70' : 'text-ink-500'
                    }`}
                  >
                    {l.blurb}
                  </div>
                </button>
              ))}
            </div>
            <div className="flex gap-3 mt-auto">
              <button onClick={() => setStep(0)} className="btn-secondary flex-1">
                Back
              </button>
              <button onClick={() => setStep(2)} className="btn-primary flex-1">
                Continue
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <label className="section-title">Adaptive learning</label>
            <div className="card p-4 mb-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">Track weak spots</div>
                  <div className="text-sm text-ink-500">
                    I’ll revisit what you miss and unlock harder topics as you grow.
                  </div>
                </div>
                <Toggle value={adaptive} onChange={setAdaptive} />
              </div>
            </div>

            <label className="section-title mt-2">Favorite teams (optional)</label>
            <div className="flex gap-2 flex-wrap">
              {[
                { id: 'gb-packers', name: 'Packers' },
                { id: 'ole-miss', name: 'Ole Miss' },
                { id: 'sf-49ers', name: '49ers' },
                { id: 'kc-chiefs', name: 'Chiefs' },
                { id: 'iowa-hawkeyes', name: 'Iowa' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => toggleTeam(t.id)}
                  className={`chip ${
                    teams.includes(t.id)
                      ? 'bg-ink-900 text-white'
                      : ''
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>

            <div className="flex gap-3 mt-auto pt-6">
              <button onClick={() => setStep(1)} className="btn-secondary flex-1">
                Back
              </button>
              <button onClick={finish} className="btn-primary flex-1">
                Let’s go
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Toggle({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`w-12 h-7 rounded-full transition relative ${
        value ? 'bg-accent' : 'bg-ink-200'
      }`}
      aria-pressed={value}
    >
      <span
        className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all ${
          value ? 'left-[22px]' : 'left-0.5'
        }`}
      />
    </button>
  );
}
