import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { PublicRaffle } from './pages/PublicRaffle';
import { AdminDashboard } from './pages/AdminDashboard';

// Secret admin path - not accessible from public interface
const ADMIN_PATH = '/admin-rifa-2024-secret';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PublicRaffle />} />
        <Route path={ADMIN_PATH} element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;