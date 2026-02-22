import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
    LayoutDashboard,
    ListChecks,
    History,
    Activity,
    LogOut,
    Menu,
    School,
    ChevronRight,
} from 'lucide-react';

const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { to: '/admin/aspirations', icon: ListChecks, label: 'Daftar Aspirasi' },
    { to: '/admin/history', icon: History, label: 'Histori Selesai' },
    { to: '/admin/activity-logs', icon: Activity, label: 'Log Aktivitas' },
];

export default function AdminLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login', { replace: true });
    };

    return (
        <div className="layout">
            {sidebarOpen && (
                <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
            )}

            <aside className={`sidebar ${sidebarOpen ? 'sidebar--open' : ''}`}>
                <div className="sidebar__header">
                    <div className="sidebar__logo">
                        <School style={{ width: 20, height: 20 }} />
                    </div>
                    <div>
                        <div className="sidebar__brand-name">Pengaduan Sarana</div>
                        <div className="sidebar__brand-sub">Panel Admin</div>
                    </div>
                </div>

                <nav className="sidebar__nav">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            onClick={() => setSidebarOpen(false)}
                            className={({ isActive }) => `sidebar__link ${isActive ? 'active' : ''}`}
                        >
                            <item.icon className="sidebar__link-icon" />
                            <span className="sidebar__link-text">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar__footer">
                    <div className="sidebar__user">
                        <div className="sidebar__user-name">{user?.name}</div>
                        <div className="sidebar__user-role">{user?.role === 'admin' ? 'Administrator' : 'Siswa'}</div>
                    </div>
                    <button onClick={handleLogout} className="sidebar__logout">
                        <LogOut style={{ width: 18, height: 18 }} />
                        Keluar
                    </button>
                </div>
            </aside>

            <div className="main-wrapper">
                <header className="topbar">
                    <div className="topbar__inner">
                        <button onClick={() => setSidebarOpen(true)} className="topbar__menu-btn">
                            <Menu style={{ width: 20, height: 20 }} />
                        </button>
                        <div className="topbar__user">
                            <div className="topbar__avatar">
                                {user?.name?.charAt(0)?.toUpperCase()}
                            </div>
                            <span className="topbar__user-info">
                                <span className="topbar__user-name">{user?.name}</span>
                            </span>
                        </div>
                    </div>
                </header>
                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
