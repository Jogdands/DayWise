import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  return (
    <div className="shell">
      <nav>
        <strong>DayWise</strong>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
        <NavLink to="/planner">Daily planner</NavLink>
        <NavLink to="/analytics">Analytics</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <span>{user.name}</span>
        <button className="secondary" onClick={logout}>Log out</button>
      </nav>
      <main className="page"><Outlet /></main>
    </div>
  );
}
