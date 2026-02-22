import { Clock, Loader, CheckCircle2 } from 'lucide-react';

const statusConfig = {
    menunggu: { label: 'Menunggu', className: 'badge--menunggu', icon: Clock },
    proses: { label: 'Proses', className: 'badge--proses', icon: Loader },
    selesai: { label: 'Selesai', className: 'badge--selesai', icon: CheckCircle2 },
};

export default function StatusBadge({ status, size = 'sm' }) {
    const config = statusConfig[status] || statusConfig.menunggu;
    const Icon = config.icon;
    const sizeClass = size === 'lg' ? 'badge--lg' : 'badge--sm';

    return (
        <span className={`badge ${sizeClass} ${config.className}`}>
            <Icon style={{ width: size === 'lg' ? 16 : 12, height: size === 'lg' ? 16 : 12 }} />
            {config.label}
        </span>
    );
}
