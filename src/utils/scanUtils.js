/**
 * Scan utilities: validation and duplicate detection.
 */

/**
 * Validates a scanned code.
 * Returns { valid: boolean, reason?: string }
 */
export function validateScanCode(code) {
  if (!code || typeof code !== 'string') {
    return { valid: false, reason: 'Código vacío' };
  }

  const trimmed = code.trim();

  if (trimmed.length === 0) {
    return { valid: false, reason: 'Código vacío' };
  }

  if (trimmed.length < 2) {
    return { valid: false, reason: 'Código demasiado corto' };
  }

  if (trimmed.length > 256) {
    return { valid: false, reason: 'Código demasiado largo' };
  }

  return { valid: true };
}

/**
 * Checks if a code is a duplicate of a recent scan.
 * @param {string} code - The scanned code
 * @param {Array} history - Recent scan history
 * @param {number} thresholdMs - Time window to consider duplicates (default 2000ms)
 * @returns {boolean} true if duplicate
 */
export function isDuplicate(code, history, thresholdMs = 2000) {
  if (!history || history.length === 0) return false;

  const now = Date.now();
  const trimmed = code.trim();

  return history.some(
    (entry) =>
      entry.code === trimmed && now - entry.timestamp < thresholdMs
  );
}

/**
 * Formats a timestamp to a readable time string (HH:MM:SS).
 */
export function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/**
 * Formats a timestamp to a readable date+time string.
 */
export function formatDateTime(timestamp) {
  return new Date(timestamp).toLocaleString('es-MX', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/** Maximum number of history entries to keep */
export const MAX_HISTORY = 20;
