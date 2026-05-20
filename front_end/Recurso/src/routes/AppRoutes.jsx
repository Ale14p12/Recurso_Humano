import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import DocumentManager from '../pages/DocumentManager';

// Rutas placeholder para páginas futuras
// Real History page
import History from '../pages/History';

// Remove placeholder component definitions
// const ChatHistory = () => <div className="p-10 text-xl font-bold">Historial de Consultas (En construcción)</div>;

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/admin/documentos" element={<DocumentManager />} />
        <Route path="/historial" element={<History />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
