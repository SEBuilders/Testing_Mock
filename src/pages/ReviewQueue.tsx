import { useState } from 'react';
import type { Role, Session } from '../types';
import { reviewQueueSessions } from '../data/mockData';

interface ReviewQueueProps {
  role: Role;
  onNavigate: (page: string) => void;
}

interface EditableSession extends Session {
  editedScore?: number;
  approved?: boolean;
  editing?: boolean;
}

export default function ReviewQueue({ role, onNavigate }: ReviewQueueProps) {
  const isCoach = role === 'coach';
  const [sessions, setSessions] = useState<EditableSession[]>(
    reviewQueueSessions.map((s) => ({
      ...s,
      editedScore: parseFloat(((s.scores.clarity + s.scores.engagement + s.scores.structure) / 3).toFixed(1)),
      approved: false,
      editing: false,
    }))
  );

  function handleApprove(id: string) {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, approved: true, editing: false } : s))
    );
  }

  function handleEdit(id: string) {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, editing: !s.editing } : s))
    );
  }

  function handleScoreChange(id: string, val: number) {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, editedScore: val } : s))
    );
  }

  const pending = sessions.filter((s) => !s.approved);
  const approved = sessions.filter((s) => s.approved);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1F1F1F]">Review Queue</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Sessions with low or medium AI confidence that need {isCoach ? 'coaching review' : 'admin review'}
        </p>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Pending Review</p>
          <p className="text-3xl font-bold text-[#F4A261]">{pending.length}</p>
        </div>
        <div className="bg-teal-50 border border-teal-100 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Approved</p>
          <p className="text-3xl font-bold text-[#2EC4B6]">{approved.length}</p>
        </div>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Total in Queue</p>
          <p className="text-3xl font-bold text-[#4DA6FF]">{sessions.length}</p>
        </div>
      </div>

      {/* Pending sessions */}
      {pending.length > 0 && (
        <div className="space-y-4">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Pending</p>
          {pending.map((s) => {
            const aiAvg = ((s.scores.clarity + s.scores.engagement + s.scores.structure) / 3).toFixed(1);
            return (
              <div key={s.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
                  <div>
                    <p className="text-sm font-semibold text-[#1F1F1F]">{s.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{s.teacher} · {s.school} · {s.date}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    s.confidence === 'Low' ? 'bg-orange-100 text-[#F4A261]' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {s.confidence} Confidence
                  </span>
                </div>

                <div className="p-5 space-y-4">
                  {/* Clip placeholder */}
                  <div className="bg-gray-900 rounded-xl h-32 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <div className="z-10 text-center">
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-1">
                        <span className="text-white ml-0.5">▶</span>
                      </div>
                      <p className="text-white/80 text-[11px]">Session Clip · {s.duration}</p>
                    </div>
                  </div>

                  {/* Score comparison */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">AI Score</p>
                      <p className="text-3xl font-bold text-[#4DA6FF]">{aiAvg}</p>
                      <div className="mt-2 space-y-1">
                        {[
                          { l: 'Clarity', v: s.scores.clarity },
                          { l: 'Engagement', v: s.scores.engagement },
                          { l: 'Structure', v: s.scores.structure },
                        ].map(({ l, v }) => (
                          <div key={l} className="flex justify-between text-xs">
                            <span className="text-gray-500">{l}</span>
                            <span className="font-semibold text-[#4DA6FF]">{v.toFixed(1)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#F8F6F2] border border-gray-100 rounded-xl p-3">
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Reviewer Score</p>
                      {s.editing ? (
                        <div>
                          <input
                            type="number"
                            min={1}
                            max={5}
                            step={0.1}
                            value={s.editedScore}
                            onChange={(e) => handleScoreChange(s.id, parseFloat(e.target.value))}
                            className="w-full border border-gray-200 rounded-lg px-2 py-1 text-xl font-bold text-[#1F1F1F] bg-white focus:outline-none focus:ring-2 focus:ring-[#4DA6FF]"
                          />
                          <p className="text-[10px] text-gray-400 mt-1">Enter 1.0–5.0</p>
                        </div>
                      ) : (
                        <p className="text-3xl font-bold text-[#1F1F1F]">{s.editedScore?.toFixed(1)}</p>
                      )}
                    </div>
                  </div>

                  {/* Evidence */}
                  <div className="bg-[#F8F6F2] rounded-lg p-3">
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Key Evidence</p>
                    <div className="space-y-1.5">
                      {s.evidence.slice(0, 2).map((ev, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="bg-[#4DA6FF] text-white text-[9px] font-mono px-1.5 py-0.5 rounded shrink-0">{ev.time}</span>
                          <p className="text-xs text-gray-500">{ev.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => handleApprove(s.id)}
                      className="bg-[#2EC4B6] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-500 transition-colors flex items-center gap-1.5"
                    >
                      ✓ Approve Score
                    </button>
                    <button
                      onClick={() => handleEdit(s.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                        s.editing
                          ? 'bg-[#4DA6FF] text-white border-transparent hover:bg-blue-500'
                          : 'bg-white text-[#1F1F1F] border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {s.editing ? '✓ Save Edit' : '✎ Edit Score'}
                    </button>
                    <button
                      onClick={() => onNavigate('session_detail')}
                      className="ml-auto text-xs text-[#4DA6FF] font-medium hover:underline"
                    >
                      View full session →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Approved sessions */}
      {approved.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Approved</p>
          {approved.map((s) => (
            <div key={s.id} className="bg-white rounded-xl border border-teal-100 p-4 flex items-center justify-between opacity-70">
              <div>
                <p className="text-sm font-semibold text-[#1F1F1F]">{s.title}</p>
                <p className="text-xs text-gray-400">{s.teacher} · {s.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-[#2EC4B6]">{s.editedScore?.toFixed(1)}</span>
                <span className="bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full text-[11px] font-semibold">✓ Approved</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {pending.length === 0 && (
        <div className="bg-teal-50 border border-teal-100 rounded-xl p-8 text-center">
          <p className="text-2xl mb-2">🎉</p>
          <p className="text-sm font-semibold text-teal-700">Review queue is clear!</p>
          <p className="text-xs text-teal-500 mt-1">All sessions have been reviewed.</p>
        </div>
      )}
    </div>
  );
}
