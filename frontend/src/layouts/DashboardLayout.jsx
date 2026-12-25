import { NavLink, Outlet } from 'react-router-dom';
import { BarChart3, CalendarCheck, LayoutDashboard, ListTodo, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import '../styles/polish.css';

const links = [
  ['/', 'Dashboard', LayoutDashboard],
  ['/tasks', 'Tasks', ListTodo],
  ['/planner', 'Daily planner', CalendarCheck],
  ['/analytics', 'Analytics', BarChart3],
  ['/profile', 'Profile', User],
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  return (
    <div className="shell">
      <nav>
        <strong>DayWise</strong>
        {links.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end={to === '/'}><Icon size={18} aria-hidden="true" />{label}</NavLink>
        ))}
        <span>{user.name}</span>
        <button className="secondary" onClick={logout}><LogOut size={16} aria-hidden="true" /> Log out</button>
      </nav>
      <main className="page"><Outlet /></main>
    </div>
  );
}
