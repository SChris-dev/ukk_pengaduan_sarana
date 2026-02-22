import { useState, useEffect } from 'react';
import api from '../../lib/api';
import StatusBadge from '../../components/StatusBadge';
import { Search, CheckCircle2, MapPin, MessageSquare } from 'lucide-react';

export default function AdminHistory() {
    const [aspirations, setAspirations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [pagination, setPagination] = useState({});

    useEffect(() => { fetchHistory(); }, [search]);

    const fetchHistory = async (page = 1) => {
        setLoading(true);
        try {
            const params = { page };
            if (search) params.search = search;
            const res = await api.get('/admin/history', { params });
            setAspirations(res.data.data);
            setPagination({ current: res.data.current_page, last: res.data.last_page, total: res.data.total });
        } catch { } finally { setLoading(false); }
    };

    const formatDate = (d) =>
        new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

    return (
        <div className="space-y-5">
            <div className="page-header">
                <h1 className="page-header__title">Histori Aspirasi Selesai</h1>
                <p className="page-header__subtitle">{pagination.total || 0} aspirasi telah diselesaikan</p>
            </div>

            <div className="search-bar">
                <Search className="search-bar__icon" style={{ width: 16, height: 16 }} />
                <input
                    className="search-bar__input"
                    placeholder="Cari di histori..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {loading ? (
                <div className="center-loader"><div className="spinner" /></div>
            ) : aspirations.length === 0 ? (
                <div className="card card__empty">
                    <CheckCircle2 style={{ width: 40, height: 40, color: 'var(--surface-300)', margin: '0 auto 12px', display: 'block' }} />
                    <p className="card__empty-text">Belum ada aspirasi yang selesai</p>
                </div>
            ) : (
                <div>
                    {aspirations.map((asp) => (
                        <div key={asp.id} className="card card--hover history-card">
                            <div className="history-card__top">
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div className="history-card__user">
                                        {asp.user?.name}
                                        <span className="history-card__user-kelas">· {asp.user?.kelas}</span>
                                    </div>
                                    <p className="history-card__desc">{asp.description}</p>
                                    <div className="history-card__meta">
                                        <span className="history-card__meta-item">
                                            <MapPin style={{ width: 12, height: 12 }} /> {asp.location}
                                        </span>
                                        <span>{asp.category?.name}</span>
                                        <span>{formatDate(asp.updated_at)}</span>
                                    </div>
                                </div>
                                <StatusBadge status="selesai" />
                            </div>
                            {asp.feedback && (
                                <div className="history-card__feedback">
                                    <MessageSquare style={{ width: 14, height: 14, color: 'var(--primary-500)', marginTop: 2, flexShrink: 0 }} />
                                    <div>
                                        <div className="history-card__feedback-label">Umpan Balik Admin</div>
                                        <p className="history-card__feedback-text">{asp.feedback}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
