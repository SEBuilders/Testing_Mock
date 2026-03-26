import type { ReactNode } from 'react';
import type { Role } from '../types';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
  role: Role;
  onRoleChange: (role: Role) => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Layout({ children, role, onRoleChange, currentPage, onNavigate }: LayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#F8F6F2]">
      <Sidebar currentPage={currentPage} onNavigate={onNavigate} role={role} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header role={role} onRoleChange={onRoleChange} currentPage={currentPage} />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
