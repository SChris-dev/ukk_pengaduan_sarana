import { useState, useEffect } from 'react';
import api from '../../lib/api';
import StatusBadge from '../../components/StatusBadge';
import {
    ClipboardList,
    Clock,
    Loader,
    CheckCircle2,
    Users,
    TrendingUp,
    ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const res = await api.get('/admin/dashboard');
            setStats(res.data);
        } catch (err) {
            console.error('Failed to fetch dashboard:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="center-loader"><div className="spinner" /></div>;
    }

    const statCards = [
        { label: 'Total Aspirasi', value: stats?.total_aspirations || 0, icon: ClipboardList, colorClass: 'stat-card__icon-wrap--primary', iconColor: 'var(--primary-600)' },
        { label: 'Menunggu', value: stats?.menunggu || 0, icon: Clock, colorClass: 'stat-card__icon-wrap--amber', iconColor: 'var(--amber-600)' },
        { label: 'Diproses', value: stats?.proses || 0, icon: Loader, colorClass: 'stat-card__icon-wrap--blue', iconColor: 'var(--blue-600)' },
        { label: 'Selesai', value: stats?.selesai || 0, icon: CheckCircle2, colorClass: 'stat-card__icon-wrap--emerald', iconColor: 'var(--emerald-600)' },
    ];

    return (
        <div className="space-y-6">
            <div className="page-header">
                <h1 className="page-header__title">Dashboard</h1>
                <p className="page-header__subtitle">Ringkasan data aspirasi & pengaduan</p>
            </div>

            <div className="stats-grid">
                {statCards.map((card) => (
                    <div key={card.label} className="card card--hover stat-card">
                        <div className={`stat-card__icon-wrap ${card.colorClass}`}>
                            <card.icon style={{ width: 20, height: 20, color: card.iconColor }} />
                        </div>
                        <div className="stat-card__value">{card.value}</div>
                        <div className="stat-card__label">{card.label}</div>
                    </div>
                ))}
            </div>

            <div className="stats-row">
                <div className="card stat-card--inline">
                    <div className="stat-card__icon-wrap stat-card__icon-wrap--violet">
                        <Users style={{ width: 20, height: 20, color: 'var(--violet-600)' }} />
                    </div>
                    <div>
                        <div className="stat-card__value">{stats?.total_students || 0}</div>
                        <div className="stat-card__label">Total Siswa Terdaftar</div>
                    </div>
                </div>
                <div className="card stat-card--inline">
                    <div className="stat-card__icon-wrap stat-card__icon-wrap--primary">
                        <TrendingUp style={{ width: 20, height: 20, color: 'var(--primary-600)' }} />
                    </div>
                    <div>
                        <div className="stat-card__value">
                            {stats?.total_aspirations > 0
                                ? Math.round((stats?.selesai / stats?.total_aspirations) * 100)
                                : 0}%
                        </div>
                        <div className="stat-card__label">Tingkat Penyelesaian</div>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="card__header">
                    <span className="card__header-title">Aspirasi Terbaru</span>
                    <Link to="/admin/aspirations" className="link-btn">
                        Lihat Semua
                        <ArrowUpRight style={{ width: 14, height: 14 }} />
                    </Link>
                </div>
                <div>
                    {stats?.recent_aspirations?.length > 0 ? (
                        stats.recent_aspirations.map((asp) => (
                            <div key={asp.id} className="list-item">
                                <div className="list-item__avatar">
                                    {asp.user?.name?.charAt(0)?.toUpperCase()}
                                </div>
                                <div className="list-item__content">
                                    <div className="list-item__title">{asp.description}</div>
                                    <div className="list-item__meta">
                                        {asp.user?.name} · {asp.category?.name} · {asp.location}
                                    </div>
                                </div>
                                <StatusBadge status={asp.status} />
                            </div>
                        ))
                    ) : (
                        <div className="card__empty">
                            <p className="card__empty-text">Belum ada aspirasi</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
