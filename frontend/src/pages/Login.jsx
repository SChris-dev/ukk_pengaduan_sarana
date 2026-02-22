import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogIn, Eye, EyeOff, School, AlertCircle } from 'lucide-react';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const user = await login(username, password);
            navigate(user.role === 'admin' ? '/admin' : '/siswa', { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || err.response?.data?.errors?.username?.[0] || 'Login gagal. Periksa kembali username dan password.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login">
            <div className="login__bg">
                <div className="login__orb login__orb--top" />
                <div className="login__orb login__orb--bottom" />
            </div>

            <div className="login__container">
                <div className="login__header">
                    <div className="login__icon">
                        <School style={{ width: 32, height: 32 }} />
                    </div>
                    <h1 className="login__title">Pengaduan Sarana</h1>
                    <p className="login__subtitle">Sistem Aspirasi & Pengaduan Sarana Sekolah</p>
                </div>

                <div className="login__card">
                    <h2 className="login__card-title">Masuk ke Akun Anda</h2>

                    {error && (
                        <div className="alert alert--error">
                            <AlertCircle style={{ width: 16, height: 16 }} />
                            <p>{error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Username / NIS</label>
                            <input
                                type="text"
                                className="form-input"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Masukkan username atau NIS"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div className="form-input-wrapper">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    className="form-input"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Masukkan password"
                                    required
                                />
                                <button
                                    type="button"
                                    className="form-input-icon-btn"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff style={{ width: 16, height: 16 }} /> : <Eye style={{ width: 16, height: 16 }} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn--primary btn--full"
                            style={{ marginTop: 20 }}
                        >
                            {loading ? (
                                <div className="spinner spinner--white spinner--sm" />
                            ) : (
                                <>
                                    <LogIn style={{ width: 16, height: 16 }} />
                                    Masuk
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <p className="login__footer">© 2026 Sistem Pengaduan Sarana Sekolah</p>
            </div>
        </div>
    );
}
