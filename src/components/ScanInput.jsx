import { useEffect, useRef } from 'react';

/**
 * ScanInput — Invisible (or visible in manual mode) input field
 * that captures text from the QR scanner gun (HID keyboard mode).
 */
export default function ScanInput({ onScan, manualMode }) {
  const inputRef = useRef(null);

  // Keep focus on the input at all times
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;

    el.focus();

    const interval = setInterval(() => {
      if (document.activeElement !== el) {
        el.focus();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const value = inputRef.current.value;
      if (value.trim()) {
        onScan(value.trim());
      }
      inputRef.current.value = '';
    }
  };

  const handleManualSubmit = () => {
    const value = inputRef.current.value;
    if (value.trim()) {
      onScan(value.trim());
    }
    inputRef.current.value = '';
    inputRef.current.focus();
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div className={`scan-input ${manualMode ? 'scan-input--manual' : ''}`}>
      <input
        ref={inputRef}
        type="text"
        className={`scan-input__field ${manualMode ? 'scan-input__field--visible' : ''}`}
        placeholder={manualMode ? 'Escribir o pegar código…' : ''}
        onKeyDown={handleKeyDown}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Campo de captura de escaneo QR"
      />

      {manualMode && (
        <button
          type="button"
          className="scan-input__submit btn btn--primary"
          onClick={handleManualSubmit}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
          Enviar
        </button>
      )}

      <button
        type="button"
        className="scan-input__refocus btn btn--ghost"
        onClick={focusInput}
        title="Re-enfocar el campo de captura"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
        Re-enfocar
      </button>
    </div>
  );
}
