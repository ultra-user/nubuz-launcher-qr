import StatusBadge from './StatusBadge';
import { formatTime } from '../utils/scanUtils';

/**
 * ScanStatus — Hero panel showing scan readiness or last scanned code.
 */
export default function ScanStatus({ lastScan }) {
  if (!lastScan) {
    return (
      <div className="scan-status scan-status--empty">
        <div className="scan-status__radar">
          <div className="scan-status__radar-ring scan-status__radar-ring--1" />
          <div className="scan-status__radar-ring scan-status__radar-ring--2" />
          <div className="scan-status__radar-ring scan-status__radar-ring--3" />
          <div className="scan-status__radar-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 7V4h3" />
              <path d="M20 7V4h-3" />
              <path d="M4 17v3h3" />
              <path d="M20 17v3h-3" />
              <rect x="7" y="7" width="10" height="10" rx="1" strokeDasharray="4 2" />
            </svg>
          </div>
        </div>
        <h2 className="scan-status__title">Listo para escanear</h2>
        <p className="scan-status__subtitle">
          Apunte el lector al código QR
        </p>
      </div>
    );
  }

  return (
    <div className={`scan-status scan-status--active scan-status--${lastScan.status}`}>
      <div className="scan-status__glow" />
      <div className="scan-status__content">
        <div className="scan-status__code-label">Último escaneo</div>
        <div className="scan-status__code">{lastScan.code}</div>
        <div className="scan-status__meta">
          <span className="scan-status__time">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {formatTime(lastScan.timestamp)}
          </span>
          <StatusBadge status={lastScan.status} />
        </div>
      </div>
    </div>
  );
}
