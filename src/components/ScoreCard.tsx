interface ScoreCardProps {
  label: string;
  score: number;
  max?: number;
  color?: string;
  description?: string;
}

function getScoreColor(score: number): string {
  if (score >= 4.0) return 'text-[#2EC4B6]';
  if (score >= 3.0) return 'text-[#4DA6FF]';
  return 'text-[#F4A261]';
}

function getBarColor(score: number): string {
  if (score >= 4.0) return 'bg-[#2EC4B6]';
  if (score >= 3.0) return 'bg-[#4DA6FF]';
  return 'bg-[#F4A261]';
}

export default function ScoreCard({ label, score, max = 5, description }: ScoreCardProps) {
  const pct = (score / max) * 100;
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</span>
        <span className={`text-2xl font-bold ${getScoreColor(score)}`}>{score.toFixed(1)}</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all ${getBarColor(score)}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-gray-400">{description ?? ''}</span>
        <span className="text-[10px] text-gray-400">/ {max}</span>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  accent?: 'blue' | 'teal' | 'orange' | 'red';
}

const accentMap = {
  blue: { bg: 'bg-blue-50', text: 'text-[#4DA6FF]', border: 'border-blue-100' },
  teal: { bg: 'bg-teal-50', text: 'text-[#2EC4B6]', border: 'border-teal-100' },
  orange: { bg: 'bg-orange-50', text: 'text-[#F4A261]', border: 'border-orange-100' },
  red: { bg: 'bg-red-50', text: 'text-red-500', border: 'border-red-100' },
};

export function StatCard({ label, value, sub, accent = 'blue' }: StatCardProps) {
  const c = accentMap[accent];
  return (
    <div className={`${c.bg} border ${c.border} rounded-xl p-4 flex flex-col gap-1`}>
      <span className="text-xs font-semibold text-gray-500">{label}</span>
      <span className={`text-3xl font-bold ${c.text}`}>{value}</span>
      {sub && <span className="text-[11px] text-gray-400">{sub}</span>}
    </div>
  );
}
