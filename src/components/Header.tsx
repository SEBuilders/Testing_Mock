import type { Role } from '../types';

interface HeaderProps {
  role: Role;
  onRoleChange: (role: Role) => void;
  currentPage: string;
}

const roleOptions: { value: Role; label: string }[] = [
  { value: 'educator', label: 'Educator' },
  { value: 'coach', label: 'Instructional Coach' },
  { value: 'school_admin', label: 'School Admin' },
  { value: 'district_admin', label: 'District Admin' },
  { value: 'super_admin', label: 'Super Admin' },
];

const pageTitles: Record<string, string> = {
  dashboard: 'Dashboard',
  sessions: 'Sessions',
  upload: 'Upload Session',
  review: 'Review Queue',
  reports: 'Reports',
  session_detail: 'Session Detail',
};

const roleColors: Record<Role, string> = {
  educator: 'bg-blue-100 text-blue-700',
  coach: 'bg-teal-100 text-teal-700',
  school_admin: 'bg-purple-100 text-purple-700',
  district_admin: 'bg-orange-100 text-orange-600',
  super_admin: 'bg-red-100 text-red-700',
};

export default function Header({ role, onRoleChange, currentPage }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 shadow-sm">
      {/* Left: page title */}
      <div>
        <h1 className="text-lg font-bold text-[#1F1F1F]">{pageTitles[currentPage] ?? 'SkoolTurf'}</h1>
      </div>

      {/* Right: role switcher + profile */}
      <div className="flex items-center gap-4">
        {/* Role switcher */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500 hidden sm:block">View as:</span>
          <div className="relative">
            <select
              value={role}
              onChange={(e) => onRoleChange(e.target.value as Role)}
              className="appearance-none bg-white border border-gray-200 rounded-lg px-3 py-1.5 pr-7 text-sm font-medium text-[#1F1F1F] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#4DA6FF] focus:border-transparent transition-all"
            >
              {roleOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">▾</span>
          </div>
          <span className={`hidden sm:inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold ${roleColors[role]}`}>
            {roleOptions.find((r) => r.value === role)?.label}
          </span>
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-gray-200" />

        {/* Profile */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4DA6FF] to-[#2EC4B6] flex items-center justify-center text-white text-xs font-bold">
            SJ
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-[#1F1F1F] leading-tight">Sarah Johnson</p>
            <p className="text-[10px] text-gray-400 leading-tight">MS • Lincoln Elem.</p>
          </div>
        </div>
      </div>
    </header>
  );
}
