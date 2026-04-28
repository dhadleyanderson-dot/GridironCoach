import type { Profile } from '../types';
import { levelInfo } from '../lib/progress';

interface Props {
  profile: Profile | null;
  xp: number;
  onHome: () => void;
  onProfile: () => void;
}

export default function Header({ profile, xp, onHome, onProfile }: Props) {
  const lvl = levelInfo(xp);
  return (
    <header className="safe-top px-5 pb-3 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-ink-100 sticky top-0 z-20">
      <button onClick={onHome} className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-ink-900 text-white grid place-items-center text-sm font-bold">
          GC
        </div>
        <div className="text-left leading-tight">
          <div className="text-[15px] font-semibold">Gridiron Coach</div>
          {profile && (
            <div className="text-[11px] text-ink-500">
              {profile.name} · {profile.level}
            </div>
          )}
        </div>
      </button>
      {profile && (
        <button
          onClick={onProfile}
          className="flex items-center gap-2 bg-ink-100 rounded-full pl-3 pr-1 py-1"
        >
          <div className="text-[11px] text-ink-700">
            Lv {lvl.level} · <span className="font-semibold">{lvl.title}</span>
          </div>
          <div className="w-7 h-7 rounded-full bg-ink-900 text-white grid place-items-center text-[11px] font-semibold">
            {profile.name?.[0]?.toUpperCase() ?? '?'}
          </div>
        </button>
      )}
    </header>
  );
}
