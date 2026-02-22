import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../lib/api';
import { Send, MapPin, FileText, Tag, CheckCircle, AlertCircle } from 'lucide-react';

export default function SiswaSubmitAspiration() {
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({ category_id: '', location: '', description: '' });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => { fetchCategories(); }, []);

    const fetchCategories = async () => {
        try { setCategories((await api.get('/categories')).data); } catch { }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await api.post('/siswa/aspirations', form);
            setSuccess(true);
            setForm({ category_id: '', location: '', description: '' });
            setTimeout(() => { setSuccess(false); navigate('/siswa/aspirations'); }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Gagal mengirim aspirasi. Coba lagi.');
        } finally { setLoading(false); }
    };

    if (success) {
        return (
            <div className="card success-card">
                <div className="success-card__icon">
                    <CheckCircle style={{ width: 32, height: 32 }} />
                </div>
                <h2 className="success-card__title">Aspirasi Terkirim!</h2>
                <p className="success-card__text">Aspirasi Anda telah berhasil dikirim. Anda akan diarahkan ke halaman riwayat.</p>
            </div>
        );
    }

    return (
        <div className="form-page">
            <div className="page-header">
                <h1 className="page-header__title">Kirim Aspirasi Baru</h1>
                <p className="page-header__subtitle">Sampaikan keluhan atau aspirasi terkait sarana & prasarana sekolah</p>
            </div>

            <div className="card card__body">
                {error && (
                    <div className="alert alert--error">
                        <AlertCircle style={{ width: 16, height: 16 }} />
                        <p>{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">
                            <Tag style={{ width: 16, height: 16 }} />
                            Kategori
                        </label>
                        <select
                            className="form-select"
                            value={form.category_id}
                            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                            required
                        >
                            <option value="">Pilih kategori...</option>
                            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <MapPin style={{ width: 16, height: 16 }} />
                            Lokasi
                        </label>
                        <input
                            className="form-input"
                            type="text"
                            value={form.location}
                            onChange={(e) => setForm({ ...form, location: e.target.value })}
                            placeholder="Contoh: Ruang Lab Komputer, Lantai 2"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <FileText style={{ width: 16, height: 16 }} />
                            Deskripsi
                        </label>
                        <textarea
                            className="form-textarea"
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            placeholder="Jelaskan detail keluhan atau aspirasi Anda..."
                            required
                            rows={5}
                        />
                    </div>

                    <button type="submit" disabled={loading} className="btn btn--primary btn--full" style={{ marginTop: 8 }}>
                        {loading ? <div className="spinner spinner--white spinner--sm" /> : (
                            <><Send style={{ width: 16, height: 16 }} /> Kirim Aspirasi</>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
