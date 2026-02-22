import { useState, useEffect } from 'react';
import api from '../../lib/api';
import StatusBadge from '../../components/StatusBadge';
import {
    Search,
    Filter,
    X,
    ChevronLeft,
    ChevronRight,
    MapPin,
    Calendar,
    MessageSquare,
    User,
    Tag,
    Send,
} from 'lucide-react';

export default function AdminAspirations() {
    const [aspirations, setAspirations] = useState([]);
    const [pagination, setPagination] = useState({});
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState([]);
    const [students, setStudents] = useState([]);
    const [filters, setFilters] = useState({
        search: '', category_id: '', user_id: '', status: '', date: '', month: '', year: '',
    });
    const [showFilters, setShowFilters] = useState(false);
    const [selectedAspiration, setSelectedAspiration] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [newStatus, setNewStatus] = useState('');
    const [newFeedback, setNewFeedback] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => { fetchCategories(); fetchStudents(); }, []);
    useEffect(() => { fetchAspirations(); }, [filters]);

    const fetchCategories = async () => {
        try { setCategories((await api.get('/categories')).data); } catch { }
    };
    const fetchStudents = async () => {
        try { setStudents((await api.get('/admin/students')).data); } catch { }
    };

    const fetchAspirations = async (page = 1) => {
        setLoading(true);
        try {
            const params = { page };
            Object.keys(filters).forEach((k) => { if (filters[k]) params[k] = filters[k]; });
            const res = await api.get('/admin/aspirations', { params });
            setAspirations(res.data.data);
            setPagination({ current: res.data.current_page, last: res.data.last_page, total: res.data.total });
        } catch { } finally { setLoading(false); }
    };

    const openModal = (asp) => {
        setSelectedAspiration(asp);
        setNewStatus(asp.status);
        setNewFeedback(asp.feedback || '');
        setModalOpen(true);
    };

    const handleUpdate = async () => {
        if (!selectedAspiration) return;
        setSubmitting(true);
        try {
            if (newStatus !== selectedAspiration.status)
                await api.put(`/admin/aspirations/${selectedAspiration.id}/status`, { status: newStatus });
            if (newFeedback && newFeedback !== (selectedAspiration.feedback || ''))
                await api.put(`/admin/aspirations/${selectedAspiration.id}/feedback`, { feedback: newFeedback });
            setModalOpen(false);
            fetchAspirations(pagination.current);
        } catch { } finally { setSubmitting(false); }
    };

    const clearFilters = () => setFilters({ search: '', category_id: '', user_id: '', status: '', date: '', month: '', year: '' });
    const hasActiveFilters = Object.values(filters).some((v) => v !== '');

    const formatDate = (d) =>
        new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    return (
        <div className="space-y-5">
            <div className="page-header">
                <h1 className="page-header__title">Daftar Aspirasi</h1>
                <p className="page-header__subtitle">{pagination.total || 0} aspirasi ditemukan</p>
            </div>

            {/* Filter Bar */}
            <div className="card">
                <div className="filter-bar">
                    <div className="filter-bar__search">
                        <Search className="filter-bar__search-icon" style={{ width: 16, height: 16 }} />
                        <input
                            className="filter-bar__search-input"
                            placeholder="Cari berdasarkan lokasi atau deskripsi..."
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        />
                    </div>
                    <button
                        className={`filter-bar__toggle ${showFilters || hasActiveFilters ? 'filter-bar__toggle--active' : ''}`}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        <Filter style={{ width: 16, height: 16 }} />
                        Filter
                        {hasActiveFilters && <span className="filter-bar__dot" />}
                    </button>
                </div>

                {showFilters && (
                    <div className="filter-panel">
                        <div className="filter-grid">
                            <div>
                                <label>Kategori</label>
                                <select value={filters.category_id} onChange={(e) => setFilters({ ...filters, category_id: e.target.value })}>
                                    <option value="">Semua Kategori</option>
                                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label>Siswa</label>
                                <select value={filters.user_id} onChange={(e) => setFilters({ ...filters, user_id: e.target.value })}>
                                    <option value="">Semua Siswa</option>
                                    {students.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.kelas})</option>)}
                                </select>
                            </div>
                            <div>
                                <label>Status</label>
                                <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
                                    <option value="">Semua Status</option>
                                    <option value="menunggu">Menunggu</option>
                                    <option value="proses">Proses</option>
                                    <option value="selesai">Selesai</option>
                                </select>
                            </div>
                            <div>
                                <label>Tanggal</label>
                                <input type="date" value={filters.date} onChange={(e) => setFilters({ ...filters, date: e.target.value })} />
                            </div>
                            <div>
                                <label>Bulan</label>
                                <select value={filters.month} onChange={(e) => setFilters({ ...filters, month: e.target.value })}>
                                    <option value="">Semua Bulan</option>
                                    {['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'].map((m, i) => (
                                        <option key={i + 1} value={i + 1}>{m}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label>Tahun</label>
                                <select value={filters.year} onChange={(e) => setFilters({ ...filters, year: e.target.value })}>
                                    <option value="">Semua Tahun</option>
                                    {[2024, 2025, 2026].map((y) => <option key={y} value={y}>{y}</option>)}
                                </select>
                            </div>
                        </div>
                        {hasActiveFilters && (
                            <button onClick={clearFilters} className="btn--danger-text" style={{ marginTop: 12 }}>
                                <X style={{ width: 12, height: 12 }} /> Reset Semua Filter
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Table */}
            <div className="card" style={{ overflow: 'hidden' }}>
                {loading ? (
                    <div className="center-loader"><div className="spinner" /></div>
                ) : aspirations.length === 0 ? (
                    <div className="card__empty">
                        <div className="card__empty-icon"><Search style={{ width: 20, height: 20 }} /></div>
                        <p className="card__empty-text">Tidak ada aspirasi ditemukan</p>
                    </div>
                ) : (
                    <>
                        <div className="table-wrapper">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Siswa</th><th>Deskripsi</th><th>Kategori</th><th>Lokasi</th><th>Status</th><th>Tanggal</th><th>Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {aspirations.map((asp) => (
                                        <tr key={asp.id}>
                                            <td>
                                                <div className="data-table__user-name">{asp.user?.name}</div>
                                                <div className="data-table__user-kelas">{asp.user?.kelas}</div>
                                            </td>
                                            <td><div className="data-table__desc">{asp.description}</div></td>
                                            <td><span className="badge badge--sm badge--neutral">{asp.category?.name}</span></td>
                                            <td style={{ color: 'var(--surface-600)' }}>{asp.location}</td>
                                            <td><StatusBadge status={asp.status} /></td>
                                            <td className="data-table__date">{formatDate(asp.created_at)}</td>
                                            <td>
                                                <button onClick={() => openModal(asp)} className="btn--ghost">Kelola</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {pagination.last > 1 && (
                            <div className="pagination">
                                <span className="pagination__info">Halaman {pagination.current} dari {pagination.last}</span>
                                <div className="pagination__btns">
                                    <button className="pagination__btn" onClick={() => fetchAspirations(pagination.current - 1)} disabled={pagination.current <= 1}>
                                        <ChevronLeft style={{ width: 16, height: 16 }} />
                                    </button>
                                    <button className="pagination__btn" onClick={() => fetchAspirations(pagination.current + 1)} disabled={pagination.current >= pagination.last}>
                                        <ChevronRight style={{ width: 16, height: 16 }} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Modal */}
            {modalOpen && (
                <div className="modal-overlay" onClick={() => setModalOpen(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal__header">
                            <h3 className="modal__title">Detail Aspirasi</h3>
                            <button className="modal__close" onClick={() => setModalOpen(false)}>
                                <X style={{ width: 16, height: 16 }} />
                            </button>
                        </div>

                        {selectedAspiration && (
                            <div className="space-y-4">
                                <div className="modal__info-row">
                                    <User style={{ width: 16, height: 16 }} />
                                    <div>
                                        <div className="modal__info-name">{selectedAspiration.user?.name}</div>
                                        <div className="modal__info-sub">{selectedAspiration.user?.kelas} · NIS: {selectedAspiration.user?.username}</div>
                                    </div>
                                </div>
                                <div className="modal__info-row">
                                    <Tag style={{ width: 16, height: 16 }} />
                                    <span className="modal__info-text">{selectedAspiration.category?.name}</span>
                                </div>
                                <div className="modal__info-row">
                                    <MapPin style={{ width: 16, height: 16 }} />
                                    <span className="modal__info-text">{selectedAspiration.location}</span>
                                </div>
                                <div className="modal__info-row">
                                    <Calendar style={{ width: 16, height: 16 }} />
                                    <span className="modal__info-text">{formatDate(selectedAspiration.created_at)}</span>
                                </div>

                                <div className="modal__desc-box">
                                    <div className="modal__desc-label">Deskripsi</div>
                                    <p className="modal__desc-text">{selectedAspiration.description}</p>
                                </div>

                                <div>
                                    <label className="form-label">Ubah Status</label>
                                    <div className="modal__status-group">
                                        {['menunggu', 'proses', 'selesai'].map((s) => (
                                            <button
                                                key={s}
                                                type="button"
                                                onClick={() => setNewStatus(s)}
                                                className={`modal__status-btn modal__status-btn--${s} ${newStatus === s ? 'active' : ''}`}
                                            >
                                                {s === 'menunggu' ? 'Menunggu' : s === 'proses' ? 'Proses' : 'Selesai'}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="form-label">
                                        <MessageSquare style={{ width: 14, height: 14 }} />
                                        Umpan Balik (Feedback)
                                    </label>
                                    <textarea
                                        className="form-textarea"
                                        value={newFeedback}
                                        onChange={(e) => setNewFeedback(e.target.value)}
                                        placeholder="Tulis umpan balik untuk siswa..."
                                        rows={3}
                                    />
                                </div>

                                <div className="modal__actions">
                                    <button className="btn btn--outline" onClick={() => setModalOpen(false)}>Batal</button>
                                    <button className="btn btn--primary" onClick={handleUpdate} disabled={submitting}>
                                        {submitting ? <div className="spinner spinner--white spinner--sm" /> : (
                                            <><Send style={{ width: 14, height: 14 }} /> Simpan</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
