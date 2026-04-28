import type { Profile, Progress, TopicCategory } from '../types';
import BackBar from '../components/BackBar';
import { BADGES, categoryPct, levelInfo } from '../lib/progress';

interface Props {
  profile: Profile;
  progress: Progress;
  onBack: () => void;
  onUpdateProfile: (p: Profile) => void;
  onReset: () => void;
}

const CATS: { id: TopicCategory; label: string }[] = [
  { id: 'Coverage', label: 'Coverages' },
  { id: 'Formation', label: 'Formations' },
  { id: 'Run', label: 'Run Schemes' },
  { id: 'Pass', label: 'Pass Concepts' },
];

export default function ProfileScreen({
  profile,
  progress,
  onBack,
  onUpdateProfile,
  onReset,
}: Props) {
  const lvl = levelInfo(progress.xp);
  const earnedBadges = BADGES.filter((b) => progress.badges.includes(b.id));
  const lockedBadges = BADGES.filter((b) => !progress.badges.includes(b.id));
  const accuracy =
    progress.quizAnswered > 0
      ? Math.round((progress.quizCorrect / progress.quizAnswered) * 100)
      : 0;

  return (
    <div>
      <BackBar title="Profile" onBack={onBack} subtitle={profile.name} />
      <div className="px-5 pb-24 space-y-4">
        <div className="card p-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-ink-900 text-white grid place-items-center text-xl font-bold">
              {profile.name[0]?.toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="text-lg font-bold">{profile.name}</div>
              <div className="text-sm text-ink-500">
                {profile.level} · Adaptive {profile.adaptive ? 'on' : 'off'}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between">
              <div className="text-sm">
                <span className="font-semibold">Lv {lvl.level}</span> · {lvl.title}
              </div>
              <div className="text-xs text-ink-500">
                {lvl.xpIntoLevel} / {lvl.xpForNext} XP
              </div>
            </div>
            <div className="mt-2 h-2 rounded-full bg-ink-100 overflow-hidden">
              <div
                className="h-full bg-ink-900"
                style={{
                  width: `${Math.min(100, (lvl.xpIntoLevel / lvl.xpForNext) * 100)}%`,
                }}
              />
            </div>
            <div className="text-xs text-ink-500 mt-1">
              Total XP: {progress.xp}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Stat label="Lessons" value={progress.completedLessons.length} />
          <Stat label="Quiz acc." value={`${accuracy}%`} />
          <Stat label="Badges" value={earnedBadges.length} />
        </div>

        <div className="card p-5">
          <div className="section-title">Progress by category</div>
          <div className="space-y-3 mt-2">
            {CATS.map((c) => {
              const pct = categoryPct(progress, c.id);
              const { viewed, total } = progress.byCategory[c.id];
              return (
                <div key={c.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span>{c.label}</span>
                    <span className="text-ink-500">
                      {viewed}/{total}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-ink-100 overflow-hidden">
                    <div
                      className="h-full bg-accent"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card p-5">
          <div className="section-title">Badges</div>
          <div className="grid grid-cols-2 gap-3 mt-1">
            {earnedBadges.map((b) => (
              <div key={b.id} className="p-3 rounded-2xl bg-ink-100">
                <div className="text-sm font-semibold">🏅 {b.name}</div>
                <div className="text-xs text-ink-500">{b.desc}</div>
              </div>
            ))}
            {lockedBadges.map((b) => (
              <div key={b.id} className="p-3 rounded-2xl bg-white border border-dashed border-ink-200 opacity-60">
                <div className="text-sm font-semibold">🔒 {b.name}</div>
                <div className="text-xs text-ink-500">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 space-y-4">
          <div className="section-title">Settings</div>
          <SettingRow
            label="Level"
            value={profile.level}
            options={['Beginner', 'Intermediate', 'Advanced']}
            onChange={(v) =>
              onUpdateProfile({ ...profile, level: v as Profile['level'] })
            }
          />
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-sm">Adaptive learning</div>
              <div className="text-xs text-ink-500">
                Revisit weak topics and unlock harder content.
              </div>
            </div>
            <ToggleMini
              value={profile.adaptive}
              onChange={(v) => onUpdateProfile({ ...profile, adaptive: v })}
            />
          </div>

          <div>
            <div className="font-semibold text-sm mb-2">Name</div>
            <input
              value={profile.name}
              onChange={(e) =>
                onUpdateProfile({ ...profile, name: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl bg-white border border-ink-200 outline-none focus:border-ink-900"
            />
          </div>

          <button
            onClick={() => {
              if (confirm('Reset all progress and XP?')) onReset();
            }}
            className="text-red-600 text-sm font-medium"
          >
            Reset progress
          </button>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="card p-4 text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-ink-500 mt-0.5">{label}</div>
    </div>
  );
}

function SettingRow({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="font-semibold text-sm mb-2">{label}</div>
      <div className="flex gap-2">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
              value === o
                ? 'bg-ink-900 text-white'
                : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function ToggleMini({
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
    >
      <span
        className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all ${
          value ? 'left-[22px]' : 'left-0.5'
        }`}
      />
    </button>
  );
}
