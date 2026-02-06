/**
 * Scan Service — Stub / Placeholder
 *
 * This module encapsulates the submission of scanned codes to the backend.
 * Currently it SIMULATES the POST request. When the backend is ready,
 * replace the body of `submitScan` with a real fetch/axios call.
 */

/**
 * Submits a scanned code to the backend.
 *
 * @param {string} code - The scanned QR code text
 * @returns {Promise<{ success: boolean, message: string }>}
 *
 * TODO: Replace simulation with real POST request:
 *
 *   const response = await fetch('/api/scans', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify({ code, scannedAt: new Date().toISOString() }),
 *   });
 *
 *   if (!response.ok) {
 *     const err = await response.json();
 *     return { success: false, message: err.message || 'Error del servidor' };
 *   }
 *
 *   return { success: true, message: 'Registrado correctamente' };
 */
export async function submitScan(code) {
  // Simulate network delay (500–1200ms)
  const delay = 500 + Math.random() * 700;

  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate ~10% error rate for UX testing
      const isError = Math.random() < 0.1;

      if (isError) {
        resolve({
          success: false,
          message: `Error de conexión (simulado) para: ${code}`,
        });
      } else {
        resolve({
          success: true,
          message: `Registrado correctamente: ${code}`,
        });
      }
    }, delay);
  });
}
