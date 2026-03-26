import { useState } from 'react';
import type { Role } from './types';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import UploadPage from './pages/UploadPage';
import SessionDetail from './pages/SessionDetail';
import ReviewQueue from './pages/ReviewQueue';
import Reports from './pages/Reports';
import SessionsPage from './pages/Sessions';

/* Role → default landing page */
const roleDefaultPage: Record<Role, string> = {
  educator: 'dashboard',
  coach: 'dashboard',
  school_admin: 'dashboard',
  district_admin: 'dashboard',
  super_admin: 'dashboard',
};

/* Pages unavailable for certain roles → fallback */
const roleAllowedPages: Record<Role, string[]> = {
  educator: ['dashboard', 'sessions', 'upload', 'session_detail'],
  coach: ['dashboard', 'sessions', 'review', 'session_detail'],
  school_admin: ['dashboard', 'sessions', 'reports', 'session_detail'],
  district_admin: ['dashboard', 'sessions', 'reports', 'session_detail'],
  super_admin: ['dashboard', 'sessions', 'review', 'reports', 'session_detail'],
};

function App() {
  const [role, setRole] = useState<Role>('educator');
  const [currentPage, setCurrentPage] = useState<string>('dashboard');

  function handleRoleChange(newRole: Role) {
    setRole(newRole);
    // If current page isn't allowed for new role, go to default
    if (!roleAllowedPages[newRole].includes(currentPage)) {
      setCurrentPage(roleDefaultPage[newRole]);
    }
  }

  function handleNavigate(page: string) {
    setCurrentPage(page);
  }

  function renderPage() {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard role={role} onNavigate={handleNavigate} />;
      case 'sessions':
        return <SessionsPage role={role} onNavigate={handleNavigate} />;
      case 'upload':
        return role === 'educator'
          ? <UploadPage onNavigate={handleNavigate} />
          : <Dashboard role={role} onNavigate={handleNavigate} />;
      case 'session_detail':
        return <SessionDetail role={role} onNavigate={handleNavigate} />;
      case 'review':
        return (role === 'coach' || role === 'super_admin')
          ? <ReviewQueue role={role} onNavigate={handleNavigate} />
          : <Dashboard role={role} onNavigate={handleNavigate} />;
      case 'reports':
        return (role === 'school_admin' || role === 'district_admin' || role === 'super_admin')
          ? <Reports />
          : <Dashboard role={role} onNavigate={handleNavigate} />;
      default:
        return <Dashboard role={role} onNavigate={handleNavigate} />;
    }
  }

  return (
    <Layout
      role={role}
      onRoleChange={handleRoleChange}
      currentPage={currentPage}
      onNavigate={handleNavigate}
    >
      {renderPage()}
    </Layout>
  );
}

export default App;
