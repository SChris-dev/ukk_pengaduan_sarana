import { useState, useEffect } from 'react';
import api from '../../lib/api';
import StatusBadge from '../../components/StatusBadge';
import {
    MapPin, Calendar, MessageSquare, Tag, Clock, Loader, CheckCircle2, ClipboardList,
} from 'lucide-react';

export default function SiswaAspirations() {
    const [aspirations, setAspirations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('');
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => { fetchAspirations(); }, [filterStatus]);

    const fetchAspirations = async () => {
        setLoading(true);
        try {
            const params = {};
            if (filterStatus) params.status = filterStatus;
            setAspirations((await api.get('/siswa/aspirations', { params })).data);
        } catch { } finally { setLoading(false); }
    };

    const formatDate = (d) =>
        new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    const statusSteps = [
        { key: 'menunggu', label: 'Menunggu', icon: Clock, color: 'amber' },
        { key: 'proses', label: 'Diproses', icon: Loader, color: 'blue' },
        { key: 'selesai', label: 'Selesai', icon: CheckCircle2, color: 'emerald' },
    ];

    const getStepIndex = (status) => statusSteps.findIndex((s) => s.key === status);

    return (
        <div className="space-y-5">
            <div className="page-header">
                <h1 className="page-header__title">Aspirasi Saya</h1>
                <p className="page-header__subtitle">Pantau status dan progres aspirasi Anda</p>
            </div>

            <div className="status-tabs">
                {[
                    { value: '', label: 'Semua' },
                    { value: 'menunggu', label: 'Menunggu' },
                    { value: 'proses', label: 'Proses' },
                    { value: 'selesai', label: 'Selesai' },
                ].map((tab) => (
                    <button
                        key={tab.value}
                        onClick={() => setFilterStatus(tab.value)}
                        className={`status-tab ${filterStatus === tab.value ? 'status-tab--active' : ''}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="center-loader"><div className="spinner" /></div>
            ) : aspirations.length === 0 ? (
                <div className="card card__empty">
                    <div className="card__empty-icon"><ClipboardList style={{ width: 20, height: 20 }} /></div>
                    <p className="card__empty-text">Belum ada aspirasi</p>
                    <p className="card__empty-sub">Aspirasi yang Anda kirim akan muncul di sini</p>
                </div>
            ) : (
                <div>
                    {aspirations.map((asp) => {
                        const isExpanded = selectedId === asp.id;
                        const stepIdx = getStepIndex(asp.status);

                        return (
                            <div key={asp.id} className="card card--hover aspiration-card">
                                <button
                                    className="aspiration-card__header"
                                    onClick={() => setSelectedId(isExpanded ? null : asp.id)}
                                >
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div className="aspiration-card__badges">
                                            <StatusBadge status={asp.status} />
                                            <span className="badge badge--sm badge--neutral">
                                                <Tag style={{ width: 12, height: 12 }} />
                                                {asp.category?.name}
                                            </span>
                                        </div>
                                        <p className="aspiration-card__desc line-clamp-2">{asp.description}</p>
                                        <div className="aspiration-card__meta">
                                            <span className="aspiration-card__meta-item">
                                                <MapPin style={{ width: 12, height: 12 }} /> {asp.location}
                                            </span>
                                            <span className="aspiration-card__meta-item">
                                                <Calendar style={{ width: 12, height: 12 }} /> {formatDate(asp.created_at)}
                                            </span>
                                        </div>
                                    </div>
                                </button>

                                {isExpanded && (
                                    <div className="aspiration-card__detail space-y-4">
                                        <div>
                                            <div className="timeline-label">Progres Perbaikan</div>
                                            <div className="progress-timeline">
                                                {statusSteps.map((step, i) => {
                                                    const isActive = i <= stepIdx;
                                                    const isCurrent = i === stepIdx;
                                                    const StepIcon = step.icon;
                                                    let circleClass = 'progress-step__circle--inactive';
                                                    if (isActive) {
                                                        circleClass = isCurrent
                                                            ? `progress-step__circle--${step.color} current`
                                                            : 'progress-step__circle--done';
                                                    }
                                                    return (
                                                        <React.Fragment key={step.key}>
                                                            <div className="progress-step">
                                                                <div className={`progress-step__circle ${circleClass}`}>
                                                                    <StepIcon style={{ width: 16, height: 16 }} />
                                                                </div>
                                                                <span className={`progress-step__label ${isActive ? 'progress-step__label--active' : ''}`}>
                                                                    {step.label}
                                                                </span>
                                                            </div>
                                                            {i < statusSteps.length - 1 && (
                                                                <div className={`progress-line ${i < stepIdx ? 'progress-line--active' : ''}`} />
                                                            )}
                                                        </React.Fragment>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        {asp.feedback ? (
                                            <div className="feedback-box feedback-box--filled">
                                                <MessageSquare style={{ width: 16, height: 16, marginTop: 2, flexShrink: 0 }} className="feedback-box__icon--filled" />
                                                <div>
                                                    <div className="feedback-box__label">Umpan Balik dari Admin</div>
                                                    <p className="feedback-box__text">{asp.feedback}</p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="feedback-box feedback-box--empty">
                                                <div className="feedback-box__empty-text">
                                                    <MessageSquare style={{ width: 16, height: 16 }} className="feedback-box__icon--empty" />
                                                    Belum ada umpan balik dari admin
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

// Need React for Fragment
import React from 'react';
