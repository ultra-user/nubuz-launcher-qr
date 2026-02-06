import StatusBadge from './StatusBadge';
import { formatDateTime } from '../utils/scanUtils';

/**
 * ScanHistory — Scrollable list of recent scans with visual polish.
 */
export default function ScanHistory({ history, onClear }) {
  if (history.length === 0) {
    return (
      <div className="scan-history">
        <div className="scan-history__header">
          <h3 className="scan-history__title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
            Historial
          </h3>
        </div>
        <div className="scan-history__empty">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity="0.3">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="9" y1="21" x2="9" y2="9" />
          </svg>
          <p>Sin escaneos registrados</p>
        </div>
      </div>
    );
  }

  return (
    <div className="scan-history">
      <div className="scan-history__header">
        <h3 className="scan-history__title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          Historial
          <span className="scan-history__count">{history.length}</span>
        </h3>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={onClear}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          Limpiar
        </button>
      </div>

      <ul className="scan-history__list">
        {history.map((entry, index) => (
          <li
            key={entry.id}
            className={`scan-history__item scan-history__item--${entry.status}`}
            style={{ animationDelay: `${index * 30}ms` }}
          >
            <span className="scan-history__item-indicator" />
            <span className="scan-history__item-code">{entry.code}</span>
            <span className="scan-history__item-time">
              {formatDateTime(entry.timestamp)}
            </span>
            <StatusBadge status={entry.status} />
          </li>
        ))}
      </ul>
    </div>
  );
}
