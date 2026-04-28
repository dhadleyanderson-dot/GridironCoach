import { useMemo, useState } from 'react';
import { teams } from '../data';
import type { Team } from '../types';
import BackBar from '../components/BackBar';

interface Props {
  onBack: () => void;
  favorites: string[];
}

type LeagueFilter = 'All' | 'NFL' | 'D1';

export default function Teams({ onBack, favorites }: Props) {
  const [team, setTeam] = useState<Team | null>(null);
  const [league, setLeague] = useState<LeagueFilter>('All');
  const [conference, setConference] = useState<string>('All');
  const [query, setQuery] = useState('');

  const conferences = useMemo(() => {
    const set = new Set<string>();
    for (const t of teams) {
      if (league !== 'All' && t.league !== league) continue;
      if (t.conference) set.add(t.conference);
    }
    return ['All', ...Array.from(set).sort()];
  }, [league]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return teams.filter((t) => {
      if (league !== 'All' && t.league !== league) return false;
      if (conference !== 'All' && t.conference !== conference) return false;
      if (q) {
        const hay = `${t.name} ${t.conference ?? ''} ${t.offense.scheme} ${t.defense.scheme}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [league, conference, query]);

  if (team) {
    return (
      <div>
        <BackBar title={team.name} onBack={() => setTeam(null)} subtitle={team.league} />
        <div className="px-5 pb-24 space-y-4">
          <div className="card p-5">
            <span className="chip">{team.league}</span>
            {team.conference && <span className="chip ml-2">{team.conference}</span>}
            <h2 className="text-2xl font-bold mt-2">{team.name}</h2>
          </div>

          <Block
            title="Offense"
            emoji="⚔️"
            main={team.offense.scheme}
            detail={team.offense.keyConcepts}
            extra={team.offense.coach ? `Coach: ${team.offense.coach}` : undefined}
            people={{ label: 'Key players', names: team.offense.famousPlayers }}
          />
          <Block
            title="Defense"
            emoji="🛡️"
            main={team.defense.scheme}
            detail={team.defense.keyConcepts}
            extra={team.defense.coordinator ? `DC: ${team.defense.coordinator}` : undefined}
            people={{ label: 'Key players', names: team.defense.famousPlayers }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <ListCard title="Strengths" items={team.strengths} tone="good" />
            <ListCard title="Weaknesses" items={team.weaknesses} tone="bad" />
          </div>

          <div className="card p-5">
            <div className="section-title">Unique wrinkles</div>
            <ul className="space-y-1.5">
              {team.wrinkles.map((w, i) => (
                <li key={i} className="flex gap-2 text-ink-700">
                  <span className="text-ink-400 mt-1">•</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  const favTeams = filtered.filter((t) => favorites.includes(t.id));
  const otherTeams = filtered.filter((t) => !favorites.includes(t.id));

  return (
    <div>
      <BackBar
        title="Team Systems"
        onBack={onBack}
        subtitle={`${teams.length} teams · NFL & D1 FBS`}
      />
      <div className="px-5 pb-24 space-y-4">
        {/* League tabs */}
        <div className="flex gap-2">
          {(['All', 'NFL', 'D1'] as LeagueFilter[]).map((l) => (
            <button
              key={l}
              onClick={() => {
                setLeague(l);
                setConference('All');
              }}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
                league === l
                  ? 'bg-ink-900 text-white'
                  : 'bg-ink-100 text-ink-700 hover:bg-ink-200'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Search */}
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search teams, schemes, conferences"
          className="w-full px-4 py-3 rounded-2xl bg-white border border-ink-200 outline-none focus:border-ink-900 text-[15px]"
        />

        {/* Conference chips */}
        {conferences.length > 2 && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
            {conferences.map((c) => (
              <button
                key={c}
                onClick={() => setConference(c)}
                className={`chip whitespace-nowrap shrink-0 ${
                  conference === c ? 'bg-ink-900 text-white' : ''
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {favTeams.length > 0 && (
          <>
            <div className="section-title">Your teams</div>
            <div className="space-y-2">
              {favTeams.map((t) => (
                <TeamCard key={t.id} t={t} onOpen={() => setTeam(t)} />
              ))}
            </div>
          </>
        )}

        <div className="section-title mt-2">
          {favTeams.length ? 'More teams' : 'Teams'} ({otherTeams.length})
        </div>
        <div className="space-y-2">
          {otherTeams.map((t) => (
            <TeamCard key={t.id} t={t} onOpen={() => setTeam(t)} />
          ))}
          {otherTeams.length === 0 && favTeams.length === 0 && (
            <div className="card p-5 text-sm text-ink-500">
              No teams match your filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TeamCard({ t, onOpen }: { t: Team; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="w-full text-left card p-4 hover:border-ink-300 transition active:scale-[0.99]"
    >
      <div className="flex items-center gap-2">
        <span className="chip">{t.league}</span>
        {t.conference && <span className="chip">{t.conference}</span>}
      </div>
      <div className="font-semibold mt-2">{t.name}</div>
      <div className="text-sm text-ink-500 mt-0.5 line-clamp-2">{t.offense.scheme}</div>
    </button>
  );
}

function Block({
  title,
  emoji,
  main,
  detail,
  extra,
  people,
}: {
  title: string;
  emoji: string;
  main: string;
  detail: string[];
  extra?: string;
  people?: { label: string; names: string[] };
}) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-xl bg-ink-100 grid place-items-center">{emoji}</div>
        <div className="font-semibold">{title}</div>
      </div>
      <div className="font-medium text-ink-900">{main}</div>
      {extra && <div className="text-xs text-ink-500 mt-0.5">{extra}</div>}
      <ul className="mt-3 space-y-1.5">
        {detail.map((d, i) => (
          <li key={i} className="flex gap-2 text-ink-700">
            <span className="text-ink-400 mt-1">•</span>
            <span>{d}</span>
          </li>
        ))}
      </ul>
      {people && people.names.length > 0 && (
        <div className="mt-3">
          <div className="text-xs text-ink-500 mb-1">{people.label}</div>
          <div className="flex flex-wrap gap-2">
            {people.names.map((n) => (
              <span key={n} className="chip">
                {n}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ListCard({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: 'good' | 'bad';
}) {
  return (
    <div className="card p-5">
      <div className="section-title">{title}</div>
      <ul className="space-y-1.5">
        {items.map((s, i) => (
          <li key={i} className="flex gap-2 text-ink-700">
            <span
              className={`mt-1 ${tone === 'good' ? 'text-green-600' : 'text-red-500'}`}
            >
              {tone === 'good' ? '↑' : '↓'}
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
