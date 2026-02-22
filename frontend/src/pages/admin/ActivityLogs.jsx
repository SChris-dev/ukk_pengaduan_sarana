import { useState, useEffect } from 'react';
import api from '../../lib/api';
import { Activity, Calendar, User } from 'lucide-react';

export default function AdminActivityLogs() {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [date, setDate] = useState('');
    const [pagination, setPagination] = useState({});

    useEffect(() => { fetchLogs(); }, [date]);

    const fetchLogs = async (page = 1) => {
        setLoading(true);
        try {
            const params = { page };
            if (date) params.date = date;
            const res = await api.get('/admin/activity-logs', { params });
            setLogs(res.data.data);
            setPagination({ current: res.data.current_page, last: res.data.last_page, total: res.data.total });
        } catch { } finally { setLoading(false); }
    };

    const formatDate = (d) =>
        new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    return (
        <div className="space-y-5">
            <div className="page-header">
                <h1 className="page-header__title">Log Aktivitas</h1>
                <p className="page-header__subtitle">Riwayat aktivitas pengguna sistem</p>
            </div>

            <div className="date-filter">
                <div className="date-filter__input-wrap">
                    <Calendar className="date-filter__icon" style={{ width: 16, height: 16 }} />
                    <input type="date" className="date-filter__input" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                {date && <button className="date-filter__reset" onClick={() => setDate('')}>Reset</button>}
            </div>

            <div className="card">
                {loading ? (
                    <div className="center-loader"><div className="spinner" /></div>
                ) : logs.length === 0 ? (
                    <div className="card__empty">
                        <Activity style={{ width: 40, height: 40, color: 'var(--surface-300)', margin: '0 auto 12px', display: 'block' }} />
                        <p className="card__empty-text">Belum ada aktivitas tercatat</p>
                    </div>
                ) : (
                    <div>
                        {logs.map((log) => (
                            <div key={log.id} className="log-item">
                                <div className="log-item__icon">
                                    <User style={{ width: 16, height: 16 }} />
                                </div>
                                <div>
                                    <div className="log-item__text">{log.activity}</div>
                                    <div className="log-item__meta">
                                        <span>{log.user?.name}</span>
                                        <span>·</span>
                                        <span>{formatDate(log.created_at)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {pagination.last > 1 && (
                    <div className="pagination">
                        <span className="pagination__info">Halaman {pagination.current} dari {pagination.last}</span>
                        <div className="pagination__btns">
                            <button className="pagination__btn" onClick={() => fetchLogs(pagination.current - 1)} disabled={pagination.current <= 1}>Sebelumnya</button>
                            <button className="pagination__btn" onClick={() => fetchLogs(pagination.current + 1)} disabled={pagination.current >= pagination.last}>Berikutnya</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
