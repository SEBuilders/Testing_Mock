import { useState } from 'react';
import type { Role } from '../types';
import { mockSessions, mockTeachers } from '../data/mockData';
import ScoreCard from '../components/ScoreCard';

interface SessionDetailProps {
  role: Role;
  onNavigate: (page: string) => void;
}

export default function SessionDetail({ role, onNavigate }: SessionDetailProps) {
  const session = mockSessions[0]; // Show first session as demo
  const [flagged, setFlagged] = useState(session.flagged ?? false);
  const [filterSchool, setFilterSchool] = useState('all');

  const avg = ((session.scores.clarity + session.scores.engagement + session.scores.structure) / 3).toFixed(1);

  const canSeeVideo = role === 'educator' || role === 'super_admin' || role === 'coach';
  const canSeeTranscript = role === 'educator' || role === 'coach';
  const canSeeAggregateOnly = role === 'school_admin' || role === 'district_admin';

  function confBg(c: string) {
    if (c === 'High') return 'bg-teal-50 border-teal-200 text-teal-700';
    if (c === 'Medium') return 'bg-blue-50 border-blue-200 text-blue-700';
    return 'bg-orange-50 border-orange-200 text-[#F4A261]';
  }

  /* ─── Aggregated-only view ─── */
  if (canSeeAggregateOnly) {
    const schools = ['all', 'Lincoln Elementary', 'Washington Middle', 'Roosevelt High'];
    const schoolSessions = filterSchool === 'all' ? mockSessions : mockSessions.filter((s) => s.school === filterSchool);
    const avgClarity = schoolSessions.reduce((s, ss) => s + ss.scores.clarity, 0) / schoolSessions.length;
    const avgEng = schoolSessions.reduce((s, ss) => s + ss.scores.engagement, 0) / schoolSessions.length;
    const avgStr = schoolSessions.reduce((s, ss) => s + ss.scores.structure, 0) / schoolSessions.length;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-2">
          <span className="text-amber-500">🔒</span>
          <p className="text-xs text-amber-700 font-medium">
            {role === 'district_admin' ? 'District Admin' : 'School Admin'} view — raw video and transcripts are not accessible.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <select
            value={filterSchool}
            onChange={(e) => setFilterSchool(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4DA6FF]"
          >
            {schools.map((s) => (
              <option key={s} value={s}>{s === 'all' ? 'All Schools' : s}</option>
            ))}
          </select>
          {role === 'district_admin' && (
            <button className="bg-[#4DA6FF] text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-500 transition-colors">
              ↓ Export
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3">
          <ScoreCard label="Avg Clarity" score={avgClarity} description={`${schoolSessions.length} sessions`} />
          <ScoreCard label="Avg Engagement" score={avgEng} description={`${schoolSessions.length} sessions`} />
          <ScoreCard label="Avg Structure" score={avgStr} description={`${schoolSessions.length} sessions`} />
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Aggregated Session Data</p>
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-100">
                {['School', 'Subject', 'Date', 'Avg Score', 'Confidence'].map((h) => (
                  <th key={h} className="pb-2 pr-4 text-[11px] font-semibold text-gray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {schoolSessions.map((s) => {
                const a = ((s.scores.clarity + s.scores.engagement + s.scores.structure) / 3).toFixed(1);
                return (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="py-2.5 pr-4 text-sm font-medium text-[#1F1F1F]">{s.school}</td>
                    <td className="py-2.5 pr-4 text-xs text-gray-500">{s.subject}</td>
                    <td className="py-2.5 pr-4 text-xs text-gray-500">{s.date}</td>
                    <td className="py-2.5 pr-4 text-sm font-bold text-[#4DA6FF]">{a}</td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        s.confidence === 'High' ? 'bg-teal-100 text-teal-700' :
                        s.confidence === 'Medium' ? 'bg-blue-100 text-blue-700' :
                        'bg-orange-100 text-[#F4A261]'
                      }`}>{s.confidence}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  /* ─── Full detail view (educator/coach/super_admin) ─── */
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <button
            onClick={() => onNavigate('sessions')}
            className="text-xs text-[#4DA6FF] font-medium hover:underline mb-2 flex items-center gap-1"
          >
            ← Back to Sessions
          </button>
          <h2 className="text-2xl font-bold text-[#1F1F1F]">{session.title}</h2>
          <p className="text-sm text-gray-500 mt-1">
            {session.teacher} · {session.school} · {session.date} · {session.duration}
          </p>
        </div>
        <div className={`px-3 py-1.5 rounded-xl border text-xs font-semibold ${confBg(session.confidence)}`}>
          AI Confidence: {session.confidence}
        </div>
      </div>

      {/* Video placeholder */}
      {canSeeVideo && (
        <div className="bg-gray-900 rounded-2xl aspect-video flex items-center justify-center relative overflow-hidden shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="text-center z-10">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center mx-auto mb-3 border border-white/30">
              <span className="text-white text-2xl ml-1">▶</span>
            </div>
            <p className="text-white font-semibold text-sm">{session.title}</p>
            <p className="text-white/60 text-xs mt-1">Video preview · {session.duration}</p>
          </div>
          <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded">
            DEMO
          </div>
        </div>
      )}

      {/* Score cards */}
      <div>
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">AI Scores</p>
        <div className="grid grid-cols-3 gap-3">
          <ScoreCard label="Clarity" score={session.scores.clarity} description="Communication quality" />
          <ScoreCard label="Engagement" score={session.scores.engagement} description="Student involvement" />
          <ScoreCard label="Structure" score={session.scores.structure} description="Lesson organization" />
        </div>
        <div className="mt-2 bg-white rounded-xl border border-gray-100 p-3 flex items-center gap-4">
          <span className="text-xs text-gray-500">Overall Average</span>
          <span className="text-2xl font-bold text-[#4DA6FF]">{avg}</span>
          <span className="text-xs text-gray-400">/ 5.0</span>
        </div>
      </div>

      {/* Evidence list */}
      {canSeeTranscript && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Evidence & Timestamps</p>
          <div className="space-y-2.5">
            {session.evidence.map((ev, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-[#F8F6F2] rounded-lg">
                <span className="bg-[#4DA6FF] text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded shrink-0 mt-0.5">
                  {ev.time}
                </span>
                <p className="text-sm text-gray-600">{ev.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Coach: compare across teachers */}
      {role === 'coach' && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Cohort Comparison</p>
          <div className="space-y-2">
            {mockTeachers.slice(0, 4).map((t) => {
              const tAvg = ((t.avgClarity + t.avgEngagement + t.avgStructure) / 3);
              const isThis = t.name === session.teacher;
              return (
                <div key={t.id} className={`flex items-center gap-3 p-2.5 rounded-lg ${isThis ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'}`}>
                  {isThis && <span className="text-[10px] text-[#4DA6FF] font-bold">YOU</span>}
                  <span className="text-xs font-medium text-[#1F1F1F] flex-1">{t.name}</span>
                  <div className="flex items-center gap-2">
                    {[
                      { l: 'C', v: t.avgClarity },
                      { l: 'E', v: t.avgEngagement },
                      { l: 'S', v: t.avgStructure },
                    ].map(({ l, v }) => (
                      <div key={l} className="text-center w-8">
                        <p className="text-[9px] text-gray-400">{l}</p>
                        <p className={`text-xs font-bold ${v >= 4 ? 'text-[#2EC4B6]' : v >= 3 ? 'text-[#4DA6FF]' : 'text-[#F4A261]'}`}>{v.toFixed(1)}</p>
                      </div>
                    ))}
                    <div className="w-px h-5 bg-gray-200" />
                    <p className="text-xs font-bold text-[#1F1F1F] w-8 text-right">{tAvg.toFixed(1)}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 bg-orange-50 border border-orange-100 rounded-lg p-3">
            <p className="text-xs font-semibold text-[#F4A261] mb-1">Pattern Detected</p>
            <p className="text-xs text-gray-600">Engagement scores are consistently lower than Clarity/Structure across this cohort. Consider a coaching focus on student interaction strategies.</p>
          </div>
        </div>
      )}

      {/* Super admin: flag button */}
      {role === 'super_admin' && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-[#1F1F1F]">Admin Actions</p>
            <p className="text-xs text-gray-400 mt-0.5">Flag this session for manual review by an instructional specialist</p>
          </div>
          <button
            onClick={() => setFlagged(!flagged)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              flagged
                ? 'bg-red-100 text-red-600 border border-red-200 hover:bg-red-200'
                : 'bg-[#F4A261] text-white hover:bg-orange-400'
            }`}
          >
            {flagged ? '⚑ Flagged for Review' : '⚑ Flag for Review'}
          </button>
        </div>
      )}
    </div>
  );
}
