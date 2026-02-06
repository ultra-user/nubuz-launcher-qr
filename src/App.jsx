import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ScanStation from './pages/ScanStation';

/**
 * App — Root component with routing.
 * Currently a single route. Ready to grow with more pages.
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ScanStation />} />
        {/* Future routes can go here, e.g.: */}
        {/* <Route path="/config" element={<Config />} /> */}
        {/* <Route path="/history" element={<FullHistory />} /> */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
