import { useState } from 'react';
import { mockSessions, mockSchools } from '../data/mockData';

export default function Reports() {
  const [filterSchool, setFilterSchool] = useState('all');
  const [filterSubject, setFilterSubject] = useState('all');

  const schools = ['all', ...Array.from(new Set(mockSessions.map((s) => s.school)))];
  const subjects = ['all', ...Array.from(new Set(mockSessions.map((s) => s.subject)))];

  const filtered = mockSessions.filter((s) => {
    const ms = filterSchool === 'all' || s.school === filterSchool;
    const msj = filterSubject === 'all' || s.subject === filterSubject;
    return ms && msj;
  });

  const totalSessions = filtered.length;
  const avgClarity = (filtered.reduce((a, s) => a + s.scores.clarity, 0) / Math.max(filtered.length, 1)).toFixed(1);
  const avgEngagement = (filtered.reduce((a, s) => a + s.scores.engagement, 0) / Math.max(filtered.length, 1)).toFixed(1);
  const avgStructure = (filtered.reduce((a, s) => a + s.scores.structure, 0) / Math.max(filtered.length, 1)).toFixed(1);

  function confBg(c: string) {
    if (c === 'High') return 'bg-teal-100 text-teal-700';
    if (c === 'Medium') return 'bg-blue-100 text-blue-700';
    return 'bg-orange-100 text-[#F4A261]';
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-[#1F1F1F]">Reports</h2>
          <p className="text-sm text-gray-500 mt-0.5">Aggregate session data for your administrative scope</p>
        </div>
        <button
          onClick={() => alert('Export triggered (mock — no file generated in demo)')}
          className="bg-[#4DA6FF] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-500 transition-colors flex items-center gap-1.5 shrink-0"
        >
          <span>↓</span> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mr-1">Filter:</span>
        <select
          value={filterSchool}
          onChange={(e) => setFilterSchool(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4DA6FF]"
        >
          {schools.map((s) => <option key={s} value={s}>{s === 'all' ? 'All Schools' : s}</option>)}
        </select>
        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4DA6FF]"
        >
          {subjects.map((s) => <option key={s} value={s}>{s === 'all' ? 'All Subjects' : s}</option>)}
        </select>
        <span className="text-xs text-gray-400 ml-1">{filtered.length} sessions matching</span>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Sessions', value: totalSessions, accent: 'text-[#4DA6FF]', bg: 'bg-blue-50 border-blue-100' },
          { label: 'Avg Clarity', value: avgClarity, accent: 'text-[#2EC4B6]', bg: 'bg-teal-50 border-teal-100' },
          { label: 'Avg Engagement', value: avgEngagement, accent: 'text-[#4DA6FF]', bg: 'bg-blue-50 border-blue-100' },
          { label: 'Avg Structure', value: avgStructure, accent: 'text-[#2EC4B6]', bg: 'bg-teal-50 border-teal-100' },
        ].map((c) => (
          <div key={c.label} className={`${c.bg} border rounded-xl p-4`}>
            <p className="text-xs text-gray-500 mb-1">{c.label}</p>
            <p className={`text-3xl font-bold ${c.accent}`}>{c.value}</p>
          </div>
        ))}
      </div>

      {/* School summary */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">School Summary</p>
        <div className="grid grid-cols-3 gap-3">
          {mockSchools.map((sch) => (
            <div key={sch.id} className="bg-[#F8F6F2] rounded-xl p-4">
              <p className="text-sm font-semibold text-[#1F1F1F] mb-1">{sch.name}</p>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Participation</span>
                  <span className="font-semibold text-[#2EC4B6]">{sch.participationRate}%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Sessions</span>
                  <span className="font-semibold text-[#4DA6FF]">{sch.sessionsCompleted}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Avg Score</span>
                  <span className={`font-semibold ${sch.avgScore >= 4 ? 'text-[#2EC4B6]' : 'text-[#4DA6FF]'}`}>{sch.avgScore.toFixed(1)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">Session Detail Table</p>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-100">
                {['Session', 'Teacher', 'School', 'Subject', 'Date', 'Clarity', 'Engagement', 'Structure', 'Avg', 'Confidence'].map((h) => (
                  <th key={h} className="pb-2 pr-3 text-[11px] font-semibold text-gray-400 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((s) => {
                const avg = ((s.scores.clarity + s.scores.engagement + s.scores.structure) / 3).toFixed(1);
                return (
                  <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-2.5 pr-3 text-sm font-medium text-[#1F1F1F] max-w-[140px] truncate">{s.title}</td>
                    <td className="py-2.5 pr-3 text-xs text-gray-500 whitespace-nowrap">{s.teacher}</td>
                    <td className="py-2.5 pr-3 text-xs text-gray-500 whitespace-nowrap">{s.school}</td>
                    <td className="py-2.5 pr-3">
                      <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[11px] font-medium">{s.subject}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-xs text-gray-500">{s.date}</td>
                    <td className="py-2.5 pr-3 text-sm font-semibold text-center" style={{ color: s.scores.clarity >= 4 ? '#2EC4B6' : '#4DA6FF' }}>
                      {s.scores.clarity.toFixed(1)}
                    </td>
                    <td className="py-2.5 pr-3 text-sm font-semibold text-center" style={{ color: s.scores.engagement >= 4 ? '#2EC4B6' : s.scores.engagement >= 3 ? '#4DA6FF' : '#F4A261' }}>
                      {s.scores.engagement.toFixed(1)}
                    </td>
                    <td className="py-2.5 pr-3 text-sm font-semibold text-center" style={{ color: s.scores.structure >= 4 ? '#2EC4B6' : '#4DA6FF' }}>
                      {s.scores.structure.toFixed(1)}
                    </td>
                    <td className="py-2.5 pr-3 text-sm font-bold text-center text-[#1F1F1F]">{avg}</td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${confBg(s.confidence)}`}>
                        {s.confidence}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer note */}
      <p className="text-xs text-gray-400 text-center pb-2">
        All data is anonymized and aggregated. Raw video/transcript access is restricted per privacy policy.
      </p>
    </div>
  );
}
