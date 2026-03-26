import { useState } from 'react';
import type { Role } from '../types';
import {
  myEducatorSessions,
  mockTeachers,
  mockSchools,
  systemStats,
  mockSessions,
} from '../data/mockData';
import ScoreCard, { StatCard } from '../components/ScoreCard';

interface DashboardProps {
  role: Role;
  onNavigate: (page: string) => void;
}

/* ─── Shared helpers ─── */
function ConfidenceBadge({ level }: { level: 'High' | 'Medium' | 'Low' }) {
  const map = {
    High: 'bg-teal-100 text-teal-700',
    Medium: 'bg-blue-100 text-blue-700',
    Low: 'bg-orange-100 text-[#F4A261]',
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${map[level]}`}>
      {level}
    </span>
  );
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  const pct = (value / 5) * 100;
  const color = value >= 4 ? 'bg-[#2EC4B6]' : value >= 3 ? 'bg-[#4DA6FF]' : 'bg-[#F4A261]';
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-gray-500 w-20 shrink-0">{label}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-2">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-semibold text-[#1F1F1F] w-8 text-right">{value.toFixed(1)}</span>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">{title}</h2>
  );
}

/* ─── Educator Dashboard ─── */
function EducatorDashboard({ onNavigate }: { onNavigate: (p: string) => void }) {
  const sessions = myEducatorSessions;
  const avgClarity = sessions.reduce((s, ss) => s + ss.scores.clarity, 0) / sessions.length;
  const avgEngagement = sessions.reduce((s, ss) => s + ss.scores.engagement, 0) / sessions.length;
  const avgStructure = sessions.reduce((s, ss) => s + ss.scores.structure, 0) / sessions.length;

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-[#4DA6FF] to-[#2EC4B6] rounded-2xl p-5 text-white">
        <p className="text-sm font-medium opacity-80">Welcome back 👋</p>
        <h2 className="text-xl font-bold mt-0.5">Ms. Sarah Johnson</h2>
        <p className="text-sm opacity-80 mt-1">Lincoln Elementary · 5th Grade</p>
      </div>

      {/* My Scores */}
      <div>
        <SectionHeader title="My Average Scores" />
        <div className="grid grid-cols-3 gap-3">
          <ScoreCard label="Clarity" score={avgClarity} description="Communication" />
          <ScoreCard label="Engagement" score={avgEngagement} description="Student involvement" />
          <ScoreCard label="Structure" score={avgStructure} description="Lesson organization" />
        </div>
      </div>

      {/* Progress overview */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <SectionHeader title="Progress Overview" />
        <div className="space-y-3">
          <ScoreBar label="Clarity" value={avgClarity} />
          <ScoreBar label="Engagement" value={avgEngagement} />
          <ScoreBar label="Structure" value={avgStructure} />
        </div>
        <div className="mt-4 pt-4 border-t border-gray-50 flex gap-4 text-center">
          <div className="flex-1">
            <p className="text-2xl font-bold text-[#4DA6FF]">{sessions.length}</p>
            <p className="text-[11px] text-gray-400">Sessions Analyzed</p>
          </div>
          <div className="flex-1">
            <p className="text-2xl font-bold text-[#2EC4B6]">+0.3</p>
            <p className="text-[11px] text-gray-400">Score Trend</p>
          </div>
          <div className="flex-1">
            <p className="text-2xl font-bold text-[#F4A261]">3</p>
            <p className="text-[11px] text-gray-400">Action Items</p>
          </div>
        </div>
      </div>

      {/* Recent sessions */}
      <div>
        <SectionHeader title="Recent Sessions" />
        <div className="space-y-2">
          {sessions.map((s) => (
            <div
              key={s.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onNavigate('session_detail')}
            >
              <div>
                <p className="text-sm font-semibold text-[#1F1F1F]">{s.title}</p>
                <p className="text-xs text-gray-400">{s.date} · {s.duration}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-gray-400">Avg Score</p>
                  <p className="text-sm font-bold text-[#4DA6FF]">
                    {((s.scores.clarity + s.scores.engagement + s.scores.structure) / 3).toFixed(1)}
                  </p>
                </div>
                <ConfidenceBadge level={s.confidence} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feedback summary */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <SectionHeader title="Personal Feedback Summary" />
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <span className="text-[#2EC4B6] mt-0.5">✓</span>
            <p className="text-sm text-gray-600">Strong use of visual models to explain abstract concepts</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-[#2EC4B6] mt-0.5">✓</span>
            <p className="text-sm text-gray-600">Consistent lesson structure across sessions</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-[#F4A261] mt-0.5">▲</span>
            <p className="text-sm text-gray-600">Engagement dips in the middle 15 minutes — consider adding a brief activity</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-[#F4A261] mt-0.5">▲</span>
            <p className="text-sm text-gray-600">Increase wait time after posing questions to students</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Coach Dashboard ─── */
function CoachDashboard({ onNavigate }: { onNavigate: (p: string) => void }) {
  const teachers = mockTeachers.filter((t) => t.school === 'Lincoln Elementary' || t.school === 'Washington Middle');
  const weakEngagement = teachers.filter((t) => t.avgEngagement < 3.5);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        <StatCard label="Teachers Coached" value={teachers.length} sub="Active this month" accent="blue" />
        <StatCard label="Sessions Reviewed" value={22} sub="Last 30 days" accent="teal" />
        <StatCard label="Avg Cohort Score" value="4.0" sub="Up from 3.7" accent="teal" />
        <StatCard label="Flagged Sessions" value={3} sub="Need attention" accent="orange" />
      </div>

      {/* Cohort table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <SectionHeader title="Teacher Performance" />
          <button className="text-xs text-[#4DA6FF] font-medium hover:underline">View all →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-100">
                <th className="pb-2 pr-4 text-[11px] font-semibold text-gray-400">Teacher</th>
                <th className="pb-2 pr-4 text-[11px] font-semibold text-gray-400">School</th>
                <th className="pb-2 pr-4 text-[11px] font-semibold text-gray-400 text-center">Clarity</th>
                <th className="pb-2 pr-4 text-[11px] font-semibold text-gray-400 text-center">Engagement</th>
                <th className="pb-2 text-[11px] font-semibold text-gray-400 text-center">Structure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {teachers.map((t) => (
                <tr
                  key={t.id}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => onNavigate('session_detail')}
                >
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4DA6FF] to-[#2EC4B6] flex items-center justify-center text-white text-[10px] font-bold">
                        {t.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                      <span className="text-sm font-medium text-[#1F1F1F]">{t.name}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-xs text-gray-500">{t.school}</td>
                  <td className="py-3 pr-4 text-center">
                    <span className={`text-sm font-semibold ${t.avgClarity >= 4 ? 'text-[#2EC4B6]' : t.avgClarity >= 3 ? 'text-[#4DA6FF]' : 'text-[#F4A261]'}`}>
                      {t.avgClarity.toFixed(1)}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-center">
                    <span className={`text-sm font-semibold ${t.avgEngagement >= 4 ? 'text-[#2EC4B6]' : t.avgEngagement >= 3 ? 'text-[#4DA6FF]' : 'text-[#F4A261]'}`}>
                      {t.avgEngagement.toFixed(1)}
                    </span>
                    {t.avgEngagement < 3.5 && (
                      <span className="ml-1 text-[10px] text-[#F4A261]">▼</span>
                    )}
                  </td>
                  <td className="py-3 text-center">
                    <span className={`text-sm font-semibold ${t.avgStructure >= 4 ? 'text-[#2EC4B6]' : t.avgStructure >= 3 ? 'text-[#4DA6FF]' : 'text-[#F4A261]'}`}>
                      {t.avgStructure.toFixed(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Weak areas highlight */}
      {weakEngagement.length > 0 && (
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[#F4A261]">⚠</span>
            <p className="text-sm font-semibold text-[#F4A261]">Attention — Low Engagement</p>
          </div>
          <p className="text-sm text-gray-600 mb-2">
            The following teachers have engagement scores below 3.5 and may benefit from targeted coaching:
          </p>
          <ul className="space-y-1">
            {weakEngagement.map((t) => (
              <li key={t.id} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F4A261]" />
                {t.name} · Engagement: <strong className="text-[#F4A261]">{t.avgEngagement.toFixed(1)}</strong>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ─── School Admin Dashboard ─── */
function SchoolAdminDashboard() {
  const school = mockSchools[0];
  const sessions = mockSessions.filter((s) => s.school === 'Lincoln Elementary');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-3">
        <StatCard label="Participation Rate" value={`${school.participationRate}%`} sub="Teachers active" accent="teal" />
        <StatCard label="Sessions Completed" value={school.sessionsCompleted} sub="This semester" accent="blue" />
        <StatCard label="Avg School Score" value={school.avgScore.toFixed(1)} sub="Out of 5.0" accent="blue" />
        <StatCard label="Total Teachers" value={12} sub="Lincoln Elementary" accent="orange" />
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <SectionHeader title="School Performance Trends" />
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Clarity</span><span>4.0 avg</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div className="h-3 rounded-full bg-[#2EC4B6]" style={{ width: '80%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Engagement</span><span>3.6 avg</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div className="h-3 rounded-full bg-[#4DA6FF]" style={{ width: '72%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Structure</span><span>4.1 avg</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div className="h-3 rounded-full bg-[#2EC4B6]" style={{ width: '82%' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <SectionHeader title="Recent School Sessions" />
        <div className="space-y-2">
          {sessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-[#1F1F1F]">{s.title}</p>
                <p className="text-xs text-gray-400">{s.teacher} · {s.date}</p>
              </div>
              <span className={`text-sm font-bold ${((s.scores.clarity + s.scores.engagement + s.scores.structure) / 3) >= 4 ? 'text-[#2EC4B6]' : 'text-[#4DA6FF]'}`}>
                {((s.scores.clarity + s.scores.engagement + s.scores.structure) / 3).toFixed(1)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── District Admin Dashboard ─── */
function DistrictAdminDashboard() {
  const [filterSchool, setFilterSchool] = useState('all');
  const schools = mockSchools;
  const filtered = filterSchool === 'all' ? schools : schools.filter((s) => s.id === filterSchool);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-3">
        <StatCard label="Total Schools" value={mockSchools.length} sub="Northside USD" accent="blue" />
        <StatCard label="Total Teachers" value={87} sub="Active participants" accent="teal" />
        <StatCard label="Total Sessions" value={244} sub="This year" accent="blue" />
        <StatCard label="District Avg Score" value="4.1" sub="Up from 3.8" accent="teal" />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <select
          value={filterSchool}
          onChange={(e) => setFilterSchool(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4DA6FF]"
        >
          <option value="all">All Schools</option>
          {schools.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <select className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4DA6FF]">
          <option>All Grades</option>
          <option>Elementary</option>
          <option>Middle</option>
          <option>High School</option>
        </select>
        <select className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4DA6FF]">
          <option>All Subjects</option>
          <option>Math</option>
          <option>ELA</option>
          <option>Science</option>
          <option>History</option>
        </select>
        <button className="ml-auto bg-[#4DA6FF] text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-500 transition-colors flex items-center gap-1.5">
          ↓ Export Report
        </button>
      </div>

      {/* School comparison */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <SectionHeader title="School Comparison" />
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-100">
                {['School', 'District', 'Participation', 'Sessions', 'Avg Score'].map((h) => (
                  <th key={h} className="pb-2 pr-4 text-[11px] font-semibold text-gray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((sch) => (
                <tr key={sch.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 pr-4 text-sm font-medium text-[#1F1F1F]">{sch.name}</td>
                  <td className="py-3 pr-4 text-xs text-gray-500">{sch.district}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-100 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full bg-[#2EC4B6]" style={{ width: `${sch.participationRate}%` }} />
                      </div>
                      <span className="text-xs text-gray-600">{sch.participationRate}%</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-sm text-[#4DA6FF] font-semibold">{sch.sessionsCompleted}</td>
                  <td className="py-3">
                    <span className={`text-sm font-bold ${sch.avgScore >= 4.0 ? 'text-[#2EC4B6]' : 'text-[#4DA6FF]'}`}>
                      {sch.avgScore.toFixed(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ─── Super Admin Dashboard ─── */
function SuperAdminDashboard({ onNavigate }: { onNavigate: (p: string) => void }) {
  const stats = systemStats;

  return (
    <div className="space-y-6">
      {/* System stats */}
      <div className="grid grid-cols-4 gap-3">
        <StatCard label="Total Sessions" value={stats.totalSessions} sub="All time" accent="blue" />
        <StatCard label="Teachers" value={stats.totalTeachers} sub="Across all schools" accent="teal" />
        <StatCard label="Schools" value={stats.totalSchools} sub="Enrolled" accent="blue" />
        <StatCard label="Flagged Sessions" value={stats.flaggedCount} sub="Need review" accent="red" />
      </div>

      {/* AI confidence overview */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <SectionHeader title="Model Confidence Overview" />
        <div className="grid grid-cols-2 gap-5">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center">
                <span className="text-xl font-bold text-[#2EC4B6]">✓</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#1F1F1F]">{stats.aiAccuracy}%</p>
                <p className="text-xs text-gray-400">AI Accuracy (Mock)</p>
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500 w-16">High</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div className="h-2 rounded-full bg-[#2EC4B6]" style={{ width: `${stats.highConfidencePct}%` }} />
                </div>
                <span className="text-xs font-semibold text-[#2EC4B6]">{stats.highConfidencePct}%</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500 w-16">Medium</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div className="h-2 rounded-full bg-[#4DA6FF]" style={{ width: `${stats.mediumConfidencePct}%` }} />
                </div>
                <span className="text-xs font-semibold text-[#4DA6FF]">{stats.mediumConfidencePct}%</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500 w-16">Low</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div className="h-2 rounded-full bg-[#F4A261]" style={{ width: `${stats.lowConfidencePct}%` }} />
                </div>
                <span className="text-xs font-semibold text-[#F4A261]">{stats.lowConfidencePct}%</span>
              </div>
            </div>
          </div>
          <div className="bg-[#F8F6F2] rounded-xl p-4 space-y-3">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">System Status</p>
            {[
              { label: 'AI Model', status: 'Operational', ok: true },
              { label: 'Video Processing', status: 'Operational', ok: true },
              { label: 'Transcript Engine', status: 'Degraded', ok: false },
              { label: 'Analytics', status: 'Operational', ok: true },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{item.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${item.ok ? 'bg-teal-100 text-teal-700' : 'bg-orange-100 text-[#F4A261]'}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Flagged sessions */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <SectionHeader title="Flagged Sessions" />
          <button
            className="text-xs text-[#4DA6FF] font-medium hover:underline"
            onClick={() => onNavigate('review')}
          >
            View Review Queue →
          </button>
        </div>
        <div className="space-y-2">
          {mockSessions.filter(s => s.confidence === 'Low' || s.flagged).map((s) => (
            <div key={s.id} className="flex items-center gap-3 p-3 bg-red-50 border border-red-100 rounded-lg">
              <span className="text-red-400">⚑</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#1F1F1F] truncate">{s.title}</p>
                <p className="text-[11px] text-gray-500">{s.teacher} · {s.school}</p>
              </div>
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${s.confidence === 'Low' ? 'bg-orange-100 text-[#F4A261]' : 'bg-red-100 text-red-600'}`}>
                {s.confidence}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Main export ─── */
export default function Dashboard({ role, onNavigate }: DashboardProps) {
  return (
    <div className="max-w-5xl mx-auto">
      {role === 'educator' && <EducatorDashboard onNavigate={onNavigate} />}
      {role === 'coach' && <CoachDashboard onNavigate={onNavigate} />}
      {role === 'school_admin' && <SchoolAdminDashboard />}
      {role === 'district_admin' && <DistrictAdminDashboard />}
      {role === 'super_admin' && <SuperAdminDashboard onNavigate={onNavigate} />}
    </div>
  );
}
