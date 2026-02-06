import { useState, useCallback } from 'react';
import ScanInput from '../components/ScanInput';
import ScanStatus from '../components/ScanStatus';
import ScanHistory from '../components/ScanHistory';
import ThemeToggle from '../components/ThemeToggle';
import { submitScan } from '../services/scanService';
import {
  validateScanCode,
  isDuplicate,
  MAX_HISTORY,
} from '../utils/scanUtils';

/**
 * ScanStation — Main page: the scan capture station.
 */
export default function ScanStation() {
  const [history, setHistory] = useState([]);
  const [lastScan, setLastScan] = useState(null);
  const [manualMode, setManualMode] = useState(false);

  const handleScan = useCallback(
    async (code) => {
      const validation = validateScanCode(code);
      if (!validation.valid) return;

      const trimmedCode = code.trim();

      if (isDuplicate(trimmedCode, history)) {
        const dupEntry = {
          id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
          code: trimmedCode,
          timestamp: Date.now(),
          status: 'duplicate',
          message: 'Escaneo duplicado (ignorado)',
        };
        setLastScan(dupEntry);
        setHistory((prev) => [dupEntry, ...prev].slice(0, MAX_HISTORY));
        return;
      }

      const entryId =
        Date.now().toString() + Math.random().toString(36).slice(2, 6);

      const pendingEntry = {
        id: entryId,
        code: trimmedCode,
        timestamp: Date.now(),
        status: 'pending',
        message: 'Procesando…',
      };

      setLastScan(pendingEntry);
      setHistory((prev) => [pendingEntry, ...prev].slice(0, MAX_HISTORY));

      try {
        const result = await submitScan(trimmedCode);
        const finalStatus = result.success ? 'ok' : 'error';

        const updatedEntry = {
          ...pendingEntry,
          status: finalStatus,
          message: result.message,
        };

        setLastScan((current) =>
          current?.id === entryId ? updatedEntry : current
        );
        setHistory((prev) =>
          prev.map((e) => (e.id === entryId ? updatedEntry : e))
        );
      } catch {
        const errorEntry = {
          ...pendingEntry,
          status: 'error',
          message: 'Error inesperado',
        };
        setLastScan((current) =>
          current?.id === entryId ? errorEntry : current
        );
        setHistory((prev) =>
          prev.map((e) => (e.id === entryId ? errorEntry : e))
        );
      }
    },
    [history]
  );

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    setLastScan(null);
  }, []);

  const toggleManualMode = useCallback(() => {
    setManualMode((prev) => !prev);
  }, []);

  return (
    <div className="scan-station">
      {/* Header */}
      <header className="scan-station__header">
        <div className="scan-station__brand">
          <span className="scan-station__logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 7V4h3" />
              <path d="M20 7V4h-3" />
              <path d="M4 17v3h3" />
              <path d="M20 17v3h-3" />
              <line x1="7" y1="12" x2="17" y2="12" />
            </svg>
          </span>
          <div className="scan-station__brand-text">
            <h1 className="scan-station__logo">
              Nubuz<span className="scan-station__logo-accent"> Launcher</span> QR
            </h1>
            <span className="scan-station__logo-sub">Scan Station</span>
          </div>
        </div>
        <div className="scan-station__controls">
          <button
            type="button"
            className={`btn btn--toggle ${manualMode ? 'btn--toggle-active' : ''}`}
            onClick={toggleManualMode}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <line x1="6" y1="8" x2="6" y2="8" />
              <line x1="10" y1="8" x2="10" y2="8" />
              <line x1="14" y1="8" x2="14" y2="8" />
              <line x1="18" y1="8" x2="18" y2="8" />
              <line x1="6" y1="16" x2="18" y2="16" />
            </svg>
            Modo manual
          </button>
          <ThemeToggle />
        </div>
      </header>

      {/* Main content */}
      <main className="scan-station__body">
        <section className="scan-station__hero">
          <ScanStatus lastScan={lastScan} />
        </section>

        <section className="scan-station__input">
          <ScanInput onScan={handleScan} manualMode={manualMode} />
        </section>

        <section className="scan-station__history">
          <ScanHistory history={history} onClear={handleClearHistory} />
        </section>
      </main>

      {/* Footer */}
      <footer className="scan-station__footer">
        <span>Nubuz Launcher QR</span>
        <span className="scan-station__footer-dot">•</span>
        <span>Estación de escaneo</span>
      </footer>
    </div>
  );
}
