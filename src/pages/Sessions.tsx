import { useState } from 'react';
import type { Role } from '../types';
import { mockSessions, myEducatorSessions } from '../data/mockData';

interface SessionsPageProps {
  role: Role;
  onNavigate: (page: string) => void;
}

export default function SessionsPage({ role, onNavigate }: SessionsPageProps) {
  const [search, setSearch] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');

  const allSessions = role === 'educator' ? myEducatorSessions : mockSessions;
  const subjects = ['all', ...Array.from(new Set(allSessions.map((s) => s.subject)))];

  const filtered = allSessions.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.teacher.toLowerCase().includes(search.toLowerCase());
    const matchesSubject = filterSubject === 'all' || s.subject === filterSubject;
    return matchesSearch && matchesSubject;
  });

  function getConfColor(c: string) {
    if (c === 'High') return 'bg-teal-100 text-teal-700';
    if (c === 'Medium') return 'bg-blue-100 text-blue-700';
    return 'bg-orange-100 text-[#F4A261]';
  }

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1F1F1F]">Sessions</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {role === 'educator' ? 'Your analyzed sessions' : 'All sessions across your scope'}
          </p>
        </div>
        {role === 'educator' && (
          <button
            onClick={() => onNavigate('upload')}
            className="bg-[#4DA6FF] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-500 transition-colors"
          >
            + Upload New
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <input
          type="text"
          placeholder="Search sessions…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] w-56"
        />
        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4DA6FF]"
        >
          {subjects.map((s) => (
            <option key={s} value={s}>{s === 'all' ? 'All Subjects' : s}</option>
          ))}
        </select>
        <span className="text-xs text-gray-400">{filtered.length} results</span>
      </div>

      {/* Sessions grid */}
      <div className="space-y-2">
        {filtered.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-100 p-8 text-center text-gray-400 text-sm">
            No sessions match your filters.
          </div>
        )}
        {filtered.map((s) => {
          const avg = ((s.scores.clarity + s.scores.engagement + s.scores.structure) / 3).toFixed(1);
          return (
            <div
              key={s.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md transition-all cursor-pointer"
              onClick={() => onNavigate('session_detail')}
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                <span className="text-[#4DA6FF] text-lg">▶</span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#1F1F1F] truncate">{s.title}</p>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <span className="text-xs text-gray-400">{s.date}</span>
                  <span className="text-gray-200">·</span>
                  <span className="text-xs text-gray-400">{s.duration}</span>
                  {role !== 'educator' && (
                    <>
                      <span className="text-gray-200">·</span>
                      <span className="text-xs text-gray-400">{s.teacher}</span>
                      <span className="text-gray-200">·</span>
                      <span className="text-xs text-gray-400">{s.school}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Subject badge */}
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium hidden sm:block">
                {s.subject}
              </span>

              {/* Scores */}
              <div className="hidden sm:flex items-center gap-3">
                {[
                  { l: 'C', v: s.scores.clarity },
                  { l: 'E', v: s.scores.engagement },
                  { l: 'S', v: s.scores.structure },
                ].map(({ l, v }) => (
                  <div key={l} className="text-center">
                    <p className="text-[10px] text-gray-400">{l}</p>
                    <p className={`text-xs font-bold ${v >= 4 ? 'text-[#2EC4B6]' : v >= 3 ? 'text-[#4DA6FF]' : 'text-[#F4A261]'}`}>
                      {v.toFixed(1)}
                    </p>
                  </div>
                ))}
                <div className="w-px h-6 bg-gray-100" />
                <div className="text-center">
                  <p className="text-[10px] text-gray-400">Avg</p>
                  <p className="text-sm font-bold text-[#1F1F1F]">{avg}</p>
                </div>
              </div>

              {/* Confidence */}
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${getConfColor(s.confidence)}`}>
                {s.confidence}
              </span>

              {s.flagged && (
                <span className="text-[#F4A261] text-sm" title="Flagged">⚑</span>
              )}

              <span className="text-gray-300 text-sm">→</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
