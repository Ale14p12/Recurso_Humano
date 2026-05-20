import React, { useState } from 'react';
import Sidebar from '../components/Layout/Sidebar';
import { Upload } from 'lucide-react';

const DocumentManager = () => {
  const [documents] = useState([
    { id: 1, name: 'Reglamento_Interno_2026.pdf', date: '2026-05-15', status: 'Activo' },
    { id: 2, name: 'Politicas_Vacaciones.pdf', date: '2026-05-10', status: 'Activo' },
    { id: 3, name: 'Manual_Beneficios_Empleados.pdf', date: '2026-04-20', status: 'Activo' },
  ]);

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1>Gestión de Documentos</h1>
            <p>
              Sube y administra los manuales que alimentan la inteligencia del asistente RAG.
            </p>
          </div>
          <button className="btn-primary">
            <Upload size={18} />
            Subir Nuevo PDF
          </button>
        </header>

        <div className="doc-table-wrapper">
          <table className="doc-table">
            <thead>
              <tr>
                <th>Nombre del Documento</th>
                <th>Fecha de Subida</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id}>
                  <td>{doc.name}</td>
                  <td>{doc.date}</td>
                  <td>
                    <span className="status-badge active">
                      {doc.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn-danger-text">
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {documents.length === 0 && (
            <div className="empty-state">
              No hay documentos cargados. El asistente no tendrá contexto para responder.
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DocumentManager;
