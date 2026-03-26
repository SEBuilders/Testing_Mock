import type { Role, Page } from '../types';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  role: Role;
}

const pages: Page[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: '◎',
    allowedRoles: ['educator', 'coach', 'school_admin', 'district_admin', 'super_admin'],
  },
  {
    key: 'sessions',
    label: 'Sessions',
    icon: '▶',
    allowedRoles: ['educator', 'coach', 'school_admin', 'district_admin', 'super_admin'],
  },
  {
    key: 'upload',
    label: 'Upload',
    icon: '↑',
    allowedRoles: ['educator'],
  },
  {
    key: 'review',
    label: 'Review Queue',
    icon: '⚑',
    allowedRoles: ['coach', 'super_admin'],
  },
  {
    key: 'reports',
    label: 'Reports',
    icon: '▤',
    allowedRoles: ['school_admin', 'district_admin', 'super_admin'],
  },
];

export default function Sidebar({ currentPage, onNavigate, role }: SidebarProps) {
  const visiblePages = pages.filter((p) => p.allowedRoles.includes(role));

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-gray-100 flex flex-col pt-6 pb-4 shadow-sm">
      {/* Logo */}
      <div className="px-5 mb-8">
        <img
          src="/media/skoolturf_logo.png"
          alt="SkoolTurf"
          className="h-64 w-full object-contain"
        />
        <p className="text-xs text-gray-400 mt-1">AI Feedback Platform</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-2 mb-2">Navigation</p>
        <ul className="space-y-0.5">
          {visiblePages.map((page) => {
            const isActive = currentPage === page.key;
            return (
              <li key={page.key}>
                <button
                  onClick={() => onNavigate(page.key)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#4DA6FF] text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-[#1F1F1F]'
                  }`}
                >
                  <span className={`text-base leading-none ${isActive ? 'text-white' : 'text-gray-400'}`}>
                    {page.icon}
                  </span>
                  {page.label}
                  {page.key === 'review' && (
                    <span className="ml-auto bg-[#F4A261] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      3
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom */}
      <div className="px-5 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4DA6FF] to-[#2EC4B6] flex items-center justify-center text-white text-xs font-bold">
            SJ
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1F1F1F]">Sarah Johnson</p>
            <p className="text-[10px] text-gray-400">Educator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
